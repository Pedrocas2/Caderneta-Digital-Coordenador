// Validações, constantes e forma dos dados de turmas e alunos (RN11 a RN16).
// Não importa nada do servidor (só usa o Response padrão), por isso os componentes
// cliente podem importar as constantes e as validações deste ficheiro.

export const TURNOS = ["MANHA", "TARDE", "NOITE"] as const;
export const ESTADOS_ALUNO = ["ACTIVO", "INACTIVO"] as const;

export type TurnoAula = (typeof TURNOS)[number];
export type EstadoAluno = (typeof ESTADOS_ALUNO)[number];

export const ROTULO_TURNO: Record<TurnoAula, string> = {
  MANHA: "Manhã",
  TARDE: "Tarde",
  NOITE: "Noite",
};

export const ROTULO_ESTADO_ALUNO: Record<EstadoAluno, string> = {
  ACTIVO: "Activo",
  INACTIVO: "Inactivo",
};

export function textoLimpo(valor: unknown): string {
  return typeof valor === "string" ? valor.trim() : "";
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
  return valor === "" ? "Indique a designação da turma. Exemplo: 10.ª A." : null;
}

export function validarCurso(valor: string): string | null {
  return valor === "" ? "Indique o curso." : null;
}

export function validarClasse(valor: string): string | null {
  return valor === "" ? "Indique a classe. Exemplo: 10.ª Classe." : null;
}

export function validarAnoLectivo(valor: string): string | null {
  return valor === "" ? "Indique o ano lectivo. Exemplo: 2026/2027." : null;
}

export function validarTurno(valor: unknown): string | null {
  return TURNOS.includes(valor as TurnoAula) ? null : "Escolha o turno: Manhã, Tarde ou Noite.";
}

export function validarNomeCompleto(valor: string): string | null {
  return valor === "" ? "Indique o nome completo do aluno." : null;
}

export function validarNumeroProcesso(valor: string): string | null {
  return valor === "" ? "Indique o n.º de processo." : null;
}

export function validarTurmaId(valor: unknown): string | null {
  return parseIdPositivo(valor) === null ? "Escolha uma turma activa." : null;
}

export function validarEstadoAluno(valor: unknown): string | null {
  return ESTADOS_ALUNO.includes(valor as EstadoAluno) ? null : "Escolha o estado: Activo ou Inactivo.";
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