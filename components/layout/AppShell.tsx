"use client";

import {
  BookOpenCheck,
  ChartNoAxesCombined,
  ClipboardList,
  GraduationCap,
  LogOut,
  Menu,
  School,
  ShieldCheck,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, type ReactNode } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Avatar } from "@/components/ui/Avatar";
import { BadgePerfil, BadgeSoLeitura } from "@/components/ui/Badge";
import { useDialogo } from "@/components/ui/Modal";
import type { PerfilUtilizador } from "@/lib/auth";

type Item = { href: string; texto: string; icone: LucideIcon };

const ITENS_POR_PERFIL: Record<PerfilUtilizador, readonly Item[]> = {
  ADMINISTRADOR: [{ href: "/utilizadores", texto: "Utilizadores", icone: Users }],
  COORDENADOR_DE_TURNO: [
    { href: "/ocorrencias", texto: "Ocorrências", icone: ClipboardList },
    { href: "/medidas", texto: "Medidas", icone: ShieldCheck },
    { href: "/alunos", texto: "Alunos", icone: GraduationCap },
    { href: "/turmas", texto: "Turmas", icone: School },
    { href: "/relatorios", texto: "Relatórios", icone: ChartNoAxesCombined },
  ],
  DIRECCAO: [
    { href: "/ocorrencias", texto: "Ocorrências", icone: ClipboardList },
    { href: "/medidas", texto: "Medidas", icone: ShieldCheck },
    { href: "/alunos", texto: "Alunos", icone: GraduationCap },
    { href: "/relatorios", texto: "Relatórios", icone: ChartNoAxesCombined },
  ],
};

type UtilizadorShell = { nome: string; perfil: PerfilUtilizador };

function Marca() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-white/15 ring-1 ring-inset ring-white/20">
        <BookOpenCheck aria-hidden="true" className="size-5 text-white" />
      </div>
      <div className="min-w-0 leading-tight">
        <span className="block truncate text-base font-bold tracking-tight text-white">
          Caderneta Digital
        </span>
      </div>
    </div>
  );
}

