"use client";

import { GraduationCap, LoaderCircle, Pencil, Plus, Search } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { FormularioAluno } from "@/components/alunos/FormularioAluno";
import type { Turma } from "@/components/turmas/FormularioTurma";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Avatar } from "@/components/ui/Avatar";
import { BadgeActivo, BadgeTurno } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Campo, Seletor } from "@/components/ui/Campo";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { pedirJson } from "@/lib/api-cliente";
import { ROTULO_TURNO, type AlunoApi } from "@/lib/validacao-turmas-alunos";

type Mensagem = { id: number; tipo: "sucesso" | "erro"; texto: string };
type Filtros = { q: string; turma: string };

const SEM_FILTROS: Filtros = { q: "", turma: "" };
const MENSAGEM_ERRO_CARREGAR = "Não foi possível carregar os alunos. Tente novamente.";

function urlAlunos(filtros: Filtros): string {
  const parametros = new URLSearchParams();
  if (filtros.q) parametros.set("q", filtros.q);
  if (filtros.turma) parametros.set("turma", filtros.turma);
  const consulta = parametros.toString();
  return consulta ? `/api/alunos?${consulta}` : "/api/alunos";
}

function BotaoEditar({
  aluno,
  aoEditar,
  noCartao = false,
}: {
  aluno: AlunoApi;
  aoEditar: () => void;
  noCartao?: boolean;
}) {
  return (
    <Button
      variante="secundario"
      tamanho="sm"
      onClick={aoEditar}
      aria-label={`Editar ${aluno.nomeCompleto}`}
      className={noCartao ? "w-full" : ""}
    >
      <Pencil aria-hidden="true" className="size-3.5" />
      Editar
    </Button>
  );
}

