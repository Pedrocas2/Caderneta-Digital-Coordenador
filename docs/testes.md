# Plano e Registo de Testes — Caderneta Digital (Sprint 3 a Sprint 5)

## 1. Identificação

- **Projecto:** Caderneta Digital do Coordenador de Turno
- **Evolução:** Plano base iniciado na Sprint 3 (21–22/12/2026) e consolidado na Sprint 5 (25/12/2026)
- **Tipo de testes:** Testes manuais funcionais, regras de negócio, segurança/RBAC, acessibilidade (`RNF04`–`RNF09`) e responsividade (`360 px` e computador).

## 2. Objectivo

Verificar o funcionamento integrado da gestão de utilizadores, turmas, alunos, ocorrências escolares (com vários alunos associados), medidas disciplinares, histórico individual, relatórios por turma e controlo de acesso por perfil.

Os testes confirmam o cumprimento das regras de negócio, a protecção dos dados e o funcionamento em ambiente local e na versão publicada na Vercel.

## 3. Ambiente de Testes

- **Aplicação:** Caderneta Digital do Coordenador de Turno (Next.js 16.5.3 / TypeScript / Tailwind CSS).
- **Base de dados:** PostgreSQL (local) / Neon PostgreSQL (produção).
- **ORM / Driver:** Prisma 8 e `pg`.
- **Dados:** Exclusivamente fictícios (`docs/dados-ficticios.md`, Lei n.º 22/11).
- **Navegadores:** Google Chrome e Microsoft Edge.
- **Dispositivos:** Computador e telemóvel (`360 px` mínimo).
- **Ambientes:** Local (`http://localhost:3000`) e produção (HTTPS na Vercel).

### 3.1. Contas fictícias para testes

| Perfil na interface | Enum interno (BD) | E-mail | Palavra-passe |
| :--- | :--- | :--- | :--- |
| Gestor Académico | `ADMINISTRADOR` | `admin@caderneta.test` | `Admin@2026` |
| Coordenador de Turno | `COORDENADOR_DE_TURNO` | `coordenador@caderneta.test` | `Coord@2026` |
| Direcção | `DIRECCAO` | `direccao@caderneta.test` | `Direccao@2026` |
| Coordenador inactivo | `COORDENADOR_DE_TURNO` | `inactivo@caderneta.test` | `Teste@2026` |

Estas credenciais destinam-se exclusivamente aos testes com dados fictícios.

## 4. Casos de Teste

### 4.1. Autenticação e permissões

#### CT01 — Login com credenciais válidas

- **História:** HU01.
- **Pré-condição:** Existir um utilizador activo.
- **Perfil:** Gestor Académico, Coordenador de Turno ou Direcção.
- **Procedimento:**
  1. Abrir a página de login (`/login`).
  2. Introduzir o e-mail e a palavra-passe correctos.
  3. Clicar em Iniciar sessão.
- **Resultado esperado:** A autenticação é realizada e o utilizador acede à área inicial do seu perfil (`/utilizadores` ou `/ocorrencias`).

#### CT02 — Login com credenciais inválidas

- **História:** HU01.
- **Pré-condição:** Estar na página de login.
- **Perfil:** Não autenticado.
- **Procedimento:**
  1. Introduzir um e-mail inexistente ou uma palavra-passe incorrecta.
  2. Clicar em Iniciar sessão.
- **Resultado esperado:** O acesso é recusado e é apresentada uma mensagem clara e genérica, sem revelar se o e-mail existe.

#### CT03 — Bloqueio de utilizador inactivo

- **História:** HU01.
- **Pré-condição:** A conta `inactivo@caderneta.test` encontra-se inactiva.
- **Perfil:** Coordenador de Turno inactivo.
- **Procedimento:**
  1. Introduzir as credenciais da conta inactiva.
  2. Tentar iniciar sessão.
- **Resultado esperado:** O acesso é recusado com resposta `401`, sem revelar que a conta está inactiva.

#### CT04 — Terminar sessão

