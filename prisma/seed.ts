import "dotenv/config";
import bcrypt from "bcryptjs";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL não está definida no .env");
}

const pool = new Pool({ connectionString });

async function main() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const usersData = [
      { nome: "Helena Tavares", email: "admin@caderneta.test", pass: "Admin@2026", perfil: "ADMINISTRADOR", activo: true },
      { nome: "Mateus Bastos", email: "coordenador@caderneta.test", pass: "Coord@2026", perfil: "COORDENADOR_DE_TURNO", activo: true },
      { nome: "Graça Nogueira", email: "direccao@caderneta.test", pass: "Direccao@2026", perfil: "DIRECCAO", activo: true },
      { nome: "Paulo Mendes", email: "inactivo@caderneta.test", pass: "Teste@2026", perfil: "COORDENADOR_DE_TURNO", activo: false },
    ];

    const userIds = new Map<string, number>();
    for (const u of usersData) {
      const hash = await bcrypt.hash(u.pass, 10);
      const res = await client.query<{ id: number }>(
        `INSERT INTO public.utilizador (nome, email, palavra_passe_hash, perfil, activo, actualizado_em)
         VALUES ($1, $2, $3, $4, $5, NOW())
         ON CONFLICT (email) DO UPDATE SET
           nome = EXCLUDED.nome,
           palavra_passe_hash = EXCLUDED.palavra_passe_hash,
           perfil = EXCLUDED.perfil,
           activo = EXCLUDED.activo,
           actualizado_em = NOW()
         RETURNING id`,
        [u.nome, u.email, hash, u.perfil, u.activo]
      );
      userIds.set(u.email, res.rows[0].id);
    }

    const coordenadorId = userIds.get("coordenador@caderneta.test")!;

    const classesData = [
      { designacao: "10.ª A", turno: "MANHA", curso: "Informática de Gestão", classe: "10.ª Classe", ano: "2026/2027", activa: true },
      { designacao: "11.ª B", turno: "MANHA", curso: "Electrónica e Telecomunicações", classe: "11.ª Classe", ano: "2026/2027", activa: true },
      { designacao: "12.ª C", turno: "TARDE", curso: "Contabilidade e Gestão", classe: "12.ª Classe", ano: "2026/2027", activa: true },
    ];

    const classIds = new Map<string, number>();
    for (const c of classesData) {
      const existing = await client.query<{ id: number }>(
        `SELECT id FROM public.turma WHERE designacao = $1 AND ano_lectivo = $2 LIMIT 1`,
        [c.designacao, c.ano]
      );
      if (existing.rowCount && existing.rowCount > 0) {
        const id = existing.rows[0].id;
        await client.query(
          `UPDATE public.turma SET turno = $1, curso = $2, classe = $3, activa = $4, actualizado_em = NOW() WHERE id = $5`,
          [c.turno, c.curso, c.classe, c.activa, id]
        );
        classIds.set(c.designacao, id);
      } else {
        const ins = await client.query<{ id: number }>(
          `INSERT INTO public.turma (designacao, turno, curso, classe, ano_lectivo, activa, actualizado_em)
           VALUES ($1, $2, $3, $4, $5, $6, NOW()) RETURNING id`,
          [c.designacao, c.turno, c.curso, c.classe, c.ano, c.activa]
        );
        classIds.set(c.designacao, ins.rows[0].id);
      }
    }

    const studentsData = [
      { nome: "Bruno Kalunga", proc: "2026-0101", turma: "10.ª A", estado: "ACTIVO" },
      { nome: "Cátia Domingos", proc: "2026-0102", turma: "10.ª A", estado: "ACTIVO" },
      { nome: "Edson Chissupa", proc: "2026-0201", turma: "11.ª B", estado: "ACTIVO" },
      { nome: "Filipa Sebastião", proc: "2026-0202", turma: "11.ª B", estado: "ACTIVO" },
      { nome: "Gelson Kiala", proc: "2026-0301", turma: "12.ª C", estado: "ACTIVO" },
      { nome: "Inês Lourenço", proc: "2026-0302", turma: "12.ª C", estado: "ACTIVO" },
    ];

    const studentIds = new Map<string, number>();
    for (const s of studentsData) {
      const turmaId = classIds.get(s.turma)!;
      const res = await client.query<{ id: number }>(
        `INSERT INTO public.aluno (nome_completo, numero_processo, turma_id, estado, actualizado_em)
         VALUES ($1, $2, $3, $4, NOW())
         ON CONFLICT (numero_processo) DO UPDATE SET
           nome_completo = EXCLUDED.nome_completo,
           turma_id = EXCLUDED.turma_id,
           estado = EXCLUDED.estado,
           actualizado_em = NOW()
         RETURNING id`,
        [s.nome, s.proc, turmaId, s.estado]
      );
      studentIds.set(s.proc, res.rows[0].id);
    }

    const titulo = "Discussão no pátio durante o intervalo da manhã";
    const dataHora = new Date("2026-11-12T09:15:00.000Z");
    const existingOcc = await client.query<{ id: number }>(
      `SELECT id FROM public.ocorrencia WHERE titulo = $1 ORDER BY id LIMIT 1`,
      [titulo]
    );

    let occurrenceId: number;
    if (existingOcc.rowCount && existingOcc.rowCount > 0) {
      occurrenceId = existingOcc.rows[0].id;
      await client.query(
        `UPDATE public.ocorrencia SET categoria = $1, data_hora = $2, estado = $3, actualizado_em = NOW() WHERE id = $4`,
        ["Indisciplina", dataHora, "EM_ACOMPANHAMENTO", occurrenceId]
      );
    } else {
      const insOcc = await client.query<{ id: number }>(
        `INSERT INTO public.ocorrencia (titulo, categoria, data_hora, local, descricao, estado, utilizador_id, actualizado_em)
         VALUES ($1, $2, $3, $4, $5, $6, $7, NOW()) RETURNING id`,
        [
          titulo,
          "Indisciplina",
          dataHora,
          "Pátio central junto à cantina",
          "Durante o intervalo das 10h00, ocorreu uma discussão verbal acesa entre três alunos de turmas distintas após desentendimento na fila da cantina. O episódio foi presenciado pelo funcionário de vigilância (Sr. Afonso, mencionado na descrição no MVP) e pela professora de turno, que encaminharam os alunos à coordenação.",
          "EM_ACOMPANHAMENTO",
          coordenadorId,
        ]
      );
      occurrenceId = insOcc.rows[0].id;
    }

    const assocData = [
      { proc: "2026-0101", obs: "Iniciou a troca de palavras na fila." },
      { proc: "2026-0201", obs: "Respondeu de forma exaltada durante a discussão." },
      { proc: "2026-0301", obs: "Interveio no conflito e recusou afastar-se inicialmente." },
    ];

    for (const a of assocData) {
      const alunoId = studentIds.get(a.proc)!;
      await client.query(
        `INSERT INTO public.ocorrencia_aluno (ocorrencia_id, aluno_id, observacao)
         VALUES ($1, $2, $3)
         ON CONFLICT (ocorrencia_id, aluno_id) DO UPDATE SET observacao = EXCLUDED.observacao`,
        [occurrenceId, alunoId, a.obs]
      );
    }

    const ocorrenciasExtras = [
      {
        titulo: "Atraso colectivo na primeira aula",
        categoria: "Pontualidade",
        dataHora: new Date("2026-11-13T08:00:00.000Z"),
        local: "Sala da turma 10 A",
        descricao: "Um aluno chegou atrasado a primeira aula sem justificacao apresentada.",
        estado: "ABERTA",
        proc: "2026-0102",
        obs: "Aluno identificado no registo de atraso.",
      },
      {
        titulo: "Utilização indevida do telemóvel",
        categoria: "Indisciplina",
        dataHora: new Date("2026-11-14T09:30:00.000Z"),
        local: "Sala da turma 11 B",
        descricao: "Aluno utilizou o telemóvel durante a aula sem autorização do professor.",
        estado: "RESOLVIDA",
        proc: "2026-0202",
        obs: "Aluno recebeu orientação e cumpriu a medida aplicada.",
      },
      {
        titulo: "Ausência injustificada de aluno",
        categoria: "Assiduidade",
        dataHora: new Date("2026-11-16T12:00:00.000Z"),
        local: "Turma 12 C",
        descricao: "Foi registada ausência do aluno sem justificação apresentada.",
        estado: "EM_ACOMPANHAMENTO",
        proc: "2026-0302",
        obs: "Aguardando justificação do encarregado de educação.",
      },
    ];

    for (const o of ocorrenciasExtras) {
      const existente = await client.query<{ id: number }>(
        `SELECT id FROM public.ocorrencia WHERE titulo = $1 ORDER BY id LIMIT 1`,
        [o.titulo]
      );

      let id: number;

      if (existente.rowCount && existente.rowCount > 0) {
        id = existente.rows[0].id;
        await client.query(
          `UPDATE public.ocorrencia
           SET categoria = $1, data_hora = $2, local = $3,
               descricao = $4, estado = $5, actualizado_em = NOW()
           WHERE id = $6`,
          [o.categoria, o.dataHora, o.local, o.descricao, o.estado, id]
        );
      } else {
        const nova = await client.query<{ id: number }>(
          `INSERT INTO public.ocorrencia
           (titulo, categoria, data_hora, local, descricao, estado, utilizador_id, actualizado_em)
           VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
           RETURNING id`,
          [o.titulo, o.categoria, o.dataHora, o.local, o.descricao, o.estado, coordenadorId]
        );
        id = nova.rows[0].id;
      }

      const alunoId = studentIds.get(o.proc)!;

      await client.query(
        `INSERT INTO public.ocorrencia_aluno (ocorrencia_id, aluno_id, observacao)
         VALUES ($1, $2, $3)
         ON CONFLICT (ocorrencia_id, aluno_id)
         DO UPDATE SET observacao = EXCLUDED.observacao`,
        [id, alunoId, o.obs]
      );
    }

    const medidasData = [
      {
        proc: "2026-0101",
        tipo: "Advertência",
        desc: "Advertência escrita registada na caderneta e pedido de conversa com o encarregado de educação.",
        data: new Date("2026-11-12T00:00:00.000Z"),
        estado: "EM_CUMPRIMENTO",
      },
      {
        proc: "2026-0201",
        tipo: "Advertência",
        desc: "Advertência verbal: chamada de atenção formal na sala da coordenação, com compromisso de comportamento.",
        data: new Date("2026-11-12T00:00:00.000Z"),
        estado: "CUMPRIDA",
      },
      {
        proc: "2026-0301",
        tipo: "Outra",
        desc: "Tarefa de reflexão: redacção de texto sobre convivência escolar, a entregar em 48 horas.",
        data: new Date("2026-11-12T00:00:00.000Z"),
        estado: "PENDENTE",
      },
    ];

    for (const m of medidasData) {
      const alunoId = studentIds.get(m.proc)!;
      const existingMeasure = await client.query<{ id: number }>(
        `SELECT id FROM public.medida WHERE ocorrencia_id = $1 AND aluno_id = $2 LIMIT 1`,
        [occurrenceId, alunoId]
      );
      if (existingMeasure.rowCount && existingMeasure.rowCount > 0) {
        await client.query(
          `UPDATE public.medida SET utilizador_id = $1, tipo = $2, descricao = $3, data_aplicacao = $4, estado = $5, actualizado_em = NOW() WHERE id = $6`,
          [coordenadorId, m.tipo, m.desc, m.data, m.estado, existingMeasure.rows[0].id]
        );
      } else {
        await client.query(
          `INSERT INTO public.medida (ocorrencia_id, aluno_id, utilizador_id, tipo, descricao, data_aplicacao, estado, actualizado_em)
           VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())`,
          [occurrenceId, alunoId, coordenadorId, m.tipo, m.desc, m.data, m.estado]
        );
      }
    }

    await client.query("COMMIT");
    console.log("Seed v1.1 concluído com sucesso (dados fictícios - Lei n.º 22/11).");
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  }
}

main()
  .catch((err) => {
    console.error("Erro no seed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await pool.end();
  });
