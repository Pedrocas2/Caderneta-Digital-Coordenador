"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Button } from "@/components/ui/Button";
import { Campo } from "@/components/ui/Campo";
import { pedirJson } from "@/lib/api-cliente";

type Totais = {
  total: number;
  emCurso: number;
  concluidas: number;
};

type LinhaTurma = Totais & {
  id: number;
  designacao: string;
  turno: string;
  curso: string;
  classe: string;
  anoLectivo: string;
  activa: boolean;
};

type Relatorio = {
  periodo: {
    dataInicio: string | null;
    dataFim: string | null;
  };
  turmas: LinhaTurma[];
  totaisGlobais: Totais;
};

type Filtros = {
  dataInicio: string;
  dataFim: string;
};

const SEM_FILTROS: Filtros = {
  dataInicio: "",
  dataFim: "",
};

const ERRO_CARREGAR =
  "Não foi possível carregar o relatório. Tente novamente.";

function formatarNumero(valor: number): string {
  return new Intl.NumberFormat("pt-PT").format(valor);
}

function urlRelatorio(filtros: Filtros): string {
  const parametros = new URLSearchParams();

  if (filtros.dataInicio) {
    parametros.set("dataInicio", filtros.dataInicio);
  }

  if (filtros.dataFim) {
    parametros.set("dataFim", filtros.dataFim);
  }

  const consulta = parametros.toString();

  return consulta
    ? `/api/relatorios/ocorrencias-por-turma?${consulta}`
    : "/api/relatorios/ocorrencias-por-turma";
}

