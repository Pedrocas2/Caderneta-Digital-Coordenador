# Caderneta Digital do Coordenador de Turno

A **Caderneta Digital do Coordenador de Turno** é uma aplicação web desenvolvida no âmbito da disciplina de **Engenharia de Software I** (ISPTEC — 2026/2027).

O sistema substitui registos dispersos por uma plataforma centralizada, responsiva e segura para apoiar o coordenador de turno na gestão de turnos, cursos, classes, turmas, alunos, ocorrências escolares (com vários alunos associados), medidas disciplinares e consulta do histórico individual dos alunos.

> **Privacidade e protecção de dados:** todos os dados utilizados durante o desenvolvimento, testes, demonstrações e capturas de ecrã são exclusivamente fictícios, em cumprimento da **Lei n.º 22/11** (Lei da Protecção de Dados Pessoais de Angola).

---

## 1. Identificação da equipa

- **Turma:** M2
- **Grupo:** A definir.

### Membros e responsabilidades (*Scrum Guide 2020*)

| Nome e N.º de Estudante | Utilizador GitHub | Responsabilidade |
| :--- | :--- | :--- |
| **Dário Vicente** — 20241281 | `vicentedario156-cyber` | Product Owner / Developer |
| **Enzo Adriano** — 20240341 | `Pedrocas2` | Scrum Master / Developer |
| **Sílvio Silveiro** — 20242220 | `20242220-cmd` | Developer |
| **Ariclene Gaspar** — 20231584 | A confirmar | Developer |

---

## 2. Organização do repositório

- `app/` — Páginas, rotas e funcionalidades da aplicação Next.js.
- `components/` — Componentes reutilizáveis da interface.
- `lib/` — Funções e serviços partilhados, incluindo autenticação e ligação à base de dados.
- `prisma/` — Modelo de dados, configuração e seed da base de dados.
- `docs/` — Documentação do processo, análise e desenho do sistema:
  - `docs/processo.md` — Acordo de trabalho, valores ágeis, equipa, eventos, Definição de Pronto, regras Kanban, ferramentas e regras de utilização da IA.
  - `docs/requisitos.md` — Actores e perfis, análise dos pedidos, requisitos funcionais e não funcionais e justificação da ordem da Lista do Produto.
  - `docs/modelo-dados.md` — Modelo relacional inicial e diagrama ER.
  - `docs/historias.md` — Histórias de utilizador (`HU01`–`HU18`) e critérios de aceitação.
  - `docs/casos-de-uso.md` — Diagrama de casos de uso em Mermaid.
- `sprints/` — Registos de planeamento, reuniões diárias, revisão, retrospectiva, medidas de fluxo e contribuições por sprint.

---

## 3. Gestão do projecto (Scrum + Kanban)

- **Metodologia:** Scrum, com estrutura iterativa e eventos, combinado com Kanban, fluxo visual, limites WIP e medidas de fluxo.
- **Repositório:** https://github.com/Pedrocas2/Caderneta-Digital-Coordenador
- **Quadro Kanban (GitHub Projects):** https://github.com/users/Pedrocas2/projects/2

### Calendário das sprints (5 sprints de 2 dias reais)

| Sprint | Datas (2026) | Foco principal | Etiqueta Git |
| :--- | :--- | :--- | :--- |
| **Sprint 1** | 17 e 18 de Dezembro | Documentação, requisitos, modelo de dados, casos de uso e backlog | `sprint-1` |
| **Sprint 2** | 19 e 20 de Dezembro | Setup técnico + Módulo 1: Autenticação, perfis e utilizadores (`#10`–`#12`) | `sprint-2` |
| **Sprint 3** | 21 e 22 de Dezembro | Módulo 2: Estrutura escolar e alunos (`#13`–`#15`) | `sprint-3` |
| **Sprint 4** | 23 e 24 de Dezembro | Módulo 3: Ocorrências escolares (`#16`–`#18`) | `sprint-4` |
| **Sprint 5** | 25 e 26 de Dezembro | Módulos 4 e 5: Medidas disciplinares e histórico individual (`#19`–`#21`) | `sprint-5` |

