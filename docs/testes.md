# Plano de Testes — Sprint 3

## 1. Identificação

- **Projecto:** Caderneta Digital do Coordenador de Turno
- **Sprint:** 3
- **Período:** 21 a 22 de Dezembro de 2026
- **Tipo de testes:** Testes manuais funcionais, segurança, acessibilidade e responsividade.

## 2. Objectivo

Verificar o funcionamento da gestão de turmas, alunos e ocorrências, incluindo a associação de vários alunos à mesma ocorrência e o controlo de acesso por perfil.

Os testes devem confirmar o cumprimento das regras de negócio, a protecção dos dados e o funcionamento da aplicação em ambiente local e na versão publicada na Vercel.

## 3. Ambiente de Testes

- **Aplicação:** Caderneta Digital do Coordenador de Turno.
- **Base de dados:** PostgreSQL.
- **ORM:** Prisma.
- **Dados:** Dados fictícios definidos em `docs/dados-ficticios.md`.
- **Navegadores:** Google Chrome e Microsoft Edge.
- **Dispositivos:** Computador e telemóvel.
- **Largura mínima de validação:** 360px.
- **Ambientes:** Local e produção (HTTPS na Vercel).

### 3.1. Contas fictícias para testes

| Perfil | E-mail | Palavra-passe |
|---|---|---|
| Administrador | `admin@caderneta.test` | `Admin@2026` |
| Coordenador de Turno | `coordenador@caderneta.test` | `Coord@2026` |
| Direcção | `direccao@caderneta.test` | `Direccao@2026` |
| Coordenador inactivo | `inactivo@caderneta.test` | `Teste@2026` |

Estas credenciais destinam-se exclusivamente aos testes com dados fictícios.

## 4. Casos de Teste

### 4.1. Autenticação e permissões

#### CT01 — Login com credenciais válidas

- **História:** HU01.
- **Pré-condição:** Existir um utilizador activo.
- **Perfil:** Administrador, Coordenador de Turno ou Direcção.
- **Procedimento:**
  1. Abrir a página de login.
  2. Introduzir o e-mail e a palavra-passe correctos.
  3. Clicar em Entrar.
- **Resultado esperado:** A autenticação deve ser realizada e o utilizador deve aceder à área correspondente ao seu perfil.

#### CT02 — Login com credenciais inválidas

- **História:** HU01.
- **Pré-condição:** Estar na página de login.
- **Perfil:** Não autenticado.
- **Procedimento:**
  1. Introduzir um e-mail inexistente ou uma palavra-passe incorrecta.
  2. Clicar em Entrar.
- **Resultado esperado:** O acesso deve ser recusado e deve ser apresentada uma mensagem clara, sem revelar se o e-mail existe.

#### CT03 — Bloqueio de utilizador inactivo

- **História:** HU01.
- **Pré-condição:** A conta `inactivo@caderneta.test` encontra-se inactiva.
- **Perfil:** Coordenador de Turno inactivo.
- **Procedimento:**
  1. Introduzir as credenciais da conta inactiva.
  2. Tentar iniciar sessão.
- **Resultado esperado:** O acesso deve ser recusado com resposta `401`, sem revelar que a conta está inactiva.

#### CT04 — Terminar sessão

- **História:** HU01.
- **Pré-condição:** Existir uma sessão autenticada.
- **Perfil:** Qualquer perfil autenticado.
- **Procedimento:**
  1. Clicar em Terminar sessão.
  2. Tentar aceder novamente a uma página protegida.
- **Resultado esperado:** A sessão deve ser encerrada e o acesso à página protegida deve ser recusado.

#### CT05 — Matriz de permissões por perfil

- **História:** HU02.
- **Pré-condição:** Existirem contas activas dos três perfis.
- **Perfil:** Contas de teste autorizadas e configuradas no ambiente publicado.
- **Procedimento:**
  1. Entrar com o perfil Coordenador de Turno e consultar turmas, alunos e ocorrências.
  2. Confirmar que consegue criar turmas, alunos e ocorrências e alterar o estado das ocorrências.
  3. Entrar com o perfil Direcção e consultar turmas, alunos e ocorrências.
  4. Confirmar que não consegue executar operações de criação ou alteração.
  5. Entrar com o perfil Administrador e tentar aceder aos módulos de turmas, alunos e ocorrências.
  6. Testar também as APIs correspondentes.
- **Resultado esperado:**
  - Coordenador de Turno: acesso de gestão aos três módulos.
  - Direcção: consulta de turmas, alunos e ocorrências, sem operações de escrita.
  - Administrador: sem acesso aos três módulos.
  - Operações não autorizadas nas APIs devem devolver `403`.

