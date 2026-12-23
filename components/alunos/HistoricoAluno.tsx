"use client";

import { ArrowLeft, LoaderCircle, Tag } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { dataParaMostrar, instanteParaMostrar } from "@/components/ocorrencias/formatacao";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Badge, BadgeActivo, BadgeEstadoMedida, BadgeEstadoOcorrencia } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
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
const FOCO = "rounded focus-visible:outline-2 focus-visible:outline-offset-2";

function Dado({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-sm font-semibold text-gray-600">{rotulo}</dt>
      <dd className="break-words">{valor}</dd>
    </div>
  );
}

function CartaoMedida({ medida }: { medida: Medida }) {
  return (
    <li className="min-w-0 border-l-4 border-gray-300 pl-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-semibold break-words">{medida.tipo}</span>
        <BadgeEstadoMedida estado={medida.estado} />
      </div>
      <p className="mt-1 whitespace-pre-wrap break-words">{medida.descricao}</p>
      <p className="mt-1 text-sm break-words text-gray-600">
        Aplicada em {dataParaMostrar(medida.dataAplicacao)} por {medida.autor.nome}. Actualizada em{" "}
        {instanteParaMostrar(medida.actualizadoEm)}.
      </p>
    </li>
  );
}

function CartaoOcorrencia({ ocorrencia }: { ocorrencia: Ocorrencia }) {
  return (
    <li className="min-w-0 rounded-lg border border-gray-300 bg-white p-4 md:p-6">
      <article className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold break-words">
            <Link href={`/ocorrencias/${ocorrencia.id}`} className={`underline ${FOCO}`}>
              {ocorrencia.titulo}
            </Link>
          </h3>
          <div className="flex flex-wrap gap-2">
            <Badge tom="neutro" icone={Tag}>
              {ocorrencia.categoria}
            </Badge>
            <BadgeEstadoOcorrencia estado={ocorrencia.estado} />
          </div>
        </div>

        <dl className="grid gap-3 sm:grid-cols-3">
          <Dado
            rotulo="Data e hora"
            valor={`${dataParaMostrar(ocorrencia.data)}, ${ocorrencia.hora}`}
          />
          <Dado rotulo="Local" valor={ocorrencia.local} />
          <Dado rotulo="Registada por" valor={ocorrencia.autor.nome} />
        </dl>

        <p className="whitespace-pre-wrap break-words">{ocorrencia.descricao}</p>

        {ocorrencia.observacao && (
          <p className="whitespace-pre-wrap break-words">
            <span className="font-semibold">Observação sobre o aluno: </span>
            {ocorrencia.observacao}
          </p>
        )}

        <div className="border-t border-gray-300 pt-4">
          {ocorrencia.medidas.length === 0 ? (
            <p className="text-sm text-gray-600">
              Sem medidas aplicadas a este aluno nesta ocorrência.
            </p>
          ) : (
            <>
              <h4 className="font-semibold">Medidas</h4>
              <ul className="mt-3 flex flex-col gap-4">
                {ocorrencia.medidas.map((medida) => (
                  <CartaoMedida key={medida.id} medida={medida} />
                ))}
              </ul>
            </>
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
      <Link href="/alunos" className={`inline-flex items-center gap-2 self-start font-semibold underline ${FOCO}`}>
        <ArrowLeft aria-hidden="true" className="size-5" />
        Voltar aos alunos
      </Link>

      {!actual && (
        <div aria-busy="true" className="rounded-lg border border-gray-300 bg-white p-6">
          <p role="status" className="flex items-center gap-2 font-medium text-gray-600">
            <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />A carregar…
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {[0, 1, 2].map((indice) => (
              <div key={indice} className="h-12 animate-pulse rounded bg-gray-200" />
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
          <header className="rounded-lg border border-gray-300 bg-white p-4 md:p-6">
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:justify-between">
              <h1 className="min-w-0 text-2xl font-bold break-words text-gray-800 lg:text-[28px] lg:leading-9">
                {historico.aluno.nomeCompleto}
              </h1>
              <BadgeActivo activo={historico.aluno.estado === "ACTIVO"} />
            </div>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Dado rotulo="N.º de processo" valor={historico.aluno.numeroProcesso} />
              <Dado rotulo="Turma" valor={historico.aluno.turma.designacao} />
              <Dado rotulo="Turno" valor={ROTULO_TURNO[historico.aluno.turma.turno]} />
              <Dado rotulo="Curso" valor={historico.aluno.turma.curso} />
              <Dado rotulo="Classe" valor={historico.aluno.turma.classe} />
              <Dado rotulo="Ano lectivo" valor={historico.aluno.turma.anoLectivo} />
            </dl>
          </header>

          <section aria-labelledby="titulo-historico" className="flex flex-col gap-4">
            <h2 id="titulo-historico" className="text-xl font-bold text-gray-800">
              Histórico
            </h2>
            {historico.ocorrencias.length === 0 ? (
              <p className="rounded-lg border border-gray-300 bg-white p-6 text-center">
                Este aluno ainda não tem ocorrências nem medidas registadas.
              </p>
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