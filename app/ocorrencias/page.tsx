import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { ListaOcorrencias } from "@/components/ocorrencias/ListaOcorrencias";
import { PAGINA_INICIAL } from "@/lib/acesso";
import { getSessionVerificada } from "@/lib/rbac";

// E05 — Listagem de ocorrências. Coordenador regista e consulta; Direcção só consulta.
// A guarda repete-se em cada página porque os layouts não voltam a correr em navegação interna.
export const instant = false;
export default async function PaginaOcorrencias() {
  const session = await getSessionVerificada();
  if (!session) redirect("/login?sessao=invalida");
  if (session.perfil === "ADMINISTRADOR") {
    redirect(`${PAGINA_INICIAL.ADMINISTRADOR}?aviso=sem-permissao`);
  }

  return (
    <AppShell utilizador={{ nome: session.nome, perfil: session.perfil }}>
      <ListaOcorrencias somenteLeitura={session.perfil === "DIRECCAO"} />
    </AppShell>
  );
}