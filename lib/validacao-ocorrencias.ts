// Validações, constantes e tipos de ocorrências (RN17 a RN23).
// Não importa nada do servidor, por isso os componentes cliente podem usar este ficheiro.
import {
  parseIdPositivo,
  type EstadoAluno,
  type TurnoAula,
} from "@/lib/validacao-turmas-alunos";

// A base de dados guarda a categoria pelo texto exacto (como no seed e em dados-ficticios.md).
export const CATEGORIAS_OCORRENCIA = [
  "Indisciplina",
  "Agressão",
  "Falta de respeito",
  "Outro",
] as const;
export const ESTADOS_OCORRENCIA = ["ABERTA", "EM_ACOMPANHAMENTO", "RESOLVIDA"] as const;

export type CategoriaOcorrencia = (typeof CATEGORIAS_OCORRENCIA)[number];
export type EstadoOcorrencia = (typeof ESTADOS_OCORRENCIA)[number];

export const ROTULO_ESTADO_OCORRENCIA: Record<EstadoOcorrencia, string> = {
  ABERTA: "Aberta",
  EM_ACOMPANHAMENTO: "Em acompanhamento",
  RESOLVIDA: "Resolvida",
};

export const MAXIMO_ALUNOS_POR_OCORRENCIA = 50;
export const MENSAGEM_ALUNO_INEXISTENTE =
  "Um dos alunos seleccionados não existe. Actualize a lista e tente de novo.";

export function mensagemAlunoInactivo(nome: string): string {
  return `O aluno ${nome} está inactivo e não pode ser associado a novas ocorrências.`;
}

// ---- Tipos das respostas da API (usados pelos ecrãs) ----

export type AlunoResumo = { id: number; nomeCompleto: string; turmaDesignacao: string };

export type OcorrenciaResumo = {
  id: number;
  titulo: string;
  categoria: CategoriaOcorrencia;
  estado: EstadoOcorrencia;
  data: string; // AAAA-MM-DD, hora de Luanda
  hora: string; // hh:mm, hora de Luanda
  autor: { id: number; nome: string };
  alunos: AlunoResumo[];
};

export type AlunoDaOcorrencia = {
  id: number;
  nomeCompleto: string;
  numeroProcesso: string;
  estado: EstadoAluno;
  observacao: string | null;
  turma: { id: number; designacao: string; turno: TurnoAula };
};

export type OcorrenciaDetalhe = {
  id: number;
  titulo: string;
  categoria: CategoriaOcorrencia;
  estado: EstadoOcorrencia;
  data: string;
  hora: string;
  local: string;
  descricao: string;
  autor: { id: number; nome: string };
  criadoEm: string; // instante ISO; formatar em Africa/Luanda
  actualizadoEm: string;
  alunos: AlunoDaOcorrencia[];
};

// ---- Validações (devolvem a mensagem em português, ou null se válido) ----

export function validarTitulo(valor: string): string | null {
  return valor === "" ? "Indique o título da ocorrência." : null;
}

export function validarCategoria(valor: unknown): string | null {
  return CATEGORIAS_OCORRENCIA.includes(valor as CategoriaOcorrencia)
    ? null
    : "Escolha a categoria: Indisciplina, Agressão, Falta de respeito ou Outro.";
}

export function ehDataValida(texto: string): boolean {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto);
  if (!partes) return false;
  const ano = Number(partes[1]);
  const mes = Number(partes[2]);
  const dia = Number(partes[3]);
  const data = new Date(Date.UTC(ano, mes - 1, dia));
  return (
    data.getUTCFullYear() === ano && data.getUTCMonth() === mes - 1 && data.getUTCDate() === dia
  );
}

export function validarData(valor: string): string | null {
  if (valor === "") return "Indique a data da ocorrência.";
  return ehDataValida(valor) ? null : "A data não é válida. Use o formato AAAA-MM-DD.";
}

export function validarHora(valor: string): string | null {
  if (valor === "") return "Indique a hora da ocorrência.";
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(valor)
    ? null
    : "A hora não é válida. Use o formato hh:mm.";
}

export function validarLocal(valor: string): string | null {
  return valor === "" ? "Indique o local da ocorrência." : null;
}

export function validarDescricao(valor: string): string | null {
  return valor === "" ? "Descreva o que aconteceu." : null;
}

export function validarEstadoOcorrencia(valor: unknown): string | null {
  return ESTADOS_OCORRENCIA.includes(valor as EstadoOcorrencia)
    ? null
    : "Escolha o estado: Aberta, Em acompanhamento ou Resolvida.";
}

export type AlunoEntrada = { alunoId: number; observacao: string | null };

// RN17 e RN21: pelo menos 1 aluno e sem repetidos. A observação é opcional.
export function validarAlunos(valor: unknown): { erro: string | null; alunos: AlunoEntrada[] } {
  if (!Array.isArray(valor) || valor.length === 0) {
    return { erro: "Seleccione pelo menos um aluno.", alunos: [] };
  }
  if (valor.length > MAXIMO_ALUNOS_POR_OCORRENCIA) {
    return {
      erro: `Uma ocorrência não pode ter mais de ${MAXIMO_ALUNOS_POR_OCORRENCIA} alunos.`,
      alunos: [],
    };
  }

  const vistos = new Set<number>();
  const alunos: AlunoEntrada[] = [];
  for (const item of valor) {
    const objecto =
      item !== null && typeof item === "object" ? (item as Record<string, unknown>) : null;
    const alunoId = objecto ? parseIdPositivo(objecto.alunoId) : null;
    if (alunoId === null) {
      return {
        erro: "A lista tem um aluno inválido. Actualize a lista e tente de novo.",
        alunos: [],
      };
    }
    if (vistos.has(alunoId)) {
      return { erro: "O mesmo aluno não pode aparecer duas vezes.", alunos: [] };
    }
    vistos.add(alunoId);
    const observacao =
      objecto && typeof objecto.observacao === "string" ? objecto.observacao.trim() : "";
    alunos.push({ alunoId, observacao: observacao === "" ? null : observacao });
  }
  return { erro: null, alunos };
}

// ---- Filtros da listagem (RN23) ----

export function validarDataFiltro(valor: string, rotulo: "início" | "fim"): string | null {
  return ehDataValida(valor)
    ? null
    : `A data de ${rotulo} não é válida. Use o formato AAAA-MM-DD.`;
}

export function validarIntervalo(inicio: string, fim: string): string | null {
  if (inicio !== "" && fim !== "" && fim < inicio) {
    return "A data de fim não pode ser anterior à data de início.";
  }
  return null;
}