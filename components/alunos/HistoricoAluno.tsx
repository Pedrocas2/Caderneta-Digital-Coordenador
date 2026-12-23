"use client";

import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  ClipboardList,
  Clock,
  GraduationCap,
  Hash,
  LoaderCircle,
  MapPin,
  School,
  ShieldCheck,
  Tag,
  User,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { dataParaMostrar, instanteParaMostrar } from "@/components/ocorrencias/formatacao";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Avatar } from "@/components/ui/Avatar";
import {
  Badge,
  BadgeActivo,
  BadgeEstadoMedida,
  BadgeEstadoOcorrencia,
  BadgeTurno,
} from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { pedirJson } from "@/lib/api-cliente";
import { ROTULO_TURNO } from "@/lib/validacao-turmas-alunos";

type Autor = { id: number; nome: string };

type Medida = {
  id: number;
  tipo: string;
  descricao: string;
  dataAplicacao: string;
  estado: "PENDENTE" | "EM_CUMPRIMENTO" | "CUMPRIDA";
  autor: Autor;
  criadoEm: string;
  actualizadoEm: string;
};

type Ocorrencia = {
  id: number;
  titulo: string;
  categoria: string;
  data: string;
  hora: string;
  local: string;
  descricao: string;
  estado: "ABERTA" | "EM_ACOMPANHAMENTO" | "RESOLVIDA";
  observacao: string | null;
  autor: Autor;
  criadoEm: string;
  actualizadoEm: string;
  medidas: Medida[];
};

type Historico = {
  aluno: {
    id: number;
    nomeCompleto: string;
    numeroProcesso: string;
    estado: "ACTIVO" | "INACTIVO";
    turma: {
      id: number;
      designacao: string;
      turno: "MANHA" | "TARDE" | "NOITE";
      curso: string;
      classe: string;
      anoLectivo: string;
    };
  };
  ocorrencias: Ocorrencia[];
};

type Resultado = { chave: string; dados: Historico | null; erro: string | null };

const MENSAGEM_ERRO = "Não foi possível carregar o histórico do aluno. Tente novamente.";

