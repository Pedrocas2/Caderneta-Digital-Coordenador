# Caderneta Digital do Coordenador de Turno

## 1. Sobre o projecto

A **Caderneta Digital do Coordenador de Turno** é uma aplicação web desenvolvida no âmbito da disciplina de **Engenharia de Software I** (ISPTEC — 2026/2027).

O sistema substitui registos dispersos por uma plataforma centralizada, responsiva e segura para apoiar o coordenador de turno na gestão de turnos, cursos, classes, turmas, alunos, ocorrências escolares (com vários alunos associados), medidas disciplinares e consulta do histórico individual dos alunos.

> **Privacidade e protecção de dados:** todos os dados utilizados durante o desenvolvimento, testes, demonstrações e capturas de ecrã são exclusivamente fictícios, em cumprimento da **Lei n.º 22/11** (Lei da Protecção de Dados Pessoais de Angola).

---

## 2. Identificação da equipa

- **Turma:** M2
- **Grupo:** sera preenchido depois

### Membros e responsabilidades (*Scrum Guide 2020*)

| Nome e N.º de Estudante | Utilizador GitHub | Responsabilidade |
| :--- | :--- | :--- |
| **Dário Vicente** — 20241281 | `vicentedario156-cyber` | Product Owner / Developer |
| **Enzo Adriano** — 20240341 | `Pedrocas2` | Scrum Master / Developer |
| **Sílvio Silveiro** — 20242220 | `20242220-cmd` | Developer |
| **Ariclene Gaspar** — 20231584 | `[ariclenenetog23@gmail.com]` | Developer |

---

## 3. Organização do repositório

- `docs/` — Documentação do processo, análise e desenho do sistema:
  - `docs/processo.md` — Acordo de trabalho (valores ágeis, equipa, eventos, Definição de Pronto, regras Kanban, ferramentas e regras de uso da IA).
  - `docs/requisitos.md` — Actores e perfis, análise dos 15 pedidos, `RF01`–`RF20`, `RNF01`–`RNF12` e justificação da ordem da Lista do Produto.
  - `docs/modelo-dados.md` — Modelo relacional inicial e diagrama ER.
  - `docs/historias.md` — Histórias de utilizador (`HU01`–`HU18`) e critérios de aceitação.
  - `docs/casos-de-uso.md` — Diagrama de casos de uso em Mermaid.
- `sprints/` — Registo de Planeamento, Reuniões Diárias, Revisão, Retrospectiva, medidas de fluxo e contribuições por sprint (`sprint-1.md` a `sprint-5.md`).
- `src/` e `tests/` — Código-fonte da aplicação e testes automatizados *(a inicializar no arranque da Sprint 2)*.

---

## 4. Gestão do projecto (Scrum + Kanban)

