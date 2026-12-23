"use client";

import { ArrowLeft, LoaderCircle, Tag } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { SecaoMedidas } from "@/components/medidas/SecaoMedidas";
import { instanteParaMostrar, dataParaMostrar } from "@/components/ocorrencias/formatacao";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Badge, BadgeEstadoOcorrencia } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Seletor } from "@/components/ui/Campo";
import { pedirJson } from "@/lib/api-cliente";
import {
  ESTADOS_OCORRENCIA,
  ROTULO_ESTADO_OCORRENCIA,
  type EstadoOcorrencia,
  type OcorrenciaDetalhe,
} from "@/lib/validacao-ocorrencias";
import { ROTULO_TURNO } from "@/lib/validacao-turmas-alunos";

type Mensagem = { id: number; tipo: "sucesso" | "erro"; texto: string };
type ErroDetalhe = { texto: string; naoEncontrada: boolean };

const MENSAGEM_ERRO_CARREGAR = "Não foi possível carregar a ocorrência. Tente novamente.";
const OPCOES_ESTADO = ESTADOS_OCORRENCIA.map((valor) => ({
  valor,
  texto: ROTULO_ESTADO_OCORRENCIA[valor],
}));
const CLASSE_VOLTAR =
  "inline-flex min-h-11 items-center gap-1 self-start font-semibold text-foco underline";

function LinkVoltar() {
  return (
    <Link href="/ocorrencias" className={CLASSE_VOLTAR}>
      <ArrowLeft aria-hidden="true" className="size-5" />
      Voltar às ocorrências
    </Link>
  );
}

type Props = { ocorrenciaId: number; somenteLeitura: boolean; criada: boolean };

