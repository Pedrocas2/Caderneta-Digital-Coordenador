"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

type ConfirmDialogProps = {
  aberto: boolean;
  titulo: string;
  mensagem: ReactNode;
  textoConfirmar?: string;
  variante?: "perigo" | "primario";
  aProcessar?: boolean;
  aoConfirmar: () => void;
  aoCancelar: () => void;
};

// Acções sensíveis pedem confirmação. O foco inicial vai para «Cancelar»; Esc também cancela.
export function ConfirmDialog({
  aberto,
  titulo,
  mensagem,
  textoConfirmar = "Confirmar",
  variante = "perigo",
  aProcessar = false,
  aoConfirmar,
  aoCancelar,
}: ConfirmDialogProps) {
  return (
    <Modal
      aberto={aberto}
      aoFechar={aoCancelar}
      titulo={titulo}
      mostrarFechar={false}
      largura="sm"
      rodape={
        <>
          <Button
            variante="secundario"
            data-foco-inicial
            desactivado={aProcessar}
            onClick={aoCancelar}
            className="w-full sm:w-auto"
          >
            Cancelar
          </Button>
          <Button
            variante={variante}
            aProcessar={aProcessar}
            textoAProcessar="A guardar…"
            onClick={aoConfirmar}
            className="w-full sm:w-auto"
          >
            {textoConfirmar}
          </Button>
        </>
      }
    >
      <p className="text-sm leading-relaxed text-texto-secundario">{mensagem}</p>
    </Modal>
  );
}