#### CT06 — Acesso a API sem sessão

- **História:** HU02.
- **Pré-condição:** Não existir sessão autenticada.
- **Perfil:** Não autenticado.
- **Procedimento:**
  1. Tentar aceder às APIs de turmas, alunos e ocorrências sem sessão.
- **Resultado esperado:** As APIs devem devolver `401`.

### 4.2. Gestão de turmas

#### CT07 — Consultar e criar turma

- **História:** Gestão de turmas.
- **Pré-condição:** Existir sessão do Coordenador de Turno.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Abrir a área de turmas.
  2. Consultar a lista de turmas.
  3. Registar uma nova turma com dados válidos.
  4. Consultar novamente a lista.
- **Resultado esperado:** A turma deve ser criada e apresentada correctamente.

#### CT08 — Impedir desactivação de turma com alunos activos

- **História:** Gestão de turmas.
- **Pré-condição:** A turma 10.ª A possui alunos activos.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Abrir a turma 10.ª A.
  2. Tentar desactivá-la.
- **Resultado esperado:** A operação deve ser recusada com resposta `409`, preservando a turma e os seus alunos.

### 4.3. Gestão de alunos

#### CT09 — Criar e consultar aluno

- **História:** Gestão de alunos.
- **Pré-condição:** Existir uma turma activa.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Abrir a área de alunos.
  2. Registar um aluno com nome, número de processo e turma válida.
  3. Consultar a lista de alunos.
- **Resultado esperado:** O aluno deve ser criado e apresentado na turma seleccionada.

#### CT10 — Impedir número de processo duplicado

- **História:** Gestão de alunos.
- **Pré-condição:** Existir o aluno Bruno Kalunga com o processo `2026-0101`.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Tentar registar outro aluno com o número de processo `2026-0101`.
- **Resultado esperado:** O registo deve ser recusado com resposta `409`.

#### CT11 — Impedir associação a turma inactiva

- **História:** Gestão de alunos.
- **Pré-condição:** Existir uma turma inactiva.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Tentar criar ou alterar um aluno associando-o à turma inactiva.
- **Resultado esperado:** A operação deve ser recusada com resposta `400`.

#### CT12 — Desactivar aluno sem eliminar histórico

- **História:** Gestão de alunos.
- **Pré-condição:** Existir um aluno associado a uma ocorrência.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Consultar o aluno Bruno Kalunga.
  2. Alterar o seu estado para `INACTIVO`.
  3. Consultar novamente o aluno e a ocorrência associada.
- **Resultado esperado:** O aluno deve ficar inactivo, mas continuar associado ao histórico da ocorrência. Nenhum registo histórico deve ser eliminado.

### 4.4. Gestão de ocorrências

#### CT13 — Registar ocorrência associada a três alunos

- **História:** Gestão de ocorrências.
- **Pré-condição:** Existirem três alunos activos pertencentes a turmas diferentes.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Abrir a área de ocorrências.
  2. Iniciar o registo de uma ocorrência.
  3. Preencher título, categoria, data, local e descrição.
  4. Seleccionar Bruno Kalunga (`2026-0101`), Edson Chissupa (`2026-0201`) e Gelson Kiala (`2026-0301`).
  5. Guardar a ocorrência.
  6. Consultar a ocorrência criada.
- **Resultado esperado:** A ocorrência deve ser criada e apresentar os três alunos associados, mantendo as respectivas observações individuais.

#### CT14 — Consultar ocorrência por Direcção

- **História:** Gestão de ocorrências e permissões.
- **Pré-condição:** Existir pelo menos uma ocorrência registada.
- **Perfil:** Direcção.
- **Procedimento:**
  1. Entrar com o perfil Direcção.
  2. Abrir a área de ocorrências.
  3. Consultar uma ocorrência.
  4. Verificar os controlos disponíveis.
- **Resultado esperado:** A ocorrência deve ser consultável, mas não devem existir acções de criação ou alteração de estado.

#### CT15 — Alterar estado de ocorrência

- **História:** Gestão de ocorrências.
- **Pré-condição:** Existir uma ocorrência no estado Em acompanhamento.
- **Perfil:** Coordenador de Turno.
- **Procedimento:**
  1. Abrir a ocorrência.
  2. Alterar o seu estado para Resolvida.
  3. Guardar a alteração.
  4. Consultar novamente a ocorrência.
- **Resultado esperado:** O novo estado deve ser guardado e apresentado correctamente.

#### CT16 — Impedir alteração de estado por perfil não autorizado

