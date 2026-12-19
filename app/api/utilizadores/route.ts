import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getPgPool } from "@/lib/pg";
import { requireRole } from "@/lib/rbac";

const PERFIS_VALIDOS = [
  "ADMINISTRADOR",
  "COORDENADOR_DE_TURNO",
  "DIRECCAO",
] as const;

type Perfil = (typeof PERFIS_VALIDOS)[number];

function isPerfilValido(valor: unknown): valor is Perfil {
  return typeof valor === "string" && (PERFIS_VALIDOS as readonly string[]).includes(valor);
}

function extrairErroAuth(err: unknown): { status: number; message: string } | null {
  if (!err || typeof err !== "object") return null;
  const e = err as { status?: number; statusCode?: number; message?: string };
  const status = e.status ?? e.statusCode;
  if (status === 401) return { status: 401, message: "Não autenticado." };
  if (status === 403) return { status: 403, message: "Acesso negado." };
  return null;
}

export async function GET() {
  try {
    await requireRole(["ADMINISTRADOR"]);

    const pool = getPgPool();
    const { rows } = await pool.query(
      `SELECT id, nome, email, perfil, activo, criado_em, actualizado_em
       FROM public.utilizador
       ORDER BY id ASC`
    );

    return NextResponse.json({ utilizadores: rows });
  } catch (err) {
    const authErr = extrairErroAuth(err);
    if (authErr) {
      return NextResponse.json({ error: authErr.message }, { status: authErr.status });
    }
    console.error("GET /api/utilizadores:", err);
    return NextResponse.json({ error: "Erro ao listar utilizadores." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireRole(["ADMINISTRADOR"]);

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Corpo JSON inválido." }, { status: 400 });
    }

    const nome = typeof body.nome === "string" ? body.nome.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const perfil = body.perfil;
    const activo = typeof body.activo === "boolean" ? body.activo : true;

    if (!nome || !email || !password) {
      return NextResponse.json(
        { error: "Nome, email e palavra-passe são obrigatórios." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "A palavra-passe deve ter pelo menos 6 caracteres." },
        { status: 400 }
      );
    }

    if (!isPerfilValido(perfil)) {
      return NextResponse.json({ error: "Perfil inválido." }, { status: 400 });
    }

    const pool = getPgPool();

    const existente = await pool.query(
      "SELECT id FROM public.utilizador WHERE LOWER(email) = LOWER($1) LIMIT 1",
      [email]
    );
    if ((existente.rowCount ?? 0) > 0) {
      return NextResponse.json({ error: "Já existe um utilizador com este email." }, { status: 409 });
    }

    const hash = await bcrypt.hash(password, 10);

    const { rows } = await pool.query(
      `INSERT INTO public.utilizador (nome, email, palavra_passe_hash, perfil, activo, actualizado_em)
       VALUES ($1, $2, $3, $4, $5, NOW())
       RETURNING id, nome, email, perfil, activo, criado_em, actualizado_em`,
      [nome, email, hash, perfil, activo]
    );

    return NextResponse.json({ utilizador: rows[0] }, { status: 201 });
  } catch (err: unknown) {
    const authErr = extrairErroAuth(err);
    if (authErr) {
      return NextResponse.json({ error: authErr.message }, { status: authErr.status });
    }
    const pgErr = err as { code?: string };
    if (pgErr?.code === "23505") {
      return NextResponse.json({ error: "Já existe um utilizador com este email." }, { status: 409 });
    }
    console.error("POST /api/utilizadores:", err);
    return NextResponse.json({ error: "Erro ao criar utilizador." }, { status: 500 });
  }
}
