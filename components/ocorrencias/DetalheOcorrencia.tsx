"use client";

import {
  ArrowLeft,
  CalendarDays,
  Clock,
  History,
  LoaderCircle,
  MapPin,
  Tag,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { SecaoMedidas } from "@/components/medidas/SecaoMedidas";
import { dataParaMostrar, instanteParaMostrar } from "@/components/ocorrencias/formatacao";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Avatar } from "@/components/ui/Avatar";
import { Badge, BadgeEstadoOcorrencia, BadgeTurno } from "@/components/ui/Badge";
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

function LinkVoltar() {
  return (
    <Link
      href="/ocorrencias"
      className="inline-flex items-center gap-2 self-start rounded-[10px] px-1 py-1 text-sm font-semibold text-texto-secundario transition-colors hover:text-marinho hover:underline"
    >
      <ArrowLeft aria-hidden="true" className="size-4" />
      Voltar às ocorrências
    </Link>
  );
}

function DadoDetalhe({
  rotulo,
  icone: Icone,
  tabular = false,
  children,
}: {
  rotulo: string;
  icone: LucideIcon;
  tabular?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 items-start gap-2.5 rounded-[12px] bg-subtil px-3.5 py-2.5">
      <Icone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-texto-suave" />
      <div className="min-w-0">
        <dt className="text-xs font-medium text-texto-suave">{rotulo}</dt>
        <dd
          className={`mt-0.5 break-words text-sm font-semibold text-texto ${
            tabular ? "tabular-nums" : ""
          }`}
        >
          {children}
        </dd>
      </div>
    </div>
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
        texto:
          resposta.campos.estado ?? resposta.erro ?? "Não foi possível guardar. Tente novamente.",
      });
    }
  }

  if (carregando) {
    return (
      <div aria-busy="true" className="cartao-superficie p-6">
        <p className="flex items-center gap-2 text-sm font-medium text-texto-secundario">
          <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-marinho" />A
          carregar ocorrência…
        </p>
        <div className="mt-4 flex flex-col gap-3">
          {[0, 1, 2].map((indice) => (
            <div key={indice} className="h-12 animate-pulse rounded-[10px] bg-neutro-fundo" />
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
        <h1 className="break-words text-2xl font-bold leading-tight tracking-tight text-texto lg:text-[28px]">
          {ocorrencia.titulo}
        </h1>
        <div className="flex flex-wrap gap-2">
          <Badge tom="neutro" icone={Tag}>
            {ocorrencia.categoria}
          </Badge>
          <BadgeEstadoOcorrencia estado={ocorrencia.estado} />
        </div>
      </div>

      <section className="cartao-superficie p-5 sm:p-6">
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <DadoDetalhe rotulo="Data e hora" icone={CalendarDays} tabular>
            {`${dataParaMostrar(ocorrencia.data)} ${ocorrencia.hora}`}
          </DadoDetalhe>
          <DadoDetalhe rotulo="Local" icone={MapPin}>
            {ocorrencia.local}
          </DadoDetalhe>
          <DadoDetalhe rotulo="Autor" icone={User}>
            {ocorrencia.autor.nome}
          </DadoDetalhe>
          <DadoDetalhe rotulo="Registada em" icone={Clock} tabular>
            {instanteParaMostrar(ocorrencia.criadoEm)}
          </DadoDetalhe>
          <DadoDetalhe rotulo="Actualizada em" icone={History} tabular>
            {instanteParaMostrar(ocorrencia.actualizadoEm)}
          </DadoDetalhe>
        </dl>

        <div className="mt-5 border-t border-borda pt-5">
          <h2 className="text-base font-bold text-texto">Descrição</h2>
          <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-texto-secundario">
            {ocorrencia.descricao}
          </p>
        </div>
      </section>

      <section aria-labelledby="titulo-alunos-envolvidos" className="cartao-superficie p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Users aria-hidden="true" className="size-4 text-marinho" />
          <h2 id="titulo-alunos-envolvidos" className="text-lg font-bold tracking-tight text-texto">
            Alunos envolvidos
          </h2>
          <Badge tom="neutro">{ocorrencia.alunos.length}</Badge>
        </div>
        <ul className="mt-4 flex flex-col gap-3">
          {ocorrencia.alunos.map((aluno) => (
            <li
              key={aluno.id}
              className="flex flex-col gap-2 rounded-[14px] border border-borda bg-subtil p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar nome={aluno.nomeCompleto} tamanho="md" />
                  <div className="min-w-0">
                    <Link
                      href={`/alunos/${aluno.id}`}
                      className="break-words text-sm font-semibold text-texto transition-colors hover:text-marinho hover:underline"
                    >
                      {aluno.nomeCompleto}
                    </Link>
                    <p className="text-xs tabular-nums text-texto-suave">
                      {aluno.turma.designacao} · Processo n.º {aluno.numeroProcesso}
                    </p>
                  </div>
                </div>
                <BadgeTurno turno={ROTULO_TURNO[aluno.turma.turno]} />
              </div>
              {aluno.observacao && (
                <p className="rounded-[10px] border border-blue-200/60 bg-white px-3 py-2 text-sm text-texto-secundario break-words">
                  <span className="font-semibold text-marinho">Observação: </span>
                  {aluno.observacao}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      {!somenteLeitura && (
        <section
          aria-labelledby="titulo-estado"
          className="cartao-superficie flex flex-col gap-4 p-5 sm:p-6"
        >
          <h2 id="titulo-estado" className="text-lg font-bold tracking-tight text-texto">
            Estado da ocorrência
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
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