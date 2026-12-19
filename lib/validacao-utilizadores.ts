// Validações partilhadas pelas rotas de utilizadores (RN03, RN07, D09).
// Cada função devolve a mensagem de erro em português, ou null se o valor é válido.
import { NextResponse } from "next/server";
import type { PerfilUtilizador } from "@/lib/auth";

export const PERFIS_VALIDOS: readonly PerfilUtilizador[] = [
  "ADMINISTRADOR",
  "COORDENADOR_DE_TURNO",
  "DIRECCAO",
];

export const MENSAGEM_EMAIL_DUPLICADO = "Este e-mail já está registado. Use outro e-mail.";
export const MENSAGEM_PEDIDO_INVALIDO = "O pedido não tem um corpo válido.";

const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizarEmail(valor: string): string {
  return valor.trim().toLowerCase();
}

export function validarNome(nome: string): string | null {
  return nome.trim() === "" ? "Indique o nome." : null;
}

export function validarEmail(email: string): string | null {
  if (email === "") return "Indique o e-mail.";
  if (!FORMATO_EMAIL.test(email)) {
    return "O e-mail não tem um formato válido. Exemplo: nome@escola.ao.";
  }
  return null;
}

export function validarPalavraPasse(palavraPasse: string): string | null {
  const temTamanho = palavraPasse.length >= 8;
  const temLetra = /\p{L}/u.test(palavraPasse);
  const temNumero = /\d/.test(palavraPasse);
  if (temTamanho && temLetra && temNumero) return null;
  return "A palavra-passe tem de ter pelo menos 8 caracteres, com letras e números.";
}

export function validarPerfil(perfil: unknown): string | null {
  const valido = PERFIS_VALIDOS.includes(perfil as PerfilUtilizador);
  return valido ? null : "Escolha o perfil: Administrador, Coordenador de Turno ou Direcção.";
}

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