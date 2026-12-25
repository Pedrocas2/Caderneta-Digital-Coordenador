"use client";

import { LoaderCircle, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { dataParaMostrar, instanteParaMostrar } from "@/components/ocorrencias/formatacao";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { BadgeEstadoMedida } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { pedirJson } from "@/lib/api-cliente";
import {
  ESTADOS_MEDIDA,
  ROTULO_ESTADO_MEDIDA,
  TRANSICOES_ESTADO_MEDIDA,
  type EstadoMedida,
  type MedidaResumo,
} from "@/lib/validacao-medidas";
import { ModalEstadoMedida } from "./ModalEstadoMedida";

type Filtro = "TODOS" | EstadoMedida;

type Resultado = {
  filtro: Filtro;
  medidas: MedidaResumo[] | null;
  erro: string | null;
};

const FILTROS: readonly Filtro[] = ["TODOS", ...ESTADOS_MEDIDA];

const CLASSE_LIGACAO =
  "rounded-sm font-semibold text-marinho underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marinho";

export function ListaMedidas({ podeEditar }: { podeEditar: boolean }) {
  const [filtro, setFiltro] = useState<Filtro>("TODOS");
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [versao, setVersao] = useState(0);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [emEdicao, setEmEdicao] = useState<MedidaResumo | null>(null);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const devolverFoco = useRef(false);

  useEffect(() => {
    let cancelado = false;
    const url = filtro === "TODOS" ? "/api/medidas" : `/api/medidas?estado=${filtro}`;

    pedirJson<{ medidas: MedidaResumo[] }>(url).then((resposta) => {
      if (cancelado) return;
      const dados = resposta.ok ? resposta.dados : null;
      if (dados) {
        setResultado({ filtro, medidas: dados.medidas, erro: null });
        return;
      }
      // Se a falha for numa recarga, mantém a lista que já estava visível.
      setResultado((anterior) => ({
        filtro,
        medidas: anterior?.filtro === filtro ? anterior.medidas : null,
        erro: resposta.erro ?? "Não foi possível carregar as medidas.",
      }));
    });

    return () => {
      cancelado = true;
    };
  }, [filtro, versao]);

  // Se o botão que abriu o modal desapareceu, o foco vai para o título.
  useEffect(() => {
    if (!devolverFoco.current) return;
    devolverFoco.current = false;
    if (document.activeElement === document.body) tituloRef.current?.focus();
  }, [resultado]);

  const actual = resultado?.filtro === filtro ? resultado : null;
  const medidas = actual?.medidas ?? null;
  const erro = actual?.erro ?? null;
  const filtrado = filtro !== "TODOS";

  function mudarFiltro(novo: Filtro) {
    setSucesso(null);
    setFiltro(novo);
  }

  function tentarNovamente() {
    setResultado(null);
    setVersao((v) => v + 1);
  }

  function concluir() {
    setEmEdicao(null);
    setSucesso("Estado da medida actualizado com sucesso.");
    devolverFoco.current = true;
    setVersao((v) => v + 1);
  }

  function accao(medida: MedidaResumo) {
    if (TRANSICOES_ESTADO_MEDIDA[medida.estado].length === 0) {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs text-texto-suave">
          <Lock aria-hidden="true" className="size-3.5" />
          Estado final
        </span>
      );
    }
    return (
      <Button
        variante="secundario"
        tamanho="sm"
        onClick={() => {
          setSucesso(null);
          setEmEdicao(medida);
        }}
      >
        Actualizar estado
        <span className="sr-only">
          {` da medida ${medida.tipo} de ${medida.aluno.nomeCompleto}`}
        </span>
      </Button>
    );
  }

  function aluno(medida: MedidaResumo) {
    return (
      <div className="min-w-0 break-words">
        <Link href={`/alunos/${medida.aluno.id}`} className={CLASSE_LIGACAO}>
          {medida.aluno.nomeCompleto}
        </Link>
        <p className="text-xs tabular-nums text-texto-suave">{medida.aluno.turmaDesignacao}</p>
        <p className="text-xs tabular-nums text-texto-suave">
          Processo n.º {medida.aluno.numeroProcesso}
        </p>
      </div>
    );
  }

  function ocorrencia(medida: MedidaResumo) {
    return (
      <Link href={`/ocorrencias/${medida.ocorrenciaId}`} className={`${CLASSE_LIGACAO} break-words`}>
        {medida.ocorrenciaTitulo}
      </Link>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <header className="space-y-1">
        <h1
          ref={tituloRef}
          tabIndex={-1}
          className="text-2xl font-bold tracking-tight text-texto"
        >
          Medidas
        </h1>
        <p className="text-sm text-texto-secundario">
          {podeEditar
            ? "Acompanhe as medidas aplicadas e actualize o seu estado."
            : "Consulte as medidas aplicadas e o seu estado."}
        </p>
      </header>

      <div className="cartao-superficie flex flex-wrap items-end justify-between gap-3 p-4">
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-semibold text-texto">Filtrar por estado</legend>
          <div className="flex flex-wrap gap-2">
            {FILTROS.map((opcao) => (
              <label key={opcao} className="cursor-pointer">
                <input
                  type="radio"
                  name="filtro-estado-medida"
                  value={opcao}
                  checked={filtro === opcao}
                  onChange={() => mudarFiltro(opcao)}
                  className="peer sr-only"
                />
                <span className="inline-flex min-h-9 items-center rounded-full border border-borda-input px-3.5 text-sm font-semibold text-texto-secundario peer-checked:border-marinho peer-checked:bg-marinho peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-marinho">
                  {opcao === "TODOS" ? "Todos" : ROTULO_ESTADO_MEDIDA[opcao]}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        {filtrado && (
          <Button variante="secundario" tamanho="sm" onClick={() => mudarFiltro("TODOS")}>
            Limpar filtros
          </Button>
        )}
      </div>

      {sucesso && (
        <AlertBanner tipo="sucesso" aoFechar={() => setSucesso(null)}>
          {sucesso}
        </AlertBanner>
      )}

      {erro && (
        <div className="flex flex-col items-start gap-2">
          <AlertBanner tipo="erro">{erro}</AlertBanner>
          <Button variante="secundario" tamanho="sm" onClick={tentarNovamente}>
            Tentar novamente
          </Button>
        </div>
      )}

      {!actual && (
        <p role="status" className="flex items-center gap-2 text-sm text-texto-secundario">
          <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-marinho" />A
          carregar medidas…
        </p>
      )}

      {medidas?.length === 0 && (
        <div className="cartao-superficie">
          {filtrado ? (
            <EmptyState
              icone={ShieldCheck}
              titulo="Nenhuma medida com o filtro seleccionado"
              descricao={`Não há medidas no estado «${ROTULO_ESTADO_MEDIDA[filtro]}».`}
              acao={
                <Button variante="secundario" tamanho="sm" onClick={() => mudarFiltro("TODOS")}>
                  Limpar filtros
                </Button>
              }
            />
          ) : (
            <EmptyState
              icone={ShieldCheck}
              titulo="Sem medidas registadas"
              descricao="As medidas aplicadas nas ocorrências aparecem aqui."
            />
          )}
        </div>
      )}

      {medidas && medidas.length > 0 && (
        <>
          <p role="status" className="text-sm tabular-nums text-texto-secundario">
            {medidas.length === 1 ? "1 medida" : `${medidas.length} medidas`}
          </p>

          <div className="cartao-superficie hidden overflow-x-auto lg:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Medidas aplicadas aos alunos</caption>
              <thead className="border-b border-borda bg-subtil text-xs text-texto-secundario">
                <tr>
                  <th scope="col" className="px-3 py-3 font-semibold">Aluno</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Ocorrência</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Tipo</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Aplicação</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Estado</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Última actualização</th>
                  {podeEditar && (
                    <th scope="col" className="px-3 py-3 font-semibold">Acção</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-borda">
                {medidas.map((medida) => (
                  <tr key={medida.id} className="align-top">
                    <td className="px-3 py-3">{aluno(medida)}</td>
                    <td className="px-3 py-3">{ocorrencia(medida)}</td>
                    <td className="px-3 py-3 text-texto">{medida.tipo}</td>
                    <td className="whitespace-nowrap px-3 py-3 tabular-nums text-texto-secundario">
                      {dataParaMostrar(medida.dataAplicacao)}
                    </td>
                    <td className="px-3 py-3">
                      <BadgeEstadoMedida estado={medida.estado} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 tabular-nums text-texto-secundario">
                      {instanteParaMostrar(medida.actualizadoEm)}
                    </td>
                    {podeEditar && <td className="px-3 py-3">{accao(medida)}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="grid gap-3 md:grid-cols-2 lg:hidden">
            {medidas.map((medida) => (
              <li
                key={medida.id}
                className="cartao-superficie flex min-w-0 flex-col gap-3 p-4 text-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  {aluno(medida)}
                  <BadgeEstadoMedida estado={medida.estado} />
                </div>
                <dl className="flex flex-col gap-1.5 text-texto-secundario">
                  <div>
                    <dt className="inline font-semibold">Ocorrência: </dt>
                    <dd className="inline">{ocorrencia(medida)}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">Tipo: </dt>
                    <dd className="inline">{medida.tipo}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">Aplicada em: </dt>
                    <dd className="inline whitespace-nowrap tabular-nums">
                      {dataParaMostrar(medida.dataAplicacao)}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">Actualizada: </dt>
                    <dd className="inline whitespace-nowrap tabular-nums">
                      {instanteParaMostrar(medida.actualizadoEm)}
                    </dd>
                  </div>
                </dl>
                {podeEditar && (
                  <div className="mt-auto border-t border-borda pt-3">{accao(medida)}</div>
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      {podeEditar && (
        <ModalEstadoMedida
          medida={emEdicao}
          aoFechar={() => setEmEdicao(null)}
          aoGuardar={concluir}
        />
      )}
    </div>
  );
}