---

## 4. Funcionalidades do sistema

O MVP contempla:

- Autenticação e gestão de sessões.
- Perfis de utilizador e controlo de permissões.
- Gestão de turmas.
- Gestão de alunos.
- Registo de ocorrências escolares.
- Associação de vários alunos a uma ocorrência.
- Registo de medidas aplicadas.
- Consulta do histórico individual de ocorrências dos alunos.

### Perfis de utilizador

| Perfil | Responsabilidade |
|---|---|
| `ADMINISTRADOR` | Gestão e administração do sistema. |
| `COORDENADOR_DE_TURNO` | Gestão de turmas, alunos e ocorrências. |
| `DIRECCAO` | Consulta e acompanhamento da informação. |

As operações disponíveis dependem das permissões atribuídas a cada perfil.

---

## 5. Stack técnica e aplicação

| Tecnologia | Utilização |
|---|---|
| Next.js 16.5.3 | Aplicação web e API |
| TypeScript | Linguagem de programação |
| PostgreSQL | Base de dados |
| Prisma 8 | ORM e gestão de migrações |
| `pg` | Driver de ligação PostgreSQL |
| Tailwind CSS | Estilização da interface |
| Git e GitHub | Controlo de versões e colaboração |
| Vercel | Alojamento da aplicação |
| Neon | PostgreSQL na nuvem |

**Frontend e Backend/API:** Next.js 16.5.3.

**Base de dados local:** PostgreSQL.

**Base de dados em produção:** Neon PostgreSQL.

**Alojamento:** Vercel.

**URL da aplicação:** Pendente de publicação. Será actualizado depois do primeiro deployment de produção na Vercel.

---

## 6. Como executar localmente

### 6.1. Pré-requisitos

Instalar:

- Node.js compatível com Next.js 16.5.3.
- PostgreSQL 18.
- Git.

Clonar o repositório:

```bash
git clone https://github.com/Pedrocas2/Caderneta-Digital-Coordenador.git
cd Caderneta-Digital-Coordenador
```

Instalar as dependências:

```bash
npm install
```

### 6.2. Configurar as variáveis de ambiente

Criar o ficheiro `.env` a partir do `.env.example`.

Configurar:

```env
DATABASE_URL="postgresql://UTILIZADOR:SENHA@localhost:5432/caderneta_digital?schema=public"
AUTH_SECRET="substituir-por-segredo-forte"
```

- `DATABASE_URL`: ligação à base de dados PostgreSQL local.
- `AUTH_SECRET`: segredo utilizado na autenticação e gestão das sessões.

Utilizar credenciais próprias do PostgreSQL instalado. Gerar um segredo forte e exclusivo para cada ambiente.

O ficheiro `.env` não deve ser enviado para o GitHub.

### 6.3. Criar e preparar a base de dados

Criar previamente uma base de dados PostgreSQL vazia, com o nome configurado em `DATABASE_URL`.

Gerar os contratos Prisma:

```bash
npm run contract:emit
```

Inicializar a estrutura da base de dados:

```bash
npx prisma db init --no-advance-ref
```

O comando aplica as estruturas declaradas no contrato, utilizando operações aditivas. Recomenda-se consultar previamente as alterações com:

```bash
npx prisma db init --dry-run --no-advance-ref
```

Verificar o estado:

```bash
npx prisma migration status
```

A instalação inicial deve ser realizada numa base de dados vazia. Não executar estes procedimentos indiscriminadamente numa base de dados com informação existente.

### 6.4. Inserir dados fictícios

Executar:

```bash
npx tsx prisma/seed.ts
```

O seed cria ou actualiza contas de demonstração e dados fictícios de turmas, alunos, ocorrências e medidas.