- **História:** Gestão de ocorrências e permissões.
- **Pré-condição:** Existir uma ocorrência registada.
- **Perfil:** Direcção e Administrador.
- **Procedimento:**
  1. Entrar com o perfil Direcção e tentar alterar o estado através da API.
  2. Repetir com o perfil Administrador.
- **Resultado esperado:** Ambas as operações devem ser recusadas com resposta `403`.

### 4.5. Acessibilidade e responsividade

#### CT17 — Navegação apenas por teclado

- **História:** Requisitos de usabilidade e acessibilidade.
- **Pré-condição:** A aplicação estar acessível.
- **Perfil:** Qualquer perfil autorizado.
- **Procedimento:**
  1. Navegar pelos formulários utilizando apenas a tecla Tab.
  2. Utilizar Shift + Tab para regressar.
  3. Abrir um modal ou painel lateral.
  4. Utilizar a tecla Esc para fechar.
  5. Confirmar a identificação dos campos e mensagens de erro.
- **Resultado esperado:** Os elementos devem ser acessíveis por teclado, os campos devem possuir etiquetas e os erros devem ser claros. A tecla Esc deve fechar os elementos que suportem esse comportamento.

#### CT18 — Responsividade em 360px

- **História:** Requisitos de usabilidade e acessibilidade.
- **Pré-condição:** A aplicação estar acessível num navegador com ferramentas de desenvolvimento.
- **Perfil:** Qualquer perfil autorizado.
- **Procedimento:**
  1. Configurar a largura do ecrã para 360px.
  2. Abrir as páginas de turmas, alunos e ocorrências.
  3. Consultar formulários, tabelas, menus e modais.
  4. Verificar a legibilidade e o contraste.
- **Resultado esperado:** O conteúdo deve adaptar-se ao ecrã, sem deslocamento horizontal da página, mantendo os elementos legíveis e utilizáveis.

### 4.6. Validação em produção

#### CT19 — Validar aplicação publicada na Vercel

- **História:** Publicação e integração da Sprint.
- **Pré-condição:** Existir uma versão publicada e acessível através de HTTPS na Vercel.
- **Perfil:** Coordenador de Turno, Direcção e Gestor Académico.
- **Procedimento:**
  1. Abrir o endereço HTTPS publicado.
  2. Testar o login com as contas de teste autorizadas e configuradas na Vercel.
  3. Testar as permissões de cada perfil.
  4. Consultar turmas e alunos.
  5. Registar ou consultar uma ocorrência associada a três alunos, conforme as permissões.
  6. Alterar o estado da ocorrência com o Coordenador de Turno.
  7. Confirmar que os dados permanecem disponíveis após actualizar a página.
- **Resultado esperado:** A aplicação deve funcionar em produção, respeitar as permissões e persistir os dados na base de dados PostgreSQL.

## 5. Registo dos Resultados

| Caso | Resultado obtido | Estado | Observações |
|---|---|---|---|
| CT01 | A preencher | Pendente | |
| CT02 | A preencher | Pendente | |
| CT03 | A preencher | Pendente | |
| CT04 | A preencher | Pendente | |
| CT05 | A preencher | Pendente | |
| CT06 | A preencher | Pendente | |
| CT07 | A preencher | Pendente | |
| CT08 | A preencher | Pendente | |
| CT09 | A preencher | Pendente | |
| CT10 | A preencher | Pendente | |
| CT11 | A preencher | Pendente | |
| CT12 | A preencher | Pendente | |
| CT13 | A preencher | Pendente | |
| CT14 | A preencher | Pendente | |
| CT15 | A preencher | Pendente | |
| CT16 | A preencher | Pendente | |
| CT17 | A preencher | Pendente | |
| CT18 | A preencher | Pendente | |
| CT19 | A preencher | Pendente | |

## 6. Critérios de Aprovação

- Os casos de teste devem produzir os resultados esperados.
- As APIs devem respeitar os códigos HTTP definidos para autenticação e autorização.
- Os dados dos alunos e das ocorrências devem manter a integridade.
- A interface deve funcionar por teclado e em ecrãs de 360px.
- A aplicação publicada deve funcionar através de HTTPS.
- Qualquer falha encontrada deve ser registada e comunicada à equipa antes do encerramento da Sprint.

## 7. Observações