- **Metodologia:** Scrum (estrutura iterativa e eventos) combinado com Kanban (fluxo visual, limites WIP e medidas de fluxo).
- **Repositório:** https://github.com/Pedrocas2/Caderneta-Digital-Coordenador
- **Quadro Kanban (GitHub Projects):**(https://github.com/users/Pedrocas2/projects/2)

### Calendário das sprints (5 sprints de 2 dias reais)

| Sprint | Datas (2026) | Foco principal | Etiqueta Git |
| :--- | :--- | :--- | :--- |
| **Sprint 1** | 17 e 18 de Dezembro | Documentação, requisitos, modelo de dados, casos de uso e backlog | `sprint-1` |
| **Sprint 2** | 19 e 20 de Dezembro | Setup técnico + Módulo 1: Autenticação, perfis e utilizadores (`#10`–`#12`) | `sprint-2` |
| **Sprint 3** | 21 e 22 de Dezembro | Módulo 2: Estrutura escolar e alunos (`#13`–`#15`) | `sprint-3` |
| **Sprint 4** | 23 e 24 de Dezembro | Módulo 3: Ocorrências escolares (`#16`–`#18`) | `sprint-4` |
| **Sprint 5** | 25 e 26 de Dezembro | Módulos 4 e 5: Medidas disciplinares e histórico individual (`#19`–`#21`) | `sprint-5` |

---

## 5. Stack técnica e aplicação

- **Frontend e Backend/API:** Next.js
- **Base de dados:** PostgreSQL
- **Publicação / Alojamento:** Vercel
- **Link da aplicação:** [Inserir URL da Vercel a partir da Sprint 2]

## 6. Como executar localmente

PASSO 1 - Pre-requisitos e dependencias
npm install

PASSO 2 - Variaveis de ambiente (.env e .env.example, sem .env no Git)
# Confirmar que .env esta no .gitignore e criar .env.example com:
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/caderneta_digital?schema=public"

PASSO 3 - Criar base de dados no PostgreSQL 18
$env:PGPASSWORD = "postgres"
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE DATABASE caderneta_digital;"

PASSO 4 - Prisma 8 (schema em UTF-8 sem BOM com "// use prisma-8" na 1.a linha)
npx prisma contract emit
npx prisma migration plan --from '@empty' --name init_caderneta_digital
npx prisma db migrate

PASSO 5 - Confirmar as 6 tabelas (utilizador, turma, aluno, ocorrencia, ocorrencia_aluno, medida)
$env:PGPASSWORD = "postgres"
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d caderneta_digital -c "\dt"

PASSO 6 - Seed idempotente (dados ficticios v1.1 - Lei n.o 22/11, hashes bcrypt)
npx tsx prisma\seed.ts

Contas locais de teste:
- Administrador: admin@caderneta.test / Admin@2026
- Coordenador de Turno: coordenador@caderneta.test / Coord@2026
- Direccao: direccao@caderneta.test / Direccao@2026
- Conta inactiva (RN02): inactivo@caderneta.test / Teste@2026

PASSO 7 - Arrancar a aplicacao Next.js
npm run dev
# Aceder a http://localhost:3000

## 7. Convenções Técnicas e Checklist de PR (Caderneta Digital)

### Ambiente local

- Copiar `.env.example` para `.env` e definir `DATABASE_URL` e `AUTH_SECRET` (mínimo 16 caracteres; nunca commitar `.env`).
- Correr `npx prisma db migrate` e `npx tsx prisma/seed.ts` para garantir dados limpos.
- Usar `npm run dev` para testes locais (evita bloqueios de cookie `secure: true` em HTTP). Reservar `npm run build && npm run start` para a validação final.

### Regras aprendidas na Sprint 2

- Next.js 16.5.3 com `cacheComponents: true`: rotas dinâmicas que lêem sessão ou `searchParams` devem exportar `export const instant = false`.
- Segurança: respostas de erro em rotas de auth não devem revelar se um e-mail existe ou está inactivo (401 uniforme). Em erros 500, registar detalhes apenas no servidor (`console.error` sem palavras-passe nem tokens) e devolver mensagem genérica ao cliente.
- Fronteira de BD: não alterar `prisma/schema.prisma`, migrações nem `prisma/db.ts` dentro de PRs de UI ou funcionalidades sem tarefa própria alinhada com a equipa de BD.
- Dívida técnica em PRs separados (não misturar em PRs de feature): `prisma/db.ts` (Prisma 8) e migração `middleware` → `proxy`.

### Antes de abrir Pull Request

- [ ] `npx tsc --noEmit`, `npx eslint app components lib middleware.ts` e `npm run build` sem erros.
- [ ] `git status` limpo de ficheiros extra (ex.: `migrations/app/refs/db.json` ou notas locais).
- [ ] Testado com os perfis aplicáveis e em largura móvel (`360 px`).
- [ ] Se mexeste em contas/dados durante testes manuais, correste `npx tsx prisma/seed.ts` no fim.

## 8. Controlo de versões

O projecto utiliza Git e GitHub com trabalho em ramos dedicados por issue/tarefa, integração na `main` exclusivamente através de Pull Requests revistos formalmente por outro membro da equipa e marcação do fecho de cada sprint com etiquetas Git (`sprint-1` a `sprint-5`).