#### Contas de demonstração

| Nome | Perfil | E-mail | Palavra-passe |
|---|---|---|---|
| Helena Tavares | Administrador | `admin@caderneta.test` | `Admin@2026` |
| Mateus Bastos | Coordenador de Turno | `coordenador@caderneta.test` | `Coord@2026` |
| Graça Nogueira | Direcção | `direccao@caderneta.test` | `Direccao@2026` |
| Paulo Mendes | Coordenador de Turno (inactivo) | `inactivo@caderneta.test` | `Teste@2026` |

Estas contas destinam-se exclusivamente a testes e demonstrações com dados fictícios. Não devem ser utilizadas em produção.

### 6.5. Iniciar a aplicação

Executar:

```bash
npm run dev
```

Abrir no navegador:

```text
http://localhost:3000
```

### 6.6. Comandos úteis

| Comando | Finalidade |
|---|---|
| `npm run dev` | Iniciar ambiente de desenvolvimento |
| `npm run build` | Construir a aplicação |
| `npm run start` | Iniciar a aplicação em produção |
| `npm run lint` | Executar ESLint |
| `npx tsc --noEmit` | Verificar tipos TypeScript |
| `npm run contract:emit` | Gerar contratos Prisma |
| `npx prisma migration status` | Consultar estado das migrações |

## 7. Publicação em produção — Neon PostgreSQL + Vercel

### 7.1. Criar a base de dados no Neon

1. Aceder a https://neon.com/.
2. Criar uma conta.
3. Criar um projecto PostgreSQL.
4. Seleccionar a região pretendida.
5. Abrir a opção **Connect**.
6. Seleccionar a base de dados e o utilizador.
7. Copiar a connection string PostgreSQL.

Para a configuração inicial, utilizar a ligação directa (*Direct connection*), uma vez que a variável `DATABASE_URL` também é utilizada pelo Prisma para executar as migrações.

Manter os parâmetros SSL/TLS fornecidos pelo Neon na connection string.

A connection string é uma credencial de acesso à base de dados. Não deve ser colocada no código-fonte, no README, em capturas de ecrã ou em commits.

### 7.2. Criar e configurar o projecto na Vercel

1. Aceder a https://vercel.com/.
2. Criar um projecto através de **Add New → Project**.
3. Importar o repositório GitHub `Pedrocas2/Caderneta-Digital-Coordenador`.
4. Seleccionar o framework **Next.js**.
5. Confirmar a branch de produção `main`.
6. Abrir **Settings → Environment Variables**.
7. Adicionar as seguintes variáveis:

| Variável | Valor |
|---|---|
| `DATABASE_URL` | Connection string do Neon |
| `AUTH_SECRET` | Segredo aleatório forte, com pelo menos 16 caracteres |

Seleccionar o ambiente **Production** para ambas as variáveis.

O `AUTH_SECRET` de produção deve ser diferente do segredo local. Nunca deve ser partilhado nem colocado no repositório.

Guardar as variáveis.

### 7.3. Preparar a base de dados online

Antes de publicar uma versão que dependa das tabelas, executar as migrações e o seed na base de dados do Neon.

No PowerShell, pedir a connection string sem a escrever directamente no comando ou a mostrar no ecrã:

```powershell
$secure = Read-Host "Introduza a DATABASE_URL do Neon" -AsSecureString
$ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)

try {
    $env:DATABASE_URL = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)
}
finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
}
```

Com a variável definida na sessão, executar:

```bash
npx prisma db migrate
npx tsx prisma/seed.ts
```

Depois de concluir, limpar a variável da sessão:

```powershell
Remove-Item Env:DATABASE_URL
Remove-Variable secure
Remove-Variable ptr
```

Antes de executar os comandos, confirmar que a ligação aponta para o projecto correcto no Neon.

O seed insere dados fictícios de demonstração. Não executar migrações ou seeds na base de dados de produção sem confirmar previamente o destino e o conteúdo a inserir.

