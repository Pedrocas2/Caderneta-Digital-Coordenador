import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getPgPool } from "@/lib/pg";
import {
  createSessionToken,
  getSessionCookieOptions,
  type PerfilUtilizador,
  SESSION_COOKIE_NAME,
} from "@/lib/auth";

type UtilizadorRow = {
  id: number;
  nome: string;
  email: string;
  palavra_passe_hash: string;
  perfil: PerfilUtilizador;
  activo: boolean;
};

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const email =
      typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email e palavra-passe são obrigatórios." },
        { status: 400 }
      );
    }

    const pool = getPgPool();
    const result = await pool.query<UtilizadorRow>(
      `SELECT id, nome, email, palavra_passe_hash, perfil, activo
       FROM public.utilizador
       WHERE LOWER(email) = $1
       LIMIT 1`,
      [email]
    );

    const user = result.rows[0];

   if (!user || !user.activo) {
      return NextResponse.json(
        { error: "Não foi possível iniciar sessão. Verifique o e-mail e a palavra-passe." },
        { status: 401 }
      );
    }
    const valid = await bcrypt.compare(password, user.palavra_passe_hash);
    if (!valid) {
      return NextResponse.json(
        { error: "Não foi possível iniciar sessão. Verifique o e-mail e a palavra-passe." },
        { status: 401 }
      );
    }

    const token = await createSessionToken({
      userId: user.id,
      email: user.email,
      nome: user.nome,
      perfil: user.perfil,
    });

    const res = NextResponse.json({
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        perfil: user.perfil,
      },
    });

    res.cookies.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
    return res;
  } catch {
    return NextResponse.json(
      { error: "Erro ao processar autenticação." },
      { status: 500 }
    );
  }
}
