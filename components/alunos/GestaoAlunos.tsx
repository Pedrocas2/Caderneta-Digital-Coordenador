"use client";

import { LoaderCircle, Pencil, Plus, Search } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { FormularioAluno } from "@/components/alunos/FormularioAluno";
import type { Turma } from "@/components/turmas/FormularioTurma";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { BadgeActivo } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Campo, Seletor } from "@/components/ui/Campo";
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

function textoTurma(aluno: AlunoApi): string {
  return `${aluno.turma.designacao} (${ROTULO_TURNO[aluno.turma.turno]})`;
}

function BotaoEditar({ aluno, aoEditar }: { aluno: AlunoApi; aoEditar: () => void }) {
  return (
    <Button
      variante="secundario"
      onClick={aoEditar}
      aria-label={`Editar ${aluno.nomeCompleto}`}
      className="w-full md:w-auto"
    >
      <Pencil aria-hidden="true" className="size-5" />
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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-800 lg:text-[28px] lg:leading-9">Alunos</h1>
        {!somenteLeitura && (
          <Button onClick={() => setFormulario({ aluno: null })} className="w-full sm:w-auto">
            <Plus aria-hidden="true" className="size-5" />
            Novo aluno
          </Button>
        )}
      </div>

      {mensagem && (
        <AlertBanner key={mensagem.id} tipo={mensagem.tipo} aoFechar={() => setMensagem(null)}>
          {mensagem.texto}
        </AlertBanner>
      )}

      <form
        role="search"
        onSubmit={aoPesquisar}
        className="rounded-lg border border-gray-300 bg-white p-4 md:p-6"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          <div className="md:flex-1">
            <Campo
              id="filtro-pesquisa"
              rotulo="Pesquisar por nome ou n.º de processo"
              autoComplete="off"
              value={pesquisa}
              onChange={(evento) => setPesquisa(evento.target.value)}
            />
          </div>
          <div className="md:w-64">
            <Seletor
              id="filtro-turma"
              rotulo="Turma"
              textoInicial="Todas as turmas"
              opcoes={opcoesFiltroTurma}
              value={turmaFiltro}
              onChange={(evento) => setTurmaFiltro(evento.target.value)}
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" className="w-full sm:w-auto">
              <Search aria-hidden="true" className="size-5" />
              Pesquisar
            </Button>
            <Button variante="secundario" onClick={limparFiltros} className="w-full sm:w-auto">
              Limpar filtros
            </Button>
          </div>
        </div>
      </form>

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
        <div className="flex flex-col items-center gap-3 rounded-lg border border-gray-300 bg-white p-6 text-center">
          <p>{temFiltros ? textoSemResultados() : "Ainda não há alunos registados."}</p>
          {temFiltros && (
            <Button variante="secundario" onClick={limparFiltros}>
              Limpar filtros
            </Button>
          )}
        </div>
      )}

      {!carregando && !erroCarregar && lista.length > 0 && (
        <>
          <div className="hidden overflow-x-auto rounded-lg border border-gray-300 bg-white md:block">
            <table className="w-full text-left">
              <caption className="sr-only">Lista de alunos</caption>
              <thead className="bg-gray-200">
                <tr>
                  {["Nome completo", "N.º de processo", "Turma", "Estado"].map((titulo) => (
                    <th key={titulo} scope="col" className="px-4 py-3 text-sm font-semibold">
                      {titulo}
                    </th>
                  ))}
                  {!somenteLeitura && (
                    <th scope="col" className="px-4 py-3 text-sm font-semibold">
                      Acções
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {lista.map((aluno) => (
                  <tr key={aluno.id} className="border-t border-gray-300 align-top">
                    <td className="px-4 py-3 font-semibold break-words">
                      <Link
                        href={`/alunos/${aluno.id}`}
                        className="rounded underline focus-visible:outline-2 focus-visible:outline-offset-2"
                      >
                        {aluno.nomeCompleto}
                      </Link>
                    </td>
                    <td className="px-4 py-3">{aluno.numeroProcesso}</td>
                    <td className="px-4 py-3">{textoTurma(aluno)}</td>
                    <td className="px-4 py-3">
                      <BadgeActivo activo={aluno.estado === "ACTIVO"} />
                    </td>
                    {!somenteLeitura && (
                      <td className="px-4 py-3">
                        <BotaoEditar aluno={aluno} aoEditar={() => setFormulario({ aluno })} />
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="flex flex-col gap-4 md:hidden">
            {lista.map((aluno) => (
              <li key={aluno.id} className="rounded-lg border border-gray-300 bg-white p-4">
                <h2 className="text-lg font-semibold break-words">
                  <Link
                    href={`/alunos/${aluno.id}`}
                    className="rounded underline focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {aluno.nomeCompleto}
                  </Link>
                </h2>
                <dl className="mt-2 flex flex-col gap-1">
                  <div className="flex gap-1">
                    <dt className="font-semibold">N.º de processo:</dt>
                    <dd>{aluno.numeroProcesso}</dd>
                  </div>
                  <div className="flex gap-1">
                    <dt className="font-semibold">Turma:</dt>
                    <dd>{textoTurma(aluno)}</dd>
                  </div>
                </dl>
                <div className="mt-3">
                  <BadgeActivo activo={aluno.estado === "ACTIVO"} />
                </div>
                {!somenteLeitura && (
                  <div className="mt-4">
                    <BotaoEditar aluno={aluno} aoEditar={() => setFormulario({ aluno })} />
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