import { LoaderCircle } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

type Variante = "primario" | "secundario" | "perigo";

const VARIANTES: Record<Variante, string> = {
  primario: "border-marinho bg-marinho text-white hover:border-marinho-escuro hover:bg-marinho-escuro",
  secundario: "border-marinho bg-white text-marinho hover:bg-secundario-hover",
  perigo: "border-erro bg-erro text-white hover:border-erro-escuro hover:bg-erro-escuro",
};

const DESACTIVADO = "cursor-not-allowed border-gray-200 bg-gray-200 text-gray-500";

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> & {
  variante?: Variante;
  aProcessar?: boolean;
  textoAProcessar?: string;
  desactivado?: boolean;
  larguraTotal?: boolean;
};

// Usa aria-disabled em vez de disabled (Design Guide 5.1): o botão continua focável
// e o motivo pode ser explicado por texto ao lado. Os cliques são ignorados à mão.
export function Button({
  variante = "primario",
  aProcessar = false,
  textoAProcessar,
  desactivado = false,
  larguraTotal = false,
  type = "button",
  className = "",
  onClick,
  children,
  ...resto
}: ButtonProps) {
  const bloqueado = desactivado || aProcessar;
  const estilo = desactivado ? DESACTIVADO : VARIANTES[variante];

  return (
    <button
      {...resto}
      type={type}
      aria-disabled={bloqueado || undefined}
      aria-busy={aProcessar || undefined}
      onClick={(evento) => {
        if (bloqueado) {
          evento.preventDefault();
          return;
        }
        onClick?.(evento);
      }}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md border-2 px-4 text-base font-semibold transition-colors ${estilo} ${
        aProcessar ? "cursor-wait" : ""
      } ${larguraTotal ? "w-full" : ""} ${className}`}
    >
      {aProcessar && <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />}
      {aProcessar && textoAProcessar ? textoAProcessar : children}
    </button>
  );
}