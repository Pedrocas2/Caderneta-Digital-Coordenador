import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function EmptyState({
  icone: Icone,
  titulo,
  descricao,
  acao,
  compacto = false,
}: {
  icone: LucideIcon;
  titulo: string;
  descricao?: string;
  acao?: ReactNode;
  compacto?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center ${
        compacto ? "gap-2 px-4 py-8" : "gap-3 px-6 py-12"
      }`}
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-destaque-suave text-marinho ring-1 ring-inset ring-marinho/10">
        <Icone aria-hidden="true" className="size-6" />
      </div>
      <div className="max-w-md space-y-1">
        <p className="text-base font-semibold text-texto">{titulo}</p>
        {descricao && <p className="text-sm text-texto-secundario">{descricao}</p>}
      </div>
      {acao && <div className="mt-1">{acao}</div>}
    </div>
  );
}