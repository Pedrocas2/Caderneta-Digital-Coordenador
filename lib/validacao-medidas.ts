// Módulo sem dependências de servidor: a Parte 2 importa-o no cliente.
import { ehDataValida } from "@/lib/validacao-ocorrencias";
import { textoLimpo } from "@/lib/validacao-turmas-alunos";

export const TIPOS_MEDIDA = ["Advertência", "Suspensão", "Outra"] as const;
export type TipoMedida = (typeof TIPOS_MEDIDA)[number];

export const ESTADOS_MEDIDA = ["PENDENTE", "EM_CUMPRIMENTO", "CUMPRIDA"] as const;
export type EstadoMedida = (typeof ESTADOS_MEDIDA)[number];

export const ROTULO_ESTADO_MEDIDA: Record<EstadoMedida, string> = {
  PENDENTE: "Pendente",
  EM_CUMPRIMENTO: "Em cumprimento",
  CUMPRIDA: "Cumprida",
};

export const TRANSICOES_ESTADO_MEDIDA: Record<EstadoMedida, readonly EstadoMedida[]> = {
  PENDENTE: ["EM_CUMPRIMENTO", "CUMPRIDA"],
  EM_CUMPRIMENTO: ["CUMPRIDA"],
  CUMPRIDA: [],
};

export function ehEstadoMedida(valor: unknown): valor is EstadoMedida {
  return ESTADOS_MEDIDA.includes(valor as EstadoMedida);
}

export function podeTransitarEstadoMedida(de: EstadoMedida, para: EstadoMedida): boolean {
  return TRANSICOES_ESTADO_MEDIDA[de].includes(para);
}

export function mensagemTransicaoInvalida(de: EstadoMedida, para: EstadoMedida): string {
  const destinos = TRANSICOES_ESTADO_MEDIDA[de];
  if (destinos.length === 0) {
    return `A medida já está «${ROTULO_ESTADO_MEDIDA[de]}», que é um estado final. Não é possível alterá-lo.`;
  }
  const opcoes = destinos.map((e) => `«${ROTULO_ESTADO_MEDIDA[e]}»`).join(" ou ");
  return `Não é possível passar de «${ROTULO_ESTADO_MEDIDA[de]}» para «${ROTULO_ESTADO_MEDIDA[para]}». Escolha ${opcoes}.`;
}

// Cada validador devolve a mensagem de erro, ou null se o valor for válido.
export function validarTipoMedida(valor: unknown): string | null {
  if (TIPOS_MEDIDA.includes(valor as TipoMedida)) return null;
  return `Seleccione o tipo de medida: ${TIPOS_MEDIDA.join(", ")}.`;
}

export function validarDescricaoMedida(valor: unknown): string | null {
  const texto = typeof valor === "string" ? textoLimpo(valor) : "";
  if (!texto) return "Escreva a descrição da medida.";
  if (texto.length < 5) return "A descrição deve ter pelo menos 5 caracteres.";
  if (texto.length > 1000) return "A descrição não pode ter mais de 1000 caracteres. Resuma o texto.";
  if ((texto.match(/\p{L}/gu) ?? []).length < 3) {
    return "Escreva uma descrição clara com palavras (não apenas números ou símbolos).";
  }
  return null;
}

export function validarDataAplicacao(valor: unknown): string | null {
  if (typeof valor !== "string" || !valor) return "Indique a data de aplicação.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor) || !ehDataValida(valor)) {
    return "Indique uma data de aplicação válida, no formato AAAA-MM-DD.";
  }
  const ano = Number(valor.slice(0, 4));
  const anoLimite = new Date().getUTCFullYear() + 1;
  if (ano < 2020 || ano > anoLimite) {
    return `A data de aplicação deve estar entre 2020 e ${anoLimite}.`;
  }
  return null;
}

export function validarEstadoMedida(valor: unknown): string | null {
  if (ehEstadoMedida(valor)) return null;
  return `Seleccione um estado válido: ${ESTADOS_MEDIDA.join(", ")}.`;
}

export type MedidaResumo = {
  id: number;
  ocorrenciaId: number;
  ocorrenciaTitulo: string;
  aluno: { id: number; nomeCompleto: string; numeroProcesso: string; turmaDesignacao: string };
  autor: { id: number; nome: string };
  tipo: TipoMedida;
  descricao: string;
  dataAplicacao: string;
  estado: EstadoMedida;
  criadoEm: string;
  actualizadoEm: string;
};

export const SQL_SELECT_MEDIDAS = `
  SELECT m.id,
         m.ocorrencia_id,
         o.titulo AS ocorrencia_titulo,
         a.id AS aluno_id,
         a.nome_completo,
         a.numero_processo,
         t.designacao AS turma_designacao,
         u.id AS autor_id,
         u.nome AS autor_nome,
         m.tipo,
         m.descricao,
         to_char(m.data_aplicacao AT TIME ZONE 'Africa/Luanda', 'YYYY-MM-DD') AS data_aplicacao,
         m.estado,
         m.criado_em,
         m.actualizado_em
    FROM public.medida m
    JOIN public.ocorrencia o ON o.id = m.ocorrencia_id
    JOIN public.aluno a ON a.id = m.aluno_id
    JOIN public.turma t ON t.id = a.turma_id
    JOIN public.utilizador u ON u.id = m.utilizador_id
`;

export type LinhaMedida = {
  id: number;
  ocorrencia_id: number;
  ocorrencia_titulo: string;
  aluno_id: number;
  nome_completo: string;
  numero_processo: string;
  turma_designacao: string;
  autor_id: number;
  autor_nome: string;
  tipo: TipoMedida;
  descricao: string;
  data_aplicacao: string;
  estado: EstadoMedida;
  criado_em: Date;
  actualizado_em: Date;
};

export function paraMedidaResumo(l: LinhaMedida): MedidaResumo {
  return {
    id: l.id,
    ocorrenciaId: l.ocorrencia_id,
    ocorrenciaTitulo: l.ocorrencia_titulo,
    aluno: {
      id: l.aluno_id,
      nomeCompleto: l.nome_completo,
      numeroProcesso: l.numero_processo,
      turmaDesignacao: l.turma_designacao,
    },
    autor: { id: l.autor_id, nome: l.autor_nome },
    tipo: l.tipo,
    descricao: l.descricao,
    dataAplicacao: l.data_aplicacao,
    estado: l.estado,
    criadoEm: l.criado_em.toISOString(),
    actualizadoEm: l.actualizado_em.toISOString(),
  };
}