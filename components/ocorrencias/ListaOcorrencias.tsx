"use client";

import { ClipboardList, ListFilter, LoaderCircle, Plus, RotateCcw, Search, Tag } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { dataParaMostrar, resumoAlunos } from "@/components/ocorrencias/formatacao";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Badge, BadgeEstadoOcorrencia } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Campo, Seletor } from "@/components/ui/Campo";
import { EmptyState } from "@/components/ui/EmptyState";
import { pedirJson } from "@/lib/api-cliente";
import {
  CATEGORIAS_OCORRENCIA,
  validarIntervalo,
  type OcorrenciaResumo,
} from "@/lib/validacao-ocorrencias";
import type { AlunoApi } from "@/lib/validacao-turmas-alunos";

type Turma = { id: number; designacao: string; activa: boolean };
type Filtros = {
  dataInicio: string;
  dataFim: string;
  turma: string;
  aluno: string;
  categoria: string;
};

const SEM_FILTROS: Filtros = { dataInicio: "", dataFim: "", turma: "", aluno: "", categoria: "" };
const MENSAGEM_ERRO_CARREGAR = "Não foi possível carregar as ocorrências. Tente novamente.";
const OPCOES_CATEGORIA = CATEGORIAS_OCORRENCIA.map((valor) => ({ valor, texto: valor }));
const CLASSE_LINK_BOTAO =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-marinho px-4 text-sm font-semibold text-white shadow-xs transition-[background-color,transform] duration-150 hover:bg-marinho-escuro active:scale-[0.98] sm:w-auto";

function urlOcorrencias(filtros: Filtros): string {
  const parametros = new URLSearchParams();
  for (const [chave, valor] of Object.entries(filtros)) {
    if (valor) parametros.set(chave, valor);
  }
  const consulta = parametros.toString();
  return consulta ? `/api/ocorrencias?${consulta}` : "/api/ocorrencias";
}

