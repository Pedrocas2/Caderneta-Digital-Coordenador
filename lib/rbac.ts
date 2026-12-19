// Autorização no servidor (RN05, RNF11). Estas funções NÃO lançam excepções:
// devolvem um objecto com ok, status e session, para o handler decidir a resposta.
import { NextResponse } from "next/server";
import { getSession, type PerfilUtilizador, type SessionPayload } from "@/lib/auth";
import { getPgPool } from "@/lib/pg";

export type ResultadoAuth =
  | { ok: false; status: 401; session: null }
  | { ok: true; session: SessionPayload };

export type ResultadoRole =
  | { ok: false; status: 401; session: null }
  | { ok: false; status: 403; session: SessionPayload }
  | { ok: true; session: SessionPayload };

type LinhaUtilizador = {
  nome: string;
  email: string;
  perfil: PerfilUtilizador;
  activo: boolean;
};

// O token assinado só prova quem é o utilizador. Aqui confirma-se na base de dados
// que a conta continua activa e lê-se o perfil actual (RN02): uma conta desactivada
// ou com perfil alterado perde/ajusta o acesso logo no pedido seguinte.
// O middleware não usa esta função (não consulta a base de dados).
export async function getSessionVerificada(): Promise<SessionPayload | null> {
  const session = await getSession();
  if (!session) return null;

  const { rows } = await getPgPool().query<LinhaUtilizador>(
    "SELECT nome, email, perfil, activo FROM public.utilizador WHERE id = $1",
    [session.userId],
  );
  const utilizador = rows[0];
  if (!utilizador || !utilizador.activo) return null;

  return {
    ...session,
    nome: utilizador.nome,
    email: utilizador.email,
    perfil: utilizador.perfil,
  };
}

export async function requireAuth(): Promise<ResultadoAuth> {
  const session = await getSessionVerificada();
  if (!session) return { ok: false, status: 401, session: null };
  return { ok: true, session };
}

export async function requireRole(allowed: readonly PerfilUtilizador[]): Promise<ResultadoRole> {
  const auth = await requireAuth();
  if (!auth.ok) return auth;
  if (!allowed.includes(auth.session.perfil)) {
    return { ok: false, status: 403, session: auth.session };
  }
  return auth;
}

export function respostaSemAcesso(status: 401 | 403): NextResponse {
  const error =
    status === 401
      ? "Sessão inválida ou expirada. Inicie sessão novamente."
      : "Não tem permissão para realizar esta acção.";
  return NextResponse.json({ error }, { status });
}