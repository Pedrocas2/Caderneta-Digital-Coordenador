// Matriz de acesso por perfil (especificação, secção 4.1). Código puro e sem
// base de dados: pode ser usado no middleware (Edge) e nas páginas.
import type { PerfilUtilizador } from "@/lib/auth";

export const PAGINA_INICIAL: Record<PerfilUtilizador, string> = {
  ADMINISTRADOR: "/utilizadores",
  COORDENADOR_DE_TURNO: "/ocorrencias",
  DIRECCAO: "/ocorrencias",
};

const SO_ADMINISTRADOR: readonly PerfilUtilizador[] = ["ADMINISTRADOR"];
const SO_COORDENADOR: readonly PerfilUtilizador[] = ["COORDENADOR_DE_TURNO"];
const COORDENADOR_E_DIRECCAO: readonly PerfilUtilizador[] = ["COORDENADOR_DE_TURNO", "DIRECCAO"];

// A ordem importa: a primeira regra que corresponde ganha, por isso as rotas
// mais específicas ficam antes da regra geral de /ocorrencias.
const REGRAS: ReadonlyArray<{ padrao: RegExp; perfis: readonly PerfilUtilizador[] }> = [
  { padrao: /^\/utilizadores(\/|$)/, perfis: SO_ADMINISTRADOR },
  { padrao: /^\/turmas(\/|$)/, perfis: SO_COORDENADOR },
  { padrao: /^\/ocorrencias\/nova(\/|$)/, perfis: SO_COORDENADOR },
  // Direcção: só a lista e o detalhe. Qualquer outra subpágina é do Coordenador.
  { padrao: /^\/ocorrencias(\/[^/]+)?\/?$/, perfis: COORDENADOR_E_DIRECCAO },
  { padrao: /^\/ocorrencias\//, perfis: SO_COORDENADOR },
  { padrao: /^\/(medidas|alunos|relatorios)(\/|$)/, perfis: COORDENADOR_E_DIRECCAO },
];

export function perfisPermitidos(pathname: string): readonly PerfilUtilizador[] | null {
  const regra = REGRAS.find((r) => r.padrao.test(pathname));
  return regra ? regra.perfis : null;
}

export const MENSAGEM_SEM_ACESSO = {
  401: "Sessão inválida ou expirada. Inicie sessão novamente.",
  403: "Não tem permissão para realizar esta acção.",
} as const;

// APIs que exigem sessão no middleware. A autorização por perfil é feita em
// cada handler, com requireRole (sessão verificada na base de dados).
const APIS_COM_SESSAO = /^\/api\/(utilizadores|turmas|alunos|ocorrencias|medidas|relatorios)(\/|$)/;
export function apiExigeSessao(pathname: string): boolean {
  return APIS_COM_SESSAO.test(pathname);
}
