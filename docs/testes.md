# Plano de Testes — Sprint 2

## 1. Identificação

- **Projecto:** Caderneta Digital do Coordenador de Turno
- **Sprint:** 2
- **Período:** 19 a 20 de Dezembro de 2026
- **Tipo de testes:** Testes manuais funcionais e de usabilidade

## 2. Objectivo

Verificar se as funcionalidades de autenticação, controlo de acesso por perfil e gestão de contas de utilizadores funcionam correctamente, de acordo com os requisitos e critérios de aceitação das histórias HU01, HU02 e HU03.

## 3. Ambiente de Testes

- Aplicação: Caderneta Digital do Coordenador de Turno
- Base de dados: PostgreSQL
- ORM: Prisma
- Dados: Utilizadores fictícios
- Dispositivos: Computador e telemóvel
- Navegadores: Google Chrome e Microsoft Edge

## 4. Casos de Teste

### CT01 — Login com credenciais válidas

- **História:** HU01 — Iniciar e terminar sessão
- **Pré-condição:** Existir um utilizador registado.
- **Procedimento:**
  1. Abrir a página de login.
  2. Introduzir um e-mail válido.
  3. Introduzir a palavra-passe correcta.
  4. Clicar em Entrar.
- **Resultado esperado:** O utilizador deve entrar na aplicação e aceder à área correspondente ao seu perfil.

### CT02 — Login com credenciais inválidas

- **História:** HU01
- **Pré-condição:** Estar na página de login.
- **Procedimento:**
  1. Introduzir um e-mail ou palavra-passe incorrectos.
  2. Clicar em Entrar.
- **Resultado esperado:** O acesso deve ser recusado e apresentada uma mensagem de erro adequada.

### CT03 — Terminar sessão

- **História:** HU01
- **Pré-condição:** O utilizador deve estar autenticado.
- **Procedimento:**
  1. Clicar na opção Terminar sessão.
- **Resultado esperado:** A sessão deve ser encerrada e o utilizador redireccionado para a página de login.

### CT04 — Bloqueio de acesso por perfil

- **História:** HU02 — Controlo de acesso por perfil
- **Pré-condição:** Existirem utilizadores com os perfis Direcção, Coordenador e Administrador.
- **Procedimento:**
  1. Entrar com um utilizador de cada perfil.
  2. Tentar aceder a funcionalidades não autorizadas para esse perfil.
- **Resultado esperado:** Cada utilizador deve aceder apenas às funcionalidades permitidas pelo seu perfil.

### CT05 — Gestão de utilizadores

- **História:** HU03 — Gerir contas de utilizadores e perfis
- **Pré-condição:** Entrar com um utilizador que tenha permissões de administração.
- **Procedimento:**
  1. Abrir a área de gestão de utilizadores.
  2. Criar uma nova conta.
  3. Consultar a lista de utilizadores.
  4. Edit