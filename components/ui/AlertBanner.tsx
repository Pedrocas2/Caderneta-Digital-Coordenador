"use client";

import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

const TIPOS = {
  sucesso: { classes: "border-sucesso bg-sucesso-fundo text-sucesso", Icone: CircleCheck },
  erro: { classes: "border-erro bg-erro-fundo text-erro", Icone: CircleAlert },
  aviso: { classes: "border-aviso bg-aviso-fundo text-aviso", Icone: TriangleAlert },
  info: { classes: "border-info bg-info-fundo text-info", Icone: Info },
} as const;

type AlertBannerProps = {
  tipo: keyof typeof TIPOS;
  children: ReactNode;
  aoFechar?: () => void;
  // Sucesso fecha sozinho ao fim de 8 s (Design Guide 5.4), desde que haja aoFechar.
  duracaoMs?: number;
};

export function AlertBanner({ tipo, children, aoFechar, duracaoMs }: AlertBannerProps) {
  const { classes, Icone } = TIPOS[tipo];
  const duracao = duracaoMs ?? (tipo === "sucesso" ? 8000 : undefined);

  // Guarda a versão mais recente de aoFechar sem reiniciar o temporizador a cada renderização.
  const aoFecharRef = useRef(aoFechar);
  useEffect(() => {
    aoFecharRef.current = aoFechar;
  });

  const temFecho = aoFechar !== undefined;
  useEffect(() => {
    if (!temFecho || !duracao) return;
    const temporizador = setTimeout(() => aoFecharRef.current?.(), duracao);
    return () => clearTimeout(temporizador);
  }, [temFecho, duracao]);

  return (
    <div
      role={tipo === "erro" ? "alert" : "status"}
      className={`flex items-start gap-3 rounded-lg border p-4 ${classes}`}
    >
      <Icone aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <div className="min-w-0 flex-1 font-medium">{children}</div>
      {aoFechar && (
        <button
          type="button"
          onClick={aoFechar}
          className="-my-2 inline-flex min-h-11 shrink-0 items-center gap-1 rounded-md px-2 font-semibold underline"
        >
          <X aria-hidden="true" className="size-5" />
          Fechar
        </button>
      )}
    </div>
  );
}