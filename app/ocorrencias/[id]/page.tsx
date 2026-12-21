import { notFound, redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { DetalheOcorrencia } from "@/components/ocorrencias/DetalheOcorrencia";
import { PAGINA_INICIAL } from "@/lib/acesso";
import { getSessionVerificada } from "@/lib/rbac";
import { parseIdPositivo } from "@/lib/validacao-turmas-alunos";

// E08 — Detalhe da ocorrência. Coordenador consulta e altera o estado; Direcção só consulta.
export const instant = false;
export default async function PaginaDetalheOcorrencia({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ criada?: string | string[] }>;
}) {
  const session = await getSessionVerificada();
  if (!session) redirect("/login?sessao=invalida");
  if (session.perfil === "ADMINISTRADOR") {
    redirect(`${PAGINA_INICIAL.ADMINISTRADOR}?aviso=sem-permissao`);
  }

  const { id } = await params;
  const ocorrenciaId = parseIdPositivo(id);
  if (ocorrenciaId === null) notFound();

  const { criada } = await searchParams;

  return (
    <AppShell utilizador={{ nome: session.nome, perfil: session.perfil }}>
      <DetalheOcorrencia
        ocorrenciaId={ocorrenciaId}
        somenteLeitura={session.perfil === "DIRECCAO"}
        criada={criada === "1"}
      />
    </AppShell>
  );
}