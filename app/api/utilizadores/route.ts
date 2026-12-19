import { hash } from "bcryptjs";
import { NextResponse } from "next/server";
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

export async function GET() {
  const auth = await requireRole(["ADMINISTRADOR"]);
  if (!auth.ok) return respostaSemAcesso(auth.status);

  const { rows } = await getPgPool().query(
    "SELECT id, nome, email, perfil, activo FROM public.utilizador ORDER BY nome",
  );
  return NextResponse.json({ utilizadores: rows });
}

export async function POST(request: Request) {
  const auth = await requireRole(["ADMINISTRADOR"]);
  if (!auth.ok) return respostaSemAcesso(auth.status);

  const corpo = await lerCorpoJson(request);
  if (!corpo) {
    return NextResponse.json({ error: MENSAGEM_PEDIDO_INVALIDO }, { status: 400 });
  }

  const nome = typeof corpo.nome === "string" ? corpo.nome.trim() : "";
  const email = typeof corpo.email === "string" ? normalizarEmail(corpo.email) : "";
  const perfil = corpo.perfil;
  const palavraPasse = typeof corpo.palavraPasse === "string" ? corpo.palavraPasse : "";

  const campos: Record<string, string> = {};
  const erroNome = validarNome(nome);
  if (erroNome) campos.nome = erroNome;
  const erroEmail = validarEmail(email);
  if (erroEmail) campos.email = erroEmail;
  const erroPerfil = validarPerfil(perfil);
  if (erroPerfil) campos.perfil = erroPerfil;
  const erroPalavraPasse =
    palavraPasse === "" ? "Indique a palavra-passe inicial." : validarPalavraPasse(palavraPasse);
  if (erroPalavraPasse) campos.palavraPasse = erroPalavraPasse;

  if (Object.keys(campos).length > 0) return respostaCampos(campos);

  const pool = getPgPool();
  const existente = await pool.query("SELECT 1 FROM public.utilizador WHERE email = $1", [email]);
  if (existente.rowCount) {
    return respostaCampos({ email: MENSAGEM_EMAIL_DUPLICADO }, 409);
  }

  const palavraPasseHash = await hash(palavraPasse, CUSTO_BCRYPT);

  try {
    const { rows } = await pool.query(
      `INSERT INTO public.utilizador (nome, email, palavra_passe_hash, perfil, activo, actualizado_em)
       VALUES ($1, $2, $3, $4, true, NOW())
       RETURNING id, nome, email, perfil, activo`,
      [nome, email, palavraPasseHash, perfil],
    );
    return NextResponse.json({ utilizador: rows[0] }, { status: 201 });
  } catch (e) {
    // Dois pedidos em simultâneo com o mesmo e-mail: a restrição UNIQUE da base de dados decide.
    if ((e as { code?: string }).code === CODIGO_UNICIDADE_PG) {
      return respostaCampos({ email: MENSAGEM_EMAIL_DUPLICADO }, 409);
    }
    throw e;
  }
}
