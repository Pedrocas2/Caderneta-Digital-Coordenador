import { NextResponse } from "next/server";
import { getPgPool } from "@/lib/pg";
import { requireRole, respostaSemAcesso } from "@/lib/rbac";
import {
  COLUNAS_TURMA,
  respostaErroInterno,
  textoLimpo,
  validarAnoLectivo,
  validarClasse,
  validarCurso,
  validarDesignacao,
  validarTurno,
} from "@/lib/validacao-turmas-alunos";
import {
  MENSAGEM_PEDIDO_INVALIDO,
  lerCorpoJson,
  respostaCampos,
} from "@/lib/validacao-utilizadores";

// GET: Coordenador e Direcção (a Direcção precisa da lista para os filtros, só leitura).
export async function GET(request: Request) {
  try {
    const auth = await requireRole(["COORDENADOR_DE_TURNO", "DIRECCAO"]);
    if (!auth.ok) return respostaSemAcesso(auth.status);

    const filtro = new URL(request.url).searchParams.get("activa");
    if (filtro !== null && filtro !== "true" && filtro !== "false") {
      return respostaCampos({ activa: "O filtro «activa» só aceita true ou false." });
    }

    const pool = getPgPool();
    const { rows } =
      filtro === null
        ? await pool.query(
            `SELECT ${COLUNAS_TURMA} FROM public.turma ORDER BY ano_lectivo DESC, designacao`,
          )
        : await pool.query(
            `SELECT ${COLUNAS_TURMA} FROM public.turma WHERE activa = $1 ORDER BY ano_lectivo DESC, designacao`,
            [filtro === "true"],
          );
    return NextResponse.json({ turmas: rows });
  } catch (e) {
    return respostaErroInterno(e);
  }
}

// POST: só Coordenador (RN11: todos os campos são obrigatórios; a turma nasce activa).
export async function POST(request: Request) {
  try {
    const auth = await requireRole(["COORDENADOR_DE_TURNO"]);
    if (!auth.ok) return respostaSemAcesso(auth.status);

    const corpo = await lerCorpoJson(request);
    if (!corpo) {
      return NextResponse.json({ error: MENSAGEM_PEDIDO_INVALIDO }, { status: 400 });
    }

    const designacao = textoLimpo(corpo.designacao);
    const curso = textoLimpo(corpo.curso);
    const classe = textoLimpo(corpo.classe);
    const anoLectivo = textoLimpo(corpo.anoLectivo);

    const campos: Record<string, string> = {};
    const erroDesignacao = validarDesignacao(designacao);
    if (erroDesignacao) campos.designacao = erroDesignacao;
    const erroTurno = validarTurno(corpo.turno);
    if (erroTurno) campos.turno = erroTurno;
    const erroCurso = validarCurso(curso);
    if (erroCurso) campos.curso = erroCurso;
    const erroClasse = validarClasse(classe);
    if (erroClasse) campos.classe = erroClasse;
    const erroAno = validarAnoLectivo(anoLectivo);
    if (erroAno) campos.anoLectivo = erroAno;

    if (Object.keys(campos).length > 0) return respostaCampos(campos);

    const { rows } = await getPgPool().query(
      `INSERT INTO public.turma (designacao, turno, curso, classe, ano_lectivo, activa, criado_em, actualizado_em)
       VALUES ($1, $2, $3, $4, $5, true, NOW(), NOW())
       RETURNING ${COLUNAS_TURMA}`,
      [designacao, corpo.turno, curso, classe, anoLectivo],
    );
    return NextResponse.json({ turma: rows[0] }, { status: 201 });
  } catch (e) {
    return respostaErroInterno(e);
  }
}