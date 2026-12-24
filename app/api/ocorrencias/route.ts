import { NextResponse } from "next/server";
import { getPgPool } from "@/lib/pg";
import { requireRole, respostaSemAcesso } from "@/lib/rbac";
import {
  MENSAGEM_ALUNO_INEXISTENTE,
  mensagemAlunoInactivo,
  validarAlunos,
  validarCategoria,
  validarData,
  validarDataFiltro,
  validarDescricao,
  validarHora,
  validarIntervalo,
  validarLocal,
  validarTitulo,
  type AlunoResumo,
  type CategoriaOcorrencia,
  type EstadoOcorrencia,
  type OcorrenciaResumo,
} from "@/lib/validacao-ocorrencias";
import {
  parseIdPositivo,
  respostaErroInterno,
  textoLimpo,
} from "@/lib/validacao-turmas-alunos";
import {
  MENSAGEM_PEDIDO_INVALIDO,
  lerCorpoJson,
  respostaCampos,
} from "@/lib/validacao-utilizadores";

// AD03: a data e a hora são sempre interpretadas e apresentadas em Africa/Luanda,
// qualquer que seja o fuso do servidor (a Vercel corre em UTC).
const FUSO = "Africa/Luanda";

type LinhaLista = {
  id: number;
  titulo: string;
  categoria: CategoriaOcorrencia;
  estado: EstadoOcorrencia;
  data: string;
  hora: string;
  autorId: number;
  autorNome: string;
  alunos: AlunoResumo[];
};

// GET: Coordenador e Direcção (só leitura). Mais recente primeiro.
// Filtros opcionais: ?dataInicio= ?dataFim= (AAAA-MM-DD) ?turma= ?aluno= ?categoria=
export async function GET(request: Request) {
  try {
    const auth = await requireRole(["COORDENADOR_DE_TURNO", "DIRECCAO"]);
    if (!auth.ok) return respostaSemAcesso(auth.status);

    const parametros = new URL(request.url).searchParams;
    const dataInicio = parametros.get("dataInicio") ?? "";
    const dataFim = parametros.get("dataFim") ?? "";
    const turmaTexto = parametros.get("turma") ?? "";
    const alunoTexto = parametros.get("aluno") ?? "";
    const categoria = parametros.get("categoria") ?? "";

    const campos: Record<string, string> = {};
    const condicoes: string[] = [];
    const valores: unknown[] = [];

    if (dataInicio !== "") {
      const erro = validarDataFiltro(dataInicio, "início");
      if (erro) {
        campos.dataInicio = erro;
      } else {
        valores.push(dataInicio);
        condicoes.push(`(o.data_hora AT TIME ZONE '${FUSO}')::date >= $${valores.length}::date`);
      }
    }

    if (dataFim !== "") {
      const erro = validarDataFiltro(dataFim, "fim");
      if (erro) {
        campos.dataFim = erro;
      } else {
        valores.push(dataFim);
        condicoes.push(`(o.data_hora AT TIME ZONE '${FUSO}')::date <= $${valores.length}::date`);
      }
    }

    // RN23: o intervalo só se compara quando as duas datas são válidas.
    if (!campos.dataInicio && !campos.dataFim) {
      const erro = validarIntervalo(dataInicio, dataFim);
      if (erro) campos.dataFim = erro;
    }

    if (turmaTexto !== "") {
      const turmaId = parseIdPositivo(turmaTexto);
      if (turmaId === null) {
        campos.turma = "Escolha uma turma válida.";
      } else {
        valores.push(turmaId);
        condicoes.push(
          `EXISTS (SELECT 1 FROM public.ocorrencia_aluno x
                     JOIN public.aluno ax ON ax.id = x.aluno_id
                    WHERE x.ocorrencia_id = o.id AND ax.turma_id = $${valores.length})`,
        );
      }
    }

    if (alunoTexto !== "") {
      const alunoId = parseIdPositivo(alunoTexto);
      if (alunoId === null) {
        campos.aluno = "Escolha um aluno válido.";
      } else {
        valores.push(alunoId);
        condicoes.push(
          `EXISTS (SELECT 1 FROM public.ocorrencia_aluno x
                    WHERE x.ocorrencia_id = o.id AND x.aluno_id = $${valores.length})`,
        );
      }
    }

    if (categoria !== "") {
      const erro = validarCategoria(categoria);
      if (erro) {
        campos.categoria = erro;
      } else {
        valores.push(categoria);
        condicoes.push(`o.categoria = $${valores.length}`);
      }
    }

    if (Object.keys(campos).length > 0) return respostaCampos(campos);

    const onde = condicoes.length > 0 ? `WHERE ${condicoes.join(" AND ")}` : "";
    const { rows } = await getPgPool().query<LinhaLista>(
      `SELECT o.id, o.titulo, o.categoria, o.estado,
              to_char(o.data_hora AT TIME ZONE '${FUSO}', 'YYYY-MM-DD') AS data,
              to_char(o.data_hora AT TIME ZONE '${FUSO}', 'HH24:MI') AS hora,
              u.id AS "autorId", u.nome AS "autorNome",
              COALESCE(
                json_agg(
                  json_build_object('id', a.id, 'nomeCompleto', a.nome_completo, 'turmaDesignacao', t.designacao)
                  ORDER BY a.nome_completo
                ) FILTER (WHERE a.id IS NOT NULL),
                '[]'::json
              ) AS alunos
         FROM public.ocorrencia o
         JOIN public.utilizador u ON u.id = o.utilizador_id
         LEFT JOIN public.ocorrencia_aluno oa ON oa.ocorrencia_id = o.id
         LEFT JOIN public.aluno a ON a.id = oa.aluno_id
         LEFT JOIN public.turma t ON t.id = a.turma_id
         ${onde}
        GROUP BY o.id, u.id
        ORDER BY o.data_hora DESC, o.id DESC`,
      valores,
    );

    const ocorrencias: OcorrenciaResumo[] = rows.map((linha) => ({
      id: linha.id,
      titulo: linha.titulo,
      categoria: linha.categoria,
      estado: linha.estado,
      data: linha.data,
      hora: linha.hora,
      autor: { id: linha.autorId, nome: linha.autorNome },
      alunos: linha.alunos,
    }));
    return NextResponse.json({ ocorrencias });
  } catch (e) {
    return respostaErroInterno(e);
  }
}

