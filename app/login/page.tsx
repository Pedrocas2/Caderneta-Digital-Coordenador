import { BookOpenCheck, ShieldCheck } from "lucide-react";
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
    <main className="flex min-h-dvh items-center justify-center bg-fundo px-4 py-6 sm:p-8">
      <div className="animar-entrada grid w-full max-w-[920px] overflow-hidden rounded-[24px] border border-borda bg-white shadow-[var(--shadow-modal)] md:grid-cols-12">
        {/* Painel visual institucional (usa public/login-bg.jpg quando existir, com fallback no degradê) */}
        <section
          aria-label="Apresentação institucional"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(11, 29, 58, 0.72) 0%, rgba(20, 46, 92, 0.80) 56%, rgba(35, 31, 84, 0.90) 100%), url('/login-bg.jpg'), linear-gradient(180deg, #0b1d3a 0%, #142e5c 58%, #231f54 100%)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          className="relative flex min-h-[184px] flex-col justify-between overflow-hidden p-6 text-white md:col-span-5 md:min-h-[540px] md:p-9"
        >
          {/* Detalhe geométrico subtil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-14 size-48 rounded-full bg-white/8 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-16 size-56 rounded-full bg-blue-400/15 blur-3xl"
          />

          <div className="relative z-10 flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-white/15 ring-1 ring-inset ring-white/25 backdrop-blur-xs">
              <BookOpenCheck aria-hidden="true" className="size-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">Caderneta Digital</span>
          </div>

          <div className="relative z-10 mt-6 space-y-2.5 md:mt-0">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-xs font-medium text-white/90 ring-1 ring-inset ring-white/20">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              Acesso institucional restrito
            </p>
            <h2 className="text-xl font-bold leading-snug tracking-tight md:text-2xl">
              Acompanhamento académico claro e centralizado.
            </h2>
            <p className="hidden text-sm leading-relaxed text-white/80 md:block">
              Registo de ocorrências, aplicação de medidas e consulta do histórico escolar com
              controlo de acesso por perfil.
            </p>
          </div>
        </section>

        {/* Painel do formulário */}
        <section className="flex flex-col justify-center bg-white p-6 sm:p-10 md:col-span-7">
          <div className="mx-auto w-full max-w-[380px]">
            <div className="mb-6 space-y-1.5">
              <h1 className="text-2xl font-bold tracking-tight text-texto sm:text-[28px] sm:leading-9">
                Iniciar sessão
              </h1>
              <p className="text-sm text-texto-secundario">
                Introduza as suas credenciais para aceder à plataforma.
              </p>
            </div>

            <FormularioLogin sessaoInvalida={sessao === "invalida"} />

            <p className="mt-6 border-t border-borda pt-4 text-center text-xs text-texto-suave">
              Problemas no acesso? Contacte a administração.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}