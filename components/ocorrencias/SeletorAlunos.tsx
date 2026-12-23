"use client";

import { Plus, Search, Users, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Campo } from "@/components/ui/Campo";
import { EmptyState } from "@/components/ui/EmptyState";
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
        rotulo="Pesquisar aluno"
        obrigatorio
        iconeEsquerda={Search}
        placeholder="Nome ou n.º de processo…"
        autoComplete="off"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        erro={erro}
      />

      {termo !== "" && (
        <div
          aria-busy={estado === "a-pesquisar"}
          className="overflow-hidden rounded-[12px] border border-borda bg-white shadow-xs"
        >
          {estado === "a-pesquisar" && (
            <p className="p-3 text-sm text-texto-secundario">A pesquisar…</p>
          )}
          {estado === "erro" && (
            <p className="p-3 text-sm text-erro">Não foi possível pesquisar. Tente novamente.</p>
          )}
          {estado === "pronto" && disponiveis.length === 0 && (
            <p className="p-3 text-sm text-texto-secundario">
              Nenhum aluno activo encontrado para «{termo}».
            </p>
          )}
          {estado === "pronto" && disponiveis.length > 0 && (
            <ul className="divide-y divide-borda">
              {disponiveis.map((aluno) => (
                <li
                  key={aluno.id}
                  className="flex flex-col gap-2.5 p-3 transition-colors hover:bg-subtil sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Avatar nome={aluno.nomeCompleto} tamanho="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-texto">
                        {aluno.nomeCompleto}
                      </p>
                      <p className="text-xs tabular-nums text-texto-suave">
                        {aluno.numeroProcesso} · {aluno.turma.designacao}
                      </p>
                    </div>
                  </div>
                  <Button
                    variante="secundario"
                    tamanho="sm"
                    onClick={() => adicionar(aluno)}
                    aria-label={`Adicionar ${aluno.nomeCompleto} à ocorrência`}
                    className="w-full shrink-0 sm:w-auto"
                  >
                    <Plus aria-hidden="true" className="size-3.5" />
                    Adicionar
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="flex items-center justify-between gap-2 border-t border-borda pt-3">
        <span aria-live="polite" className="text-sm font-semibold text-texto">
          {total === 1 ? "1 aluno seleccionado" : `${total} alunos seleccionados`}
        </span>
        {total > 0 && <Badge tom="info">{total}</Badge>}
      </div>

      {total === 0 ? (
        <div className="rounded-[12px] border border-dashed border-borda-input bg-subtil/60">
          <EmptyState
            icone={Users}
            titulo="Sem alunos seleccionados"
            descricao="Pesquise por nome ou n.º de processo para associar alunos."
            compacto
          />
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {/* Chips compactos removíveis */}
          <div className="flex flex-wrap gap-1.5">
            {seleccionados.map((aluno) => (
              <span
                key={`chip-${aluno.id}`}
                className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-destaque-suave py-1 pl-2.5 pr-1 text-xs font-semibold text-marinho ring-1 ring-inset ring-marinho/15"
              >
                <span className="truncate">{aluno.nomeCompleto}</span>
                <button
                  type="button"
                  onClick={() => retirar(aluno.id)}
                  aria-label={`Retirar ${aluno.nomeCompleto} da ocorrência`}
                  className="inline-flex size-5 shrink-0 items-center justify-center rounded-full text-marinho/70 transition-colors hover:bg-marinho/15 hover:text-marinho"
                >
                  <X aria-hidden="true" className="size-3" />
                </button>
              </span>
            ))}
          </div>

          <ul className="flex flex-col gap-3">
            {seleccionados.map((aluno) => (
              <li
                key={aluno.id}
                className="rounded-[14px] border border-borda bg-subtil p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Avatar nome={aluno.nomeCompleto} tamanho="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-texto">
                        {aluno.nomeCompleto}
                      </p>
                      <p className="text-xs tabular-nums text-texto-suave">
                        {aluno.numeroProcesso} · {aluno.turmaDesignacao}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => retirar(aluno.id)}
                    aria-label={`Retirar ${aluno.nomeCompleto} da ocorrência`}
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] text-texto-suave transition-colors hover:bg-erro-fundo hover:text-erro"
                  >
                    <X aria-hidden="true" className="size-4" />
                  </button>
                </div>
                <div className="mt-3">
                  <Campo
                    id={`observacao-${aluno.id}`}
                    rotulo="Observação"
                    opcional
                    placeholder="Nota específica sobre este aluno…"
                    autoComplete="off"
                    value={aluno.observacao}
                    onChange={(evento) => alterarObservacao(aluno.id, evento.target.value)}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}