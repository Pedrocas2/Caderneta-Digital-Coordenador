import { NextResponse } from "next/server";
import { getPgPool } from "@/lib/pg";
import { requireRole, respostaSemAcesso } from "@/lib/rbac";
import {
  COLUNAS_ALUNO_COM_TURMA,
  ehViolacaoUnicidade,
  mensagemProcessoDuplicado,
  paraAluno,
  parseIdPositivo,
  respostaErroInterno,
  textoLimpo,
  validarEstadoAluno,
  validarNomeCompleto,
  validarNumeroProcesso,
  validarTurmaId,
  type LinhaAluno,
} from "@/lib/validacao-turmas-alunos";
import {
  MENSAGEM_PEDIDO_INVALIDO,
  lerCorpoJson,
  respostaCampos,
} from "@/lib/validacao-utilizadores";

type AlunoActual = { id: number; turma_id: number; numero_processo: string };

// PATCH: só Coordenador. Edita os campos enviados; "estado" activa/inactiva o aluno
// (não se apagam alunos). Mudar de turma mantém ocorrências e medidas (RN14).
export async function PATCH(request: Request, contexto: { params: Promise<{ id: string }> }) {
  try {
    const auth = await requireRole(["COORDENADOR_DE_TURNO"]);
    if (!auth.ok) return respostaSemAcesso(auth.status);

    const { id: idTexto } = await contexto.params;
    const id = parseIdPositivo(idTexto);
    if (id === null) {
      return NextResponse.json({ error: "Aluno não encontrado." }, { status: 404 });
    }

    const corpo = await lerCorpoJson(request);
    if (!corpo) {
      return NextResponse.json({ error: MENSAGEM_PEDIDO_INVALIDO }, { status: 400 });
    }

    const pool = getPgPool();
    const { rows: existentes } = await pool.query<AlunoActual>(
      "SELECT id, turma_id, numero_processo FROM public.aluno WHERE id = $1",
      [id],
    );
    const actual = existentes[0];
    if (!actual) {
      return NextResponse.json({ error: "Aluno não encontrado." }, { status: 404 });
    }

    const campos: Record<string, string> = {};
    const colunas: string[] = [];
    const valores: unknown[] = [];
    const definir = (coluna: string, valor: unknown) => {
      valores.push(valor);
      colunas.push(`${coluna} = $${valores.length}`);
    };

    if (corpo.nomeCompleto !== undefined) {
      const nomeCompleto = textoLimpo(corpo.nomeCompleto);
      const erro = validarNomeCompleto(nomeCompleto);
      if (erro) campos.nomeCompleto = erro;
      else definir("nome_completo", nomeCompleto);
    }

    if (corpo.numeroProcesso !== undefined) {
      const numeroProcesso = textoLimpo(corpo.numeroProcesso);
      const erro = validarNumeroProcesso(numeroProcesso);
      if (erro) {
        campos.numeroProcesso = erro;
      } else {
        if (numeroProcesso !== actual.numero_processo) {
          const duplicado = await pool.query(
            "SELECT 1 FROM public.aluno WHERE numero_processo = $1 AND id <> $2",
            [numeroProcesso, id],
          );
          if (duplicado.rowCount) {
            return respostaCampos(
              { numeroProcesso: mensagemProcessoDuplicado(numeroProcesso) },
              409,
            );
          }
        }
        definir("numero_processo", numeroProcesso);
      }
    }

    if (corpo.turmaId !== undefined) {
      const erro = validarTurmaId(corpo.turmaId);
      const turmaId = parseIdPositivo(corpo.turmaId);
      if (erro || turmaId === null) {
        campos.turmaId = erro ?? "Escolha uma turma activa.";
      } else if (turmaId !== actual.turma_id) {
        // Só se exige turma activa quando o aluno muda de turma (RN12, RN13).
        const { rows } = await pool.query<{ activa: boolean }>(
          "SELECT activa FROM public.turma WHERE id = $1",
          [turmaId],
        );
        if (!rows[0] || !rows[0].activa) campos.turmaId = "Escolha uma turma activa.";
        else definir("turma_id", turmaId);
      }
    }

    if (corpo.estado !== undefined) {
      const erro = validarEstadoAluno(corpo.estado);
      if (erro) campos.estado = erro;
      else definir("estado", corpo.estado);
    }

    if (Object.keys(campos).length > 0) return respostaCampos(campos);

    if (colunas.length === 0) {
      return NextResponse.json(
        { error: "Indique pelo menos um campo para actualizar." },
        { status: 400 },
      );
    }

    valores.push(id);
    try {
      const { rows } = await pool.query<LinhaAluno>(
        `WITH actualizado AS (
           UPDATE public.aluno
              SET ${colunas.join(", ")}, actualizado_em = NOW()
            WHERE id = $${valores.length}
            RETURNING *
         )
         SELECT ${COLUNAS_ALUNO_COM_TURMA}
           FROM actualizado a
           JOIN public.turma t ON t.id = a.turma_id`,
        valores,
      );
      return NextResponse.json({ aluno: paraAluno(rows[0]) });
    } catch (e) {
      if (ehViolacaoUnicidade(e)) {
        const numero = textoLimpo(corpo.numeroProcesso);
        return respostaCampos({ numeroProcesso: mensagemProcessoDuplicado(numero) }, 409);
      }
      throw e;
    }
  } catch (e) {
    return respostaErroInterno(e);
  }
}