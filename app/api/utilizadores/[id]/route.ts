import { hash } from "bcryptjs";
import { NextResponse } from "next/server";
import type { PerfilUtilizador } from "@/lib/auth";
import { getPgPool } from "@/lib/pg";
import { requireRole, respostaSemAcesso } from "@/lib/rbac";
import {
  MENSAGEM_EMAIL_DUPLICADO,
  MENSAGEM_PEDIDO_INVALIDO,
  lerCorpoJson,
  normalizarEmail,
  respostaCampos,
  validarEmail,
  validarNome,
  validarPalavraPasse,
  validarPerfil,
} from "@/lib/validacao-utilizadores";

const CUSTO_BCRYPT = 10;
const CODIGO_UNICIDADE_PG = "23505";

type UtilizadorActual = {
  id: number;
  nome: string;
  email: string;
  perfil: PerfilUtilizador;
  activo: boolean;
};

export async function PATCH(request: Request, contexto: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["ADMINISTRADOR"]);
  if (!auth.ok) return respostaSemAcesso(auth.status);

  const { id: idTexto } = await contexto.params;
  const id = Number(idTexto);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "Utilizador não encontrado." }, { status: 404 });
  }

  const corpo = await lerCorpoJson(request);
  if (!corpo) {
    return NextResponse.json({ error: MENSAGEM_PEDIDO_INVALIDO }, { status: 400 });
  }

  const pool = getPgPool();
  const { rows } = await pool.query<UtilizadorActual>(
    "SELECT id, nome, email, perfil, activo FROM public.utilizador WHERE id = $1",
    [id],
  );
  const alvo = rows[0];
  if (!alvo) {
    return NextResponse.json({ error: "Utilizador não encontrado." }, { status: 404 });
  }

  const propriaConta = auth.session.userId === id;
  const campos: Record<string, string> = {};
  const colunas: string[] = [];
  const valores: unknown[] = [];
  const definir = (coluna: string, valor: unknown) => {
    valores.push(valor);
    colunas.push(`${coluna} = $${valores.length}`);
  };

  if (corpo.nome !== undefined) {
    const nome = typeof corpo.nome === "string" ? corpo.nome.trim() : "";
    const erro = validarNome(nome);
    if (erro) campos.nome = erro;
    else definir("nome", nome);
  }

  if (corpo.email !== undefined) {
    const email = typeof corpo.email === "string" ? normalizarEmail(corpo.email) : "";
    const erro = validarEmail(email);
    if (erro) {
      campos.email = erro;
    } else {
      const duplicado = await pool.query(
        "SELECT 1 FROM public.utilizador WHERE email = $1 AND id <> $2",
        [email, id],
      );
      if (duplicado.rowCount) {
        return respostaCampos({ email: MENSAGEM_EMAIL_DUPLICADO }, 409);
      }
      definir("email", email);
    }
  }

  if (corpo.perfil !== undefined) {
    const erro = validarPerfil(corpo.perfil);
    if (erro) {
      campos.perfil = erro;
    } else if (propriaConta && corpo.perfil !== alvo.perfil) {
      // RN09/D17: só bloqueia se o perfil realmente muda; guardar o próprio nome com o mesmo perfil é permitido.
      return respostaCampos({ perfil: "Não pode alterar o seu próprio perfil." }, 409);
    } else {
      definir("perfil", corpo.perfil);
    }
  }

  if (corpo.activo !== undefined) {
    if (typeof corpo.activo !== "boolean") {
      campos.activo = "Indique se a conta fica activa ou inactiva.";
    } else if (propriaConta && corpo.activo === false) {
      return respostaCampos({ activo: "Não pode desactivar a sua própria conta." }, 409);
    } else {
      definir("activo", corpo.activo);
    }
  }

  // Palavra-passe vazia significa "não redefinir" (o modal de edição envia o campo em branco).
  if (corpo.palavraPasse !== undefined && corpo.palavraPasse !== "") {
    const palavraPasse = typeof corpo.palavraPasse === "string" ? corpo.palavraPasse : "";
    const erro = validarPalavraPasse(palavraPasse);
    if (erro) campos.palavraPasse = erro;
    else definir("palavra_passe_hash", await hash(palavraPasse, CUSTO_BCRYPT));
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
    const resultado = await pool.query(
      `UPDATE public.utilizador
          SET ${colunas.join(", ")}, actualizado_em = NOW()
        WHERE id = $${valores.length}
        RETURNING id, nome, email, perfil, activo`,
      valores,
    );
    return NextResponse.json({ utilizador: resultado.rows[0] });
  } catch (e) {
    if ((e as { code?: string }).code === CODIGO_UNICIDADE_PG) {
      return respostaCampos({ email: MENSAGEM_EMAIL_DUPLICADO }, 409);
    }
    throw e;
  }
}
