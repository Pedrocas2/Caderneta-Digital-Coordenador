// Pedidos JSON feitos pelos componentes cliente, com tratamento uniforme de erros.
// Formato de erro das APIs: { error: string, fields?: { campo: mensagem } }.

export type RespostaApi<T> = {
  ok: boolean;
  status: number;
  dados: T | null;
  erro: string | null;
  campos: Record<string, string>;
};

const ERRO_REDE = "Não foi possível contactar o servidor. Verifique a ligação e tente novamente.";
const ERRO_GENERICO = "Ocorreu um erro inesperado. Tente novamente.";

type OpcoesPedido = {
  metodo?: "GET" | "POST" | "PATCH";
  corpo?: unknown;
  // Com sessão inválida (401) vai para /login; o próprio login desliga isto.
  redireccionarSeNaoAutenticado?: boolean;
};

function extrairCampos(valor: unknown): Record<string, string> {
  if (valor === null || typeof valor !== "object") return {};
  const campos: Record<string, string> = {};
  for (const [chave, texto] of Object.entries(valor as Record<string, unknown>)) {
    if (typeof texto === "string") campos[chave] = texto;
  }
  return campos;
}

export async function pedirJson<T = unknown>(
  url: string,
  { metodo = "GET", corpo, redireccionarSeNaoAutenticado = true }: OpcoesPedido = {},
): Promise<RespostaApi<T>> {
  let resposta: Response;
  try {
    resposta = await fetch(url, {
      method: metodo,
      headers: corpo !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: corpo !== undefined ? JSON.stringify(corpo) : undefined,
    });
  } catch {
    return { ok: false, status: 0, dados: null, erro: ERRO_REDE, campos: {} };
  }

  if (resposta.status === 401 && redireccionarSeNaoAutenticado) {
    window.location.replace("/login?sessao=invalida");
  }

  const json: unknown = await resposta.json().catch(() => null);
  const objecto = json !== null && typeof json === "object" ? (json as Record<string, unknown>) : null;

  if (resposta.ok) {
    return { ok: true, status: resposta.status, dados: json as T, erro: null, campos: {} };
  }

  return {
    ok: false,
    status: resposta.status,
    dados: null,
    erro: typeof objecto?.error === "string" ? objecto.error : ERRO_GENERICO,
    campos: extrairCampos(objecto?.fields),
  };
}