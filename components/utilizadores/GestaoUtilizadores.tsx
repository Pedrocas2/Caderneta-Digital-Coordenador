"use client";

import { LoaderCircle, Pencil, Plus } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { BadgeActivo, BadgePerfil } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Modal } from "@/components/ui/Modal";
import { FormularioUtilizador, type Utilizador } from "@/components/utilizadores/FormularioUtilizador";
import { pedirJson } from "@/lib/api-cliente";

type Mensagem = { id: number; tipo: "sucesso" | "erro"; texto: string };

function AccoesUtilizador({
  prefixo,
  utilizador,
  propriaConta,
  aoEditar,
  aoAlternar,
}: {
  prefixo: string;
  utilizador: Utilizador;
  propriaConta: boolean;
  aoEditar: () => void;
  aoAlternar: () => void;
}) {
  const idNota = `${prefixo}-nota-propria-${utilizador.id}`;
  const textoAlternar = utilizador.activo ? "Desactivar" : "Activar";
  // RN09: o Administrador não desactiva a própria conta (botão bloqueado, com o motivo escrito).
  const bloquearAlternar = propriaConta && utilizador.activo;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-2 md:flex-row md:flex-wrap">
        <Button
          variante="secundario"
          onClick={aoEditar}
          aria-label={`Editar ${utilizador.nome}`}
          className="w-full md:w-auto"
        >
          <Pencil aria-hidden="true" className="size-5" />
          Editar
        </Button>
        <Button
          variante="secundario"
          onClick={aoAlternar}
          desactivado={bloquearAlternar}
          aria-label={`${textoAlternar} ${utilizador.nome}`}
          aria-describedby={bloquearAlternar ? idNota : undefined}
          className="w-full md:w-auto"
        >
          {textoAlternar}
        </Button>
      </div>
      {bloquearAlternar && (
        <p id={idNota} className="text-sm text-gray-600">
          Não pode desactivar a sua própria conta.
        </p>
      )}
    </div>
  );
}

