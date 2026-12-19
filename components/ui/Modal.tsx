"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode, type SyntheticEvent } from "react";

// Usa o elemento nativo <dialog> com showModal(): o navegador trata do foco preso
// dentro do diálogo, do Esc e de devolver o foco ao botão que o abriu (RNF06).
// O elemento que deve receber o foco inicial leva o atributo data-foco-inicial;
// sem ele, o foco vai para o primeiro elemento focável (o botão «Fechar»).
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
    // Esc: o estado fica nas mãos de quem usa o diálogo, por isso cancela-se o fecho nativo.
    aoCancelar: (evento: SyntheticEvent) => {
      evento.preventDefault();
      aoFechar();
    },
    // Fecho feito pelo próprio navegador (sem passar pelo estado): sincroniza.
    aoFecharNativo: () => {
      if (aberto) aoFechar();
    },
  };
}

type ModalProps = {
  aberto: boolean;
  aoFechar: () => void;
  titulo: string;
  children: ReactNode;
  rodape?: ReactNode;
  mostrarFechar?: boolean;
};

export function Modal({
  aberto,
  aoFechar,
  titulo,
  children,
  rodape,
  mostrarFechar = true,
}: ModalProps) {
  const idTitulo = useId();
  const { ref, aoCancelar, aoFecharNativo } = useDialogo(aberto, aoFechar);

  // O conteúdo só existe enquanto o modal está aberto: os formulários arrancam sempre limpos.
  return (
    <dialog
      ref={ref}
      aria-labelledby={idTitulo}
      onCancel={aoCancelar}
      onClose={aoFecharNativo}
      className="w-full bg-white p-0 text-gray-800 backdrop:bg-black/50 max-sm:h-full max-sm:max-h-none max-sm:max-w-none max-sm:rounded-none sm:max-w-[560px] sm:rounded-lg sm:shadow-xl"
    >
      {aberto && (
        <div className="flex flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-gray-300 p-4 sm:px-6">
            <h2 id={idTitulo} className="text-lg font-semibold">
              {titulo}
            </h2>
            {mostrarFechar && (
              <button
                type="button"
                onClick={aoFechar}
                className="-my-2 inline-flex min-h-11 shrink-0 items-center gap-1 rounded-md px-2 font-semibold text-marinho underline"
              >
                <X aria-hidden="true" className="size-5" />
                Fechar
              </button>
            )}
          </div>
          <div className="p-4 sm:p-6">{children}</div>
          {rodape && (
            <div className="flex flex-col gap-3 border-t border-gray-300 p-4 sm:flex-row sm:justify-end sm:px-6">
              {rodape}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}