- **História:** HU01.
- **Pré-condição:** Existir uma sessão autenticada.
- **Perfil:** Qualquer perfil autenticado.
- **Procedimento:**
  1. Clicar em Terminar sessão.
  2. Tentar aceder novamente a uma página protegida.
- **Resultado esperado:** A sessão é encerrada e o acesso à página protegida redirecciona para `/login`.

#### CT05 — Matriz de permissões por perfil

- **História:** HU02.
- **Pré-condição:** Existirem contas activas dos três perfis.
- **Perfil:** Contas de teste autorizadas.
- **Procedimento:**
  1. Entrar como Coordenador de Turno e confirmar gestão de turmas, alunos, ocorrências e medidas, e consulta de relatórios.
  2. Entrar como Direcção e confirmar consulta em só leitura de ocorrências, medidas, alunos e relatórios, sem operações de escrita.
  3. Entrar como Gestor Académico e confirmar gestão exclusiva de utilizadores (`/utilizadores`), sem acesso a turmas, alunos, ocorrências, medidas ou relatórios.
  4. Testar também as APIs correspondentes.
- **Resultado esperado:** Cada perfil acede apenas aos recursos permitidos; operações não autorizadas nas APIs devolvem `403`.

#### CT06 — Acesso a API sem sessão

- **História:** HU02.
- **Pré-condição:** Não existir sessão autenticada.
- **Perfil:** Não autenticado.
- **Procedimento:**
  1. Tentar aceder às APIs protegidas (`/api/utilizadores`, `/api/turmas`, `/api/alunos`, `/api/ocorrencias`, `/api/medidas`, `/api/relatorios`) sem sessão.
- **Resultado esperado:** As APIs devolvem `401`.

### 4.2. Gestão de turmas

#### CT07 — Consultar e criar turma

- **História:** HU04.
- **Pré-condição:** Existir sessão do Coordenador de Turno.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Abrir `/turmas` e consultar a lista.
  2. Registar uma nova turma escolhendo curso e classe válida (Geral: 10.ª–12.ª; Técnico: 10.ª–13.ª) e ano lectivo consecutivo (`AAAA/AAAA`).
  3. Consultar novamente a lista.
- **Resultado esperado:** A turma é criada e apresentada correctamente; combinações inválidas ou turmas duplicadas no mesmo turno/ano são recusadas.

#### CT08 — Impedir desactivação de turma com alunos activos

- **História:** HU04.
- **Pré-condição:** A turma 10.ª A possui alunos activos.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Abrir a turma 10.ª A em `/turmas`.
  2. Tentar desactivá-la.
- **Resultado esperado:** A operação é recusada com resposta `409`, preservando a turma e os seus alunos.

### 4.3. Gestão de alunos

#### CT09 — Criar e consultar aluno

- **História:** HU05, HU06.
- **Pré-condição:** Existir uma turma activa.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Abrir `/alunos`.
  2. Registar um aluno com nome completo (mín. 2 palavras sem números), número de processo (`AAAA-NNNN`) e turma activa.
  3. Pesquisar e filtrar na lista de alunos.
- **Resultado esperado:** O aluno é criado e apresentado na turma seleccionada; filtros e «Limpar filtros» funcionam.

#### CT10 — Impedir número de processo duplicado

- **História:** HU05.
- **Pré-condição:** Existir o aluno Bruno Kalunga com o processo `2026-0101`.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Tentar registar outro aluno com o número de processo `2026-0101`.
- **Resultado esperado:** O registo é recusado com resposta `409`.

#### CT11 — Impedir associação a turma inactiva

- **História:** HU05.
- **Pré-condição:** Existir uma turma inactiva.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Tentar criar ou alterar um aluno associando-o à turma inactiva.
- **Resultado esperado:** A operação é recusada com resposta `400`.

#### CT12 — Desactivar aluno sem eliminar histórico

- **História:** HU05, HU12.
- **Pré-condição:** Existir um aluno associado a uma ocorrência.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Alterar o estado do aluno Bruno Kalunga para `INACTIVO` (com confirmação).
  2. Consultar novamente o aluno e a ocorrência associada.
