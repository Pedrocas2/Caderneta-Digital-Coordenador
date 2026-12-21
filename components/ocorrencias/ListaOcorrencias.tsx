"use client";

import { ListFilter, LoaderCircle, Plus, Search, Tag } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  dataParaMostrar,
  resumoAlunos,
} from "@/components/ocorrencias/formatacao";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Badge, BadgeEstadoOcorrencia } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Campo, Seletor } from "@/components/ui/Campo";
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
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border-2 border-marinho bg-marinho px-4 text-base font-semibold text-white transition-colors hover:border-marinho-escuro hover:bg-marinho-escuro sm:w-auto";
const CLASSE_LIGACAO = "font-semibold text-foco underline break-words";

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
  const temFiltros = Object.values(aplicados).some((valor) => valor !== "");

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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-800 lg:text-[28px] lg:leading-9">Ocorrências</h1>
        {!somenteLeitura && (
          <Link href="/ocorrencias/nova" className={CLASSE_LINK_BOTAO}>
            <Plus aria-hidden="true" className="size-5" />
            Nova ocorrência
          </Link>
        )}
      </div>

      <div className="rounded-lg border border-gray-300 bg-white p-4 md:p-6">
        <Button
          variante="secundario"
          onClick={() => setFiltrosAbertos((aberto) => !aberto)}
          aria-expanded={filtrosAbertos}
          aria-controls="filtros-ocorrencias"
          className="w-full md:hidden"
        >
          <ListFilter aria-hidden="true" className="size-5" />
          {filtrosAbertos ? "Ocultar filtros" : "Mostrar filtros"}
        </Button>

        <form
          id="filtros-ocorrencias"
          role="search"
          onSubmit={aoFiltrar}
          noValidate
          className={`${filtrosAbertos ? "mt-4 block" : "hidden"} md:mt-0 md:block`}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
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
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Button type="submit" className="w-full sm:w-auto">
              <Search aria-hidden="true" className="size-5" />
              Filtrar
            </Button>
            <Button variante="secundario" onClick={limparFiltros} className="w-full sm:w-auto">
              Limpar filtros
            </Button>
          </div>
        </form>
      </div>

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
          <Button variante="secundario" onClick={() => aplicar(aplicados)}>
            Tentar de novo
          </Button>
        </div>
      )}

      {!carregando && !erroCarregar && lista.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-gray-300 bg-white p-6 text-center">
          <p>
            {temFiltros
              ? "Nenhuma ocorrência encontrada com estes filtros."
              : "Ainda não há ocorrências registadas."}
          </p>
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
              <caption className="sr-only">Lista de ocorrências, da mais recente para a mais antiga</caption>
              <thead className="bg-gray-200">
                <tr>
                  {["Data e hora", "Título", "Categoria", "Estado", "Alunos", "Autor"].map((titulo) => (
                    <th key={titulo} scope="col" className="px-4 py-3 text-sm font-semibold">
                      {titulo}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lista.map((ocorrencia) => (
                  <tr key={ocorrencia.id} className="border-t border-gray-300 align-top">
                    <td className="px-4 py-3 whitespace-nowrap">
                      {dataParaMostrar(ocorrencia.data)} {ocorrencia.hora}
                    </td>
                    <td className="px-4 py-3">
                      <Link href={`/ocorrencias/${ocorrencia.id}`} className={CLASSE_LIGACAO}>
                        {ocorrencia.titulo}
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <Badge tom="neutro" icone={Tag}>
                        {ocorrencia.categoria}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <BadgeEstadoOcorrencia estado={ocorrencia.estado} />
                    </td>
                    <td className="px-4 py-3 break-words">{resumoAlunos(ocorrencia.alunos)}</td>
                    <td className="px-4 py-3 break-words">{ocorrencia.autor.nome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="flex flex-col gap-4 md:hidden">
            {lista.map((ocorrencia) => (
              <li key={ocorrencia.id} className="rounded-lg border border-gray-300 bg-white p-4">
                <h2 className="text-lg font-semibold">
                  <Link href={`/ocorrencias/${ocorrencia.id}`} className={CLASSE_LIGACAO}>
                    {ocorrencia.titulo}
                  </Link>
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge tom="neutro" icone={Tag}>
                    {ocorrencia.categoria}
                  </Badge>
                  <BadgeEstadoOcorrencia estado={ocorrencia.estado} />
                </div>
                <dl className="mt-3 flex flex-col gap-1">
                  <div className="flex gap-1">
                    <dt className="font-semibold">Data e hora:</dt>
                    <dd>
                      {dataParaMostrar(ocorrencia.data)} {ocorrencia.hora}
                    </dd>
                  </div>
                  <div className="flex gap-1">
                    <dt className="font-semibold">Alunos:</dt>
                    <dd className="break-words">{resumoAlunos(ocorrencia.alunos)}</dd>
                  </div>
                  <div className="flex gap-1">
                    <dt className="font-semibold">Autor:</dt>
                    <dd className="break-words">{ocorrencia.autor.nome}</dd>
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