// Validações, constantes e forma dos dados de turmas e alunos (RN11 a RN16).
// Não importa nada do servidor (só usa o Response padrão), por isso os componentes
// cliente podem importar as constantes e as validações deste ficheiro.

export const TURNOS = ["MANHA", "TARDE", "NOITE"] as const;
export const ESTADOS_ALUNO = ["ACTIVO", "INACTIVO"] as const;

export type TurnoAula = (typeof TURNOS)[number];
export type EstadoAluno = (typeof ESTADOS_ALUNO)[number];

export type RegimeCurso = "GERAL" | "TECNICO";

export const CURSOS_INSTITUICAO = [
  { nome: "Informática de Gestão", regime: "TECNICO" },
  { nome: "Electrónica e Telecomunicações", regime: "TECNICO" },
  { nome: "Contabilidade e Gestão", regime: "TECNICO" },
  { nome: "Ciências Económicas e Jurídicas", regime: "GERAL" },
  { nome: "Ciências Físicas e Biológicas", regime: "GERAL" },
  { nome: "Ciências Humanas", regime: "GERAL" },
] as const satisfies readonly { nome: string; regime: RegimeCurso }[];

export const CLASSES_GERAL = ["10.ª Classe", "11.ª Classe", "12.ª Classe"] as const;
export const CLASSES_TECNICO = [
  "10.ª Classe",
  "11.ª Classe",
  "12.ª Classe",
  "13.ª Classe",
] as const;

export const ROTULO_TURNO: Record<TurnoAula, string> = {
  MANHA: "Manhã",
  TARDE: "Tarde",
  NOITE: "Noite",
};

export const ROTULO_ESTADO_ALUNO: Record<EstadoAluno, string> = {
  ACTIVO: "Activo",
  INACTIVO: "Inactivo",
};

