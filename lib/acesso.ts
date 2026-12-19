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
// mais específicas (nova, editar) ficam antes da regra geral de /ocorrencias.
const REGRAS: ReadonlyArray<{ padrao: RegExp; perfis: readonly PerfilUtilizador[] }> = [
  { padrao: /^\/utilizadores(\/|$)/, perfis: SO_ADMINISTRADOR },
  { padrao: /^\/turmas(\/|$)/, perfis: SO_COORDENADOR },
  { padrao: /^\/ocorrencias\/nova(\/|$)/, perfis: SO_COORDENADOR },
  { padrao: /^\/ocorrencias\/[^/]+\/editar(\/|$)/, perfis: SO_COORDENADOR },
  { padrao: /^\/(ocorrencias|medidas|alunos)(\/|$)/, perfis: COORDENADOR_E_DIRECCAO },
];

export function perfisPermitidos(pathname: string): readonly PerfilUtilizador[] | null {
  const regra = REGRAS.find((r) => r.padrao.test(pathname));
  return regra ? regra.perfis : null;
}