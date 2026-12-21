"use client";

import { LoaderCircle, Pencil, Plus } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { BadgeActivo } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Modal } from "@/components/ui/Modal";
import { FormularioTurma, type Turma } from "@/components/turmas/FormularioTurma";
import { pedirJson } from "@/lib/api-cliente";
import { ROTULO_TURNO } from "@/lib/validacao-turmas-alunos";

type Mensagem = { id: number; tipo: "sucesso" | "erro"; texto: string };

const MENSAGEM_ERRO_CARREGAR = "Não foi possível carregar as turmas. Tente novamente.";

function AccoesTurma({
  turma,
  aoEditar,
  aoAlternar,
}: {
  turma: Turma;
  aoEditar: () => void;
  aoAlternar: () => void;
}) {
  const textoAlternar = turma.activa ? "Desactivar" : "Reactivar";
  return (
    <div className="flex flex-col gap-2 md:flex-row md:flex-wrap">
      <Button
        variante="secundario"
        onClick={aoEditar}
        aria-label={`Editar a turma ${turma.designacao}`}
        className="w-full md:w-auto"
      >
        <Pencil aria-hidden="true" className="size-5" />
        Editar
      </Button>
      <Button
        variante="secundario"
        onClick={aoAlternar}
        aria-label={`${textoAlternar} a turma ${turma.designacao}`}
        className="w-full md:w-auto"
      >
        {textoAlternar}
      </Button>
    </div>
  );
}

export function GestaoTurmas() {
  const [turmas, setTurmas] = useState<Turma[] | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erroCarregar, setErroCarregar] = useState<string | null>(null);
  const [mensagem, setMensagem] = useState<Mensagem | null>(null);
  const [formulario, setFormulario] = useState<{ turma: Turma | null } | null>(null);
  const [pendente, setPendente] = useState<Turma | null>(null);
  const [aProcessar, setAProcessar] = useState(false);

  const buscar = useCallback(async () => {
    const resposta = await pedirJson<{ turmas: Turma[] }>("/api/turmas");
    if (resposta.ok && resposta.dados) {
      setTurmas(resposta.dados.turmas);
      setErroCarregar(null);
    } else {
      setErroCarregar(resposta.erro ?? MENSAGEM_ERRO_CARREGAR);
    }
    setCarregando(false);
  }, []);

  useEffect(() => {
    let cancelado = false;
    void pedirJson<{ turmas: Turma[] }>("/api/turmas").then((resposta) => {
      if (cancelado) return;
      if (resposta.ok && resposta.dados) {
        setTurmas(resposta.dados.turmas);
        setErroCarregar(null);
      } else {
        setErroCarregar(resposta.erro ?? MENSAGEM_ERRO_CARREGAR);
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
    const novoEstado = !alvo.activa;

    setAProcessar(true);
    const resposta = await pedirJson(`/api/turmas/${alvo.id}`, {
      metodo: "PATCH",
      corpo: { activa: novoEstado },
    });
    setAProcessar(false);
    setPendente(null);

    if (resposta.ok) {
      mostrarMensagem(
        "sucesso",
        `Turma ${alvo.designacao} ${novoEstado ? "reactivada" : "desactivada"} com sucesso.`,
      );
      await buscar();
    } else {
      // RN12: com alunos activos o servidor recusa e explica o motivo (409).
      mostrarMensagem("erro", resposta.erro ?? "Não foi possível guardar. Tente novamente.");
    }
  }

  const lista = turmas ?? [];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-800 lg:text-[28px] lg:leading-9">Turmas</h1>
        <Button onClick={() => setFormulario({ turma: null })} className="w-full sm:w-auto">
          <Plus aria-hidden="true" className="size-5" />
          Nova turma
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
          Ainda não há turmas registadas. Use «Nova turma» para começar.
        </p>
      )}

      {!carregando && !erroCarregar && lista.length > 0 && (
        <>
          <div className="hidden overflow-x-auto rounded-lg border border-gray-300 bg-white md:block">
            <table className="w-full text-left">
              <caption className="sr-only">Lista de turmas</caption>
              <thead className="bg-gray-200">
                <tr>
                  {["Designação", "Turno", "Curso", "Classe", "Ano lectivo", "Estado", "Acções"].map(
                    (titulo) => (
                      <th key={titulo} scope="col" className="px-4 py-3 text-sm font-semibold">
                        {titulo}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {lista.map((turma) => (
                  <tr key={turma.id} className="border-t border-gray-300 align-top">
                    <td className="px-4 py-3 font-semibold break-words">{turma.designacao}</td>
                    <td className="px-4 py-3">{ROTULO_TURNO[turma.turno]}</td>
                    <td className="px-4 py-3 break-words">{turma.curso}</td>
                    <td className="px-4 py-3 break-words">{turma.classe}</td>
                    <td className="px-4 py-3">{turma.anoLectivo}</td>
                    <td className="px-4 py-3">
                      <BadgeActivo activo={turma.activa} feminino />
                    </td>
                    <td className="px-4 py-3">
                      <AccoesTurma
                        turma={turma}
                        aoEditar={() => setFormulario({ turma })}
                        aoAlternar={() => setPendente(turma)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="flex flex-col gap-4 md:hidden">
            {lista.map((turma) => (
              <li key={turma.id} className="rounded-lg border border-gray-300 bg-white p-4">
                <h2 className="text-lg font-semibold break-words">{turma.designacao}</h2>
                <dl className="mt-2 flex flex-col gap-1">
                  <div className="flex gap-1">
                    <dt className="font-semibold">Turno:</dt>
                    <dd>{ROTULO_TURNO[turma.turno]}</dd>
                  </div>
                  <div className="flex gap-1">
                    <dt className="font-semibold">Curso:</dt>
                    <dd className="break-words">{turma.curso}</dd>
                  </div>
                  <div className="flex gap-1">
                    <dt className="font-semibold">Classe:</dt>
                    <dd className="break-words">{turma.classe}</dd>
                  </div>
                  <div className="flex gap-1">
                    <dt className="font-semibold">Ano lectivo:</dt>
                    <dd>{turma.anoLectivo}</dd>
                  </div>
                </dl>
                <div className="mt-3">
                  <BadgeActivo activo={turma.activa} feminino />
                </div>
                <div className="mt-4">
                  <AccoesTurma
                    turma={turma}
                    aoEditar={() => setFormulario({ turma })}
                    aoAlternar={() => setPendente(turma)}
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
        titulo={formulario?.turma ? "Editar turma" : "Nova turma"}
      >
        {formulario && (
          <FormularioTurma
            turma={formulario.turma}
            aoCancelar={() => setFormulario(null)}
            aoGuardado={aoGuardado}
          />
        )}
      </Modal>

      <ConfirmDialog
        aberto={pendente !== null}
        titulo={`${pendente?.activa ? "Desactivar" : "Reactivar"} a turma ${pendente?.designacao ?? ""}?`}
        mensagem={
          pendente?.activa
            ? "A turma deixa de aceitar novos alunos. Pode reactivá-la mais tarde."
            : "A turma volta a aceitar novos alunos."
        }
        textoConfirmar={pendente?.activa ? "Desactivar" : "Reactivar"}
        variante={pendente?.activa ? "perigo" : "primario"}
        aProcessar={aProcessar}
        aoConfirmar={confirmarAlternar}
        aoCancelar={() => setPendente(null)}
      />
    </div>
  );
}