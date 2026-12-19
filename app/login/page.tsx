import { BookOpenCheck } from "lucide-react";
import { FormularioLogin } from "@/components/auth/FormularioLogin";

// E01 — Login. Sem barra lateral. Quem já tem sessão válida é redireccionado pelo
// middleware; "?sessao=invalida" mostra o formulário com um aviso (conta inactiva).
export const instant = false;
export default async function PaginaLogin({
  searchParams,
}: {
  searchParams: Promise<{ sessao?: string | string[] }>;
}) {
  const { sessao } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="w-full max-w-[400px] rounded-lg border border-gray-300 bg-white p-4 sm:p-6">
        <div className="mb-4 flex items-center gap-2 text-marinho">
          <BookOpenCheck aria-hidden="true" className="size-6 shrink-0" />
          <span className="text-lg font-bold">Caderneta Digital</span>
        </div>
        <h1 className="mb-6 text-2xl font-bold text-gray-800 lg:text-[28px] lg:leading-9">
          Iniciar sessão
        </h1>
        <FormularioLogin sessaoInvalida={sessao === "invalida"} />
      </div>
    </main>
  );
}