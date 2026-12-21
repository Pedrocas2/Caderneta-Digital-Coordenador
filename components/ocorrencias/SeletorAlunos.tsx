"use client";

import { Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Campo } from "@/components/ui/Campo";
import { pedirJson } from "@/lib/api-cliente";
import type { AlunoApi } from "@/lib/validacao-turmas-alunos";

export type AlunoSeleccionado = {
  id: number;
  nomeCompleto: string;
  numeroProcesso: string;
  turmaDesignacao: string;
  observacao: string;
};

export const ID_PESQUISA_ALUNO = "pesquisa-aluno";

type Estado = "inactivo" | "a-pesquisar" | "pronto" | "erro";

type Props = {
  seleccionados: AlunoSeleccionado[];
  aoAlterar: (novos: AlunoSeleccionado[]) => void;
  erro?: string;
};

function focarPesquisa() {
  document.getElementById(ID_PESQUISA_ALUNO)?.focus();
}

// Selector de vários alunos (Design Guide 5.2): pesquisa por nome ou n.º de processo
// (só alunos activos, via GET /api/alunos) e cartões com observação opcional.
export function SeletorAlunos({ seleccionados, aoAlterar, erro }: Props) {
  const [texto, setTexto] = useState("");
  const [resultados, setResultados] = useState<AlunoApi[]>([]);
  const [estado, setEstado] = useState<Estado>("inactivo");

  const termo = texto.trim();

  useEffect(() => {
    if (termo === "") return;
    let cancelado = false;
    const temporizador = setTimeout(async () => {
      setEstado("a-pesquisar");
      const resposta = await pedirJson<{ alunos: AlunoApi[] }>(
        `/api/alunos?estado=ACTIVO&limite=10&q=${encodeURIComponent(termo)}`,
      );
      if (cancelado) return;
      if (resposta.ok && resposta.dados) {
        setResultados(resposta.dados.alunos);
        setEstado("pronto");
      } else {
        setEstado("erro");
      }
    }, 300);
    return () => {
      cancelado = true;
      clearTimeout(temporizador);
    };
  }, [termo]);

  // RN21: um aluno já escolhido não volta a aparecer nos resultados.
  const disponiveis = resultados.filter(
    (aluno) => !seleccionados.some((escolhido) => escolhido.id === aluno.id),
  );

  function adicionar(aluno: AlunoApi) {
    aoAlterar([
      ...seleccionados,
      {
        id: aluno.id,
        nomeCompleto: aluno.nomeCompleto,
        numeroProcesso: aluno.numeroProcesso,
        turmaDesignacao: aluno.turma.designacao,
        observacao: "",
      },
    ]);
    setTexto("");
    focarPesquisa();
  }

  function retirar(id: number) {
    aoAlterar(seleccionados.filter((aluno) => aluno.id !== id));
    focarPesquisa();
  }

  function alterarObservacao(id: number, observacao: string) {
    aoAlterar(seleccionados.map((aluno) => (aluno.id === id ? { ...aluno, observacao } : aluno)));
  }

  const total = seleccionados.length;

  return (
    <div className="flex flex-col gap-4">
      <Campo
        id={ID_PESQUISA_ALUNO}
        rotulo="Pesquisar aluno por nome ou n.º de processo"
        obrigatorio
        autoComplete="off"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        erro={erro}
      />

      {termo !== "" && (
        <div aria-busy={estado === "a-pesquisar"} className="rounded-md border border-gray-300">
          {estado === "a-pesquisar" && <p className="p-3 text-gray-600">A pesquisar…</p>}
          {estado === "erro" && (
            <p className="p-3 text-erro">Não foi possível pesquisar. Tente novamente.</p>
          )}
          {estado === "pronto" && disponiveis.length === 0 && (
            <p className="p-3 text-gray-600">Nenhum aluno activo encontrado para «{termo}».</p>
          )}
          {estado === "pronto" && disponiveis.length > 0 && (
            <ul className="divide-y divide-gray-300">
              {disponiveis.map((aluno) => (
                <li key={aluno.id} className="flex flex-col gap-2 p-3 sm:flex-row sm:items-center">
                  <p className="flex-1 break-words">
                    <span className="font-semibold">{aluno.nomeCompleto}</span> ·{" "}
                    {aluno.numeroProcesso} · {aluno.turma.designacao}
                  </p>
                  <Button
                    variante="secundario"
                    onClick={() => adicionar(aluno)}
                    aria-label={`Adicionar ${aluno.nomeCompleto} à ocorrência`}
                    className="w-full sm:w-auto"
                  >
                    <Plus aria-hidden="true" className="size-5" />
                    Adicionar
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <p aria-live="polite" className="font-semibold">
        {total === 1 ? "1 aluno seleccionado" : `${total} alunos seleccionados`}
      </p>

      {total === 0 ? (
        <p className="text-gray-600">
          Ainda não escolheu alunos. Pesquise por nome ou n.º de processo.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {seleccionados.map((aluno) => (
            <li key={aluno.id} className="rounded-lg border border-gray-300 bg-gray-50 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <p className="font-semibold break-words">{aluno.nomeCompleto}</p>
                  <p className="text-sm text-gray-600">
                    N.º de processo: {aluno.numeroProcesso} · Turma: {aluno.turmaDesignacao}
                  </p>
                </div>
                <Button
                  variante="secundario"
                  onClick={() => retirar(aluno.id)}
                  aria-label={`Retirar ${aluno.nomeCompleto} da ocorrência`}
                  className="w-full sm:w-auto"
                >
                  <X aria-hidden="true" className="size-5" />
                  Retirar
                </Button>
              </div>
              <div className="mt-3">
                <Campo
                  id={`observacao-${aluno.id}`}
                  rotulo="Observação"
                  opcional
                  autoComplete="off"
                  value={aluno.observacao}
                  onChange={(evento) => alterarObservacao(aluno.id, evento.target.value)}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}