export function GestaoUtilizadores({ utilizadorActualId }: { utilizadorActualId: number }) {
  const [utilizadores, setUtilizadores] = useState<Utilizador[] | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erroCarregar, setErroCarregar] = useState<string | null>(null);
  const [mensagem, setMensagem] = useState<Mensagem | null>(null);
  const [formulario, setFormulario] = useState<{ utilizador: Utilizador | null } | null>(null);
  const [pendente, setPendente] = useState<Utilizador | null>(null);
  const [aProcessar, setAProcessar] = useState(false);

  const buscar = useCallback(async () => {
    const resposta = await pedirJson<{ utilizadores: Utilizador[] }>("/api/utilizadores");
    if (resposta.ok && resposta.dados) {
      setUtilizadores(resposta.dados.utilizadores);
      setErroCarregar(null);
    } else {
      setErroCarregar(
        resposta.erro ?? "Não foi possível carregar os utilizadores. Tente novamente.",
      );
    }
    setCarregando(false);
  }, []);

  useEffect(() => {
    let cancelado = false;
    void pedirJson<{ utilizadores: Utilizador[] }>("/api/utilizadores").then((resposta) => {
      if (cancelado) return;
      if (resposta.ok && resposta.dados) {
        setUtilizadores(resposta.dados.utilizadores);
        setErroCarregar(null);
      } else {
        setErroCarregar(
          resposta.erro ?? "Não foi possível carregar os utilizadores. Tente novamente.",
        );
      }
      setCarregando(false);
    });
    return () => {
      cancelado = true;
    };
  }, []);

  function tentarDeNovo() {
    setCarregando(true);
    setErroCarregar(null);
    void buscar();
  }

  function mostrarMensagem(tipo: Mensagem["tipo"], texto: string) {
    setMensagem({ id: Date.now(), tipo, texto });
  }

  async function aoGuardado(texto: string) {
    setFormulario(null);
    mostrarMensagem("sucesso", texto);
    await buscar();
  }

  async function confirmarAlternar() {
    if (!pendente) return;
    const alvo = pendente;
    const novoEstado = !alvo.activo;

    setAProcessar(true);
    const resposta = await pedirJson(`/api/utilizadores/${alvo.id}`, {
      metodo: "PATCH",
      corpo: { activo: novoEstado },
    });
    setAProcessar(false);
    setPendente(null);

    if (resposta.ok) {
      mostrarMensagem(
        "sucesso",
        `Utilizador ${alvo.nome} ${novoEstado ? "activado" : "desactivado"} com sucesso.`,
      );
      await buscar();
    } else {
      mostrarMensagem("erro", resposta.erro ?? "Não foi possível guardar. Tente novamente.");
    }
  }

  const lista = utilizadores ?? [];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-800 lg:text-[28px] lg:leading-9">Utilizadores</h1>
        <Button onClick={() => setFormulario({ utilizador: null })} className="w-full sm:w-auto">
          <Plus aria-hidden="true" className="size-5" />
          Novo utilizador
        </Button>
      </div>

      {mensagem && (
        <AlertBanner key={mensagem.id} tipo={mensagem.tipo} aoFechar={() => setMensagem(null)}>
          {mensagem.texto}
        </AlertBanner>
      )}

      {carregando && (
        <div aria-busy="true" className="rounded-lg border border-gray-300 bg-white p-6">
          <p className="flex items-center gap-2 font-medium text-gray-600">
            <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />A carregar…
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {[0, 1, 2].map((indice) => (
              <div key={indice} className="h-12 animate-pulse rounded bg-gray-200" />
            ))}
          </div>
        </div>
      )}

      {!carregando && erroCarregar && (
        <div className="flex flex-col items-start gap-3">
          <AlertBanner tipo="erro">{erroCarregar}</AlertBanner>
          <Button variante="secundario" onClick={tentarDeNovo}>
            Tentar de novo
          </Button>
        </div>
      )}

      {!carregando && !erroCarregar && lista.length === 0 && (
        <p className="rounded-lg border border-gray-300 bg-white p-6 text-center">
          Ainda não há utilizadores registados.
        </p>
      )}

      {!carregando && !erroCarregar && lista.length > 0 && (
        <>
          <div className="hidden overflow-x-auto rounded-lg border border-gray-300 bg-white md:block">
            <table className="w-full text-left">
              <caption className="sr-only">Lista de utilizadores da Caderneta Digital</caption>
              <thead className="bg-gray-200">
                <tr>
                  {["Nome", "E-mail", "Perfil", "Estado", "Acções"].map((titulo) => (
                    <th key={titulo} scope="col" className="px-4 py-3 text-sm font-semibold">
                      {titulo}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lista.map((utilizador) => (
                  <tr key={utilizador.id} className="border-t border-gray-300 align-top">
                    <td className="min-h-12 px-4 py-3 font-semibold break-words">{utilizador.nome}</td>
                    <td className="px-4 py-3 break-all">{utilizador.email}</td>
                    <td className="px-4 py-3">
                      <BadgePerfil perfil={utilizador.perfil} />
                    </td>
                    <td className="px-4 py-3">
                      <BadgeActivo activo={utilizador.activo} />
                    </td>
                    <td className="px-4 py-3">
                      <AccoesUtilizador
                        prefixo="tabela"
                        utilizador={utilizador}
                        propriaConta={utilizador.id === utilizadorActualId}
                        aoEditar={() => setFormulario({ utilizador })}
                        aoAlternar={() => setPendente(utilizador)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="flex flex-col gap-4 md:hidden">
            {lista.map((utilizador) => (
              <li key={utilizador.id} className="rounded-lg border border-gray-300 bg-white p-4">
                <h2 className="text-lg font-semibold break-words">{utilizador.nome}</h2>
                <p className="break-all text-gray-600">{utilizador.email}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <BadgePerfil perfil={utilizador.perfil} />
                  <BadgeActivo activo={utilizador.activo} />
                </div>
                <div className="mt-4">
                  <AccoesUtilizador
                    prefixo="cartao"
                    utilizador={utilizador}
                    propriaConta={utilizador.id === utilizadorActualId}
                    aoEditar={() => setFormulario({ utilizador })}
                    aoAlternar={() => setPendente(utilizador)}
                  />
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      <Modal
        aberto={formulario !== null}
        aoFechar={() => setFormulario(null)}
        titulo={formulario?.utilizador ? "Editar utilizador" : "Novo utilizador"}
      >
        {formulario && (
          <FormularioUtilizador
            utilizador={formulario.utilizador}
            propriaConta={formulario.utilizador?.id === utilizadorActualId}
            aoCancelar={() => setFormulario(null)}
            aoGuardado={aoGuardado}
          />
        )}
      </Modal>

      <ConfirmDialog
        aberto={pendente !== null}
        titulo={`${pendente?.activo ? "Desactivar" : "Activar"} a conta de ${pendente?.nome ?? ""}?`}
        mensagem={
          pendente?.activo
            ? "O utilizador deixa de poder iniciar sessão. Pode voltar a activar a conta mais tarde."
            : "O utilizador volta a poder iniciar sessão."
        }
        textoConfirmar={pendente?.activo ? "Desactivar" : "Activar"}
        variante={pendente?.activo ? "perigo" : "primario"}
        aProcessar={aProcessar}
        aoConfirmar={confirmarAlternar}
        aoCancelar={() => setPendente(null)}
      />
    </div>
  );
}