import type { NextRequest } from "next/server";
import type { PoolClient } from "pg";
import { getPgPool } from "@/lib/pg";
import { requireRole, respostaSemAcesso } from "@/lib/rbac";
import { parseIdPositivo, respostaErroInterno } from "@/lib/validacao-turmas-alunos";
import { lerCorpoJson, MENSAGEM_PEDIDO_INVALIDO, respostaCampos } from "@/lib/validacao-utilizadores";
import {
  ehEstadoMedida,
  mensagemTransicaoInvalida,
  paraMedidaResumo,
  podeTransitarEstadoMedida,
  SQL_SELECT_MEDIDAS,
  validarEstadoMedida,
  type LinhaMedida,
} from "@/lib/validacao-medidas";

const SEM_CACHE = { "Cache-Control": "no-store" };

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["COORDENADOR_DE_TURNO"]);
  if (!auth.ok) return respostaSemAcesso(auth.status);

  const id = parseIdPositivo((await context.params).id);
  if (!id) {
    return respostaCampos({ id: "O identificador da medida deve ser um número inteiro positivo." });
  }

  const lido = await lerCorpoJson(request);
  if (!lido || typeof lido !== "object" || Array.isArray(lido)) {
    return Response.json(
      { error: MENSAGEM_PEDIDO_INVALIDO },
      { status: 400, headers: SEM_CACHE },
    );
  }
  const corpo = lido as Record<string, unknown>;

  const extras = Object.keys(corpo).filter((chave) => chave !== "estado");
  if (extras.length > 0) {
    return respostaCampos(
      Object.fromEntries(
        extras.map((chave) => [chave, "Este campo não pode ser editado. Envie apenas «estado»."]),
      ),
    );
  }

  const novoEstado = corpo.estado;
  if (!ehEstadoMedida(novoEstado)) {
    return respostaCampos({ estado: validarEstadoMedida(novoEstado)! });
  }

  let client: PoolClient | undefined;
  try {
    client = await getPgPool().connect();
    await client.query("BEGIN");

    const actual = await client.query<{ id: number; estado: string }>(
      "SELECT id, estado FROM public.medida WHERE id = $1 FOR UPDATE",
      [id],
    );
    if (actual.rows.length === 0) {
      await client.query("ROLLBACK");
      return Response.json(
        { error: "Medida não encontrada." },
        { status: 404, headers: SEM_CACHE },
      );
    }

    const estadoActual = actual.rows[0].estado;
    if (!ehEstadoMedida(estadoActual) || !podeTransitarEstadoMedida(estadoActual, novoEstado)) {
      await client.query("ROLLBACK");
      return respostaCampos({
        estado: ehEstadoMedida(estadoActual)
          ? mensagemTransicaoInvalida(estadoActual, novoEstado)
          : "A medida tem um estado desconhecido na base de dados. Contacte o responsável técnico.",
      });
    }

    await client.query(
      "UPDATE public.medida SET estado = $1, actualizado_em = NOW() WHERE id = $2",
      [novoEstado, id],
    );

    const { rows } = await client.query<LinhaMedida>(`${SQL_SELECT_MEDIDAS} WHERE m.id = $1`, [id]);
    const medida = paraMedidaResumo(rows[0]);

    await client.query("COMMIT");
    return Response.json({ medida }, { headers: SEM_CACHE });
  } catch (erro) {
    await client?.query("ROLLBACK").catch(() => {});
    return respostaErroInterno(erro);
  } finally {
    client?.release();
  }
}