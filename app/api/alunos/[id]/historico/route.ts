import { unstable_rethrow } from "next/navigation";
import { getPgPool } from "@/lib/pg";
import { requireRole, respostaSemAcesso } from "@/lib/rbac";
import { parseIdPositivo, respostaErroInterno } from "@/lib/validacao-turmas-alunos";
import { respostaCampos } from "@/lib/validacao-utilizadores";

const FUSO = "Africa/Luanda";
const ID_MAXIMO = 2_147_483_647;

type LinhaAluno = {
  id: number;
  nomeCompleto: string;
  numeroProcesso: string;
  estado: "ACTIVO" | "INACTIVO";
  turmaId: number;
  designacao: string;
  turno: "MANHA" | "TARDE" | "NOITE";
  curso: string;
  classe: string;
  anoLectivo: string;
};

type LinhaOcorrencia = {
  id: number;
  titulo: string;
  categoria: string;
  data: string;
  hora: string;
  local: string;
  descricao: string;
  estado: "ABERTA" | "EM_ACOMPANHAMENTO" | "RESOLVIDA";
  observacao: string | null;
  autorId: number;
  autorNome: string;
  criadoEm: Date;
  actualizadoEm: Date;
};

type LinhaMedida = {
  id: number;
  ocorrenciaId: number;
  tipo: string;
  descricao: string;
  dataAplicacao: string;
  estado: "PENDENTE" | "EM_CUMPRIMENTO" | "CUMPRIDA";
  autorId: number;
  autorNome: string;
  criadoEm: Date;
  actualizadoEm: Date;
};

function semCache<T extends Response>(resposta: T): T {
  resposta.headers.set("Cache-Control", "no-store");
  return resposta;
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const auth = await requireRole(["COORDENADOR_DE_TURNO", "DIRECCAO"]);
    if (!auth.ok) return semCache(respostaSemAcesso(auth.status));

    const { id } = await context.params;
    const alunoId = parseIdPositivo(id);
    if (alunoId === null || alunoId > ID_MAXIMO) {
      return semCache(respostaCampos({ id: "Identificador de aluno inválido." }));
    }

    const pool = getPgPool();

    const resultadoAluno = await pool.query<LinhaAluno>(
      `SELECT a.id::int AS "id",
              a.nome_completo AS "nomeCompleto",
              a.numero_processo::text AS "numeroProcesso",
              a.estado::text AS "estado",
              t.id::int AS "turmaId",
              t.designacao AS "designacao",
              t.turno::text AS "turno",
              t.curso::text AS "curso",
              t.classe::text AS "classe",
              t.ano_lectivo::text AS "anoLectivo"
         FROM public.aluno a
         JOIN public.turma t ON t.id = a.turma_id
        WHERE a.id = $1`,
      [alunoId],
    );

    const aluno = resultadoAluno.rows[0];
    if (!aluno) {
      return Response.json(
        { error: "Aluno não encontrado." },
        { status: 404, headers: { "Cache-Control": "no-store" } },
      );
    }

    const [resultadoOcorrencias, resultadoMedidas] = await Promise.all([
      pool.query<LinhaOcorrencia>(
        `SELECT o.id::int AS "id",
                o.titulo AS "titulo",
                o.categoria::text AS "categoria",
                to_char(o.data_hora AT TIME ZONE $2, 'YYYY-MM-DD') AS "data",
                to_char(o.data_hora AT TIME ZONE $2, 'HH24:MI') AS "hora",
                o.local AS "local",
                o.descricao AS "descricao",
                o.estado::text AS "estado",
                oa.observacao AS "observacao",
                u.id::int AS "autorId",
                u.nome AS "autorNome",
                o.criado_em AS "criadoEm",
                o.actualizado_em AS "actualizadoEm"
           FROM public.ocorrencia_aluno oa
           JOIN public.ocorrencia o ON o.id = oa.ocorrencia_id
           JOIN public.utilizador u ON u.id = o.utilizador_id
          WHERE oa.aluno_id = $1
          ORDER BY o.data_hora DESC, o.id DESC`,
        [alunoId, FUSO],
      ),
      // RN29: apenas as medidas deste aluno.
      pool.query<LinhaMedida>(
        `SELECT m.id::int AS "id",
                m.ocorrencia_id::int AS "ocorrenciaId",
                m.tipo AS "tipo",
                m.descricao AS "descricao",
                to_char(m.data_aplicacao AT TIME ZONE $2, 'YYYY-MM-DD') AS "dataAplicacao",
                m.estado AS "estado",
                u.id::int AS "autorId",
                u.nome AS "autorNome",
                m.criado_em AS "criadoEm",
                m.actualizado_em AS "actualizadoEm"
           FROM public.medida m
           JOIN public.utilizador u ON u.id = m.utilizador_id
          WHERE m.aluno_id = $1
          ORDER BY m.data_aplicacao DESC, m.id DESC`,
        [alunoId, FUSO],
      ),
    ]);

    // A ordem da consulta mantém-se dentro de cada ocorrência (RN30 / D15).
    const medidasPorOcorrencia = new Map<number, LinhaMedida[]>();
    for (const medida of resultadoMedidas.rows) {
      const lista = medidasPorOcorrencia.get(medida.ocorrenciaId) ?? [];
      lista.push(medida);
      medidasPorOcorrencia.set(medida.ocorrenciaId, lista);
    }

    return Response.json(
      {
        aluno: {
          id: aluno.id,
          nomeCompleto: aluno.nomeCompleto,
          numeroProcesso: aluno.numeroProcesso,
          estado: aluno.estado,
          turma: {
            id: aluno.turmaId,
            designacao: aluno.designacao,
            turno: aluno.turno,
            curso: aluno.curso,
            classe: aluno.classe,
            anoLectivo: aluno.anoLectivo,
          },
        },
        ocorrencias: resultadoOcorrencias.rows.map(
          ({ autorId, autorNome, criadoEm, actualizadoEm, ...ocorrencia }) => ({
            ...ocorrencia,
            autor: { id: autorId, nome: autorNome },
            criadoEm: criadoEm.toISOString(),
            actualizadoEm: actualizadoEm.toISOString(),
            medidas: (medidasPorOcorrencia.get(ocorrencia.id) ?? []).map((m) => ({
              id: m.id,
              tipo: m.tipo,
              descricao: m.descricao,
              dataAplicacao: m.dataAplicacao,
              estado: m.estado,
              autor: { id: m.autorId, nome: m.autorNome },
              criadoEm: m.criadoEm.toISOString(),
              actualizadoEm: m.actualizadoEm.toISOString(),
            })),
          }),
        ),
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (erro) {
    // Não engolir os sinais internos do Next.js (cacheComponents).
    unstable_rethrow(erro);
    return semCache(respostaErroInterno(erro));
  }
}