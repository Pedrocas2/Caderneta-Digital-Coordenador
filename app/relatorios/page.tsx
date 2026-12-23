import { redirect } from "next/navigation";
import { RelatorioOcorrenciasTurma } from "@/components/relatorios/RelatorioOcorrenciasTurma";
import { AppShell } from "@/components/layout/AppShell";
import { PAGINA_INICIAL } from "@/lib/acesso";
import { getSessionVerificada } from "@/lib/rbac";

export const instant = false;

export default async function PaginaRelatorios() {
  const session = await getSessionVerificada();

  if (!session) {
    redirect("/login?sessao=invalida");
  }

  if (session.perfil === "ADMINISTRADOR") {
    redirect(`${PAGINA_INICIAL.ADMINISTRADOR}?aviso=sem-permissao`);
  }

  return (
    <AppShell utilizador={{ nome: session.nome, perfil: session.perfil }}>
      <RelatorioOcorrenciasTurma />
    </AppShell>
  );
}
