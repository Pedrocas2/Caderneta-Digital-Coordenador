import { NextResponse } from "next/server";
import { getPgPool } from "@/lib/pg";
import { requireRole, respostaSemAcesso } from "@/lib/rbac";
import {
  validarEstadoOcorrencia,
  type AlunoDaOcorrencia,
  type CategoriaOcorrencia,
  type EstadoOcorrencia,
  type OcorrenciaDetalhe,
} from "@/lib/validacao-ocorrencias";
import {
  parseIdPositivo,
  respostaErroInterno,
  type EstadoAluno,
  type TurnoAula,
} from "@/lib/validacao-turmas-alunos";
import {
  MENSAGEM_PEDIDO_INVALIDO,
  lerCorpoJson,
  respostaCampos,
} from "@/lib/validacao-utilizadores";

// AD03: data e hora sempre em Africa/Luanda, qualquer que seja o fuso do servidor.
const FUSO = "Africa/Luanda";
const NAO_ENCONTRADA = "Ocorrência não encontrada.";

type LinhaOcorrencia = {
  id: number;
  titulo: string;
  categoria: CategoriaOcorrencia;
  estado: EstadoOcorrencia;
  data: string;
  hora: string;
  local: string;
  descricao: string;
  criadoEm: Date;
  actualizadoEm: Date;
  autorId: number;
  autorNome: string;
};

type LinhaAluno = {
  id: number;
  nomeCompleto: string;
  numeroProcesso: string;
  estado: EstadoAluno;
  observacao: string | null;
  turmaId: number;
  turmaDesignacao: string;
  turmaTurno: TurnoAula;
};

// GET: Coordenador e Direcção (só leitura). Detalhe com os alunos envolvidos.
export async function GET(_request: Request, contexto: { params: Promise<{ id: string }> }) {
  try {
    const auth = await requireRole(["COORDENADOR_DE_TURNO", "DIRECCAO"]);
    if (!auth.ok) return respostaSemAcesso(auth.status);

    const { id: idTexto } = await contexto.params;
    const id = parseIdPositivo(idTexto);
    if (id === null) {
      return NextResponse.json({ error: NAO_ENCONTRADA }, { status: 404 });
    }

    const pool = getPgPool();
    const { rows } = await pool.query<LinhaOcorrencia>(
      `SELECT o.id, o.titulo, o.categoria, o.estado,
              to_char(o.data_hora AT TIME ZONE '${FUSO}', 'YYYY-MM-DD') AS data,
              to_char(o.data_hora AT TIME ZONE '${FUSO}', 'HH24:MI') AS hora,
              o.local, o.descricao,
              o.criado_em AS "criadoEm", o.actualizado_em AS "actualizadoEm",
              u.id AS "autorId", u.nome AS "autorNome"
         FROM public.ocorrencia o
         JOIN public.utilizador u ON u.id = o.utilizador_id
        WHERE o.id = $1`,
      [id],
    );
    const ocorrencia = rows[0];
    if (!ocorrencia) {
      return NextResponse.json({ error: NAO_ENCONTRADA }, { status: 404 });
    }

    const { rows: linhasAlunos } = await pool.query<LinhaAluno>(
      `SELECT a.id, a.nome_completo AS "nomeCompleto", a.numero_processo AS "numeroProcesso",
              a.estado, oa.observacao,
              t.id AS "turmaId", t.designacao AS "turmaDesignacao", t.turno AS "turmaTurno"
         FROM public.ocorrencia_aluno oa
         JOIN public.aluno a ON a.id = oa.aluno_id
         JOIN public.turma t ON t.id = a.turma_id
        WHERE oa.ocorrencia_id = $1
        ORDER BY a.nome_completo, a.id`,
      [id],
    );

    const alunos: AlunoDaOcorrencia[] = linhasAlunos.map((linha) => ({
      id: linha.id,
      nomeCompleto: linha.nomeCompleto,
      numeroProcesso: linha.numeroProcesso,
      estado: linha.estado,
      observacao: linha.observacao,
      turma: { id: linha.turmaId, designacao: linha.turmaDesignacao, turno: linha.turmaTurno },
    }));

    const detalhe: OcorrenciaDetalhe = {
      id: ocorrencia.id,
      titulo: ocorrencia.titulo,
      categoria: ocorrencia.categoria,
      estado: ocorrencia.estado,
      data: ocorrencia.data,
      hora: ocorrencia.hora,
      local: ocorrencia.local,
      descricao: ocorrencia.descricao,
      autor: { id: ocorrencia.autorId, nome: ocorrencia.autorNome },
      criadoEm: ocorrencia.criadoEm.toISOString(),
      actualizadoEm: ocorrencia.actualizadoEm.toISOString(),
      alunos,
    };
    return NextResponse.json({ ocorrencia: detalhe });
  } catch (e) {
    return respostaErroInterno(e);
  }
}

// PATCH: só Coordenador. Nesta versão só se altera o estado (D03: muda livremente
// entre Aberta, Em acompanhamento e Resolvida). O autor e as datas de criação não mudam.
export async function PATCH(request: Request, contexto: { params: Promise<{ id: string }> }) {
  try {
    const auth = await requireRole(["COORDENADOR_DE_TURNO"]);
    if (!auth.ok) return respostaSemAcesso(auth.status);

    const { id: idTexto } = await contexto.params;
    const id = parseIdPositivo(idTexto);
    if (id === null) {
      return NextResponse.json({ error: NAO_ENCONTRADA }, { status: 404 });
    }

    const corpo = await lerCorpoJson(request);
    if (!corpo) {
      return NextResponse.json({ error: MENSAGEM_PEDIDO_INVALIDO }, { status: 400 });
    }

    if (Object.keys(corpo).some((chave) => chave !== "estado")) {
      return NextResponse.json(
        { error: "Depois de registada, só o estado da ocorrência pode ser alterado." },
        { status: 400 },
      );
    }

    const erroEstado = validarEstadoOcorrencia(corpo.estado);
    if (erroEstado) return respostaCampos({ estado: erroEstado });

    const { rows } = await getPgPool().query<{
      id: number;
      estado: EstadoOcorrencia;
      actualizadoEm: Date;
    }>(
      `UPDATE public.ocorrencia
          SET estado = $1, actualizado_em = NOW()
        WHERE id = $2
        RETURNING id, estado, actualizado_em AS "actualizadoEm"`,
      [corpo.estado, id],
    );
    const actualizada = rows[0];
    if (!actualizada) {
      return NextResponse.json({ error: NAO_ENCONTRADA }, { status: 404 });
    }

    return NextResponse.json({
      ocorrencia: {
        id: actualizada.id,
        estado: actualizada.estado,
        actualizadoEm: actualizada.actualizadoEm.toISOString(),
      },
    });
  } catch (e) {
    return respostaErroInterno(e);
  }
}