function ListaNavegacao({
  itens,
  aoNavegar,
}: {
  itens: readonly Item[];
  aoNavegar?: () => void;
}) {
  const pathname = usePathname();
  return (
    <nav aria-label="Navegação principal">
      <ul className="flex flex-col gap-1">
        {itens.map(({ href, texto, icone: Icone }) => {
          const activo = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={aoNavegar}
                aria-current={activo ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-[10px] px-3 text-sm font-semibold transition-[background-color,color,box-shadow] duration-150 ${
                  activo
                    ? "bg-white text-marinho shadow-xs"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icone aria-hidden="true" className="size-4.5 shrink-0" />
                <span className="truncate">{texto}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function PainelUtilizador({
  utilizador,
  aTerminar,
  aoTerminar,
}: {
  utilizador: UtilizadorShell;
  aTerminar: boolean;
  aoTerminar: () => void;
}) {
  return (
    <div className="flex shrink-0 flex-col gap-3 border-t border-white/12 p-3.5">
      <div className="flex items-center gap-3">
        <Avatar nome={utilizador.nome} tamanho="md" variante="barra" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-white">{utilizador.nome}</p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            <BadgePerfil perfil={utilizador.perfil} naBarra />
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={aoTerminar}
        aria-disabled={aTerminar || undefined}
        aria-busy={aTerminar || undefined}
        className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-[10px] bg-white/10 px-3 text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-white/18 active:scale-[0.98]"
      >
        <LogOut aria-hidden="true" className="size-4" />
        {aTerminar ? "A terminar…" : "Terminar sessão"}
      </button>
    </div>
  );
}

function AvisoPermissao() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  if (searchParams.get("aviso") !== "sem-permissao") return null;
  return (
    <AlertBanner tipo="aviso" aoFechar={() => router.replace(pathname, { scroll: false })}>
      Não tem permissão para aceder a essa página.
    </AlertBanner>
  );
}

export function AppShell({
  utilizador,
  children,
}: {
  utilizador: UtilizadorShell;
  children: ReactNode;
}) {
  const [gavetaAberta, setGavetaAberta] = useState(false);
  const [aTerminar, setATerminar] = useState(false);
  const [erroSaida, setErroSaida] = useState<string | null>(null);

  const fecharGaveta = () => setGavetaAberta(false);
  const { ref, aoCancelar, aoFecharNativo } = useDialogo(gavetaAberta, fecharGaveta);

  const itens = ITENS_POR_PERFIL[utilizador.perfil];
  const somenteLeitura = utilizador.perfil === "DIRECCAO";

  async function terminarSessao() {
    if (aTerminar) return;
    setATerminar(true);
    setErroSaida(null);
    try {
      const resposta = await fetch("/api/auth/logout", { method: "POST" });
      if (!resposta.ok) throw new Error("logout falhou");
      window.location.replace("/login");
    } catch {
      setErroSaida("Não foi possível terminar a sessão. Tente novamente.");
      setATerminar(false);
      fecharGaveta();
    }
  }

  return (
    <div className="min-h-screen bg-fundo">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-[10px] focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-marinho focus:shadow-lg"
      >
        Saltar para o conteúdo
      </a>

      {/* Sidebar desktop inset com degradê institucional e altura fixa 100dvh */}
      <aside className="foco-barra sidebar-gradiente fixed inset-y-3 left-3 hidden h-[calc(100dvh-1.5rem)] w-64 flex-col overflow-hidden rounded-[20px] text-white shadow-[0_12px_32px_rgba(11,29,58,0.18)] lg:flex">
        <div className="shrink-0 px-4 pb-3 pt-5">
          <Marca />
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-2">
          <ListaNavegacao itens={itens} />
        </div>
        <PainelUtilizador utilizador={utilizador} aTerminar={aTerminar} aoTerminar={terminarSessao} />
      </aside>

      {/* Barra superior mobile/tablet (< 1024px) */}
      <header className="sticky top-0 z-30 lg:hidden">
        <div className="foco-barra sidebar-gradiente flex h-14 items-center justify-between gap-3 px-3 text-white shadow-sm">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setGavetaAberta(true)}
              aria-expanded={gavetaAberta}
              aria-controls="gaveta-navegacao"
              aria-label="Abrir menu de navegação"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] text-white transition-colors hover:bg-white/15"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
            <Marca />
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {somenteLeitura && <BadgeSoLeitura naBarra />}
            <Avatar nome={utilizador.nome} tamanho="sm" variante="barra" />
          </div>
        </div>
      </header>

      {/* Gaveta mobile */}
      <dialog
        ref={ref}
        id="gaveta-navegacao"
        aria-label="Menu de navegação"
        onCancel={aoCancelar}
        onClose={aoFecharNativo}
        onClick={(evento) => {
          if (evento.target === evento.currentTarget) fecharGaveta();
        }}
        className="foco-barra dialogo-gaveta sidebar-gradiente fixed m-0 h-dvh max-h-none w-4/5 max-w-72 p-0 text-white shadow-2xl backdrop:bg-[#0B1D3A]/45 backdrop:backdrop-blur-[4px] lg:hidden"
      >
        {gavetaAberta && (
          <div className="flex h-full flex-col">
            <div className="flex shrink-0 items-center justify-between gap-2 px-4 py-4">
              <Marca />
              <button
                type="button"
                onClick={fecharGaveta}
                aria-label="Fechar menu de navegação"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] text-white/85 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-3 py-2">
              <ListaNavegacao itens={itens} aoNavegar={fecharGaveta} />
            </div>
            <PainelUtilizador
              utilizador={utilizador}
              aTerminar={aTerminar}
              aoTerminar={terminarSessao}
            />
          </div>
        )}
      </dialog>

      <div className="lg:pl-[17.5rem]">
        <main
          id="conteudo"
          tabIndex={-1}
          className="animar-entrada mx-auto w-full max-w-6xl px-4 py-6 outline-none lg:px-7 lg:py-8"
        >
          <div className="mb-5 flex flex-col gap-3 empty:mb-0">
            <Suspense fallback={null}>
              <AvisoPermissao />
            </Suspense>
            {erroSaida && (
              <AlertBanner tipo="erro" aoFechar={() => setErroSaida(null)}>
                {erroSaida}
              </AlertBanner>
            )}
          </div>
          {somenteLeitura && (
            <div className="mb-3 hidden justify-end lg:flex">
              <BadgeSoLeitura />
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}