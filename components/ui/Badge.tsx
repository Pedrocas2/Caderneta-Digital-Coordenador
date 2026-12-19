import {
  CircleCheck,
  CircleDot,
  CircleMinus,
  CirclePlay,
  ClipboardList,
  Clock,
  Eye,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import type { PerfilUtilizador } from "@/lib/auth";

// Cores do Design Guide 3.2. Todo o badge leva texto + ícone + cor (RNF04).
const TONS = {
  administrador: "bg-slate-200 text-slate-800",
  coordenador: "bg-info-fundo text-info",
  direccao: "bg-violet-100 text-violet-800",
  sucesso: "bg-sucesso-fundo text-sucesso",
  aviso: "bg-aviso-fundo text-aviso",
  info: "bg-info-fundo text-info",
  neutro: "bg-gray-200 text-gray-700",
} as const;

export type TomBadge = keyof typeof TONS;

export function Badge({
  tom,
  icone: Icone,
  children,
}: {
  tom: TomBadge;
  icone: LucideIcon;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-sm font-semibold ring-1 ring-inset ring-current/20 ${TONS[tom]}`}
    >
      <Icone aria-hidden="true" className="size-4 shrink-0" />
      {children}
    </span>
  );
}

type DadosBadge = { texto: string; tom: TomBadge; icone: LucideIcon };

const PERFIS: Record<PerfilUtilizador, DadosBadge> = {
  ADMINISTRADOR: { texto: "Administrador", tom: "administrador", icone: ShieldCheck },
  COORDENADOR_DE_TURNO: { texto: "Coordenador de Turno", tom: "coordenador", icone: ClipboardList },
  DIRECCAO: { texto: "Direcção", tom: "direccao", icone: Eye },
};

export function BadgePerfil({ perfil }: { perfil: PerfilUtilizador }) {
  const dados = PERFIS[perfil];
  return (
    <Badge tom={dados.tom} icone={dados.icone}>
      {dados.texto}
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