import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { GestaoTurmas } from "@/components/turmas/GestaoTurmas";
import { PAGINA_INICIAL } from "@/lib/acesso";
import { getSessionVerificada } from "@/lib/rbac";

// E03 — Turmas (só Coordenador de Turno). A guarda repete-se em cada página porque os
// layouts não voltam a correr em navegação interna; o servidor valida sempre (RN05).
export const instant = false;
export default async function PaginaTurmas() {
  const session = await getSessionVerificada();
  if (!session) redirect("/login?sessao=invalida");
  if (session.perfil !== "COORDENADOR_DE_TURNO") {
    redirect(`${PAGINA_INICIAL[session.perfil]}?aviso=sem-permissao`);
  }

  return (
    <AppShell utilizador={{ nome: session.nome, perfil: session.perfil }}>
      <GestaoTurmas />
    </AppShell>
  );
}