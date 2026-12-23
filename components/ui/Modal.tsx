"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode, type SyntheticEvent } from "react";

// Usa o elemento nativo <dialog> com showModal(): foco preso, Esc e devolução do foco.
export function useDialogo(aberto: boolean, aoFechar: () => void) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    if (aberto && !dialogo.open) {
      dialogo.showModal();
      dialogo.querySelector<HTMLElement>("[data-foco-inicial]")?.focus();
    } else if (!aberto && dialogo.open) {
      dialogo.close();
    }
  }, [aberto]);

  useEffect(() => {
    if (!aberto) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = anterior;
    };
  }, [aberto]);

  return {
    ref,
    aoCancelar: (evento: SyntheticEvent) => {
      evento.preventDefault();
      aoFechar();
    },
    aoFecharNativo: () => {
      if (aberto) aoFechar();
    },
  };
}

const LARGURAS = {
  sm: "sm:max-w-[420px]",
  md: "sm:max-w-[520px]",
  lg: "sm:max-w-[640px]",
} as const;

type ModalProps = {
  aberto: boolean;
  aoFechar: () => void;
  titulo: string;
  children: ReactNode;
  rodape?: ReactNode;
  mostrarFechar?: boolean;
  largura?: keyof typeof LARGURAS;
};

export function Modal({
  aberto,
  aoFechar,
  titulo,
  children,
  rodape,
  mostrarFechar = true,
  largura = "md",
}: ModalProps) {
  const idTitulo = useId();
  const { ref, aoCancelar, aoFecharNativo } = useDialogo(aberto, aoFechar);

  return (
    <dialog
      ref={ref}
      aria-labelledby={idTitulo}
      onCancel={aoCancelar}
      onClose={aoFecharNativo}
      onClick={(evento) => {
        if (mostrarFechar && evento.target === evento.currentTarget) {
          aoFechar();
        }
      }}
      className={`dialogo-modal fixed m-auto max-h-[90dvh] w-[calc(100%-1.5rem)] overflow-hidden rounded-[24px] border border-borda bg-white p-0 text-texto shadow-[var(--shadow-modal)] backdrop:bg-[#0B1D3A]/42 backdrop:backdrop-blur-[4px] max-sm:mb-0 max-sm:mt-auto max-sm:w-full max-sm:max-w-none max-sm:rounded-b-none max-sm:rounded-t-[24px] sm:w-full ${LARGURAS[largura]}`}
    >
      {aberto && (
        <div className="flex max-h-[90dvh] flex-col">
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-borda px-5 py-4 sm:px-6">
            <h2 id={idTitulo} className="text-lg font-bold tracking-tight text-texto">
              {titulo}
            </h2>
            {mostrarFechar && (
              <button
                type="button"
                onClick={aoFechar}
                aria-label="Fechar janela"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] text-texto-suave transition-colors hover:bg-neutro-fundo hover:text-texto"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            )}
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">{children}</div>
          {rodape && (
            <div className="flex shrink-0 flex-col-reverse gap-2.5 border-t border-borda bg-subtil px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:justify-end sm:px-6">
              {rodape}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}