const FORMATO_DESIGNACAO = /^[\p{L}\d.\sªº-]+$/u;
const FORMATO_NOME_ALUNO = /^[\p{L}\s'-]+$/u;
const FORMATO_PROCESSO = /^(\d{4})-(\d{4})$/;
const FORMATO_ANO_LECTIVO = /^(\d{4})\/(\d{4})$/;

export function textoLimpo(valor: unknown): string {
  return typeof valor === "string" ? valor.trim() : "";
}

export function classesPermitidasParaCurso(curso: string): readonly string[] {
  const encontrado = CURSOS_INSTITUICAO.find((item) => item.nome === curso);
  if (!encontrado) return [];
  return encontrado.regime === "TECNICO" ? CLASSES_TECNICO : CLASSES_GERAL;
}

// Aceita número inteiro positivo ou texto só com dígitos (parâmetros de URL).
export function parseIdPositivo(valor: unknown): number | null {
  if (typeof valor === "number") {
    return Number.isInteger(valor) && valor > 0 ? valor : null;
  }
  if (typeof valor === "string" && /^\d+$/.test(valor)) {
    const numero = Number(valor);
    return numero > 0 ? numero : null;
  }
  return null;
}

// Cada validação devolve a mensagem de erro em português, ou null se o valor é válido.
export function validarDesignacao(valor: string): string | null {
  if (valor === "") return "Indique a designação da turma. Exemplo: 10.ª A.";
  if (valor.length < 2 || valor.length > 20) {
    return "A designação da turma deve ter entre 2 e 20 caracteres. Exemplo: 10.ª A.";
  }
  if (!FORMATO_DESIGNACAO.test(valor) || !/\d/.test(valor) || !/[A-Za-zÀ-ÖØ-öø-ÿ]/.test(valor)) {
    return "Use uma designação válida com número e letra da turma (ex.: 10.ª A).";
  }
  return null;
}

export function validarCurso(valor: string): string | null {
  if (valor === "") return "Escolha o curso.";
  const existe = CURSOS_INSTITUICAO.some((item) => item.nome === valor);
  if (!existe) return "Escolha um curso válido da lista da instituição.";
  return null;
}

export function validarClasse(valor: string, curso?: string): string | null {
  if (valor === "") return "Escolha a classe.";
  if (curso) {
    const encontrado = CURSOS_INSTITUICAO.find((item) => item.nome === curso);
    if (encontrado) {
      const permitidas = encontrado.regime === "TECNICO" ? CLASSES_TECNICO : CLASSES_GERAL;
      if (!(permitidas as readonly string[]).includes(valor)) {
        return encontrado.regime === "GERAL"
          ? `O curso «${curso}» é do Ensino Geral e só permite da 10.ª à 12.ª Classe.`
          : `O curso «${curso}» é Técnico-Profissional e só permite da 10.ª à 13.ª Classe.`;
      }
      return null;
    }
  }
  if (!(CLASSES_TECNICO as readonly string[]).includes(valor)) {
    return "Escolha uma classe válida (10.ª a 13.ª Classe).";
  }
  return null;
}

export function validarAnoLectivo(valor: string): string | null {
  if (valor === "") return "Indique o ano lectivo. Exemplo: 2026/2027.";
  const partes = FORMATO_ANO_LECTIVO.exec(valor);
  if (!partes) {
    return "Use o formato AAAA/AAAA com anos consecutivos. Exemplo: 2026/2027.";
  }
  const inicio = Number(partes[1]);
  const fim = Number(partes[2]);
  if (inicio < 2020 || inicio > 2035 || fim !== inicio + 1) {
    return "O ano lectivo deve ter dois anos consecutivos válidos (ex.: 2026/2027).";
  }
  return null;
}

export function validarTurno(valor: unknown): string | null {
  return TURNOS.includes(valor as TurnoAula) ? null : "Escolha o turno: Manhã, Tarde ou Noite.";
}

export function validarNomeCompleto(valor: string): string | null {
  if (valor === "") return "Indique o nome completo do aluno.";
  if (valor.length < 5 || valor.length > 120) {
    return "O nome completo deve ter entre 5 e 120 caracteres.";
  }
  if (!FORMATO_NOME_ALUNO.test(valor)) {
    return "O nome completo só pode conter letras, espaços, hífen ou apóstrofo (sem números).";
  }
  const palavras = valor.split(/\s+/).filter((p) => /\p{L}/u.test(p));
  if (palavras.length < 2) {
    return "Indique pelo menos o nome próprio e o apelido do aluno.";
  }
  return null;
}

export function validarNumeroProcesso(valor: string): string | null {
  if (valor === "") return "Indique o n.º de processo. Exemplo: 2026-0101.";
  const partes = FORMATO_PROCESSO.exec(valor);
  if (!partes) {
    return "Use o formato AAAA-NNNN (ex.: 2026-0101), apenas com dígitos e hífen.";
  }
  const ano = Number(partes[1]);
  const sequencia = partes[2];
  if (ano < 2000 || ano > 2035 || sequencia === "0000") {
    return "Indique um ano válido e um número de sequência diferente de 0000 (ex.: 2026-0101).";
  }
  return null;
}

export function validarTurmaId(valor: unknown): string | null {
  return parseIdPositivo(valor) === null ? "Escolha uma turma activa." : null;
}

export function validarEstadoAluno(valor: unknown): string | null {
  return ESTADOS_ALUNO.includes(valor as EstadoAluno)
    ? null
    : "Escolha o estado: Activo ou Inactivo.";
}

// RN12: mensagem ao tentar desactivar uma turma com alunos activos.
export function mensagemTurmaComAlunosActivos(designacao: string, total: number): string {
  const resto =
    total === 1
      ? "tem 1 aluno activo. Passe esse aluno a inactivo ou mude-o de turma e tente de novo."
      : `tem ${total} alunos activos. Passe esses alunos a inactivos ou mude-os de turma e tente de novo.`;
  return `Não é possível desactivar a turma ${designacao}: ${resto}`;
}

// RN13: mensagem de n.º de processo duplicado.
export function mensagemProcessoDuplicado(numero: string): string {
  return `O n.º de processo ${numero} já existe. Use outro n.º.`;
}

// Os caracteres % e _ têm significado especial no LIKE: escapam-se para a pesquisa ser literal.
export function escaparLike(texto: string): string {
  return texto.replace(/[\\%_]/g, "\\$&");
}

// Código de erro do PostgreSQL para violação de unicidade (dois pedidos em simultâneo).
export function ehViolacaoUnicidade(erro: unknown): boolean {
  return (erro as { code?: string } | null)?.code === "23505";
}

// Erros inesperados: o detalhe fica só no servidor e o cliente recebe uma mensagem genérica.
export function respostaErroInterno(erro: unknown): Response {
  console.error("[api] erro inesperado:", erro);
  return Response.json(
    { error: "Ocorreu um erro inesperado. Tente novamente." },
    { status: 500 },
  );
}

// Colunas de turma com os nomes que a API devolve.
export const COLUNAS_TURMA = `id, designacao, turno, curso, classe, ano_lectivo AS "anoLectivo", activa`;

// Colunas de aluno + turma. Usa os aliases "a" (aluno) e "t" (turma).
export const COLUNAS_ALUNO_COM_TURMA = `a.id, a.nome_completo AS "nomeCompleto", a.numero_processo AS "numeroProcesso", a.estado, t.id AS "turmaId", t.designacao AS "turmaDesignacao", t.turno AS "turmaTurno"`;

export type LinhaAluno = {
  id: number;
  nomeCompleto: string;
  numeroProcesso: string;
  estado: EstadoAluno;
  turmaId: number;
  turmaDesignacao: string;
  turmaTurno: TurnoAula;
};

export type AlunoApi = {
  id: number;
  nomeCompleto: string;
  numeroProcesso: string;
  estado: EstadoAluno;
  turma: { id: number; designacao: string; turno: TurnoAula };
};

export function paraAluno(linha: LinhaAluno): AlunoApi {
  return {
    id: linha.id,
    nomeCompleto: linha.nomeCompleto,
    numeroProcesso: linha.numeroProcesso,
    estado: linha.estado,
    turma: { id: linha.turmaId, designacao: linha.turmaDesignacao, turno: linha.turmaTurno },
  };
}