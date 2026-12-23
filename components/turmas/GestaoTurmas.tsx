"use client";

import { LoaderCircle, Pencil, Plus, RotateCcw, School, Search } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { BadgeActivo, BadgeTurno } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Campo, Seletor } from "@/components/ui/Campo";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { FormularioTurma, type Turma } from "@/components/turmas/FormularioTurma";
import { pedirJson } from "@/lib/api-cliente";
import { ROTULO_TURNO, TURNOS } from "@/lib/validacao-turmas-alunos";

type Mensagem = { id: number; tipo: "sucesso" | "erro"; texto: string };

const MENSAGEM_ERRO_CARREGAR = "Não foi possível carregar as turmas. Tente novamente.";
const OPCOES_TURNO = TURNOS.map((valor) => ({ valor, texto: ROTULO_TURNO[valor] }));

function simplificarClasse(classe: string): string {
  const limpa = classe.trim();
  const semPalavra = limpa.replace(/\s+classe$/i, "").trim();
  return semPalavra || limpa;
}

function AccoesTurma({
  turma,
  aoEditar,
  aoAlternar,
  noCartao = false,
}: {
  turma: Turma;
  aoEditar: () => void;
  aoAlternar: () => void;
  noCartao?: boolean;
}) {
  const textoAlternar = turma.activa ? "Desactivar" : "Reactivar";
  return (
    <div className={noCartao ? "grid grid-cols-2 gap-2" : "flex items-center justify-end gap-2"}>
      <Button
        variante="secundario"
        tamanho="sm"
        onClick={aoEditar}
        aria-label={`Editar a turma ${turma.designacao}`}
        className={noCartao ? "w-full" : ""}
      >
        <Pencil aria-hidden="true" className="size-3.5" />
        Editar
      </Button>
      <Button
        variante={turma.activa ? "perigo-subtil" : "secundario"}
        tamanho="sm"
        onClick={aoAlternar}
        aria-label={`${textoAlternar} a turma ${turma.designacao}`}
        className={noCartao ? "w-full" : ""}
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
  const [pesquisa, setPesquisa] = useState("");
  const [filtroTurno, setFiltroTurno] = useState("");
  const [filtroAno, setFiltroAno] = useState("");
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

  function limparFiltros() {
    setPesquisa("");
    setFiltroTurno("");
    setFiltroAno("");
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

  const listaCompleta = turmas ?? [];
  const anosDisponiveis = Array.from(new Set(listaCompleta.map((t) => t.anoLectivo)))
    .sort((a, b) => b.localeCompare(a))
    .map((valor) => ({ valor, texto: valor }));

  const termo = pesquisa.trim().toLowerCase();
  const temFiltros = termo !== "" || filtroTurno !== "" || filtroAno !== "";
  const listaFiltrada = listaCompleta.filter((t) => {
    if (
      termo &&
      !t.designacao.toLowerCase().includes(termo) &&
      !t.curso.toLowerCase().includes(termo) &&
      !t.classe.toLowerCase().includes(termo)
    ) {
      return false;
    }
    if (filtroTurno && t.turno !== filtroTurno) return false;
    if (filtroAno && t.anoLectivo !== filtroAno) return false;
    return true;
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-[26px] font-bold leading-tight tracking-tight text-texto sm:text-[28px]">
            Turmas
          </h1>
          <p className="text-sm text-texto-secundario">
            Organização das turmas, turnos e anos lectivos.
          </p>
        </div>
        <Button
          pilula
          onClick={() => setFormulario({ turma: null })}
          className="w-full sm:w-auto"
        >
          <Plus aria-hidden="true" className="size-4" />
          Nova turma
        </Button>
      </div>

      {mensagem && (
        <AlertBanner key={mensagem.id} tipo={mensagem.tipo} aoFechar={() => setMensagem(null)}>
          {mensagem.texto}
        </AlertBanner>
      )}

      {/* Barra de pesquisa e filtros */}
      <div role="search" className="cartao-superficie p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <Campo
              id="filtro-turmas-pesquisa"
              rotulo="Pesquisar"
              iconeEsquerda={Search}
              placeholder="Designação, curso ou classe…"
              autoComplete="off"
              value={pesquisa}
              onChange={(evento) => setPesquisa(evento.target.value)}
            />
          </div>
          <div className="md:col-span-3">
            <Seletor
              id="filtro-turmas-turno"
              rotulo="Turno"
              textoInicial="Todos os turnos"
              opcoes={OPCOES_TURNO}
              value={filtroTurno}
              onChange={(evento) => setFiltroTurno(evento.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <Seletor
              id="filtro-turmas-ano"
              rotulo="Ano lectivo"
              textoInicial="Todos"
              opcoes={anosDisponiveis}
              value={filtroAno}
              onChange={(evento) => setFiltroAno(evento.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <Button
              variante="secundario"
              desactivado={!temFiltros}
              onClick={limparFiltros}
              className="w-full"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Limpar
            </Button>
          </div>
        </div>
      </div>

      {carregando && (
        <div aria-busy="true" className="cartao-superficie p-6">
          <p className="flex items-center gap-2 text-sm font-medium text-texto-secundario">
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-marinho" />A
            carregar turmas…
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {[0, 1, 2].map((indice) => (
              <div key={indice} className="h-12 animate-pulse rounded-[10px] bg-neutro-fundo" />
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

      {!carregando && !erroCarregar && listaFiltrada.length === 0 && (
        <div className="cartao-superficie">
          <EmptyState
            icone={School}
            titulo={
              temFiltros
                ? "Nenhuma turma corresponde aos filtros."
                : "Ainda não há turmas registadas."
            }
            descricao={
              temFiltros
                ? "Ajuste a pesquisa ou limpe os filtros para ver todas as turmas."
                : "Use «Nova turma» para criar a primeira turma do ano lectivo."
            }
            acao={
              temFiltros ? (
                <Button variante="secundario" tamanho="sm" onClick={limparFiltros}>
                  Limpar filtros
                </Button>
              ) : undefined
            }
          />
        </div>
      )}

      {!carregando && !erroCarregar && listaFiltrada.length > 0 && (
        <>
          <div className="cartao-superficie hidden overflow-hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <caption className="sr-only">Lista de turmas</caption>
                <thead className="border-b border-borda bg-subtil">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-texto-suave">
                      Designação
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-texto-suave">
                      Turno
                    </th>
                    <th
                      scope="col"
                      className="min-w-[170px] px-4 py-3.5 text-xs font-semibold text-texto-suave"
                    >
                      Curso
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-texto-suave">
                      Classe
                    </th>
                    <th
                      scope="col"
                      className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold text-texto-suave"
                    >
                      Ano lectivo
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-texto-suave">
                      Estado
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3.5 text-right text-xs font-semibold text-texto-suave"
                    >
                      Acções
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borda">
                  {listaFiltrada.map((turma) => (
                    <tr key={turma.id} className="transition-colors hover:bg-subtil/80">
                      <td className="whitespace-nowrap px-5 py-3.5 text-sm font-semibold text-texto">
                        {turma.designacao}
                      </td>
                      <td className="px-4 py-3.5">
                        <BadgeTurno turno={ROTULO_TURNO[turma.turno]} />
                      </td>
                      <td className="min-w-[170px] px-4 py-3.5 text-sm text-texto-secundario">
                        {turma.curso}
                      </td>
                      <td
                        title={turma.classe}
                        className="whitespace-nowrap px-4 py-3.5 text-sm font-medium text-texto"
                      >
                        {simplificarClasse(turma.classe)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-sm tabular-nums text-texto-secundario">
                        {turma.anoLectivo}
                      </td>
                      <td className="px-4 py-3.5">
                        <BadgeActivo activo={turma.activa} feminino />
                      </td>
                      <td className="px-5 py-3.5">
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
          </div>

          <ul className="flex flex-col gap-3 md:hidden">
            {listaFiltrada.map((turma) => (
              <li key={turma.id} className="cartao-superficie p-4">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-base font-bold text-texto">{turma.designacao}</h2>
                  <BadgeActivo activo={turma.activa} feminino />
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-texto-suave">Turno</dt>
                    <dd className="mt-0.5">
                      <BadgeTurno turno={ROTULO_TURNO[turma.turno]} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-texto-suave">Classe</dt>
                    <dd className="mt-0.5 font-medium text-texto">
                      {simplificarClasse(turma.classe)}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-xs font-medium text-texto-suave">Curso</dt>
                    <dd className="mt-0.5 text-texto-secundario">{turma.curso}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-texto-suave">Ano lectivo</dt>
                    <dd className="mt-0.5 tabular-nums text-texto-secundario">
                      {turma.anoLectivo}
                    </dd>
                  </div>
                </dl>
                <div className="mt-4 border-t border-borda pt-3">
                  <AccoesTurma
                    turma={turma}
                    aoEditar={() => setFormulario({ turma })}
                    aoAlternar={() => setPendente(turma)}
                    noCartao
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