- **Resultado esperado:** O aluno fica inactivo, não pode entrar em novas ocorrências, mas mantém intacto o histórico.

### 4.4. Gestão de ocorrências

#### CT13 — Registar ocorrência associada a três alunos

- **História:** HU07, HU08.
- **Pré-condição:** Existirem três alunos activos pertencentes a turmas diferentes.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Abrir `/ocorrencias/nova`.
  2. Preencher título, categoria (incluindo *Pontualidade* e *Assiduidade*), data/hora (sem futuro no fuso `Africa/Luanda`), local e descrição.
  3. Seleccionar Bruno Kalunga (`2026-0101`), Edson Chissupa (`2026-0201`) e Gelson Kiala (`2026-0301`) com observações individuais.
  4. Guardar e consultar a ocorrência criada.
- **Resultado esperado:** A ocorrência é criada com os três alunos associados e as respectivas observações individuais.

#### CT14 — Consultar ocorrência por Direcção

- **História:** HU09.
- **Pré-condição:** Existir pelo menos uma ocorrência registada.
- **Perfil:** Direcção.
- **Procedimento:**
  1. Entrar como Direcção, abrir `/ocorrencias` e consultar uma ocorrência.
  2. Verificar os controlos disponíveis.
- **Resultado esperado:** A ocorrência é consultável em modo só leitura, sem acções de criação ou alteração.

#### CT15 — Alterar estado de ocorrência

- **História:** HU09.
- **Pré-condição:** Existir uma ocorrência no estado *Em acompanhamento*.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Abrir a ocorrência em `/ocorrencias/[id]`.
  2. Alterar o estado para *Resolvida* e guardar.
  3. Consultar novamente a ocorrência.
- **Resultado esperado:** O novo estado é guardado e apresentado correctamente.

#### CT16 — Impedir alteração de estado por perfil não autorizado

- **História:** HU02, HU09.
- **Pré-condição:** Existir uma ocorrência registada.
- **Perfil:** Direcção e Gestor Académico.
- **Procedimento:**
  1. Tentar alterar o estado através da API com sessão de Direcção e de Gestor Académico.
- **Resultado esperado:** Ambas as operações são recusadas com resposta `403`.

### 4.5. Acessibilidade e responsividade

#### CT17 — Navegação apenas por teclado

- **História:** `RNF06`–`RNF08`.
- **Pré-condição:** A aplicação estar acessível.
- **Perfil:** Qualquer perfil autorizado.
- **Procedimento:**
  1. Navegar pelos menus, filtros e formulários usando apenas `Tab`, `Shift + Tab` e `Enter`.
  2. Abrir um modal ou gaveta mobile e fechar com `Esc`.
  3. Submeter formulários vazios/inválidos para validar foco e mensagens de erro.
- **Resultado esperado:** Todos os controlos são alcançáveis por teclado, com foco visível, etiquetas associadas e erros claros; `Esc` fecha modais e gaveta.

#### CT18 — Responsividade em 360px

- **História:** `RNF09`.
- **Pré-condição:** Navegador configurado a `360 px` de largura.
- **Perfil:** Qualquer perfil autorizado.
- **Procedimento:**
  1. Percorrer todos os ecrãs (`/login`, `/utilizadores`, `/turmas`, `/alunos`, `/alunos/[id]`, `/ocorrencias`, `/ocorrencias/nova`, `/ocorrencias/[id]`, `/medidas`, `/relatorios`).
  2. Verificar formulários, tabelas/cartões, filtros, gaveta mobile e modais.
- **Resultado esperado:** Conteúdo legível e utilizável sem deslocamento horizontal da página.

### 4.6. Validação em produção

#### CT19 — Validar aplicação publicada na Vercel

- **História:** Publicação e integração da Sprint 5.
- **Pré-condição:** Versão mais recente da `main` publicada em HTTPS na Vercel.
- **Perfil:** Gestor Académico, Coordenador de Turno e Direcção.
- **Procedimento:**
  1. Abrir o URL HTTPS publicado.
  2. Testar login nos 3 perfis e conta inactiva.
  3. Validar permissões, turmas, alunos, ocorrências, medidas e histórico.
  4. Recarregar a página para confirmar persistência no Neon PostgreSQL.