### 7.4. Publicar na Vercel

1. Confirmar que a branch `main` contém as alterações aprovadas.
2. Abrir o projecto na Vercel.
3. Iniciar o deployment através de **Deploy**.
4. Aguardar a conclusão do processo de build.
5. Confirmar que o deployment terminou com sucesso.
6. Copiar o endereço HTTPS atribuído pela Vercel.
7. Actualizar o campo **URL da aplicação** neste README.

Os deployments seguintes poderão ser efectuados automaticamente quando forem integradas alterações na branch de produção, conforme a configuração do projecto na Vercel.

### 7.5. Notas técnicas das Sprints 2 e 3

- O Next.js 16.5.3 utiliza `cacheComponents: true`.
- As rotas dinâmicas que lêem sessão ou `searchParams` devem exportar `export const instant = false`.
- A autenticação utiliza `AUTH_SECRET`, que deve ter pelo menos 16 caracteres.
- O cookie de sessão mantém as propriedades `httpOnly`, `sameSite: "lax"` e `secure: process.env.NODE_ENV === "production"`.
- A ligação PostgreSQL utiliza a variável `DATABASE_URL`.
- Para Neon, a connection string deve manter a configuração SSL/TLS fornecida pelo serviço.
- `lib/pg.ts` utiliza um `Pool` partilhado através de `globalThis`.
- Não alterar `prisma/db.ts`, `prisma/schema.prisma` ou as migrações fora de uma tarefa própria acordada com a equipa responsável pela base de dados.
- O `tsconfig.json` mantém a exclusão de `prisma/db.ts`.
- A migração de `middleware` para `proxy` permanece uma dívida técnica separada.

---

## 8. Convenções técnicas e checklist de Pull Request

### Ambiente local

- Copiar `.env.example` para `.env` e definir `DATABASE_URL` e `AUTH_SECRET`.
- Garantir que `.env` está incluído no `.gitignore`.
- Executar `npx prisma db migrate` e `npx tsx prisma/seed.ts` quando necessário para preparar a base de dados local.
- Utilizar `npm run dev` para testes locais.
- Reservar `npm run build && npm run start` para a validação final.

### Regras aprendidas na Sprint 2

- Next.js 16.5.3 com `cacheComponents: true`: rotas dinâmicas que lêem sessão ou `searchParams` devem exportar `export const instant = false`.
- **Segurança:** respostas de erro em rotas de autenticação não devem revelar se um e-mail existe ou está inactivo. Deve ser utilizada uma resposta de erro uniforme. Em erros 500, registar detalhes apenas no servidor, sem palavras-passe nem tokens, e devolver uma mensagem genérica ao cliente.
- **Fronteira da base de dados:** não alterar `prisma/schema.prisma`, migrações nem `prisma/db.ts` dentro de Pull Requests de interface ou funcionalidades sem tarefa própria alinhada com a equipa responsável pela base de dados.
- **Dívida técnica:** alterações a `prisma/db.ts` e migração de `middleware` para `proxy` devem ser tratadas em tarefas ou Pull Requests separados.

### Antes de abrir Pull Request

- [ ] `npx tsc --noEmit` executado sem erros.
- [ ] `npx eslint app components lib middleware.ts` executado sem erros.
- [ ] `npm run build` executado sem erros.
- [ ] `git status` verificado, sem ficheiros auxiliares ou credenciais adicionados acidentalmente.
- [ ] Testado com os perfis aplicáveis.
- [ ] Testado em largura móvel (`360 px`).
- [ ] Se foram alteradas contas ou dados durante testes manuais, executar novamente `npx tsx prisma/seed.ts` quando necessário.

---

## 9. Validação após publicação

Depois do deployment, realizar os seguintes testes:

