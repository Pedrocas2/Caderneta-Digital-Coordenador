"use client";

import { LoaderCircle, Plus, ShieldCheck, Tag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { dataParaMostrar, instanteParaMostrar } from "@/components/ocorrencias/formatacao";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Avatar } from "@/components/ui/Avatar";
import { Badge, BadgeEstadoMedida } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { pedirJson } from "@/lib/api-cliente";
import { TRANSICOES_ESTADO_MEDIDA, type MedidaResumo } from "@/lib/validacao-medidas";
import type { OcorrenciaDetalhe } from "@/lib/validacao-ocorrencias";
import { ModalEstadoMedida } from "./ModalEstadoMedida";
import { ModalNovaMedida } from "./ModalNovaMedida";

type Props = {
  ocorrenciaId: number;
  alunos: OcorrenciaDetalhe["alunos"];
  somenteLeitura: boolean;
};

export function SecaoMedidas({ ocorrenciaId, alunos, somenteLeitura }: Props) {
  const [medidas, setMedidas] = useState<MedidaResumo[] | null>(null);
  const [erroCarga, setErroCarga] = useState<string | null>(null);
  const [versao, setVersao] = useState(0);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [aAdicionar, setAAdicionar] = useState(false);
  const [emEdicao, setEmEdicao] = useState<MedidaResumo | null>(null);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const devolverFoco = useRef(false);

  useEffect(() => {
    let cancelado = false;
    pedirJson<{ medidas: MedidaResumo[] }>(`/api/medidas?ocorrencia=${ocorrenciaId}`).then(
      (resposta) => {
        if (cancelado) return;
        if (resposta.ok && resposta.dados) {
          setMedidas(resposta.dados.medidas);
          setErroCarga(null);
        } else {
          setErroCarga(resposta.erro ?? "Não foi possível carregar as medidas.");
        }
      },
    );
    return () => {
      cancelado = true;
    };
  }, [ocorrenciaId, versao]);

  // Se o botão que abriu o modal desapareceu (medida cumprida), o foco vai para o título.
  useEffect(() => {
    if (!devolverFoco.current) return;
    devolverFoco.current = false;
    if (document.activeElement === document.body) tituloRef.current?.focus();
  }, [medidas]);

  function recarregar() {
    setErroCarga(null);
    setVersao((v) => v + 1);
  }

  function concluir(mensagem: string) {
    setAAdicionar(false);
    setEmEdicao(null);
    setSucesso(mensagem);
    devolverFoco.current = true;
    recarregar();
  }

  return (
    <section
      aria-labelledby="titulo-medidas"
      className="cartao-superficie flex min-w-0 flex-col gap-4 p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck aria-hidden="true" className="size-4 text-marinho" />
          <h2
            id="titulo-medidas"
            ref={tituloRef}
            tabIndex={-1}
            className="text-lg font-bold tracking-tight text-texto"
          >
            Medidas
          </h2>
          {medidas && <Badge tom="neutro">{medidas.length}</Badge>}
        </div>
        {!somenteLeitura && (
          <Button
            pilula
            tamanho="sm"
            onClick={() => {
              setSucesso(null);
              setAAdicionar(true);
            }}
          >
            <Plus aria-hidden="true" className="size-3.5" />
            Adicionar medida
          </Button>
        )}
      </div>

      {sucesso && (
        <AlertBanner tipo="sucesso" aoFechar={() => setSucesso(null)}>
          {sucesso}
        </AlertBanner>
      )}

      {erroCarga && (
        <div className="flex flex-col items-start gap-2">
          <AlertBanner tipo="erro">{erroCarga}</AlertBanner>
          <Button variante="secundario" tamanho="sm" onClick={recarregar}>
            Tentar novamente
          </Button>
        </div>
      )}

      {medidas === null && !erroCarga && (
        <p role="status" className="flex items-center gap-2 text-sm text-texto-secundario">
          <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-marinho" />A
          carregar medidas…
        </p>
      )}

      {medidas?.length === 0 && (
        <div className="rounded-[12px] border border-dashed border-borda-input bg-subtil/60">
          <EmptyState
            icone={ShieldCheck}
            titulo="Sem medidas registadas"
            descricao="Ainda não há medidas aplicadas nesta ocorrência."
            compacto
          />
        </div>
      )}

      {medidas && medidas.length > 0 && (
        <ul className="flex flex-col gap-3">
          {medidas.map((medida) => (
            <li
              key={medida.id}
              className="flex min-w-0 flex-col gap-3 rounded-[12px] border border-borda border-l-[3px] border-l-destaque bg-subtil p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Avatar nome={medida.aluno.nomeCompleto} tamanho="sm" />
                  <div className="min-w-0">
                    <h3 className="break-words text-sm font-semibold text-texto">
                      {medida.aluno.nomeCompleto}
                    </h3>
                    <p className="break-words text-xs tabular-nums text-texto-suave">
                      {medida.aluno.turmaDesignacao} · Processo n.º {medida.aluno.numeroProcesso}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <Badge tom="neutro" icone={Tag}>
                    {medida.tipo}
                  </Badge>
                  <BadgeEstadoMedida estado={medida.estado} />
                </div>
              </div>

              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-texto-secundario">
                {medida.descricao}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-borda/80 pt-3">
                <dl className="flex flex-wrap gap-x-4 gap-y-1 text-xs tabular-nums text-texto-suave">
                  <div>
                    <dt className="inline font-semibold text-texto-secundario">Aplicada em: </dt>
                    <dd className="inline">{dataParaMostrar(medida.dataAplicacao)}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-texto-secundario">Autor: </dt>
                    <dd className="inline">{medida.autor.nome}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-texto-secundario">Actualizada: </dt>
                    <dd className="inline">{instanteParaMostrar(medida.actualizadoEm)}</dd>
                  </div>
                </dl>

                {!somenteLeitura && TRANSICOES_ESTADO_MEDIDA[medida.estado].length > 0 && (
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
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {!somenteLeitura && (
        <>
          <ModalNovaMedida
            aberto={aAdicionar}
            ocorrenciaId={ocorrenciaId}
            alunos={alunos}
            aoFechar={() => setAAdicionar(false)}
            aoGuardar={() => concluir("Medida adicionada com sucesso.")}
          />
          <ModalEstadoMedida
            medida={emEdicao}
            aoFechar={() => setEmEdicao(null)}
            aoGuardar={() => concluir("Estado da medida actualizado com sucesso.")}
          />
        </>
      )}
    </section>
  );
}