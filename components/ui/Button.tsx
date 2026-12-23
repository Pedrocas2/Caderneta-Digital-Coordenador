import { LoaderCircle } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

type Variante = "primario" | "secundario" | "perigo" | "perigo-subtil" | "fantasma";
type Tamanho = "md" | "sm";

const VARIANTES: Record<Variante, string> = {
  primario:
    "border-transparent bg-marinho text-white shadow-xs hover:bg-marinho-escuro",
  secundario:
    "border-borda bg-white text-texto hover:border-borda-input hover:bg-subtil",
  perigo:
    "border-transparent bg-erro text-white shadow-xs hover:bg-erro-escuro",
  "perigo-subtil":
    "border-borda bg-white text-texto-secundario hover:border-red-200 hover:bg-erro-fundo hover:text-erro",
  fantasma:
    "border-transparent bg-transparent text-texto-secundario hover:bg-neutro-fundo hover:text-texto",
};

const TAMANHOS: Record<Tamanho, string> = {
  md: "min-h-11 px-4 text-sm",
  sm: "min-h-9 px-3 text-xs",
};

const DESACTIVADO = "cursor-not-allowed border-borda bg-neutro-fundo text-texto-suave shadow-none";

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> & {
  variante?: Variante;
  tamanho?: Tamanho;
  pilula?: boolean;
  aProcessar?: boolean;
  textoAProcessar?: string;
  desactivado?: boolean;
  larguraTotal?: boolean;
};

// Usa aria-disabled em vez de disabled: o botão continua focável
// e o motivo pode ser explicado por texto ou tooltip.
export function Button({
  variante = "primario",
  tamanho = "md",
  pilula = false,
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
  const raio = pilula ? "rounded-full" : "rounded-[10px]";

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
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap border font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-150 ${
        bloqueado ? "" : "active:scale-[0.98]"
      } ${TAMANHOS[tamanho]} ${raio} ${estilo} ${
        aProcessar ? "cursor-wait" : ""
      } ${larguraTotal ? "w-full" : ""} ${className}`}
    >
      {aProcessar && <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />}
      {aProcessar && textoAProcessar ? textoAProcessar : children}
    </button>
  );
}