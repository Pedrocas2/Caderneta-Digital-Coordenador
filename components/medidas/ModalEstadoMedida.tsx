"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { BadgeEstadoMedida } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Seletor } from "@/components/ui/Campo";
import { Modal } from "@/components/ui/Modal";
import { pedirJson } from "@/lib/api-cliente";
import {
  ROTULO_ESTADO_MEDIDA,
  TRANSICOES_ESTADO_MEDIDA,
  validarEstadoMedida,
  type MedidaResumo,
} from "@/lib/validacao-medidas";

type Props = {
  medida: MedidaResumo | null;
  aoFechar: () => void;
  aoGuardar: () => void;
};

export function ModalEstadoMedida({ medida, aoFechar, aoGuardar }: Props) {
  return (
    <Modal aberto={medida !== null} aoFechar={aoFechar} titulo="Actualizar estado">
      {medida && (
        <FormularioEstado medida={medida} aoFechar={aoFechar} aoGuardar={aoGuardar} />
      )}
    </Modal>
  );
}

function FormularioEstado({ medida, aoFechar, aoGuardar }: Props & { medida: MedidaResumo }) {
  const [estado, setEstado] = useState("");
  const [erroCampo, setErroCampo] = useState<string | undefined>();
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [aGuardar, setAGuardar] = useState(false);
  const emEnvio = useRef(false);

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (emEnvio.current) return;

    const erro = validarEstadoMedida(estado);
    setErroCampo(erro ? "Seleccione o novo estado." : undefined);
    setErroGeral(null);
    if (erro) {
      document.getElementById("medida-estado")?.focus();
      return;
    }

    emEnvio.current = true;
    setAGuardar(true);
    const resposta = await pedirJson<{ medida: MedidaResumo }>(`/api/medidas/${medida.id}`, {
      metodo: "PATCH",
      corpo: { estado },
    });
    emEnvio.current = false;
    setAGuardar(false);

    if (resposta.ok) {
      aoGuardar();
      return;
    }
    setErroCampo(resposta.campos.estado);
    setErroGeral(resposta.erro ?? "Não foi possível actualizar o estado. Tente novamente.");
  }

  return (
    <form onSubmit={guardar} noValidate className="flex min-w-0 flex-col gap-4">
      {erroGeral && <AlertBanner tipo="erro">{erroGeral}</AlertBanner>}

      <div className="flex min-w-0 flex-col items-start gap-1 text-gray-800">
        <p className="break-words font-semibold">{medida.aluno.nomeCompleto}</p>
        <p>Tipo: {medida.tipo}</p>
        <BadgeEstadoMedida estado={medida.estado} />
      </div>

      <Seletor
        id="medida-estado"
        rotulo="Novo estado"
        obrigatorio
        data-foco-inicial
        textoInicial="Seleccione o novo estado"
        opcoes={TRANSICOES_ESTADO_MEDIDA[medida.estado].map((e) => ({
          valor: e,
          texto: ROTULO_ESTADO_MEDIDA[e],
        }))}
        value={estado}
        onChange={(e) => setEstado(e.target.value)}
        erro={erroCampo}
      />

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button variante="secundario" onClick={aoFechar} desactivado={aGuardar}>
          Cancelar
        </Button>
        <Button type="submit" aProcessar={aGuardar} textoAProcessar="A guardar…">
          Actualizar estado
        </Button>
      </div>
    </form>
  );
}