function Dado({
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

function CartaoMedida({ medida }: { medida: Medida }) {
  return (
    <li className="min-w-0 rounded-[12px] border border-borda border-l-[3px] border-l-destaque bg-subtil p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="break-words text-sm font-semibold text-texto">{medida.tipo}</span>
        <BadgeEstadoMedida estado={medida.estado} />
      </div>
      <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-texto-secundario">
        {medida.descricao}
      </p>
      <p className="mt-2 break-words text-xs tabular-nums text-texto-suave">
        Aplicada em {dataParaMostrar(medida.dataAplicacao)} por {medida.autor.nome} · Actualizada
        em {instanteParaMostrar(medida.actualizadoEm)}
      </p>
    </li>
  );
}

function CartaoOcorrencia({ ocorrencia }: { ocorrencia: Ocorrencia }) {
  return (
    <li className="cartao-superficie min-w-0 p-5 md:p-6">
      <article className="flex flex-col gap-4">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
          <h3 className="min-w-0 text-lg font-bold leading-snug text-texto break-words">
            <Link
              href={`/ocorrencias/${ocorrencia.id}`}
              className="rounded transition-colors hover:text-marinho hover:underline"
            >
              {ocorrencia.titulo}
            </Link>
          </h3>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Badge tom="neutro" icone={Tag}>
              {ocorrencia.categoria}
            </Badge>
            <BadgeEstadoOcorrencia estado={ocorrencia.estado} />
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <Dado rotulo="Data e hora" icone={CalendarDays} tabular>
            {`${dataParaMostrar(ocorrencia.data)}, ${ocorrencia.hora}`}
          </Dado>
          <Dado rotulo="Local" icone={MapPin}>
            {ocorrencia.local}
          </Dado>
          <Dado rotulo="Registada por" icone={User}>
            {ocorrencia.autor.nome}
          </Dado>
        </dl>

        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-texto-secundario">
          {ocorrencia.descricao}
        </p>

        {ocorrencia.observacao && (
          <div className="rounded-[12px] border border-blue-200/70 bg-destaque-suave px-4 py-3 text-sm text-texto">
            <span className="font-semibold text-marinho">Observação sobre o aluno: </span>
            <span className="whitespace-pre-wrap break-words text-texto-secundario">
              {ocorrencia.observacao}
            </span>
          </div>
        )}

        <div className="border-t border-borda pt-4">
          {ocorrencia.medidas.length === 0 ? (
            <p className="text-sm text-texto-suave">
              Sem medidas aplicadas a este aluno nesta ocorrência.
            </p>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck aria-hidden="true" className="size-4 text-marinho" />
                <h4 className="text-sm font-bold text-texto">Medidas</h4>
                <Badge tom="neutro">{ocorrencia.medidas.length}</Badge>
              </div>
              <ul className="flex flex-col gap-3">
                {ocorrencia.medidas.map((medida) => (
                  <CartaoMedida key={medida.id} medida={medida} />
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>
    </li>
  );
}

export function HistoricoAluno({ alunoId }: { alunoId: number }) {
  const [tentativa, setTentativa] = useState(0);
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const chave = `${alunoId}:${tentativa}`;

  useEffect(() => {
    let cancelado = false;
    void pedirJson<Historico>(`/api/alunos/${alunoId}/historico`).then((resposta) => {
      if (cancelado) return;
      if (resposta.ok && resposta.dados) {
        setResultado({ chave, dados: resposta.dados, erro: null });
      } else {
        setResultado({ chave, dados: null, erro: resposta.erro ?? MENSAGEM_ERRO });
      }
    });
    return () => {
      cancelado = true;
    };
  }, [alunoId, chave]);

  const actual = resultado?.chave === chave ? resultado : null;
  const historico = actual?.dados;

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Link
        href="/alunos"
        className="inline-flex items-center gap-2 self-start rounded-[10px] px-1 py-1 text-sm font-semibold text-texto-secundario transition-colors hover:text-marinho hover:underline"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Voltar aos alunos
      </Link>

      {!actual && (
        <div aria-busy="true" className="cartao-superficie p-6">
          <p role="status" className="flex items-center gap-2 text-sm font-medium text-texto-secundario">
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-marinho" />A
            carregar histórico…
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {[0, 1, 2].map((indice) => (
              <div key={indice} className="h-12 animate-pulse rounded-[10px] bg-neutro-fundo" />
            ))}
          </div>
        </div>
      )}

      {actual?.erro && (
        <div className="flex flex-col items-start gap-3">
          <AlertBanner tipo="erro">{actual.erro}</AlertBanner>
          <Button onClick={() => setTentativa((n) => n + 1)} variante="secundario">
            Tentar de novo
          </Button>
        </div>
      )}

      {historico && (
        <>
          <header className="cartao-superficie p-5 md:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                <Avatar nome={historico.aluno.nomeCompleto} tamanho="lg" />
                <div className="min-w-0">
                  <h1 className="break-words text-2xl font-bold leading-tight tracking-tight text-texto lg:text-[28px]">
                    {historico.aluno.nomeCompleto}
                  </h1>
                  <p className="mt-1 text-sm tabular-nums text-texto-secundario">
                    Processo n.º {historico.aluno.numeroProcesso} ·{" "}
                    {historico.aluno.turma.designacao}
                  </p>
                </div>
              </div>
              <div className="self-start sm:self-center">
                <BadgeActivo activo={historico.aluno.estado === "ACTIVO"} />
              </div>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Dado rotulo="N.º de processo" icone={Hash} tabular>
                {historico.aluno.numeroProcesso}
              </Dado>
              <Dado rotulo="Turma" icone={School}>
                {historico.aluno.turma.designacao}
              </Dado>
              <Dado rotulo="Turno" icone={Clock}>
                <BadgeTurno turno={ROTULO_TURNO[historico.aluno.turma.turno]} />
              </Dado>
              <Dado rotulo="Curso" icone={BookOpen}>
                {historico.aluno.turma.curso}
              </Dado>
              <Dado rotulo="Classe" icone={GraduationCap}>
                {historico.aluno.turma.classe}
              </Dado>
              <Dado rotulo="Ano lectivo" icone={CalendarDays} tabular>
                {historico.aluno.turma.anoLectivo}
              </Dado>
            </dl>
          </header>

          <section aria-labelledby="titulo-historico" className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <h2 id="titulo-historico" className="text-xl font-bold tracking-tight text-texto">
                Histórico
              </h2>
              <Badge tom="neutro">{historico.ocorrencias.length}</Badge>
            </div>

            {historico.ocorrencias.length === 0 ? (
              <div className="cartao-superficie">
                <EmptyState
                  icone={ClipboardList}
                  titulo="Sem registos no histórico"
                  descricao="Este aluno ainda não tem ocorrências nem medidas registadas."
                  compacto
                />
              </div>
            ) : (
              <ol className="flex flex-col gap-4">
                {historico.ocorrencias.map((ocorrencia) => (
                  <CartaoOcorrencia key={ocorrencia.id} ocorrencia={ocorrencia} />
                ))}
              </ol>
            )}
          </section>
        </>
      )}
    </div>
  );
}