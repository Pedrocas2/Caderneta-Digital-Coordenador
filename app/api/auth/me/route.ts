import { NextResponse } from "next/server";
import { getSessionVerificada } from "@/lib/rbac";

export async function GET() {
  // Confirma na base de dados que a conta continua activa e lê o perfil actual.
  const session = await getSessionVerificada();
  if (!session) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  return NextResponse.json({
    user: {
      id: session.userId,
      nome: session.nome,
      email: session.email,
      perfil: session.perfil,
    },
  });
}
