import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { ListaMedidas } from "@/components/medidas/ListaMedidas";
import { PAGINA_INICIAL } from "@/lib/acesso";
import { getSessionVerificada } from "@/lib/rbac";

// E09 — Listagem de medidas. Coordenador actualiza o estado; Direcção só consulta.
// A guarda repete-se em cada página porque os layouts não voltam a correr em navegação interna.
export const instant = false;
export default async function PaginaMedidas() {
  const session = await getSessionVerificada();
  if (!session) redirect("/login?sessao=invalida");
  if (session.perfil === "ADMINISTRADOR") {
    redirect(`${PAGINA_INICIAL.ADMINISTRADOR}?aviso=sem-permissao`);
  }

  return (
    <AppShell utilizador={{ nome: session.nome, perfil: session.perfil }}>
      <ListaMedidas podeEditar={session.perfil === "COORDENADOR_DE_TURNO"} />
    </AppShell>
  );
}