import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { GestaoUtilizadores } from "@/components/utilizadores/GestaoUtilizadores";
import { PAGINA_INICIAL } from "@/lib/acesso";
import { getSessionVerificada } from "@/lib/rbac";

// E02 — Utilizadores (só Administrador). A guarda repete-se em cada página porque os
// layouts não voltam a correr em navegação interna; o servidor valida sempre (RN05).
export const instant = false;
export default async function PaginaUtilizadores() {
  const session = await getSessionVerificada();
  if (!session) redirect("/login?sessao=invalida");
  if (session.perfil !== "ADMINISTRADOR") {
    redirect(`${PAGINA_INICIAL[session.perfil]}?aviso=sem-permissao`);
  }

  return (
    <AppShell utilizador={{ nome: session.nome, perfil: session.perfil }}>
      <GestaoUtilizadores utilizadorActualId={session.userId} />
    </AppShell>
  );
}