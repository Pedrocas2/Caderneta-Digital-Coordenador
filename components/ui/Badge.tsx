import {
  CircleCheck,
  CircleDot,
  CircleMinus,
  CirclePlay,
  ClipboardList,
  Clock,
  Eye,
  ShieldCheck,
  Sun,
  Sunset,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import type { PerfilUtilizador } from "@/lib/auth";

const TONS = {
  administrador: "bg-neutro-fundo text-neutro ring-slate-300/80",
  coordenador: "bg-info-fundo text-info ring-blue-200/80",
  direccao: "bg-roxo-fundo text-roxo ring-purple-200/80",
  sucesso: "bg-sucesso-fundo text-sucesso ring-emerald-200/80",
  aviso: "bg-aviso-fundo text-aviso ring-amber-200/80",
  info: "bg-info-fundo text-info ring-blue-200/80",
  neutro: "bg-neutro-fundo text-neutro ring-slate-200/90",
  perigo: "bg-erro-fundo text-erro ring-red-200/80",
  barra: "bg-white/15 text-white ring-white/20",
} as const;

export type TomBadge = keyof typeof TONS;

export function Badge({
  tom,
  icone: Icone,
  title,
  className = "",
  children,
}: {
  tom: TomBadge;
  icone?: LucideIcon;
  title?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      title={title}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${TONS[tom]} ${className}`}
    >
      {Icone && <Icone aria-hidden="true" className="size-3.5 shrink-0" />}
      {children}
    </span>
  );
}

type DadosBadge = { texto: string; tom: TomBadge; icone: LucideIcon };

const PERFIS: Record<PerfilUtilizador, DadosBadge> = {
  ADMINISTRADOR: { texto: "Gestor Académico", tom: "administrador", icone: ShieldCheck },
  COORDENADOR_DE_TURNO: { texto: "Coordenador de Turno", tom: "coordenador", icone: ClipboardList },
  DIRECCAO: { texto: "Direcção", tom: "direccao", icone: Eye },
};

export function BadgePerfil({
  perfil,
  naBarra = false,
}: {
  perfil: PerfilUtilizador;
  naBarra?: boolean;
}) {
  const dados = PERFIS[perfil];
  return (
    <Badge tom={naBarra ? "barra" : dados.tom} icone={dados.icone}>
      {dados.texto}
    </Badge>
  );
}

export function BadgeSoLeitura({ naBarra = false }: { naBarra?: boolean }) {
  return (
    <Badge
      tom={naBarra ? "barra" : "info"}
      icone={Eye}
      title="Pode consultar a informação, mas não pode criar nem alterar registos."
    >
      Só leitura
    </Badge>
  );
}

export function BadgeTurno({ turno }: { turno: string }) {
  const manha = turno.toLowerCase().includes("manh");
  return (
    <Badge tom={manha ? "info" : "aviso"} icone={manha ? Sun : Sunset}>
      {turno}
    </Badge>
  );
}

// "Activo/Inactivo" para contas e alunos; com feminino, "Activa/Inactiva" para turmas.
export function BadgeActivo({ activo, feminino = false }: { activo: boolean; feminino?: boolean }) {
  const final = feminino ? "a" : "o";
  return activo ? (
    <Badge tom="sucesso" icone={CircleCheck}>
      {`Activ${final}`}
    </Badge>
  ) : (
    <Badge tom="neutro" icone={CircleMinus}>
      {`Inactiv${final}`}
    </Badge>
  );
}

export type EstadoOcorrenciaBadge = "ABERTA" | "EM_ACOMPANHAMENTO" | "RESOLVIDA";

const ESTADOS_OCORRENCIA: Record<EstadoOcorrenciaBadge, DadosBadge> = {
  ABERTA: { texto: "Aberta", tom: "aviso", icone: CircleDot },
  EM_ACOMPANHAMENTO: { texto: "Em acompanhamento", tom: "info", icone: Eye },
  RESOLVIDA: { texto: "Resolvida", tom: "sucesso", icone: CircleCheck },
};

export function BadgeEstadoOcorrencia({ estado }: { estado: EstadoOcorrenciaBadge }) {
  const dados = ESTADOS_OCORRENCIA[estado];
  return (
    <Badge tom={dados.tom} icone={dados.icone}>
      {dados.texto}
    </Badge>
  );
}

export type EstadoMedidaBadge = "PENDENTE" | "EM_CUMPRIMENTO" | "CUMPRIDA";

const ESTADOS_MEDIDA: Record<EstadoMedidaBadge, DadosBadge> = {
  PENDENTE: { texto: "Pendente", tom: "aviso", icone: Clock },
  EM_CUMPRIMENTO: { texto: "Em cumprimento", tom: "info", icone: CirclePlay },
  CUMPRIDA: { texto: "Cumprida", tom: "sucesso", icone: CircleCheck },
};

export function BadgeEstadoMedida({ estado }: { estado: EstadoMedidaBadge }) {
  const dados = ESTADOS_MEDIDA[estado];
  return (
    <Badge tom={dados.tom} icone={dados.icone}>
      {dados.texto}
    </Badge>
  );
}