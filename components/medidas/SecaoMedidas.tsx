"use client";

import { useEffect, useRef, useState } from "react";
import { Tag } from "lucide-react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Badge, BadgeEstadoMedida } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { dataParaMostrar, instanteParaMostrar } from "@/components/ocorrencias/formatacao";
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
      className="flex min-w-0 flex-col gap-4 rounded-lg border border-gray-300 bg-white p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="titulo-medidas"
          ref={tituloRef}
          tabIndex={-1}
          className="text-lg font-bold text-gray-800"
        >
          Medidas
        </h2>
        {!somenteLeitura && (
          <Button
            onClick={() => {
              setSucesso(null);
              setAAdicionar(true);
            }}
          >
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
          <Button variante="secundario" onClick={recarregar}>
            Tentar novamente
          </Button>
        </div>
      )}

      {medidas === null && !erroCarga && (
        <p role="status" className="text-gray-700">
          A carregar medidas…
        </p>
      )}

      {medidas?.length === 0 && (
        <p className="text-gray-700">Ainda não há medidas registadas nesta ocorrência.</p>
      )}

      {medidas && medidas.length > 0 && (
        <ul className="flex flex-col gap-3">
          {medidas.map((medida) => (
            <li
              key={medida.id}
              className="flex min-w-0 flex-col gap-2 rounded-md border border-gray-300 p-3"
            >
              <div className="min-w-0">
                <h3 className="break-words font-semibold text-gray-800">
                  {medida.aluno.nomeCompleto}
                </h3>
                <p className="break-words text-sm text-gray-600">
                  {medida.aluno.turmaDesignacao} · Processo n.º {medida.aluno.numeroProcesso}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge tom="neutro" icone={Tag}>
                  {medida.tipo}
                </Badge>
                <BadgeEstadoMedida estado={medida.estado} />
              </div>

              <p className="whitespace-pre-wrap break-words text-gray-800">{medida.descricao}</p>

              <dl className="flex flex-col gap-1 break-words text-sm text-gray-600">
                <div>
                  <dt className="inline font-semibold">Data de aplicação: </dt>
                  <dd className="inline">{dataParaMostrar(medida.dataAplicacao)}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">Autor: </dt>
                  <dd className="inline">{medida.autor.nome}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">Última actualização: </dt>
                  <dd className="inline">{instanteParaMostrar(medida.actualizadoEm)}</dd>
                </div>
              </dl>

              {!somenteLeitura && TRANSICOES_ESTADO_MEDIDA[medida.estado].length > 0 && (
                <div>
                  <Button
                    variante="secundario"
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
                </div>
              )}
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