export function RelatorioOcorrenciasTurma() {
  const [relatorio, setRelatorio] = useState<Relatorio | null>(null);
  const [dataInicio, setDataInicio] = useState("");
  const [dataFim, setDataFim] = useState("");
  const [aplicados, setAplicados] = useState<Filtros>(SEM_FILTROS);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const buscar = useCallback(async (filtros: Filtros) => {
    setCarregando(true);
    setErro(null);

    try {
      const resposta = await pedirJson<Relatorio>(urlRelatorio(filtros));

      if (resposta.ok && resposta.dados) {
        setRelatorio(resposta.dados);
      } else {
        setErro(resposta.erro ?? ERRO_CARREGAR);
      }
    } catch {
      setErro(ERRO_CARREGAR);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    let cancelado = false;

    void pedirJson<Relatorio>(urlRelatorio(SEM_FILTROS))
      .then((resposta) => {
        if (cancelado) return;
        if (resposta.ok && resposta.dados) {
          setRelatorio(resposta.dados);
        } else {
          setErro(resposta.erro ?? ERRO_CARREGAR);
        }
      })
      .catch(() => {
        if (cancelado) return;
        setErro(ERRO_CARREGAR);
      })
      .finally(() => {
        if (cancelado) return;
        setCarregando(false);
      });

    return () => {
      cancelado = true;
    };
  }, []);

  function aplicarFiltros(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const filtros = {
      dataInicio,
      dataFim,
    };

    setAplicados(filtros);
    void buscar(filtros);
  }

  function limparFiltros() {
    setDataInicio("");
    setDataFim("");
    setAplicados(SEM_FILTROS);
    void buscar(SEM_FILTROS);
  }

  function tentarNovamente() {
    void buscar(aplicados);
  }

  const turmas = relatorio?.turmas ?? [];
  const totais = relatorio?.totaisGlobais;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 lg:text-[28px] lg:leading-9">
          Relatórios de ocorrências
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Consulta das ocorrências registadas por turma.
        </p>
      </div>

      <form
        onSubmit={aplicarFiltros}
        className="rounded-lg border border-gray-300 bg-white p-4 md:p-6"
      >
        <h2 className="mb-4 font-semibold text-gray-800">
          Filtrar por período
        </h2>

        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          <div className="md:flex-1">
            <Campo
              id="data-inicio"
              rotulo="Data de início"
              type="date"
              value={dataInicio}
              onChange={(evento) => setDataInicio(evento.target.value)}
              max={dataFim || undefined}
            />
          </div>

          <div className="md:flex-1">
            <Campo
              id="data-fim"
              rotulo="Data de fim"
              type="date"
              value={dataFim}
              onChange={(evento) => setDataFim(evento.target.value)}
              min={dataInicio || undefined}
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" className="w-full sm:w-auto">
              Pesquisar
            </Button>

            <Button
              variante="secundario"
              onClick={limparFiltros}
              className="w-full sm:w-auto"
            >
              Limpar filtros
            </Button>
          </div>
        </div>
      </form>

      {carregando && (
        <div
          aria-busy="true"
          className="rounded-lg border border-gray-300 bg-white p-6"
        >
          <p className="font-medium text-gray-600">
            A carregar relatório...
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {[0, 1, 2].map((indice) => (
              <div
                key={indice}
                className="h-12 animate-pulse rounded bg-gray-200"
              />
            ))}
          </div>
        </div>
      )}

      {!carregando && erro && (
        <div className="flex flex-col items-start gap-3">
          <AlertBanner tipo="erro">{erro}</AlertBanner>
          <Button variante="secundario" onClick={tentarNovamente}>
            Tentar novamente
          </Button>
        </div>
      )}

      {!carregando && !erro && totais && (
        <>
          <section aria-label="Totais globais" className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Resumo geral
            </h2>

            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-gray-300 bg-white p-4">
                <dt className="text-sm font-medium text-gray-600">
                  Total de ocorrências
                </dt>
                <dd className="mt-2 text-3xl font-bold text-gray-800">
                  {formatarNumero(totais.total)}
                </dd>
              </div>

              <div className="rounded-lg border border-gray-300 bg-white p-4">
                <dt className="text-sm font-medium text-gray-600">
                  Em curso
                </dt>
                <dd className="mt-2 text-3xl font-bold text-gray-800">
                  {formatarNumero(totais.emCurso)}
                </dd>
              </div>

              <div className="rounded-lg border border-gray-300 bg-white p-4">
                <dt className="text-sm font-medium text-gray-600">
                  Concluídas
                </dt>
                <dd className="mt-2 text-3xl font-bold text-gray-800">
                  {formatarNumero(totais.concluidas)}
                </dd>
              </div>
            </dl>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Ocorrências por turma
            </h2>

            {turmas.length === 0 ? (
              <div className="rounded-lg border border-gray-300 bg-white p-6 text-center">
                Não existem turmas registadas.
              </div>
            ) : (
              <>
                <div className="hidden overflow-x-auto rounded-lg border border-gray-300 bg-white md:block">
                  <table className="w-full text-left">
                    <caption className="sr-only">
                      Relatório de ocorrências por turma
                    </caption>

                    <thead className="bg-gray-200">
                      <tr>
                        {[
                          "Turma",
                          "Total",
                          "Em curso",
                          "Concluídas",
                        ].map((titulo) => (
                          <th
                            key={titulo}
                            scope="col"
                            className="px-4 py-3 text-sm font-semibold"
                          >
                            {titulo}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {turmas.map((turma) => (
                        <tr
                          key={turma.id}
                          className="border-t border-gray-300 align-top"
                        >
                          <th
                            scope="row"
                            className="px-4 py-3 text-left font-semibold"
                          >
                            {turma.designacao}
                            <span className="block text-sm font-normal text-gray-600">
                              {turma.curso} · {turma.classe}
                            </span>
                          </th>

                          <td className="px-4 py-3">
                            {formatarNumero(turma.total)}
                          </td>

                          <td className="px-4 py-3">
                            {formatarNumero(turma.emCurso)}
                          </td>

                          <td className="px-4 py-3">
                            {formatarNumero(turma.concluidas)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <ul className="flex flex-col gap-4 md:hidden">
                  {turmas.map((turma) => (
                    <li
                      key={turma.id}
                      className="rounded-lg border border-gray-300 bg-white p-4"
                    >
                      <h3 className="font-semibold text-gray-800">
                        {turma.designacao}
                      </h3>

                      <p className="mt-1 text-sm text-gray-600">
                        {turma.curso} · {turma.classe}
                      </p>

                      <dl className="mt-4 grid grid-cols-2 gap-3">
                        <div>
                          <dt className="text-sm text-gray-600">
                            Total
                          </dt>
                          <dd className="font-semibold">
                            {formatarNumero(turma.total)}
                          </dd>
                        </div>

                        <div>
                          <dt className="text-sm text-gray-600">
                            Em curso
                          </dt>
                          <dd className="font-semibold">
                            {formatarNumero(turma.emCurso)}
                          </dd>
                        </div>

                        <div>
                          <dt className="text-sm text-gray-600">
                            Concluídas
                          </dt>
                          <dd className="font-semibold">
                            {formatarNumero(turma.concluidas)}
                          </dd>
                        </div>
                      </dl>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        </>
      )}
    </div>
  );
}
