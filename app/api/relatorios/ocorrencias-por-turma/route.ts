// app/api/relatorios/ocorrencias-por-turma/route.ts
import { connection } from "next/server";
import { getPgPool } from "@/lib/pg";
import { requireRole, respostaSemAcesso } from "@/lib/rbac";
import { validarDataFiltro, validarIntervalo } from "@/lib/validacao-ocorrencias";
import { respostaErroInterno } from "@/lib/validacao-turmas-alunos";
import { respostaCampos } from "@/lib/validacao-utilizadores";

type Totais = {
  total: number;
  emCurso: number;
  concluidas: number;
};

type LinhaTurma = Totais & {
  id: number;
  designacao: string;
  turno: string;
  curso: string;
  classe: string;
  anoLectivo: string;
  activa: boolean;
};

// Usadas pelas duas queries, para os totais seguirem as mesmas regras.
const COLUNAS_TOTAIS = `
  COUNT(DISTINCT o.id)::int AS "total",
  (COUNT(DISTINCT o.id) FILTER (
    WHERE o.estado IN ('ABERTA', 'EM_ACOMPANHAMENTO')
  ))::int AS "emCurso",
  (COUNT(DISTINCT o.id) FILTER (
    WHERE o.estado = 'RESOLVIDA'
  ))::int AS "concluidas"
`;

export async function GET(request: Request) {
  await connection();

  try {
    const acesso = await requireRole(["COORDENADOR_DE_TURNO", "DIRECCAO"]);
    if (!acesso.ok) {
      return respostaSemAcesso(acesso.status);
    }

    const parametros = new URL(request.url).searchParams;
    const dataInicio = parametros.get("dataInicio") || null;
    const dataFim = parametros.get("dataFim") || null;

    const campos: Record<string, string> = {};

    if (dataInicio !== null) {
      const erro = validarDataFiltro(dataInicio,"início");
      if (erro) {
        campos.dataInicio = erro;
      }
    }

    if (dataFim !== null) {
      const erro = validarDataFiltro(dataFim,"fim");
      if (erro) {
        campos.dataFim = erro;
      }
    }

    const datasValidas = !campos.dataInicio && !campos.dataFim;
    if (datasValidas && dataInicio !== null && dataFim !== null) {
      const erro = validarIntervalo(dataInicio, dataFim);
      if (erro) {
        campos.dataFim = erro;
      }
    }

    if (Object.keys(campos).length > 0) {
      return respostaCampos(campos);
    }

    // Condições de data, com os dias contados em Africa/Luanda.
    const valores: string[] = [];
    let condicoesData = "";

    if (dataInicio !== null) {
      valores.push(`${dataInicio} 00:00`);
      condicoesData += ` AND o.data_hora >= ($${valores.length}::timestamp AT TIME ZONE 'Africa/Luanda')`;
    }

    if (dataFim !== null) {
      valores.push(dataFim);
      condicoesData += ` AND o.data_hora < (($${valores.length}::date + 1)::timestamp AT TIME ZONE 'Africa/Luanda')`;
    }

    const pool = getPgPool();

    // As datas ficam no ON: turmas sem ocorrências aparecem com 0.
    const resultadoTurmas = await pool.query<LinhaTurma>(
      `
      SELECT
        t.id,
        t.designacao,
        t.turno,
        t.curso,
        t.classe,
        t.ano_lectivo AS "anoLectivo",
        t.activa,
        ${COLUNAS_TOTAIS}
      FROM public.turma t
      LEFT JOIN public.aluno a ON a.turma_id = t.id
      LEFT JOIN public.ocorrencia_aluno oa ON oa.aluno_id = a.id
      LEFT JOIN public.ocorrencia o
        ON o.id = oa.ocorrencia_id ${condicoesData}
      GROUP BY t.id
      ORDER BY t.activa DESC, t.designacao ASC
      `,
      valores,
    );

    // Totais globais: cada ocorrência conta uma única vez.
    const resultadoGlobal = await pool.query<Totais>(
      `
      SELECT ${COLUNAS_TOTAIS}
      FROM public.ocorrencia o
      WHERE TRUE ${condicoesData}
      `,
      valores,
    );

    return Response.json(
      {
        periodo: { dataInicio, dataFim },
        turmas: resultadoTurmas.rows,
        totaisGlobais: resultadoGlobal.rows[0],
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (erro) {
    console.error("Erro no relatório de ocorrências por turma:", erro);
    return respostaErroInterno(erro);
  }
}
