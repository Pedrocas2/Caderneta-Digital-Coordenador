"use client";

import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

const TIPOS = {
  sucesso: {
    classes: "border-emerald-200 bg-sucesso-fundo text-sucesso",
    Icone: CircleCheck,
  },
  erro: {
    classes: "border-red-200 bg-erro-fundo text-erro",
    Icone: CircleAlert,
  },
  aviso: {
    classes: "border-amber-200 bg-aviso-fundo text-aviso",
    Icone: TriangleAlert,
  },
  info: {
    classes: "border-blue-200 bg-info-fundo text-info",
    Icone: Info,
  },
} as const;

type AlertBannerProps = {
  tipo: keyof typeof TIPOS;
  children: ReactNode;
  aoFechar?: () => void;
  duracaoMs?: number;
};

export function AlertBanner({ tipo, children, aoFechar, duracaoMs }: AlertBannerProps) {
  const { classes, Icone } = TIPOS[tipo];
  const duracao = duracaoMs ?? (tipo === "sucesso" ? 8000 : undefined);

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
      className={`animar-entrada flex items-start gap-3 rounded-[14px] border px-4 py-3.5 text-sm shadow-xs ${classes}`}
    >
      <Icone aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <div className="min-w-0 flex-1 font-medium leading-relaxed">{children}</div>
      {aoFechar && (
        <button
          type="button"
          onClick={aoFechar}
          aria-label="Fechar mensagem"
          className="-mr-1 -mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-current/80 transition-colors hover:bg-black/5 hover:text-current"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  );
}