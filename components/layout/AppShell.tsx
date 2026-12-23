"use client";

import {
  BookOpenCheck,
  ChartNoAxesCombined,
  ClipboardList,
  Eye,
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
import { Badge, BadgePerfil } from "@/components/ui/Badge";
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
    <div className="flex items-center gap-2">
      <BookOpenCheck aria-hidden="true" className="size-6 shrink-0" />
      <span className="text-lg font-bold">Caderneta Digital</span>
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
                className={`flex min-h-12 items-center gap-3 rounded-md px-3 font-semibold ${
                  activo ? "bg-white text-marinho" : "text-white hover:bg-white/10"
                }`}
              >
                <Icone aria-hidden="true" className="size-5 shrink-0" />
                {texto}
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
    <div className="flex flex-col gap-3 border-t border-white/20 p-4">
      <p className="break-words font-semibold">{utilizador.nome}</p>
      <div className="flex flex-wrap gap-2">
        <BadgePerfil perfil={utilizador.perfil} />
        {utilizador.perfil === "DIRECCAO" && (
          <Badge tom="info" icone={Eye}>
            Modo só leitura
          </Badge>
        )}
      </div>
      <button
        type="button"
        onClick={aoTerminar}
        aria-disabled={aTerminar || undefined}
        aria-busy={aTerminar || undefined}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border-2 border-white px-4 font-semibold text-white hover:bg-white/10"
      >
        <LogOut aria-hidden="true" className="size-5" />
        {aTerminar ? "A terminar…" : "Terminar sessão"}
      </button>
    </div>
  );
}

// D13: o middleware redirecciona para a página inicial com ?aviso=sem-permissao.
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
      // replace (e não push): "voltar atrás" depois de sair não regressa à página interna (RN04).
      window.location.replace("/login");
    } catch {
      setErroSaida("Não foi possível terminar a sessão. Tente novamente.");
      setATerminar(false);
      fecharGaveta();
    }
  }

  return (
    <div className="min-h-screen">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-marinho focus:underline"
      >
        Saltar para o conteúdo
      </a>

      <aside className="foco-barra fixed inset-y-0 left-0 hidden w-64 flex-col bg-marinho text-white lg:flex">
        <div className="p-4">
          <Marca />
        </div>
        <div className="flex-1 overflow-y-auto px-3">
          <ListaNavegacao itens={itens} />
        </div>
        <PainelUtilizador utilizador={utilizador} aTerminar={aTerminar} aoTerminar={terminarSessao} />
      </aside>

      <header className="sticky top-0 z-30 lg:hidden">
        <div className="foco-barra flex h-14 items-center justify-between bg-marinho px-4 text-white">
          <Marca />
          <button
            type="button"
            onClick={() => setGavetaAberta(true)}
            aria-expanded={gavetaAberta}
            aria-controls="gaveta-navegacao"
            className="inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-white px-3 font-semibold"
          >
            <Menu aria-hidden="true" className="size-5" />
            Menu
          </button>
        </div>
        {somenteLeitura && (
          <div className="border-b border-gray-300 bg-white px-4 py-2">
            <Badge tom="info" icone={Eye}>
              Modo só leitura
            </Badge>
          </div>
        )}
      </header>

      <dialog
        ref={ref}
        id="gaveta-navegacao"
        aria-label="Menu de navegação"
        onCancel={aoCancelar}
        onClose={aoFecharNativo}
        onClick={(evento) => {
          if (evento.target === evento.currentTarget) fecharGaveta();
        }}
        className="foco-barra m-0 h-full max-h-none w-4/5 max-w-sm bg-marinho p-0 text-white backdrop:bg-black/50 lg:hidden"
      >
        {gavetaAberta && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-2 p-4">
              <Marca />
              <button
                type="button"
                onClick={fecharGaveta}
                className="inline-flex min-h-11 items-center gap-1 rounded-md px-2 font-semibold underline"
              >
                <X aria-hidden="true" className="size-5" />
                Fechar
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-3">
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

      <div className="lg:pl-64">
        <main
          id="conteudo"
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl px-4 py-6 outline-none lg:px-6 lg:py-8"
        >
          <div className="mb-6 flex flex-col gap-3 empty:mb-0">
            <Suspense fallback={null}>
              <AvisoPermissao />
            </Suspense>
            {erroSaida && (
              <AlertBanner tipo="erro" aoFechar={() => setErroSaida(null)}>
                {erroSaida}
              </AlertBanner>
            )}
            {somenteLeitura && (
              <AlertBanner tipo="info">
                Modo só leitura: pode consultar a informação, mas não pode criar nem alterar registos.
              </AlertBanner>
            )}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}