- **Resultado esperado:** A aplicação funciona em produção, respeita as permissões e persiste os dados.

### 4.7. Medidas, histórico individual e relatórios (Sprint 5)

#### CT20 — Criar medida e gerir cumprimento em `/medidas` (E09)

- **História:** HU10, HU11.
- **Pré-condição:** Existir uma ocorrência com alunos associados.
- **Perfil:** Coordenador de Turno e Direcção.
- **Procedimento:**
  1. Como Coordenador, adicionar uma medida em `/ocorrencias/[id]` (validar que `dataAplicacao` não é anterior à ocorrência nem futura).
  2. Abrir `/medidas` pelo menu lateral (confirmar ausência de 404).
  3. Filtrar por *Pendente* e actualizar o estado seguindo `RN27` (*Pendente* → *Em cumprimento* → *Cumprida*, ou directo para *Cumprida*).
  4. Confirmar que uma medida *Cumprida* fica bloqueada como *Estado final*.
  5. Como Direcção, abrir `/medidas` e confirmar consulta e filtros em só leitura.
- **Resultado esperado:** Criação, filtragem e transições cumprem `RN24`–`RN28`; Direcção não vê botões de alteração; Gestor Académico é redireccionado com aviso.

#### CT21 — Ficha e histórico individual do aluno (`/alunos/[id]`)

- **História:** HU12.
- **Pré-condição:** Existir aluno com ocorrências e medidas associadas (e aluno sem registos).
- **Perfil:** Coordenador de Turno e Direcção.
- **Procedimento:**
  1. Abrir a ficha de um aluno a partir de `/alunos`, `/ocorrencias/[id]` ou `/medidas`.
  2. Confirmar ordenação da mais recente para a mais antiga e que aparecem apenas as medidas do próprio aluno.
  3. Abrir a ficha de um aluno sem ocorrências.
- **Resultado esperado:** Histórico cronológico correcto (`RN29`–`RN30`) e mensagem clara em estado vazio.

#### CT22 — Relatório de ocorrências por turma (`/relatorios`)

- **História:** Relatório operacional integrado.
- **Pré-condição:** Existirem ocorrências registadas.
- **Perfil:** Coordenador de Turno e Direcção.
- **Procedimento:**
  1. Abrir `/relatorios` pelo menu lateral.
  2. Aplicar filtros e confirmar totais por turma.
  3. Tentar aceder como Gestor Académico.
- **Resultado esperado:** Coordenador e Direcção consultam os dados correctamente; Gestor Académico é redireccionado com aviso.

## 5. Registo dos Resultados

Os 22 casos de teste foram executados e considerados aprovados na validação funcional da aplicação. A verificação técnica complementar da Sprint 5 confirmou TypeScript, ESLint, build de produção e integridade do diff.

