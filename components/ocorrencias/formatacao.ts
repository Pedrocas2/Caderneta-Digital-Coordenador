// Apresentação de datas e listas das ocorrências (AD03: tudo em Africa/Luanda).
import type { AlunoResumo } from "@/lib/validacao-ocorrencias";

const FUSO = "Africa/Luanda";

const formatoData = new Intl.DateTimeFormat("pt-PT", {
  timeZone: FUSO,
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

const formatoHora = new Intl.DateTimeFormat("pt-PT", {
  timeZone: FUSO,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

// A API devolve a data como AAAA-MM-DD (já em hora de Luanda): só se reordena.
export function dataParaMostrar(data: string): string {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

// Para criado_em e actualizado_em, que a API devolve como instante ISO.
export function instanteParaMostrar(iso: string): string {
  const instante = new Date(iso);
  return `${formatoData.format(instante)} ${formatoHora.format(instante)}`;
}

export function resumoAlunos(alunos: AlunoResumo[]): string {
  if (alunos.length === 0) return "—";
  const nomes = alunos.slice(0, 3).map((aluno) => aluno.nomeCompleto);
  const resto = alunos.length - nomes.length;
  return resto > 0 ? `${nomes.join(", ")} e mais ${resto}` : nomes.join(", ");
}