export function ListaOcorrencias({ somenteLeitura }: { somenteLeitura: boolean }) {
  const [ocorrencias, setOcorrencias] = useState<OcorrenciaResumo[] | null>(null);
  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [alunos, setAlunos] = useState<AlunoApi[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erroCarregar, setErroCarregar] = useState<string | null>(null);
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);
  const [formulario, setFormulario] = useState<Filtros>(SEM_FILTROS);
  const [aplicados, setAplicados] = useState<Filtros>(SEM_FILTROS);
  const [errosFiltros, setErrosFiltros] = useState<Record<string, string>>({});

  const buscar = useCallback(async (filtros: Filtros) => {
    const resposta = await pedirJson<{ ocorrencias: OcorrenciaResumo[] }>(urlOcorrencias(filtros));
    if (resposta.ok && resposta.dados) {
      setOcorrencias(resposta.dados.ocorrencias);
      setErroCarregar(null);
      setErrosFiltros({});
    } else if (Object.keys(resposta.campos).length > 0) {
      setErrosFiltros(resposta.campos);
      setFiltrosAbertos(true);
    } else {
      setErroCarregar(resposta.erro ?? MENSAGEM_ERRO_CARREGAR);
    }
    setCarregando(false);
  }, []);

  useEffect(() => {
    let cancelado = false;
    void Promise.all([
      pedirJson<{ ocorrencias: OcorrenciaResumo[] }>(urlOcorrencias(SEM_FILTROS)),
      pedirJson<{ turmas: Turma[] }>("/api/turmas"),
      pedirJson<{ alunos: AlunoApi[] }>("/api/alunos"),
    ]).then(([respostaOcorrencias, respostaTurmas, respostaAlunos]) => {
      if (cancelado) return;
      if (respostaTurmas.ok && respostaTurmas.dados) setTurmas(respostaTurmas.dados.turmas);
      if (respostaAlunos.ok && respostaAlunos.dados) setAlunos(respostaAlunos.dados.alunos);
      if (respostaOcorrencias.ok && respostaOcorrencias.dados) {
        setOcorrencias(respostaOcorrencias.dados.ocorrencias);
        setErroCarregar(null);
      } else {
        setErroCarregar(respostaOcorrencias.erro ?? MENSAGEM_ERRO_CARREGAR);
      }
      setCarregando(false);
    });
    return () => {
      cancelado = true;
    };
  }, []);

  function aplicar(filtros: Filtros) {
    setAplicados(filtros);
    setCarregando(true);
    setErroCarregar(null);
    void buscar(filtros);
  }

  function aoFiltrar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const erroIntervalo = validarIntervalo(formulario.dataInicio, formulario.dataFim);
    if (erroIntervalo) {
      setErrosFiltros({ dataFim: erroIntervalo });
      document.getElementById("filtro-data-fim")?.focus();
      return;
    }
    setErrosFiltros({});
    aplicar(formulario);
  }

  function limparFiltros() {
    setFormulario(SEM_FILTROS);
    setErrosFiltros({});
    aplicar(SEM_FILTROS);
  }

  function alterar(campo: keyof Filtros, valor: string) {
    setFormulario((actual) => ({ ...actual, [campo]: valor }));
  }

  const lista = ocorrencias ?? [];
  const totalFiltrosAtivos = Object.values(aplicados).filter((valor) => valor !== "").length;
  const temFiltros = totalFiltrosAtivos > 0;

  const opcoesTurma = turmas.map((turma) => ({
    valor: String(turma.id),
    texto: turma.activa ? turma.designacao : `${turma.designacao} (inactiva)`,
  }));
  const opcoesAluno = alunos.map((aluno) => ({
    valor: String(aluno.id),
    texto: `${aluno.nomeCompleto} (${aluno.turma.designacao})`,
  }));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-[26px] font-bold leading-tight tracking-tight text-texto sm:text-[28px]">
            Ocorrências
          </h1>
          <p className="text-sm text-texto-secundario">
            Registo e acompanhamento disciplinar por turma e período.
          </p>
        </div>
        {!somenteLeitura && (
          <Link href="/ocorrencias/nova" className={CLASSE_LINK_BOTAO}>
            <Plus aria-hidden="true" className="size-4" />
            Nova ocorrência
          </Link>
        )}
      </div>

      <div className="cartao-superficie p-4">
        <Button
          variante="secundario"
          onClick={() => setFiltrosAbertos((aberto) => !aberto)}
          aria-expanded={filtrosAbertos}
          aria-controls="filtros-ocorrencias"
          className="w-full md:hidden"
        >
          <ListFilter aria-hidden="true" className="size-4" />
          {filtrosAbertos ? "Ocultar filtros" : "Mostrar filtros"}
          {temFiltros && <Badge tom="info">{totalFiltrosAtivos}</Badge>}
        </Button>

        <form
          id="filtros-ocorrencias"
          role="search"
          onSubmit={aoFiltrar}
          noValidate
          className={`${filtrosAbertos ? "mt-4 block" : "hidden"} md:mt-0 md:block`}
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            <Campo
              id="filtro-data-inicio"
              type="date"
              rotulo="Data de início"
              value={formulario.dataInicio}
              onChange={(evento) => alterar("dataInicio", evento.target.value)}
              erro={errosFiltros.dataInicio}
            />
            <Campo
              id="filtro-data-fim"
              type="date"
              rotulo="Data de fim"
              value={formulario.dataFim}
              onChange={(evento) => alterar("dataFim", evento.target.value)}
              erro={errosFiltros.dataFim}
            />
            <Seletor
              id="filtro-turma"
              rotulo="Turma"
              textoInicial="Todas as turmas"
              opcoes={opcoesTurma}
              value={formulario.turma}
              onChange={(evento) => alterar("turma", evento.target.value)}
              erro={errosFiltros.turma}
            />
            <Seletor
              id="filtro-aluno"
              rotulo="Aluno"
              textoInicial="Todos os alunos"
              opcoes={opcoesAluno}
              value={formulario.aluno}
              onChange={(evento) => alterar("aluno", evento.target.value)}
              erro={errosFiltros.aluno}
            />
            <Seletor
              id="filtro-categoria"
              rotulo="Tipo"
              textoInicial="Todos os tipos"
              opcoes={OPCOES_CATEGORIA}
              value={formulario.categoria}
              onChange={(evento) => alterar("categoria", evento.target.value)}
              erro={errosFiltros.categoria}
            />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:flex sm:justify-end">
            <Button variante="secundario" onClick={limparFiltros} className="w-full sm:w-auto">
              <RotateCcw aria-hidden="true" className="size-4" />
              Limpar filtros
            </Button>
            <Button type="submit" className="w-full sm:w-auto">
              <Search aria-hidden="true" className="size-4" />
              Pesquisar
            </Button>
          </div>
        </form>
      </div>

      {carregando && (
        <div aria-busy="true" className="cartao-superficie p-6">
          <p className="flex items-center gap-2 text-sm font-medium text-texto-secundario">
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-marinho" />A
            carregar ocorrências…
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
          <Button variante="secundario" onClick={() => aplicar(aplicados)}>
            Tentar de novo
          </Button>
        </div>
      )}

      {!carregando && !erroCarregar && lista.length === 0 && (
        <div className="cartao-superficie">
          <EmptyState
            icone={ClipboardList}
            titulo={
              temFiltros
                ? "Nenhuma ocorrência encontrada com estes filtros."
                : "Ainda não há ocorrências registadas."
            }
            descricao={
              temFiltros
                ? "Ajuste as datas, a turma ou o aluno para alargar a pesquisa."
                : "Quando registar uma ocorrência, ela aparecerá aqui por ordem cronológica."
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
                <caption className="sr-only">
                  Lista de ocorrências, da mais recente para a mais antiga
                </caption>
                <thead className="border-b border-borda bg-subtil">
                  <tr>
                    <th
                      scope="col"
                      className="whitespace-nowrap px-5 py-3.5 text-xs font-semibold text-texto-suave"
                    >
                      Data e hora
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-texto-suave">
                      Título
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-texto-suave">
                      Categoria
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-texto-suave">
                      Estado
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-texto-suave">
                      Alunos
                    </th>
                    <th
                      scope="col"
                      className="whitespace-nowrap px-5 py-3.5 text-xs font-semibold text-texto-suave"
                    >
                      Autor
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borda">
                  {lista.map((ocorrencia) => (
                    <tr key={ocorrencia.id} className="transition-colors hover:bg-subtil/80">
                      <td className="whitespace-nowrap px-5 py-3.5 text-sm tabular-nums text-texto-secundario">
                        {dataParaMostrar(ocorrencia.data)} {ocorrencia.hora}
                      </td>
                      <td className="px-4 py-3.5">
                        <Link
                          href={`/ocorrencias/${ocorrencia.id}`}
                          className="rounded text-sm font-semibold text-texto transition-colors hover:text-marinho hover:underline"
                        >
                          {ocorrencia.titulo}
                        </Link>
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge tom="neutro" icone={Tag}>
                          {ocorrencia.categoria}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5">
                        <BadgeEstadoOcorrencia estado={ocorrencia.estado} />
                      </td>
                      <td className="px-4 py-3.5 text-sm text-texto-secundario break-words">
                        {resumoAlunos(ocorrencia.alunos)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-sm text-texto-secundario">
                        {ocorrencia.autor.nome}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <ul className="flex flex-col gap-3 md:hidden">
            {lista.map((ocorrencia) => (
              <li key={ocorrencia.id} className="cartao-superficie p-4">
                <h2 className="text-base font-bold leading-snug text-texto">
                  <Link
                    href={`/ocorrencias/${ocorrencia.id}`}
                    className="rounded transition-colors hover:text-marinho hover:underline"
                  >
                    {ocorrencia.titulo}
                  </Link>
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <Badge tom="neutro" icone={Tag}>
                    {ocorrencia.categoria}
                  </Badge>
                  <BadgeEstadoOcorrencia estado={ocorrencia.estado} />
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-borda pt-3 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-texto-suave">Data e hora</dt>
                    <dd className="mt-0.5 tabular-nums text-texto-secundario">
                      {dataParaMostrar(ocorrencia.data)} {ocorrencia.hora}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-texto-suave">Autor</dt>
                    <dd className="mt-0.5 truncate text-texto-secundario">
                      {ocorrencia.autor.nome}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-xs font-medium text-texto-suave">Alunos</dt>
                    <dd className="mt-0.5 break-words text-texto">
                      {resumoAlunos(ocorrencia.alunos)}
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}