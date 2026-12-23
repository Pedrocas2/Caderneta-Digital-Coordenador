import { notFound, redirect } from "next/navigation";
import { HistoricoAluno } from "@/components/alunos/HistoricoAluno";
import { AppShell } from "@/components/layout/AppShell";
import { PAGINA_INICIAL } from "@/lib/acesso";
import { getSessionVerificada } from "@/lib/rbac";
import { parseIdPositivo } from "@/lib/validacao-turmas-alunos";

export const instant = false;

export default async function PaginaHistoricoAluno({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSessionVerificada();
  if (!session) redirect("/login?sessao=invalida");
  if (session.perfil === "ADMINISTRADOR") {
    redirect(`${PAGINA_INICIAL.ADMINISTRADOR}?aviso=sem-permissao`);
  }

  const { id } = await params;
  const alunoId = parseIdPositivo(id);
  if (alunoId === null) notFound();

  return (
    <AppShell utilizador={{ nome: session.nome, perfil: session.perfil }}>
      <HistoricoAluno alunoId={alunoId} />
    </AppShell>
  );
}