export function DetalheOcorrencia({ ocorrenciaId, somenteLeitura, criada }: Props) {
  const [ocorrencia, setOcorrencia] = useState<OcorrenciaDetalhe | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<ErroDetalhe | null>(null);
  const [novoEstado, setNovoEstado] = useState<string>("");
  const [aActualizar, setAActualizar] = useState(false);
  const [mensagem, setMensagem] = useState<Mensagem | null>(null);
  const [mostrarCriada, setMostrarCriada] = useState(criada);

  const recarregar = useCallback(async () => {
    const resposta = await pedirJson<{ ocorrencia: OcorrenciaDetalhe }>(
      `/api/ocorrencias/${ocorrenciaId}`,
    );
    if (resposta.ok && resposta.dados) {
      setOcorrencia(resposta.dados.ocorrencia);
      setNovoEstado(resposta.dados.ocorrencia.estado);
      setErro(null);
    } else {
      setErro({
        texto: resposta.erro ?? MENSAGEM_ERRO_CARREGAR,
        naoEncontrada: resposta.status === 404,
      });
    }
    setCarregando(false);
  }, [ocorrenciaId]);

  useEffect(() => {
    let cancelado = false;
    void pedirJson<{ ocorrencia: OcorrenciaDetalhe }>(`/api/ocorrencias/${ocorrenciaId}`).then(
      (resposta) => {
        if (cancelado) return;
        if (resposta.ok && resposta.dados) {
          setOcorrencia(resposta.dados.ocorrencia);
          setNovoEstado(resposta.dados.ocorrencia.estado);
          setErro(null);
        } else {
          setErro({
            texto: resposta.erro ?? MENSAGEM_ERRO_CARREGAR,
            naoEncontrada: resposta.status === 404,
          });
        }
        setCarregando(false);
      },
    );
    return () => {
      cancelado = true;
    };
  }, [ocorrenciaId]);

  function fecharCriada() {
    setMostrarCriada(false);
    // Limpa o ?criada=1 do endereço, para o aviso não voltar ao recarregar a página.
    window.history.replaceState(null, "", window.location.pathname);
  }

  async function actualizarEstado() {
    if (!ocorrencia || aActualizar || novoEstado === ocorrencia.estado) return;

    setAActualizar(true);
    const resposta = await pedirJson(`/api/ocorrencias/${ocorrencia.id}`, {
      metodo: "PATCH",
      corpo: { estado: novoEstado },
    });
    setAActualizar(false);

    if (resposta.ok) {
      setMensagem({
        id: Date.now(),
        tipo: "sucesso",
        texto: `Estado da ocorrência actualizado para ${ROTULO_ESTADO_OCORRENCIA[novoEstado as EstadoOcorrencia]}.`,
      });
      await recarregar();
    } else {
      setMensagem({
        id: Date.now(),
        tipo: "erro",
        texto: resposta.campos.estado ?? resposta.erro ?? "Não foi possível guardar. Tente novamente.",
      });
    }
  }

  if (carregando) {
    return (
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
    );
  }

  if (erro || !ocorrencia) {
    return (
      <div className="flex flex-col items-start gap-4">
        <LinkVoltar />
        <AlertBanner tipo="erro">{erro?.texto ?? MENSAGEM_ERRO_CARREGAR}</AlertBanner>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <LinkVoltar />

      {mostrarCriada && (
        <AlertBanner tipo="sucesso" aoFechar={fecharCriada}>
          Ocorrência registada com sucesso.
        </AlertBanner>
      )}
      {mensagem && (
        <AlertBanner key={mensagem.id} tipo={mensagem.tipo} aoFechar={() => setMensagem(null)}>
          {mensagem.texto}
        </AlertBanner>
      )}

      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-bold text-gray-800 break-words lg:text-[28px] lg:leading-9">
          {ocorrencia.titulo}
        </h1>
        <div className="flex flex-wrap gap-2">
          <Badge tom="neutro" icone={Tag}>
            {ocorrencia.categoria}
          </Badge>
          <BadgeEstadoOcorrencia estado={ocorrencia.estado} />
        </div>
      </div>

      <section className="rounded-lg border border-gray-300 bg-white p-4 sm:p-6">
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-semibold text-gray-600">Data e hora</dt>
            <dd>
              {dataParaMostrar(ocorrencia.data)} {ocorrencia.hora}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-gray-600">Local</dt>
            <dd className="break-words">{ocorrencia.local}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-gray-600">Autor</dt>
            <dd>{ocorrencia.autor.nome}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-gray-600">Registada em</dt>
            <dd>{instanteParaMostrar(ocorrencia.criadoEm)}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-gray-600">Actualizada em</dt>
            <dd>{instanteParaMostrar(ocorrencia.actualizadoEm)}</dd>
          </div>
        </dl>

        <h2 className="mt-6 text-lg font-semibold">Descrição</h2>
        <p className="mt-2 whitespace-pre-wrap break-words">{ocorrencia.descricao}</p>
      </section>

      <section aria-labelledby="titulo-alunos-envolvidos" className="flex flex-col gap-3">
        <h2 id="titulo-alunos-envolvidos" className="text-lg font-semibold">
          Alunos envolvidos
        </h2>
        <ul className="flex flex-col gap-3">
          {ocorrencia.alunos.map((aluno) => (
            <li key={aluno.id} className="rounded-lg border border-gray-300 bg-white p-4">
              <p className="font-semibold break-words">{aluno.nomeCompleto}</p>
              <p className="text-gray-600">
                {aluno.turma.designacao} ({ROTULO_TURNO[aluno.turma.turno]}) · N.º de processo:{" "}
                {aluno.numeroProcesso}
              </p>
              {aluno.observacao && <p className="mt-1 break-words">{aluno.observacao}</p>}
            </li>
          ))}
        </ul>
      </section>

      {!somenteLeitura && (
        <section
          aria-labelledby="titulo-estado"
          className="flex flex-col gap-4 rounded-lg border border-gray-300 bg-white p-4 sm:p-6"
        >
          <h2 id="titulo-estado" className="text-lg font-semibold">
            Estado da ocorrência
          </h2>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="sm:w-72">
              <Seletor
                id="ocorrencia-estado"
                rotulo="Estado"
                opcoes={OPCOES_ESTADO}
                value={novoEstado}
                onChange={(evento) => setNovoEstado(evento.target.value)}
              />
            </div>
            <Button
              onClick={actualizarEstado}
              aProcessar={aActualizar}
              textoAProcessar="A guardar…"
              desactivado={novoEstado === ocorrencia.estado}
              className="w-full sm:w-auto"
            >
              Actualizar estado
            </Button>
          </div>
        </section>
      )}

      <SecaoMedidas
        ocorrenciaId={ocorrencia.id}
        alunos={ocorrencia.alunos}
        somenteLeitura={somenteLeitura}
      />
    </div>
  );
}