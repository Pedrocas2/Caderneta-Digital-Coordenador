import { getSession, type PerfilUtilizador } from "@/lib/auth";

export async function requireAuth() {
  const session = await getSession();
  if (!session) {
    return { ok: false as const, status: 401 as const, session: null };
  }
  return { ok: true as const, session };
}

export async function requireRole(allowed: PerfilUtilizador[]) {
  const auth = await requireAuth();
  if (!auth.ok) return auth;

  if (!allowed.includes(auth.session.perfil)) {
    return { ok: false as const, status: 403 as const, session: auth.session };
  }

  return auth;
}