| Caso | Resultado obtido | Estado | Observações |
| :--- | :--- | :---: | :--- |
| CT01 | Login com credenciais válidas confirmado. | Aprovado | Validado também na Vercel. |
| CT02 | Credenciais inválidas recusadas com mensagem genérica. | Aprovado | |
| CT03 | Conta inactiva impedida de iniciar sessão. | Aprovado | |
| CT04 | Sessão terminada e acesso protegido redireccionado. | Aprovado | |
| CT05 | Permissões dos três perfis respeitadas. | Aprovado | Inclui operações de leitura e escrita. |
| CT06 | APIs protegidas recusam pedidos sem sessão. | Aprovado | Resposta esperada: 401. |
| CT07 | Criação e consulta de turma verificadas. | Aprovado | |
| CT08 | Desactivação de turma com alunos activos impedida. | Aprovado | Resposta esperada: 409. |
| CT09 | Criação, pesquisa e filtragem de alunos verificadas. | Aprovado | |
| CT10 | Número de processo duplicado recusado. | Aprovado | Resposta esperada: 409. |
| CT11 | Associação de aluno a turma inactiva recusada. | Aprovado | Resposta esperada: 400. |
| CT12 | Desactivação de aluno sem perda do histórico. | Aprovado | |
| CT13 | Ocorrência associada a três alunos verificada. | Aprovado | Inclui observações individuais. |
| CT14 | Consulta de ocorrência pela Direcção em modo só leitura. | Aprovado | |
| CT15 | Actualização do estado da ocorrência verificada. | Aprovado | |
| CT16 | Alteração não autorizada do estado recusada. | Aprovado | Resposta esperada: 403. |
| CT17 | Navegação por teclado verificada. | Aprovado | |
| CT18 | Responsividade em largura de 360 px verificada. | Aprovado | |
| CT19 | Aplicação publicada e funcionalidades em produção verificadas. | Aprovado | Inclui validação de acesso e persistência. |
| CT20 | Criação, filtragem e actualização de medidas verificadas. | Aprovado | HU10 e HU11. |
| CT21 | Ficha e histórico individual do aluno verificados. | Aprovado | HU12. |
| CT22 | Relatório de ocorrências por turma verificado. | Aprovado | Versão operacional integrada. |

### 5.1. Validação técnica complementar

| Verificação | Resultado | Estado |
| :--- | :--- | :---: |
| `npx tsc --noEmit` | Sem erros de TypeScript. | Aprovado |
| `npx eslint app components lib middleware.ts` | Execução concluída sem erros apresentados, após correcção da exportação da configuração. | Aprovado |
| `npm run build` | Compilação concluída com sucesso e 23 páginas estáticas geradas. | Aprovado |
| `git diff --check` | Sem erros de whitespace. | Aprovado |

## 6. Critérios de Aprovação

- Os casos de teste devem produzir os resultados esperados sem erros bloqueantes nem links `404`.
- As APIs devem respeitar os códigos HTTP definidos para autenticação e autorização.
- Os dados dos alunos, ocorrências e medidas devem manter a integridade.
- A interface deve cumprir `RNF04`–`RNF09` em computador e `360 px`.
- A aplicação publicada deve funcionar através de HTTPS na Vercel.
- Qualquer falha encontrada deve ser registada e comunicada à equipa antes do congelamento da Sprint 5.

## 7. Observações

- Todos os dados utilizados nos testes são fictícios.
- As contas e palavras-passe indicadas destinam-se exclusivamente ao ambiente de testes.
- As testemunhas e os intervenientes permanecem registados na descrição da ocorrência no âmbito do MVP.
- As funcionalidades adiadas para versões posteriores (como gestão dinâmica de cursos e renomeação do enum interno da BD) ficam documentadas como fora de âmbito da entrega actual.
- Os testes finais executam-se sobre a `main` integrada com todas as entregas da Sprint 5.

---

## 8. Auditoria de Acessibilidade e Usabilidade — Sprint 5

### 8.1. Objectivo

Verificar a acessibilidade, usabilidade e responsividade da aplicação, considerando os requisitos `RNF04` a `RNF09`.

A auditoria combina inspecção técnica de código e verificação prática em computador (PC) e dispositivos móveis, utilizando a largura de referência de `360 px`.

### 8.2. Critérios de auditoria

| Requisito | Critério de verificação |
| :--- | :--- |
| RNF04 | Contraste mínimo de 4,5:1 para texto normal e 3:1 para texto grande e elementos funcionais. A informação não depende exclusivamente da cor. |
| RNF05 | Imagens com tratamento acessível e botões constituídos apenas por ícones com nomes acessíveis (`aria-label`). |
| RNF06 | Navegação por teclado, ordem lógica, foco visível e utilização adequada de `Tab`, `Shift+Tab`, `Enter` e `Esc`. |
| RNF07 | Labels (`<label htmlFor>`) correctamente associados aos campos de entrada, selecção e texto. |
| RNF08 | Mensagens de erro claras, próximas dos campos e associadas aos respectivos controlos (`aria-describedby` / `aria-invalid`). |
| RNF09 | Interface adaptada a `360 px`, sem deslocamento horizontal indevido e com elementos legíveis e utilizáveis. |

