import { ClipboardList } from "lucide-react";
import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { PAGINA_INICIAL } from "@/lib/acesso";
import { getSessionVerificada } from "@/lib/rbac";

// Página inicial temporária da Sprint 2 para Coordenador e Direcção. A listagem e o
// registo de ocorrências (E05, E06) entram na Sprint 4 e substituem este conteúdo.
export const instant = false;
export default async function PaginaOcorrencias() {
  const session = await getSessionVerificada();
  if (!session) redirect("/login?sessao=invalida");
  if (session.perfil === "ADMINISTRADOR") {
    redirect(`${PAGINA_INICIAL.ADMINISTRADOR}?aviso=sem-permissao`);
  }

  return (
    <AppShell utilizador={{ nome: session.nome, perfil: session.perfil }}>
      <h1 className="text-2xl font-bold text-gray-800 lg:text-[28px] lg:leading-9">Ocorrências</h1>
      <section className="mt-6 flex flex-col items-center gap-3 rounded-lg border border-gray-300 bg-white p-6 text-center sm:p-8">
        <ClipboardList aria-hidden="true" className="size-10 text-marinho" />
        <h2 className="text-lg font-semibold">A listagem de ocorrências chega na Sprint 4</h2>
        <p className="max-w-prose text-gray-600">
          A consulta, os filtros e o registo de ocorrências escolares serão entregues na Sprint 4.
          Até lá, pode usar o menu para navegar pela aplicação.
        </p>
      </section>
    </AppShell>
  );
}