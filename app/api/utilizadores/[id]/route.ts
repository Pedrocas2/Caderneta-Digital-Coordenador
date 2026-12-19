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

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireRole(["ADMINISTRADOR"]);
    if (!auth.ok) {
      return NextResponse.json(
        { error: auth.status === 401 ? "Não autenticado." : "Acesso negado." },
        { status: auth.status }
      );
    }

    const { id: rawId } = await context.params;
    const id = Number(rawId);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: "ID inválido." }, { status: 400 });
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Corpo JSON inválido." }, { status: 400 });
    }

    const sets: string[] = [];
    const values: unknown[] = [];
    let idx = 1;

    if (typeof body.nome === "string") {
      const nome = body.nome.trim();
      if (!nome) {
        return NextResponse.json({ error: "Nome não pode estar vazio." }, { status: 400 });
      }
      sets.push(`nome = $${idx++}`);
      values.push(nome);
    }

    if (body.perfil !== undefined) {
      if (!isPerfilValido(body.perfil)) {
        return NextResponse.json({ error: "Perfil inválido." }, { status: 400 });
      }
      sets.push(`perfil = $${idx++}`);
      values.push(body.perfil);
    }

    if (typeof body.activo === "boolean") {
      const sessionObj = auth.session as { id?: number; userId?: number; sub?: string | number };
      const currentUserId = Number(sessionObj?.id ?? sessionObj?.userId ?? sessionObj?.sub);
      if (body.activo === false && Number.isInteger(currentUserId) && currentUserId === id) {
        return NextResponse.json(
          { error: "Não podes desativar a tua própria conta." },
          { status: 400 }
        );
      }
      sets.push(`activo = $${idx++}`);
      values.push(body.activo);
    }

    if (typeof body.password === "string" && body.password.length > 0) {
      if (body.password.length < 6) {
        return NextResponse.json(
          { error: "A palavra-passe deve ter pelo menos 6 caracteres." },
          { status: 400 }
        );
      }
      const hash = await bcrypt.hash(body.password, 10);
      sets.push(`palavra_passe_hash = $${idx++}`);
      values.push(hash);
    }

    if (sets.length === 0) {
      return NextResponse.json({ error: "Nenhum campo válido para atualizar." }, { status: 400 });
    }

    sets.push("actualizado_em = NOW()");
    values.push(id);

    const pool = getPgPool();
    const { rows } = await pool.query(
      `UPDATE public.utilizador
       SET ${sets.join(", ")}
       WHERE id = $${idx}
       RETURNING id, nome, email, perfil, activo, criado_em, actualizado_em`,
      values
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: "Utilizador não encontrado." }, { status: 404 });
    }

    return NextResponse.json({ utilizador: rows[0] });
  } catch (err) {
    const authErr = extrairErroAuth(err);
    if (authErr) {
      return NextResponse.json({ error: authErr.message }, { status: authErr.status });
    }
    console.error("PATCH /api/utilizadores/[id]:", err);
    return NextResponse.json({ error: "Erro ao atualizar utilizador." }, { status: 500 });
  }
}