### 8.3. Ecrãs abrangidos

A auditoria abrange todos os ecrãs da aplicação:

- `/login`
- `/utilizadores`
- `/turmas`
- `/alunos`
- `/alunos/[id]`
- `/ocorrencias`
- `/ocorrencias/nova`
- `/ocorrencias/[id]`
- `/medidas`
- `/relatorios`

Os testes respeitam as permissões dos perfis **Gestor Académico**, **Coordenador de Turno** e **Direcção**.

### 8.4. Matriz de execução da auditoria

A auditoria foi realizada em computador e em dispositivo móvel, utilizando a largura de referência de 360 px. Foram verificados os critérios de contraste, elementos acessíveis, navegação por teclado, associação de etiquetas, mensagens de erro e adaptação da interface.

Legenda:
- **Aprovado:** critério verificado e conforme.
- **Corrigido e aprovado:** falha identificada, corrigida e novamente verificada.

| Ecrã | Critério | PC | Mobile (360px) | Observações |
| :--- | :--- | :---: | :---: | :--- |
| Login | RNF04 — Contraste | Aprovado | Aprovado | Contraste de texto e mensagens de erro verificado; tokens F01 corrigidos. |
| Login | RNF05 — Elementos acessíveis | Aprovado | Aprovado | Ícones decorativos ocultos e botão de visibilidade da palavra-passe com nome acessível. |
| Login | RNF06 — Teclado e foco | Aprovado | Aprovado | Navegação por teclado e foco visível; hierarquia de títulos F02 corrigida. |
| Login | RNF07 — Etiquetas | Aprovado | Aprovado | Labels associados aos campos de entrada. |
| Login | RNF08 — Mensagens de erro | Corrigido e aprovado | Corrigido e aprovado | Associação de `aria-describedby` corrigida (F03). |
| Login | RNF09 — Responsividade | Aprovado | Aprovado | Formulário e conteúdo utilizáveis em 360 px. |
| Utilizadores | RNF04 — Contraste | Aprovado | Aprovado | Textos, estados e controlos legíveis. |
| Utilizadores | RNF05 — Elementos acessíveis | Aprovado | Aprovado | Botões e ícones com nomes acessíveis. |
| Utilizadores | RNF06 — Teclado e foco | Aprovado | Aprovado | Navegação pelos controlos e formulários. |
| Utilizadores | RNF07 — Etiquetas | Aprovado | Aprovado | Campos com etiquetas associadas. |
| Utilizadores | RNF08 — Mensagens de erro | Aprovado | Aprovado | Mensagens de validação apresentadas e associadas aos campos. |
| Utilizadores | RNF09 — Responsividade | Aprovado | Aprovado | Interface utilizável em 360 px. |
| Turmas | RNF04 — Contraste | Aprovado | Aprovado | Texto, estados e informação legíveis. |
| Turmas | RNF05 — Elementos acessíveis | Aprovado | Aprovado | Ícones e acções com nomes acessíveis. |
| Turmas | RNF06 — Teclado e foco | Aprovado | Aprovado | Navegação por teclado e foco visível. |
| Turmas | RNF07 — Etiquetas | Aprovado | Aprovado | Campos de formulário identificados. |
| Turmas | RNF08 — Mensagens de erro | Aprovado | Aprovado | Erros apresentados junto dos campos correspondentes. |
| Turmas | RNF09 — Responsividade | Aprovado | Aprovado | Listagem e formulários utilizáveis em 360 px. |
| Alunos | RNF04 — Contraste | Aprovado | Aprovado | Texto, filtros e estados legíveis. |
| Alunos | RNF05 — Elementos acessíveis | Aprovado | Aprovado | Acções e ícones identificáveis. |
| Alunos | RNF06 — Teclado e foco | Aprovado | Aprovado | Navegação por teclado verificada. |
| Alunos | RNF07 — Etiquetas | Aprovado | Aprovado | Campos de pesquisa e formulário identificados. |
| Alunos | RNF08 — Mensagens de erro | Aprovado | Aprovado | Validações e mensagens associadas aos campos. |
| Alunos | RNF09 — Responsividade | Aprovado | Aprovado | Lista, filtros e formulário adaptados a 360 px. |
| Detalhes do aluno | RNF04 — Contraste | Aprovado | Aprovado | Dados e histórico legíveis. |
| Detalhes do aluno | RNF05 — Elementos acessíveis | Aprovado | Aprovado | Acções e elementos informativos identificáveis. |
| Detalhes do aluno | RNF06 — Teclado e foco | Aprovado | Aprovado | Navegação por teclado verificada. |
| Detalhes do aluno | RNF07 — Etiquetas | Aprovado | Aprovado | Controlos identificados. |
| Detalhes do aluno | RNF08 — Mensagens de erro | Aprovado | Aprovado | Estados e mensagens apresentados correctamente. |
| Detalhes do aluno | RNF09 — Responsividade | Aprovado | Aprovado | Ficha e histórico utilizáveis em 360 px. |
| Ocorrências | RNF04 — Contraste | Aprovado | Aprovado | Texto, estados e categorias legíveis. |
| Ocorrências | RNF05 — Elementos acessíveis | Aprovado | Aprovado | Botões e ícones com identificação acessível. |
| Ocorrências | RNF06 — Teclado e foco | Aprovado | Aprovado | Navegação por teclado verificada. |
| Ocorrências | RNF07 — Etiquetas | Aprovado | Aprovado | Filtros e controlos identificados. |
| Ocorrências | RNF08 — Mensagens de erro | Aprovado | Aprovado | Mensagens de validação apresentadas correctamente. |
| Ocorrências | RNF09 — Responsividade | Aprovado | Aprovado | Listagem e filtros adaptados a 360 px. |
| Nova ocorrência | RNF04 — Contraste | Aprovado | Aprovado | Campos, textos e mensagens legíveis. |
| Nova ocorrência | RNF05 — Elementos acessíveis | Aprovado | Aprovado | Controlos e ícones identificáveis. |
| Nova ocorrência | RNF06 — Teclado e foco | Aprovado | Aprovado | Formulário navegável por teclado. |
| Nova ocorrência | RNF07 — Etiquetas | Aprovado | Aprovado | Campos e selecções identificados. |
| Nova ocorrência | RNF08 — Mensagens de erro | Corrigido e aprovado | Corrigido e aprovado | Associação de descrições e erros corrigida (F03). |
| Nova ocorrência | RNF09 — Responsividade | Aprovado | Aprovado | Formulário utilizável em 360 px. |
| Detalhes da ocorrência | RNF04 — Contraste | Aprovado | Aprovado | Informação e estados legíveis. |
| Detalhes da ocorrência | RNF05 — Elementos acessíveis | Aprovado | Aprovado | Acções e ícones identificáveis. |
| Detalhes da ocorrência | RNF06 — Teclado e foco | Aprovado | Aprovado | Navegação por teclado verificada. |
| Detalhes da ocorrência | RNF07 — Etiquetas | Aprovado | Aprovado | Controlos e formulários identificados. |
| Detalhes da ocorrência | RNF08 — Mensagens de erro | Corrigido e aprovado | Corrigido e aprovado | Associação de descrições e erros corrigida (F03). |
| Detalhes da ocorrência | RNF09 — Responsividade | Aprovado | Aprovado | Detalhes e acções utilizáveis em 360 px. |
| Medidas | RNF04 — Contraste | Aprovado | Aprovado | Estados e informação legíveis. |
| Medidas | RNF05 — Elementos acessíveis | Aprovado | Aprovado | Acções identificadas e elementos auxiliares para leitores de ecrã. |
| Medidas | RNF06 — Teclado e foco | Aprovado | Aprovado | Filtros e acções navegáveis por teclado. |
| Medidas | RNF07 — Etiquetas | Aprovado | Aprovado | Filtros e campos identificados. |
| Medidas | RNF08 — Mensagens de erro | Aprovado | Aprovado | Estados e mensagens de validação apresentados. |
| Medidas | RNF09 — Responsividade | Aprovado | Aprovado | Cartões e filtros adaptados a 360 px. |
| Relatórios | RNF04 — Contraste | Aprovado | Aprovado | Totais, títulos e informação legíveis. |
| Relatórios | RNF05 — Elementos acessíveis | Aprovado | Aprovado | Controlos e ícones identificáveis. |
| Relatórios | RNF06 — Teclado e foco | Aprovado | Aprovado | Navegação pelos filtros e controlos. |
| Relatórios | RNF07 — Etiquetas | Aprovado | Aprovado | Filtros identificados. |
| Relatórios | RNF08 — Mensagens de erro | Aprovado | Aprovado | Mensagens e estados apresentados correctamente. |
| Relatórios | RNF09 — Responsividade | Aprovado | Aprovado | Relatório e filtros utilizáveis em 360 px. |