- [ ] A aplicação abre através de HTTPS.
- [ ] Helena Tavares consegue iniciar sessão com o perfil `ADMINISTRADOR`.
- [ ] Mateus Bastos consegue iniciar sessão com o perfil `COORDENADOR_DE_TURNO`.
- [ ] Graça Nogueira consegue iniciar sessão com o perfil `DIRECCAO`.
- [ ] Paulo Mendes, com conta inactiva, não consegue iniciar sessão.
- [ ] É possível criar uma turma.
- [ ] É possível criar um aluno.
- [ ] É possível criar uma ocorrência associando três alunos.
- [ ] As operações persistem correctamente na base de dados online.
- [ ] A sessão e os cookies funcionam correctamente em HTTPS.
- [ ] Os acessos respeitam as permissões de cada perfil.

---

## 10. Segurança e boas práticas

- Não colocar credenciais reais no código-fonte.
- Não enviar ficheiros `.env` para o GitHub.
- Não partilhar `DATABASE_URL` ou `AUTH_SECRET`.
- Utilizar palavras-passe fortes em produção.
- Respeitar as permissões de cada perfil.
- Validar os dados recebidos pelas APIs.
- Não executar migrações sem confirmar a base de dados de destino.
- Utilizar apenas dados fictícios em testes e demonstrações.
- Não introduzir alterações fora do âmbito da tarefa atribuída.

---

## 11. Controlo de versões e colaboração

O projecto utiliza Git e GitHub com trabalho em branches dedicadas por issue ou tarefa.

A integração na `main` é realizada exclusivamente através de Pull Requests, revistas formalmente por outro membro da equipa.

O acompanhamento do trabalho é feito através do GitHub Projects, com organização das tarefas por sprints e estados de execução.

O fecho de cada sprint é identificado através de etiquetas Git (`sprint-1` a `sprint-5`).

---

## 12. Estado da publicação

| Elemento | Estado |
|---|---|
| Aplicação Next.js | Em desenvolvimento |
| PostgreSQL local | Configuração documentada |
| Neon PostgreSQL | Preparação documentada |
| Vercel | Preparação documentada |
| URL pública | Pendente do primeiro deployment |
| Testes em produção | Pendentes |

---

## 13. Manual do utilizador

> **Nota:** todas as capturas abaixo utilizam exclusivamente **dados fictícios** (Lei n.º 22/11). Na interface, o perfil interno `ADMINISTRADOR` apresenta-se com o nome **Gestor Académico**.

### 13.1. Iniciar sessão (todos os perfis)

1. Abrir o endereço da aplicação (`/login`).
2. Introduzir o **e-mail** e a **palavra-passe** fornecidos (é possível alternar a visibilidade da palavra-passe no ícone do olho).
3. Clicar em **Iniciar sessão**. Cada perfil é encaminhado automaticamente para a sua página inicial.
4. Para sair com segurança, clicar em **Terminar sessão** na barra lateral (ou no botão de **Menu** no telemóvel).

![Ecrã de início de sessão](docs/imagens/manual/01-login.png)

### 13.2. Perfil: Gestor Académico

Acesso exclusivo à gestão de contas de utilizadores em **`/utilizadores`**. Por protecção de privacidade, este perfil não acede a turmas, alunos, ocorrências, medidas nem relatórios.

1. **Criar utilizador:** clicar em **Novo utilizador**, preencher nome, e-mail único, perfil (*Gestor Académico*, *Coordenador de Turno* ou *Direcção*) e palavra-passe inicial (mínimo 8 caracteres com letras e números), e guardar.
2. **Editar utilizador / redefinir palavra-passe:** clicar no ícone de edição na linha pretendida. Deixar a palavra-passe em branco mantém a actual. Alterações de perfil pedem confirmação.
3. **Activar / Desactivar conta:** clicar no ícone de estado e confirmar. Contas inactivas deixam de conseguir iniciar sessão. O Gestor Académico não pode desactivar nem alterar o perfil da própria conta.

![Gestão de utilizadores — Gestor Académico](docs/imagens/manual/02-utilizadores.png)

