// Parte do servidor das validações de utilizadores. As regras de formato vivem em
// validacao-campos.ts (partilhadas com o cliente) e são reexportadas aqui, por isso
// as rotas continuam a importar tudo deste ficheiro.
import { NextResponse } from "next/server";

export {
  PERFIS_VALIDOS,
  normalizarEmail,
  validarEmail,
  validarNome,
  validarPalavraPasse,
  validarPerfil,
} from "@/lib/validacao-campos";

export const MENSAGEM_EMAIL_DUPLICADO = "Este e-mail já está registado. Use outro e-mail.";
export const MENSAGEM_PEDIDO_INVALIDO = "O pedido não tem um corpo válido.";

export async function lerCorpoJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const corpo: unknown = await request.json();
    if (corpo === null || typeof corpo !== "object" || Array.isArray(corpo)) return null;
    return corpo as Record<string, unknown>;
  } catch {
    return null;
  }
}

// Resposta única de erro: "error" traz a primeira mensagem e "fields" liga cada mensagem ao seu campo.
export function respostaCampos(campos: Record<string, string>, estado = 400): NextResponse {
  const primeira = Object.values(campos)[0] ?? MENSAGEM_PEDIDO_INVALIDO;
  return NextResponse.json({ error: primeira, fields: campos }, { status: estado });
}