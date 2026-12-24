// Validações puras, sem dependências do servidor: usadas no cliente (antes de enviar,
// RN32) e no servidor (rotas de utilizadores). Cada função devolve a mensagem de erro
// em português, ou null se o valor é válido.
import type { PerfilUtilizador } from "@/lib/auth";

export const PERFIS_VALIDOS: readonly PerfilUtilizador[] = [
  "ADMINISTRADOR",
  "COORDENADOR_DE_TURNO",
  "DIRECCAO",
];

const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORMATO_NOME = /^[\p{L}\s'-]+$/u;

export function normalizarEmail(valor: string): string {
  return valor.trim().toLowerCase();
}

export function validarNome(nome: string): string | null {
  const limpo = nome.trim();
  if (limpo === "") return "Indique o nome.";
  if (limpo.length < 3 || limpo.length > 100) {
    return "O nome deve ter entre 3 e 100 caracteres.";
  }
  if (!FORMATO_NOME.test(limpo) || !/\p{L}/u.test(limpo)) {
    return "O nome só pode conter letras, espaços, hífen ou apóstrofo.";
  }
  return null;
}

export function validarEmail(email: string): string | null {
  if (email === "") return "Indique o e-mail.";
  if (email.length > 120 || !FORMATO_EMAIL.test(email)) {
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
  return valido ? null : "Escolha o perfil: Gestor Académico, Coordenador de Turno ou Direcção.";
}