### 13.3. Perfil: Coordenador de Turno

Acesso completo a **Ocorrências**, **Medidas**, **Alunos**, **Turmas** e **Relatórios**.

#### Turmas (`/turmas`)
1. Clicar em **Nova turma**, preencher designação (ex.: `10.ª A`), turno (*Manhã*, *Tarde* ou *Noite*), **curso** e **classe**.
   - Cursos do **Ensino Geral** permitem apenas `10.ª` a `12.ª Classe`.
   - Cursos **Técnico-Profissionais** permitem `10.ª` a `13.ª Classe`.
2. Indicar o ano lectivo no formato `AAAA/AAAA` com anos consecutivos (ex.: `2026/2027`).
3. Não é possível desactivar uma turma enquanto existirem alunos activos nela associados.

![Gestão de turmas](docs/imagens/manual/03-turmas.png)

#### Alunos (`/alunos`) e Ficha individual (`/alunos/[id]`)
1. Utilizar a pesquisa (por nome ou n.º de processo `AAAA-NNNN`) e o filtro por turma; clicar em **Limpar filtros** para repor a lista.
2. Em **Novo aluno** ou **Editar**, associar sempre a uma turma activa. Passar um aluno a *Inactivo* pede confirmação e preserva todo o histórico disciplinar.
3. Clicar no nome do aluno para abrir a **ficha individual**, com as ocorrências e apenas as medidas aplicadas a esse aluno, da mais recente para a mais antiga.

![Listagem e filtros de alunos](docs/imagens/manual/04-alunos.png)

![Ficha e histórico individual do aluno](docs/imagens/manual/05-ficha-aluno.png)

#### Ocorrências (`/ocorrencias`, `/ocorrencias/nova`, `/ocorrencias/[id]`)
1. Em **Ocorrências**, filtrar por intervalo de datas, turma, aluno ou categoria (*Indisciplina*, *Agressão*, *Falta de respeito*, *Pontualidade*, *Assiduidade*, *Outro*).
2. Para registar uma ocorrência, clicar em **Nova ocorrência**, preencher título, categoria, local, data/hora (sem datas futuras no fuso de Luanda) e descrição, e associar **pelo menos um aluno activo** (com observação individual opcional).
3. Abrir uma ocorrência para consultar detalhes, actualizar o estado (*Aberta*, *Em acompanhamento*, *Resolvida*) e gerir a secção **Medidas**.

![Listagem de ocorrências com filtros](docs/imagens/manual/06-ocorrencias.png)

![Detalhe da ocorrência e secção Medidas](docs/imagens/manual/07-detalhe-ocorrencia-medidas.png)

#### Medidas (`/medidas`)
1. No detalhe da ocorrência, clicar em **Adicionar medida**, escolher um dos alunos envolvidos, o tipo (*Advertência*, *Suspensão*, *Outra*), a data de aplicação (igual ou posterior à data da ocorrência) e a descrição.
2. No ecrã **Medidas** (`/medidas`), filtrar por estado (*Todos*, *Pendente*, *Em cumprimento*, *Cumprida*).
3. Clicar em **Actualizar estado** para avançar o cumprimento (*Pendente* → *Em cumprimento* → *Cumprida*, ou salto directo para *Cumprida*). Medidas *Cumpridas* ficam bloqueadas como **Estado final**.

![Ecrã global de medidas](docs/imagens/manual/08-medidas.png)

### 13.4. Perfil: Direcção (Só leitura)

Acesso de consulta a **Ocorrências**, **Medidas**, **Alunos** (incluindo ficha individual) e **Relatórios**. Todos os filtros e ligações funcionam normalmente, mas não são apresentados controlos de criação ou edição (o servidor bloqueia qualquer tentativa de escrita com HTTP `403`).

![Vista da Direcção em modo só leitura](docs/imagens/manual/09-direccao-so-leitura.png)