**Resultado da auditoria:** os 10 ecrãs foram considerados conformes nos critérios RNF04–RNF09 em computador e em 360 px. As correcções F01, F02 e F03 foram integradas e verificadas.

### 8.5. Registo de falhas

Cada falha identificada deverá conter:

- Ecrã onde ocorreu.
- Requisito afectado (`RNF04`–`RNF09`).
- Perfil utilizado.
- Ambiente (PC ou Mobile).
- Passos para reproduzir.
- Resultado esperado.
- Resultado observado.
- Evidência, preferencialmente captura de ecrã ou ficheiro de código.
- Issue/PR associado no GitHub, quando aplicável.

Não devem ser registadas falhas hipotéticas como se fossem problemas confirmados.

#### 8.5.1. Falhas reais identificadas em auditoria de código e corrigidas (Sprint 5)

| ID | Ecrã / Ficheiro | Requisito | Resultado observado | Correcção aplicada | Estado |
| :--- | :--- | :---: | :--- | :--- | :---: |
| F01 | Global (`app/globals.css`) | RNF04 | `--color-texto-suave` (`#64748b`) apresentava contraste inferior a 4,5:1 sobre fundos claros (`#f1f5f9`/`#f3f6fb`), e `--color-erro` (`#dc2626`) ficava a 4,38:1 sobre `#fef2f2`. | Ajustado `--color-texto-suave` para `#55657a` (>= 5,4:1) e `--color-erro` para `#b91c1c` (>= 5,8:1). | Corrigida |
| F02 | `/login` (`app/login/page.tsx`) | RNF06 | O painel institucional usava `<h2>` no DOM antes do cabeçalho principal `<h1>` («Iniciar sessão»), quebrando a hierarquia de títulos. | Convertido o texto decorativo para `<p>` mantendo exactamente o mesmo estilo visual. | Corrigida |
| F03 | Formulários (`Campo.tsx`, `ModalNovaMedida.tsx`, `FormularioOcorrencia.tsx`) | RNF08 | Em estado de erro, o parágrafo de ajuda (`*-ajuda`) era removido do DOM mas o seu ID permanecia listado em `aria-describedby`. | `aria-describedby` passou a apontar apenas para `*-erro` quando existe erro e apenas para `*-ajuda` caso contrário. | Corrigida |

### 8.6. Condições de aprovação

A auditoria será considerada concluída quando:

1. Todos os ecrãs previstos tiverem sido verificados.
2. Os critérios `RNF04`–`RNF09` tiverem sido avaliados em PC e Mobile (`360 px`).
3. As falhas reais estiverem documentadas.
4. As correcções necessárias estiverem integradas e verificadas.
5. Os resultados e evidências estiverem actualizados neste documento.

### 8.7. Protecção de dados

Os testes e as capturas de ecrã utilizam exclusivamente dados fictícios.

A documentação e as demonstrações respeitam os princípios de protecção de dados pessoais aplicáveis em Angola, incluindo a **Lei n.º 22/11**, de 17 de Junho.