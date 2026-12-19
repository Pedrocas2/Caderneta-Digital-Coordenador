import { redirect } from "next/navigation";
import { PAGINA_INICIAL } from "@/lib/acesso";
import { getSession } from "@/lib/auth";
import { getSessionVerificada } from "@/lib/rbac";
export const instant = false;

export default async function PaginaRaiz() {
  const session = await getSessionVerificada();
  if (session) redirect(PAGINA_INICIAL[session.perfil]);

  // Token válido mas conta inactiva ou inexistente: o aviso evita o ciclo de redireccionamento.
  const tokenValido = await getSession();
  redirect(tokenValido ? "/login?sessao=invalida" : "/login");
}
