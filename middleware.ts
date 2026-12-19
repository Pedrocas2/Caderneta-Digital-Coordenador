// Protecção de rotas por sessão e perfil (RF02, RF03, D01, D13, D14).
// Corre no Edge: só valida a assinatura e a validade do token. A confirmação de
// conta activa e perfil actual faz-se na base de dados (getSessionVerificada).
import { NextResponse, type NextRequest } from "next/server";
import { PAGINA_INICIAL, perfisPermitidos } from "@/lib/acesso";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";

async function lerSessao(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    return (await verifySessionToken(token)) ?? null;
  } catch {
    return null;
  }
}

function redireccionar(request: NextRequest, destino: string, aviso?: string) {
  const url = new URL(destino, request.url);
  if (aviso) url.searchParams.set("aviso", aviso);
  return NextResponse.redirect(url);
}

export async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const session = await lerSessao(request);

  if (pathname === "/login") {
    // "?sessao=invalida" é usado pelas páginas quando o token é válido mas a conta
    // já não está activa; sem esta excepção haveria um ciclo /login <-> página inicial.
    if (session && !searchParams.has("sessao")) {
      return redireccionar(request, PAGINA_INICIAL[session.perfil]);
    }
    return NextResponse.next();
  }

  if (!session) return redireccionar(request, "/login");

  const permitidos = perfisPermitidos(pathname);
  if (permitidos && !permitidos.includes(session.perfil)) {
    return redireccionar(request, PAGINA_INICIAL[session.perfil], "sem-permissao");
  }

  // RN04: depois de terminar sessão, "voltar atrás" não pode mostrar páginas em cache.
  const resposta = NextResponse.next();
  resposta.headers.set("Cache-Control", "no-store");
  return resposta;
}

export const config = {
  matcher: [
    "/login",
    "/utilizadores/:path*",
    "/turmas/:path*",
    "/alunos/:path*",
    "/ocorrencias/:path*",
    "/medidas/:path*",
  ],
};
