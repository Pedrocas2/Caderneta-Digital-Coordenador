import { NextResponse } from "next/server";
import { getPgPool } from "@/lib/pg";
import { requireRole, respostaSemAcesso } from "@/lib/rbac";
import {
  COLUNAS_TURMA,
  mensagemTurmaComAlunosActivos,
  parseIdPositivo,
  respostaErroInterno,
  textoLimpo,
  validarAnoLectivo,
  validarClasse,
  validarCurso,
  validarDesignacao,
  validarTurno,
} from "@/lib/validacao-turmas-alunos";
import {
  MENSAGEM_PEDIDO_INVALIDO,
  lerCorpoJson,
  respostaCampos,
} from "@/lib/validacao-utilizadores";

type TurmaActual = { id: number; designacao: string; activa: boolean };

const CAMPOS_TEXTO = [
  { chave: "designacao", coluna: "designacao", validar: validarDesignacao },
  { chave: "curso", coluna: "curso", validar: validarCurso },
  { chave: "classe", coluna: "classe", validar: validarClasse },
  { chave: "anoLectivo", coluna: "ano_lectivo", validar: validarAnoLectivo },
] as const;

// PATCH: só Coordenador. Edita os campos enviados e activa/desactiva a turma.
export async function PATCH(request: Request, contexto: { params: Promise<{ id: string }> }) {
  try {
    const auth = await requireRole(["COORDENADOR_DE_TURNO"]);
    if (!auth.ok) return respostaSemAcesso(auth.status);

    const { id: idTexto } = await contexto.params;
    const id = parseIdPositivo(idTexto);
    if (id === null) {
      return NextResponse.json({ error: "Turma não encontrada." }, { status: 404 });
    }

    const corpo = await lerCorpoJson(request);
    if (!corpo) {
      return NextResponse.json({ error: MENSAGEM_PEDIDO_INVALIDO }, { status: 400 });
    }

    const pool = getPgPool();
    const { rows: existentes } = await pool.query<TurmaActual>(
      "SELECT id, designacao, activa FROM public.turma WHERE id = $1",
      [id],
    );
    const actual = existentes[0];
    if (!actual) {
      return NextResponse.json({ error: "Turma não encontrada." }, { status: 404 });
    }

    const campos: Record<string, string> = {};
    const colunas: string[] = [];
    const valores: unknown[] = [];
    const definir = (coluna: string, valor: unknown) => {
      valores.push(valor);
      colunas.push(`${coluna} = $${valores.length}`);
    };

    for (const campo of CAMPOS_TEXTO) {
      if (corpo[campo.chave] === undefined) continue;
      const valor = textoLimpo(corpo[campo.chave]);
      const erro = campo.validar(valor);
      if (erro) campos[campo.chave] = erro;
      else definir(campo.coluna, valor);
    }

    if (corpo.turno !== undefined) {
      const erro = validarTurno(corpo.turno);
      if (erro) campos.turno = erro;
      else definir("turno", corpo.turno);
    }

    if (corpo.activa !== undefined) {
      if (typeof corpo.activa !== "boolean") {
        campos.activa = "Indique se a turma fica activa ou inactiva.";
      } else if (!corpo.activa && actual.activa) {
        // RN12: uma turma com alunos activos não se desactiva.
        const { rows } = await pool.query<{ total: number }>(
          "SELECT COUNT(*)::int AS total FROM public.aluno WHERE turma_id = $1 AND estado = 'ACTIVO'",
          [id],
        );
        const total = rows[0]?.total ?? 0;
        if (total > 0) {
          return respostaCampos(
            { activa: mensagemTurmaComAlunosActivos(actual.designacao, total) },
            409,
          );
        }
        definir("activa", false);
      } else {
        definir("activa", corpo.activa);
      }
    }

    if (Object.keys(campos).length > 0) return respostaCampos(campos);

    if (colunas.length === 0) {
      return NextResponse.json(
        { error: "Indique pelo menos um campo para actualizar." },
        { status: 400 },
      );
    }

    valores.push(id);
    const resultado = await pool.query(
      `UPDATE public.turma
          SET ${colunas.join(", ")}, actualizado_em = NOW()
        WHERE id = $${valores.length}
        RETURNING ${COLUNAS_TURMA}`,
      valores,
    );
    return NextResponse.json({ turma: resultado.rows[0] });
  } catch (e) {
    return respostaErroInterno(e);
  }
}