import type { NextRequest } from "next/server";
import type { PoolClient } from "pg";
import { getPgPool } from "@/lib/pg";
import { requireRole, respostaSemAcesso } from "@/lib/rbac";
import { dataHojeLuanda } from "@/lib/validacao-ocorrencias";
import {
  parseIdPositivo,
  respostaErroInterno,
  textoLimpo,
} from "@/lib/validacao-turmas-alunos";
import { lerCorpoJson, MENSAGEM_PEDIDO_INVALIDO, respostaCampos } from "@/lib/validacao-utilizadores";
import {
  ehEstadoMedida,
  paraMedidaResumo,
  SQL_SELECT_MEDIDAS,
  validarDataAplicacao,
  validarDescricaoMedida,
  validarEstadoMedida,
  validarTipoMedida,
  type LinhaMedida,
} from "@/lib/validacao-medidas";

const SEM_CACHE = { "Cache-Control": "no-store" };

function idDoCorpo(valor: unknown): number | null {
  if (typeof valor !== "string" && typeof valor !== "number") return null;
  return parseIdPositivo(String(valor)) ?? null;
}

export async function GET(request: NextRequest) {
  const auth = await requireRole(["COORDENADOR_DE_TURNO", "DIRECCAO"]);
  if (!auth.ok) return respostaSemAcesso(auth.status);

  const filtroOcorrencia = request.nextUrl.searchParams.get("ocorrencia")?.trim() ?? "";
  const filtroEstado = request.nextUrl.searchParams.get("estado")?.trim() ?? "";

  const campos: Record<string, string> = {};
  const condicoes: string[] = [];
  const valores: (string | number)[] = [];

  if (filtroOcorrencia !== "") {
    const id = parseIdPositivo(filtroOcorrencia);
    if (!id) {
      campos.ocorrencia = "O filtro «ocorrencia» deve ser um número inteiro positivo.";
    } else {
      valores.push(id);
      condicoes.push(`m.ocorrencia_id = $${valores.length}`);
    }
  }

  if (filtroEstado !== "") {
    if (!ehEstadoMedida(filtroEstado)) {
      campos.estado = validarEstadoMedida(filtroEstado)!;
    } else {
      valores.push(filtroEstado);
      condicoes.push(`m.estado = $${valores.length}`);
    }
  }

  if (Object.keys(campos).length > 0) return respostaCampos(campos);

  const onde = condicoes.length ? `WHERE ${condicoes.join(" AND ")}` : "";

  try {
    const { rows } = await getPgPool().query<LinhaMedida>(
      `${SQL_SELECT_MEDIDAS} ${onde} ORDER BY m.data_aplicacao DESC, m.id DESC`,
      valores,
    );
    return Response.json({ medidas: rows.map(paraMedidaResumo) }, { headers: SEM_CACHE });
  } catch (erro) {
    return respostaErroInterno(erro);
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireRole(["COORDENADOR_DE_TURNO"]);
  if (!auth.ok) return respostaSemAcesso(auth.status);

  const lido = await lerCorpoJson(request);
  if (!lido || typeof lido !== "object" || Array.isArray(lido)) {
    return Response.json(
      { error: MENSAGEM_PEDIDO_INVALIDO },
      { status: 400, headers: SEM_CACHE },
    );
  }
  const corpo = lido as Record<string, unknown>;

  const ocorrenciaId = idDoCorpo(corpo.ocorrenciaId);
  const alunoId = idDoCorpo(corpo.alunoId);

  const campos: Record<string, string> = {};
  if (!ocorrenciaId) campos.ocorrenciaId = "Indique a ocorrência à qual a medida pertence.";
  if (!alunoId) campos.alunoId = "Seleccione um dos alunos envolvidos na ocorrência.";

  const erroTipo = validarTipoMedida(corpo.tipo);
  if (erroTipo) campos.tipo = erroTipo;
  const erroDescricao = validarDescricaoMedida(corpo.descricao);
  if (erroDescricao) campos.descricao = erroDescricao;
  const erroData = validarDataAplicacao(corpo.dataAplicacao);
  if (erroData) campos.dataAplicacao = erroData;

  if (Object.keys(campos).length > 0) return respostaCampos(campos);

  let client: PoolClient | undefined;
  try {
    client = await getPgPool().connect();
    await client.query("BEGIN");

    const ocorrencia = await client.query<{ id: number; data_ocorrencia: string }>(
      `SELECT id, to_char(data_hora AT TIME ZONE 'Africa/Luanda', 'YYYY-MM-DD') AS data_ocorrencia
         FROM public.ocorrencia
        WHERE id = $1
          FOR SHARE`,
      [ocorrenciaId],
    );
    if (ocorrencia.rows.length === 0) {
      await client.query("ROLLBACK");
      return Response.json(
        {
          error: "Ocorrência não encontrada.",
          fields: {
            ocorrenciaId: "Esta ocorrência não existe. Volte à lista e seleccione outra.",
          },
        },
        { status: 404, headers: SEM_CACHE },
      );
    }

    const dataOcorrencia = ocorrencia.rows[0].data_ocorrencia;
    const dataAplicacao = corpo.dataAplicacao as string;
    if (dataAplicacao < dataOcorrencia) {
      await client.query("ROLLBACK");
      return respostaCampos({
        dataAplicacao: "A data de aplicação não pode ser anterior à data da ocorrência.",
      });
    }
    const hoje = dataHojeLuanda();
    const limiteSuperior = dataOcorrencia > hoje ? dataOcorrencia : hoje;
    if (dataAplicacao > limiteSuperior) {
      await client.query("ROLLBACK");
      return respostaCampos({
        dataAplicacao: "A data de aplicação não pode estar no futuro.",
      });
    }

    const envolvido = await client.query(
      "SELECT 1 FROM public.ocorrencia_aluno WHERE ocorrencia_id = $1 AND aluno_id = $2",
      [ocorrenciaId, alunoId],
    );
    if (envolvido.rows.length === 0) {
      await client.query("ROLLBACK");
      return respostaCampos({
        alunoId: "Este aluno não está envolvido na ocorrência. Seleccione um dos alunos envolvidos.",
      });
    }

    const inserida = await client.query<{ id: number }>(
      `INSERT INTO public.medida
         (ocorrencia_id, aluno_id, utilizador_id, tipo, descricao, data_aplicacao,
          estado, criado_em, actualizado_em)
       VALUES ($1, $2, $3, $4, $5, ($6::timestamp AT TIME ZONE 'Africa/Luanda'),
          'PENDENTE', NOW(), NOW())
       RETURNING id`,
      [
        ocorrenciaId,
        alunoId,
        auth.session.userId,
        corpo.tipo,
        textoLimpo(corpo.descricao as string),
        `${dataAplicacao} 00:00`,
      ],
    );

    const { rows } = await client.query<LinhaMedida>(`${SQL_SELECT_MEDIDAS} WHERE m.id = $1`, [
      inserida.rows[0].id,
    ]);
    const medida = paraMedidaResumo(rows[0]);

    await client.query("COMMIT");
    return Response.json({ medida }, { status: 201, headers: SEM_CACHE });
  } catch (erro) {
    await client?.query("ROLLBACK").catch(() => {});
    return respostaErroInterno(erro);
  } finally {
    client?.release();
  }
}