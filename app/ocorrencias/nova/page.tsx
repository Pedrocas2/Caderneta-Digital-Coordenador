import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { FormularioOcorrencia } from "@/components/ocorrencias/FormularioOcorrencia";
import { PAGINA_INICIAL } from "@/lib/acesso";
import { getSessionVerificada } from "@/lib/rbac";

// E06 — Nova ocorrência (só Coordenador de Turno).
export const instant = false;
export default async function PaginaNovaOcorrencia() {
  const session = await getSessionVerificada();
  if (!session) redirect("/login?sessao=invalida");
  if (session.perfil !== "COORDENADOR_DE_TURNO") {
    redirect(`${PAGINA_INICIAL[session.perfil]}?aviso=sem-permissao`);
  }

  return (
    <AppShell utilizador={{ nome: session.nome, perfil: session.perfil }}>
      <div className="flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-gray-800 lg:text-[28px] lg:leading-9">
          Nova ocorrência
        </h1>
        <FormularioOcorrencia />
      </div>
    </AppShell>
  );
}