// POST: só Coordenador. Cria a ocorrência (ABERTA, autor = sessão) e as ligações aos alunos
// na mesma transacção: ou fica tudo gravado, ou nada (RF09).
export async function POST(request: Request) {
  try {
    const auth = await requireRole(["COORDENADOR_DE_TURNO"]);
    if (!auth.ok) return respostaSemAcesso(auth.status);

    const corpo = await lerCorpoJson(request);
    if (!corpo) {
      return NextResponse.json({ error: MENSAGEM_PEDIDO_INVALIDO }, { status: 400 });
    }

    const titulo = textoLimpo(corpo.titulo);
    const data = textoLimpo(corpo.data);
    const hora = textoLimpo(corpo.hora);
    const local = textoLimpo(corpo.local);
    const descricao = textoLimpo(corpo.descricao);

    const campos: Record<string, string> = {};
    const erroTitulo = validarTitulo(titulo);
    if (erroTitulo) campos.titulo = erroTitulo;
    const erroCategoria = validarCategoria(corpo.categoria);
    if (erroCategoria) campos.categoria = erroCategoria;
    const erroData = validarData(data);
    if (erroData) campos.data = erroData;
    const erroHora = validarHora(hora, erroData ? undefined : data);
    if (erroHora) campos.hora = erroHora;
    const erroLocal = validarLocal(local);
    if (erroLocal) campos.local = erroLocal;
    const erroDescricao = validarDescricao(descricao);
    if (erroDescricao) campos.descricao = erroDescricao;
    const { erro: erroAlunos, alunos } = validarAlunos(corpo.alunos);
    if (erroAlunos) campos.alunos = erroAlunos;

    if (Object.keys(campos).length > 0) return respostaCampos(campos);

    const ids = alunos.map((aluno) => aluno.alunoId);
    const observacoes = alunos.map((aluno) => aluno.observacao);

    const cliente = await getPgPool().connect();
    try {
      await cliente.query("BEGIN");

      // FOR SHARE impede que um aluno seja inactivado enquanto esta transacção decorre.
      const { rows: encontrados } = await cliente.query<{
        id: number;
        nome_completo: string;
        estado: string;
      }>(
        "SELECT id, nome_completo, estado FROM public.aluno WHERE id = ANY($1::int[]) FOR SHARE",
        [ids],
      );

      if (encontrados.length !== ids.length) {
        await cliente.query("ROLLBACK");
        return respostaCampos({ alunos: MENSAGEM_ALUNO_INEXISTENTE });
      }
      const inactivo = encontrados.find((aluno) => aluno.estado !== "ACTIVO");
      if (inactivo) {
        await cliente.query("ROLLBACK");
        return respostaCampos({ alunos: mensagemAlunoInactivo(inactivo.nome_completo) });
      }

      const { rows } = await cliente.query<{ id: number }>(
        `INSERT INTO public.ocorrencia
           (titulo, categoria, data_hora, local, descricao, estado, utilizador_id, criado_em, actualizado_em)
         VALUES ($1, $2, ($3::timestamp AT TIME ZONE '${FUSO}'), $4, $5, 'ABERTA', $6, NOW(), NOW())
         RETURNING id`,
        [titulo, corpo.categoria, `${data} ${hora}`, local, descricao, auth.session.userId],
      );
      const ocorrenciaId = rows[0].id;

      await cliente.query(
        `INSERT INTO public.ocorrencia_aluno (ocorrencia_id, aluno_id, observacao)
         SELECT $1::int, x.aluno_id, x.observacao
           FROM unnest($2::int[], $3::text[]) AS x(aluno_id, observacao)`,
        [ocorrenciaId, ids, observacoes],
      );

      await cliente.query("COMMIT");
      return NextResponse.json({ ocorrencia: { id: ocorrenciaId } }, { status: 201 });
    } catch (e) {
      try {
        await cliente.query("ROLLBACK");
      } catch {
        // A ligação pode já ter falhado; o erro original é o que interessa.
      }
      throw e;
    } finally {
      cliente.release();
    }
  } catch (e) {
    return respostaErroInterno(e);
  }
}