export function GestaoAlunos({ somenteLeitura }: { somenteLeitura: boolean }) {
  const [alunos, setAlunos] = useState<AlunoApi[] | null>(null);
  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erroCarregar, setErroCarregar] = useState<string | null>(null);
  const [pesquisa, setPesquisa] = useState("");
  const [turmaFiltro, setTurmaFiltro] = useState("");
  const [aplicados, setAplicados] = useState<Filtros>(SEM_FILTROS);
  const [mensagem, setMensagem] = useState<Mensagem | null>(null);
  const [formulario, setFormulario] = useState<{ aluno: AlunoApi | null } | null>(null);

  const buscar = useCallback(async (filtros: Filtros) => {
    const resposta = await pedirJson<{ alunos: AlunoApi[] }>(urlAlunos(filtros));
    if (resposta.ok && resposta.dados) {
      setAlunos(resposta.dados.alunos);
      setErroCarregar(null);
    } else {
      setErroCarregar(resposta.erro ?? MENSAGEM_ERRO_CARREGAR);
    }
    setCarregando(false);
  }, []);

  useEffect(() => {
    let cancelado = false;
    void Promise.all([
      pedirJson<{ alunos: AlunoApi[] }>(urlAlunos(SEM_FILTROS)),
      pedirJson<{ turmas: Turma[] }>("/api/turmas"),
    ]).then(([respostaAlunos, respostaTurmas]) => {
      if (cancelado) return;
      if (respostaTurmas.ok && respostaTurmas.dados) setTurmas(respostaTurmas.dados.turmas);
      if (respostaAlunos.ok && respostaAlunos.dados && respostaTurmas.ok) {
        setAlunos(respostaAlunos.dados.alunos);
        setErroCarregar(null);
      } else {
        setErroCarregar(respostaAlunos.erro ?? respostaTurmas.erro ?? MENSAGEM_ERRO_CARREGAR);
      }
      setCarregando(false);
    });
    return () => {
      cancelado = true;
    };
  }, []);

  function aplicarFiltros(filtros: Filtros) {
    setAplicados(filtros);
    setCarregando(true);
    setErroCarregar(null);
    void buscar(filtros);
  }

  function aoPesquisar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    aplicarFiltros({ q: pesquisa.trim(), turma: turmaFiltro });
  }

  function limparFiltros() {
    setPesquisa("");
    setTurmaFiltro("");
    aplicarFiltros(SEM_FILTROS);
  }

  function tentarDeNovo() {
    aplicarFiltros(aplicados);
  }

  async function aoGuardado(texto: string) {
    setFormulario(null);
    setMensagem({ id: Date.now(), tipo: "sucesso", texto });
    await buscar(aplicados);
  }

  const lista = alunos ?? [];
  const temFiltros = aplicados.q !== "" || aplicados.turma !== "";
  const opcoesFiltroTurma = turmas.map((turma) => ({
    valor: String(turma.id),
    texto: turma.activa ? turma.designacao : `${turma.designacao} (inactiva)`,
  }));

  function textoSemResultados(): string {
    const partes: string[] = [];
    if (aplicados.q) partes.push(`para «${aplicados.q}»`);
    if (aplicados.turma) {
      const turma = turmas.find((t) => String(t.id) === aplicados.turma);
      partes.push(`na turma ${turma ? turma.designacao : "seleccionada"}`);
    }
    return `Nenhum aluno encontrado ${partes.join(" ")}.`;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-[26px] font-bold leading-tight tracking-tight text-texto sm:text-[28px]">
              Alunos
            </h1>
          </div>
          <p className="text-sm text-texto-secundario">
            Consulta de processos individuais e acompanhamento por turma.
          </p>
        </div>
        {!somenteLeitura && (
          <Button
            pilula
            onClick={() => setFormulario({ aluno: null })}
            className="w-full sm:w-auto"
          >
            <Plus aria-hidden="true" className="size-4" />
            Novo aluno
          </Button>
        )}
      </div>

      {mensagem && (
        <AlertBanner key={mensagem.id} tipo={mensagem.tipo} aoFechar={() => setMensagem(null)}>
          {mensagem.texto}
        </AlertBanner>
      )}

      <form role="search" onSubmit={aoPesquisar} className="cartao-superficie p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
          <div className="lg:flex-1">
            <Campo
              id="filtro-pesquisa"
              rotulo="Pesquisar"
              iconeEsquerda={Search}
              placeholder="Nome completo ou n.º de processo…"
              autoComplete="off"
              value={pesquisa}
              onChange={(evento) => setPesquisa(evento.target.value)}
            />
          </div>
          <div className="lg:w-60">
            <Seletor
              id="filtro-turma"
              rotulo="Turma"
              textoInicial="Todas as turmas"
              opcoes={opcoesFiltroTurma}
              value={turmaFiltro}
              onChange={(evento) => setTurmaFiltro(evento.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-2.5 lg:flex">
            <Button type="submit" className="w-full lg:w-auto">
              <Search aria-hidden="true" className="size-4" />
              Pesquisar
            </Button>
            <Button variante="secundario" onClick={limparFiltros} className="w-full lg:w-auto">
              Limpar filtros
            </Button>
          </div>
        </div>
      </form>

      {carregando && (
        <div aria-busy="true" className="cartao-superficie p-6">
          <p className="flex items-center gap-2 text-sm font-medium text-texto-secundario">
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-marinho" />A
            carregar alunos…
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

      {!carregando && !erroCarregar && lista.length === 0 && (
        <div className="cartao-superficie">
          <EmptyState
            icone={GraduationCap}
            titulo={temFiltros ? textoSemResultados() : "Ainda não há alunos registados."}
            descricao={
              temFiltros
                ? "Tente outro nome, processo ou turma."
                : "Registe o primeiro aluno para iniciar o acompanhamento."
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

      {!carregando && !erroCarregar && lista.length > 0 && (
        <>
          <div className="cartao-superficie hidden overflow-hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <caption className="sr-only">Lista de alunos</caption>
                <thead className="border-b border-borda bg-subtil">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-texto-suave">
                      Nome completo
                    </th>
                    <th
                      scope="col"
                      className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold text-texto-suave"
                    >
                      N.º de processo
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-texto-suave">
                      Turma
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-texto-suave">
                      Estado
                    </th>
                    {!somenteLeitura && (
                      <th
                        scope="col"
                        className="px-5 py-3.5 text-right text-xs font-semibold text-texto-suave"
                      >
                        Acções
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-borda">
                  {lista.map((aluno) => (
                    <tr key={aluno.id} className="transition-colors hover:bg-subtil/80">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <Avatar nome={aluno.nomeCompleto} tamanho="sm" />
                          <Link
                            href={`/alunos/${aluno.id}`}
                            className="whitespace-nowrap rounded text-sm font-semibold text-texto transition-colors hover:text-marinho hover:underline"
                          >
                            {aluno.nomeCompleto}
                          </Link>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-sm tabular-nums text-texto-secundario">
                        {aluno.numeroProcesso}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2 whitespace-nowrap">
                          <span className="text-sm font-medium text-texto">
                            {aluno.turma.designacao}
                          </span>
                          <BadgeTurno turno={ROTULO_TURNO[aluno.turma.turno]} />
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <BadgeActivo activo={aluno.estado === "ACTIVO"} />
                      </td>
                      {!somenteLeitura && (
                        <td className="px-5 py-3.5 text-right">
                          <BotaoEditar aluno={aluno} aoEditar={() => setFormulario({ aluno })} />
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <ul className="flex flex-col gap-3 md:hidden">
            {lista.map((aluno) => (
              <li key={aluno.id} className="cartao-superficie p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar nome={aluno.nomeCompleto} tamanho="md" />
                    <div className="min-w-0">
                      <h2 className="truncate text-base font-semibold text-texto">
                        <Link
                          href={`/alunos/${aluno.id}`}
                          className="rounded transition-colors hover:text-marinho hover:underline"
                        >
                          {aluno.nomeCompleto}
                        </Link>
                      </h2>
                      <p className="text-xs tabular-nums text-texto-secundario">
                        Proc. {aluno.numeroProcesso}
                      </p>
                    </div>
                  </div>
                  <BadgeActivo activo={aluno.estado === "ACTIVO"} />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-medium text-texto">{aluno.turma.designacao}</span>
                  <BadgeTurno turno={ROTULO_TURNO[aluno.turma.turno]} />
                </div>
                {!somenteLeitura && (
                  <div className="mt-4 border-t border-borda pt-3">
                    <BotaoEditar aluno={aluno} aoEditar={() => setFormulario({ aluno })} noCartao />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      {!somenteLeitura && (
        <Modal
          aberto={formulario !== null}
          aoFechar={() => setFormulario(null)}
          titulo={formulario?.aluno ? "Editar aluno" : "Novo aluno"}
        >
          {formulario && (
            <FormularioAluno
              aluno={formulario.aluno}
              turmas={turmas}
              aoCancelar={() => setFormulario(null)}
              aoGuardado={aoGuardado}
            />
          )}
        </Modal>
      )}
    </div>
  );
}