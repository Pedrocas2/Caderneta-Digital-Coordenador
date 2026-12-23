"use client";

import {
  BarChart3,
  CircleCheck,
  ClipboardList,
  Clock,
  LoaderCircle,
  RotateCcw,
  Search,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Button } from "@/components/ui/Button";
import { Campo } from "@/components/ui/Campo";
import { EmptyState } from "@/components/ui/EmptyState";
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

const ERRO_CARREGAR = "Não foi possível carregar o relatório. Tente novamente.";

function formatarNumero(valor: number): string {
  return new Intl.NumberFormat("pt-PT").format(valor);
}

function percentagem(parte: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((parte / total) * 100);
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

function CartaoKpi({
  titulo,
  valor,
  percentual,
  subtexto,
  icone: Icone,
  corFaixa,
  corIcone,
  corBarra,
}: {
  titulo: string;
  valor: number;
  percentual: number;
  subtexto: string;
  icone: LucideIcon;
  corFaixa: string;
  corIcone: string;
  corBarra: string;
}) {
  return (
    <div className="cartao-superficie relative overflow-hidden p-5">
      <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${corFaixa}`} />
      <div className="flex items-start justify-between gap-3">
        <dt className="text-sm font-medium text-texto-secundario">{titulo}</dt>
        <span
          aria-hidden="true"
          className={`flex size-9 shrink-0 items-center justify-center rounded-full ${corIcone}`}
        >
          <Icone className="size-4.5" />
        </span>
      </div>
      <dd className="mt-2 text-[32px] font-bold leading-none tracking-tight tabular-nums text-texto">
        {formatarNumero(valor)}
      </dd>
      <div className="mt-4 space-y-1.5">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutro-fundo">
          <div
            className={`h-full rounded-full transition-[width] duration-300 ${corBarra}`}
            style={{ width: `${percentual}%` }}
          />
        </div>
        <p className="text-xs tabular-nums text-texto-suave">{subtexto}</p>
      </div>
    </div>
  );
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

  const turmasOrdenadas = [...(relatorio?.turmas ?? [])].sort(
    (a, b) => b.total - a.total || a.designacao.localeCompare(b.designacao, "pt"),
  );
  const maiorTotalTurma = Math.max(...turmasOrdenadas.map((t) => t.total), 1);
  const totais = relatorio?.totaisGlobais;
  const temPeriodo = aplicados.dataInicio !== "" || aplicados.dataFim !== "";

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="text-[26px] font-bold leading-tight tracking-tight text-texto sm:text-[28px]">
          Relatórios de ocorrências
        </h1>
        <p className="text-sm text-texto-secundario">
          Consulta dos totais globais e distribuição por turma.
        </p>
      </div>

      <form role="search" onSubmit={aplicarFiltros} className="cartao-superficie p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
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

          <div className="grid grid-cols-2 gap-2.5 md:flex">
            <Button type="submit" className="w-full md:w-auto">
              <Search aria-hidden="true" className="size-4" />
              Pesquisar
            </Button>

            <Button variante="secundario" onClick={limparFiltros} className="w-full md:w-auto">
              <RotateCcw aria-hidden="true" className="size-4" />
              Limpar filtros
            </Button>
          </div>
        </div>
      </form>

      {carregando && (
        <div aria-busy="true" className="cartao-superficie p-6">
          <p className="flex items-center gap-2 text-sm font-medium text-texto-secundario">
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-marinho" />A
            carregar relatório…
          </p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[0, 1, 2].map((indice) => (
              <div key={indice} className="h-28 animate-pulse rounded-[14px] bg-neutro-fundo" />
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
          <section aria-label="Totais globais" className="flex flex-col gap-3">
            <h2 className="text-base font-bold text-texto">Resumo geral</h2>

            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <CartaoKpi
                titulo="Total de ocorrências"
                valor={totais.total}
                percentual={totais.total > 0 ? 100 : 0}
                subtexto={temPeriodo ? "No período seleccionado" : "Acumulado global"}
                icone={ClipboardList}
                corFaixa="bg-destaque"
                corIcone="bg-destaque-suave text-marinho"
                corBarra="bg-marinho"
              />
              <CartaoKpi
                titulo="Em curso"
                valor={totais.emCurso}
                percentual={percentagem(totais.emCurso, totais.total)}
                subtexto={`${percentagem(totais.emCurso, totais.total)}% do total`}
                icone={Clock}
                corFaixa="bg-amber-500"
                corIcone="bg-aviso-fundo text-aviso"
                corBarra="bg-amber-500"
              />
              <CartaoKpi
                titulo="Concluídas"
                valor={totais.concluidas}
                percentual={percentagem(totais.concluidas, totais.total)}
                subtexto={`${percentagem(totais.concluidas, totais.total)}% do total`}
                icone={CircleCheck}
                corFaixa="bg-emerald-600"
                corIcone="bg-sucesso-fundo text-sucesso"
                corBarra="bg-emerald-600"
              />
            </dl>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-bold text-texto">Ocorrências por turma</h2>

            {turmasOrdenadas.length === 0 ? (
              <div className="cartao-superficie">
                <EmptyState
                  icone={BarChart3}
                  titulo="Sem turmas registadas"
                  descricao="Não existem turmas disponíveis para apresentar no relatório."
                  compacto
                />
              </div>
            ) : (
              <>
                <div className="cartao-superficie hidden overflow-hidden md:block">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <caption className="sr-only">Relatório de ocorrências por turma</caption>

                      <thead className="border-b border-borda bg-subtil">
                        <tr>
                          <th
                            scope="col"
                            className="px-5 py-3.5 text-xs font-semibold text-texto-suave"
                          >
                            Turma
                          </th>
                          <th
                            scope="col"
                            className="w-48 px-4 py-3.5 text-xs font-semibold text-texto-suave"
                          >
                            Proporção
                          </th>
                          <th
                            scope="col"
                            className="px-4 py-3.5 text-right text-xs font-semibold text-texto-suave"
                          >
                            Total
                          </th>
                          <th
                            scope="col"
                            className="px-4 py-3.5 text-right text-xs font-semibold text-texto-suave"
                          >
                            Em curso
                          </th>
                          <th
                            scope="col"
                            className="px-5 py-3.5 text-right text-xs font-semibold text-texto-suave"
                          >
                            Concluídas
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-borda">
                        {turmasOrdenadas.map((turma) => {
                          const largura =
                            turma.total > 0 ? Math.round((turma.total / maiorTotalTurma) * 100) : 0;
                          return (
                            <tr key={turma.id} className="transition-colors hover:bg-subtil/80">
                              <th scope="row" className="px-5 py-3.5 text-left">
                                <span className="block text-sm font-semibold text-texto">
                                  {turma.designacao}
                                </span>
                                <span className="block text-xs font-normal text-texto-suave">
                                  {turma.curso} · {turma.classe}
                                </span>
                              </th>

                              <td className="px-4 py-3.5">
                                <div className="flex items-center gap-2.5">
                                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-neutro-fundo">
                                    <div
                                      className="h-full rounded-full bg-marinho/85 transition-[width] duration-300"
                                      style={{ width: `${largura}%` }}
                                    />
                                  </div>
                                  <span className="w-9 text-right text-xs tabular-nums text-texto-suave">
                                    {percentagem(turma.total, totais.total)}%
                                  </span>
                                </div>
                              </td>

                              <td className="px-4 py-3.5 text-right text-sm font-bold tabular-nums text-texto">
                                {formatarNumero(turma.total)}
                              </td>

                              <td className="px-4 py-3.5 text-right text-sm tabular-nums text-aviso">
                                {formatarNumero(turma.emCurso)}
                              </td>

                              <td className="px-5 py-3.5 text-right text-sm tabular-nums text-sucesso">
                                {formatarNumero(turma.concluidas)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                <ul className="flex flex-col gap-3 md:hidden">
                  {turmasOrdenadas.map((turma) => {
                    const largura =
                      turma.total > 0 ? Math.round((turma.total / maiorTotalTurma) * 100) : 0;
                    return (
                      <li key={turma.id} className="cartao-superficie p-4">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-base font-bold text-texto">{turma.designacao}</h3>
                            <p className="mt-0.5 text-xs text-texto-suave">
                              {turma.curso} · {turma.classe}
                            </p>
                          </div>
                          <span className="text-xs font-semibold tabular-nums text-texto-suave">
                            {percentagem(turma.total, totais.total)}%
                          </span>
                        </div>

                        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-neutro-fundo">
                          <div
                            className="h-full rounded-full bg-marinho/85 transition-[width] duration-300"
                            style={{ width: `${largura}%` }}
                          />
                        </div>

                        <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-borda pt-3 text-center">
                          <div>
                            <dt className="text-xs text-texto-suave">Total</dt>
                            <dd className="mt-0.5 text-sm font-bold tabular-nums text-texto">
                              {formatarNumero(turma.total)}
                            </dd>
                          </div>

                          <div>
                            <dt className="text-xs text-texto-suave">Em curso</dt>
                            <dd className="mt-0.5 text-sm font-semibold tabular-nums text-aviso">
                              {formatarNumero(turma.emCurso)}
                            </dd>
                          </div>

                          <div>
                            <dt className="text-xs text-texto-suave">Concluídas</dt>
                            <dd className="mt-0.5 text-sm font-semibold tabular-nums text-sucesso">
                              {formatarNumero(turma.concluidas)}
                            </dd>
                          </div>
                        </dl>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </section>
        </>
      )}
    </div>
  );
}