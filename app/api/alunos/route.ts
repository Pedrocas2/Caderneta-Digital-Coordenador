import { NextResponse } from "next/server";
import { getPgPool } from "@/lib/pg";
import { requireRole, respostaSemAcesso } from "@/lib/rbac";
import {
  COLUNAS_ALUNO_COM_TURMA,
  ehViolacaoUnicidade,
  escaparLike,
  mensagemProcessoDuplicado,
  paraAluno,
  parseIdPositivo,
  respostaErroInterno,
  textoLimpo,
  validarEstadoAluno,
  validarNomeCompleto,
  validarNumeroProcesso,
  validarTurmaId,
  type EstadoAluno,
  type LinhaAluno,
  type TurnoAula,
} from "@/lib/validacao-turmas-alunos";
import {
  MENSAGEM_PEDIDO_INVALIDO,
  lerCorpoJson,
  respostaCampos,
} from "@/lib/validacao-utilizadores";

const LIMITE_MAXIMO = 100;

// GET: Coordenador e Direcção (só leitura).
// Filtros opcionais: ?q= (parte do nome ou do n.º de processo), ?turma= (id), ?estado=, ?limite=.
export async function GET(request: Request) {
  try {
    const auth = await requireRole(["COORDENADOR_DE_TURNO", "DIRECCAO"]);
    if (!auth.ok) return respostaSemAcesso(auth.status);

    const parametros = new URL(request.url).searchParams;
    const q = textoLimpo(parametros.get("q"));
    const turmaTexto = parametros.get("turma") ?? "";
    const estadoTexto = parametros.get("estado") ?? "";
    const limiteTexto = parametros.get("limite") ?? "";

    const campos: Record<string, string> = {};
    const condicoes: string[] = [];
    const valores: unknown[] = [];
    let limite = "";

    if (q !== "") {
      valores.push(`%${escaparLike(q)}%`);
      condicoes.push(
        `(a.nome_completo ILIKE $${valores.length} OR a.numero_processo ILIKE $${valores.length})`,
      );
    }

    if (turmaTexto !== "") {
      const turmaId = parseIdPositivo(turmaTexto);
      if (turmaId === null) {
        campos.turma = "Escolha uma turma válida.";
      } else {
        valores.push(turmaId);
        condicoes.push(`a.turma_id = $${valores.length}`);
      }
    }

    if (estadoTexto !== "") {
      const erro = validarEstadoAluno(estadoTexto);
      if (erro) {
        campos.estado = erro;
      } else {
        valores.push(estadoTexto);
        condicoes.push(`a.estado = $${valores.length}`);
      }
    }

    if (limiteTexto !== "") {
      const numero = parseIdPositivo(limiteTexto);
      if (numero === null || numero > LIMITE_MAXIMO) {
        campos.limite = `O limite tem de ser um número entre 1 e ${LIMITE_MAXIMO}.`;
      } else {
        valores.push(numero);
        limite = ` LIMIT $${valores.length}`;
      }
    }

    if (Object.keys(campos).length > 0) return respostaCampos(campos);

    const onde = condicoes.length > 0 ? `WHERE ${condicoes.join(" AND ")}` : "";
    const { rows } = await getPgPool().query<LinhaAluno>(
      `SELECT ${COLUNAS_ALUNO_COM_TURMA}
         FROM public.aluno a
         JOIN public.turma t ON t.id = a.turma_id
         ${onde}
        ORDER BY a.nome_completo, a.id${limite}`,
      valores,
    );
    return NextResponse.json({ alunos: rows.map(paraAluno) });
  } catch (e) {
    return respostaErroInterno(e);
  }
}

// POST: só Coordenador (RN13: nome, n.º de processo único, turma activa e estado).
export async function POST(request: Request) {
  try {
    const auth = await requireRole(["COORDENADOR_DE_TURNO"]);
    if (!auth.ok) return respostaSemAcesso(auth.status);

    const corpo = await lerCorpoJson(request);
    if (!corpo) {
      return NextResponse.json({ error: MENSAGEM_PEDIDO_INVALIDO }, { status: 400 });
    }

    const nomeCompleto = textoLimpo(corpo.nomeCompleto);
    const numeroProcesso = textoLimpo(corpo.numeroProcesso);
    const estado: unknown = corpo.estado === undefined ? "ACTIVO" : corpo.estado;

    const campos: Record<string, string> = {};
    const erroNome = validarNomeCompleto(nomeCompleto);
    if (erroNome) campos.nomeCompleto = erroNome;
    const erroProcesso = validarNumeroProcesso(numeroProcesso);
    if (erroProcesso) campos.numeroProcesso = erroProcesso;
    const erroTurma = validarTurmaId(corpo.turmaId);
    if (erroTurma) campos.turmaId = erroTurma;
    const erroEstado = validarEstadoAluno(estado);
    if (erroEstado) campos.estado = erroEstado;

    if (Object.keys(campos).length > 0) return respostaCampos(campos);

    const turmaId = parseIdPositivo(corpo.turmaId) as number;
    const pool = getPgPool();

    const { rows: turmas } = await pool.query<{
      id: number;
      designacao: string;
      turno: TurnoAula;
      activa: boolean;
    }>("SELECT id, designacao, turno, activa FROM public.turma WHERE id = $1", [turmaId]);
    const turma = turmas[0];
    if (!turma || !turma.activa) {
      return respostaCampos({ turmaId: "Escolha uma turma activa." });
    }

    const duplicado = await pool.query("SELECT 1 FROM public.aluno WHERE numero_processo = $1", [
      numeroProcesso,
    ]);
    if (duplicado.rowCount) {
      return respostaCampos({ numeroProcesso: mensagemProcessoDuplicado(numeroProcesso) }, 409);
    }

    try {
      const { rows } = await pool.query<{ id: number }>(
        `INSERT INTO public.aluno (nome_completo, numero_processo, turma_id, estado, criado_em, actualizado_em)
         VALUES ($1, $2, $3, $4, NOW(), NOW())
         RETURNING id`,
        [nomeCompleto, numeroProcesso, turmaId, estado],
      );
      return NextResponse.json(
        {
          aluno: {
            id: rows[0].id,
            nomeCompleto,
            numeroProcesso,
            estado: estado as EstadoAluno,
            turma: { id: turma.id, designacao: turma.designacao, turno: turma.turno },
          },
        },
        { status: 201 },
      );
    } catch (e) {
      if (ehViolacaoUnicidade(e)) {
        return respostaCampos({ numeroProcesso: mensagemProcessoDuplicado(numeroProcesso) }, 409);
      }
      throw e;
    }
  } catch (e) {
    return respostaErroInterno(e);
  }
}