- Todos os dados utilizados nos testes são fictícios.
- As contas e palavras-passe indicadas destinam-se exclusivamente ao ambiente de testes.
- As testemunhas e os intervenientes permanecem registados na descrição da ocorrência no âmbito do MVP.
- As funcionalidades adiadas para versões posteriores devem ser identificadas como fora do âmbito da entrega actual. As funcionalidades de medidas implementadas na Sprint 4 devem ser consideradas nos testes de regressão da Sprint 5.
- Os testes devem ser executados apenas depois de as funcionalidades correspondentes estarem integradas e disponíveis.


---

## 8. Auditoria de Acessibilidade e Usabilidade — Sprint 5

### 8.1. Objectivo

Verificar a acessibilidade, usabilidade e responsividade da aplicação, considerando os requisitos RNF04 a RNF09.

A auditoria será realizada em computador (PC) e em dispositivos móveis, utilizando a largura de referência de 360px.

### 8.2. Critérios de auditoria

| Requisito | Critério de verificação |
|---|---|
| RNF04 | Contraste mínimo de 4.5:1 para texto normal e 3:1 para texto grande e elementos funcionais. A informação não deve depender exclusivamente da cor. |
| RNF05 | Imagens com tratamento acessível e botões constituídos apenas por ícones com nomes acessíveis. |
| RNF06 | Navegação por teclado, ordem lógica, foco visível e utilização adequada de Tab, Shift+Tab, Enter e Esc. |
| RNF07 | Labels correctamente associados aos campos de entrada, selecção e texto. |
| RNF08 | Mensagens de erro claras, próximas dos campos e associadas aos respectivos controlos. |
| RNF09 | Interface adaptada a 360px, sem deslocamento horizontal indevido e com elementos legíveis e utilizáveis. |

### 8.3. Ecrãs abrangidos

A auditoria deverá abranger os seguintes ecrãs:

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

Os testes devem respeitar as permissões dos perfis Gestor Académico, Coordenador de Turno e Direcção.

### 8.4. Matriz de execução da auditoria

Legenda:
- Pendente: ainda não testado.
- Aprovado: comportamento verificado e conforme.
- Falhou: foi identificada uma falha.
- Parcial: apenas parte do critério foi verificada.

| Ecrã | Critério | PC | Mobile (360px) | Observações |
|---|---|---|---|---|
| Login | RNF04 | Aprovado | Pendente | Contraste e legibilidade observados em PC. |
| Login | RNF05 | Parcial | Pendente | Logo e botões observados; falta confirmar nomes acessíveis. |
| Login | RNF06 | Aprovado | Pendente | Navegação por Tab e foco visível confirmados. |
| Login | RNF07 | Parcial | Pendente | Campos identificados; falta verificar associação técnica dos labels. |
| Login | RNF08 | Parcial | Pendente | Campos obrigatórios; falta verificar mensagens de erro acessíveis. |
| Login | RNF09 | Pendente | Pendente | Falta testar a 360px. |
| Utilizadores | RNF04–RNF09 | Pendente | Pendente | |
| Turmas | RNF04–RNF09 | Pendente | Pendente | |
| Alunos | RNF04–RNF09 | Pendente | Pendente | |
| Detalhes do aluno | RNF04–RNF09 | Pendente | Pendente | |
| Ocorrências | RNF04–RNF09 | Pendente | Pendente | |
| Nova ocorrência | RNF04–RNF09 | Pendente | Pendente | |
| Detalhes da ocorrência | RNF04–RNF09 | Pendente | Pendente | |
| Medidas | RNF04–RNF09 | Pendente | Pendente | |
| Relatórios | RNF04–RNF09 | Pendente | Pendente | |

### 8.5. Registo de falhas

Cada falha identificada deverá conter:

- Ecrã onde ocorreu.
- Requisito afectado (RNF04–RNF09).
- Perfil utilizado.
- Ambiente (PC ou Mobile).
- Passos para reproduzir.
- Resultado esperado.
- Resultado observado.
- Evidência, preferencialmente captura de ecrã.
- Issue criada no GitHub, quando aplicável.

Não devem ser registadas falhas hipotéticas como se fossem problemas confirmados.

### 8.6. Condições de aprovação

A auditoria será considerada concluída quando:

1. Todos os ecrãs previstos tiverem sido verificados.
2. Os critérios RNF04–RNF09 tiverem sido avaliados em PC e Mobile.
3. As falhas reais estiverem documentadas.
4. As correcções necessárias estiverem integradas e verificadas.
5. Os resultados e evidências estiverem actualizados neste documento.

### 8.7. Protecção de dados

Os testes e as capturas de ecrã devem utilizar exclusivamente dados fictícios.

A documentação e as demonstrações devem respeitar os princípios de protecção de dados pessoais aplicáveis em Angola, incluindo a Lei n.º 22/11, de 17 de Junho.