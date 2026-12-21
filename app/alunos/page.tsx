import { redirect } from "next/navigation";
import { GestaoAlunos } from "@/components/alunos/GestaoAlunos";
import { AppShell } from "@/components/layout/AppShell";
import { PAGINA_INICIAL } from "@/lib/acesso";
import { getSessionVerificada } from "@/lib/rbac";

// E04 — Alunos (Coordenador gere; Direcção só consulta). A guarda repete-se em cada
// página porque os layouts não voltam a correr em navegação interna (RN05).
export const instant = false;
export default async function PaginaAlunos() {
  const session = await getSessionVerificada();
  if (!session) redirect("/login?sessao=invalida");
  if (session.perfil === "ADMINISTRADOR") {
    redirect(`${PAGINA_INICIAL.ADMINISTRADOR}?aviso=sem-permissao`);
  }

  return (
    <AppShell utilizador={{ nome: session.nome, perfil: session.perfil }}>
      <GestaoAlunos somenteLeitura={session.perfil === "DIRECCAO"} />
    </AppShell>
  );
}