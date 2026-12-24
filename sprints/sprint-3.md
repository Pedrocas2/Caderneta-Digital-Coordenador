# Sprint 3 — Planeamento e Encerramento

## 1. Identificação

- **Projecto:** Caderneta Digital do Coordenador de Turno
- **Sprint:** 3
- **Período:** 21 a 22 de Dezembro de 2026
- **Scrum Master:** Enzo Adriano
- **Equipa:** Enzo Adriano, Dário, Sílvio e Aricleno

## 2. Objectivo da Sprint

Implementar e integrar funcionalidades de gestão de turmas, alunos e ocorrências, reforçar o controlo de acesso por perfil e preparar a disponibilização da aplicação num ambiente de produção na Vercel, utilizando PostgreSQL.

Os objectivos específicos foram:

- Implementar a gestão de turmas e alunos, incluindo pesquisa e filtros.
- Permitir associar vários alunos a uma ocorrência.
- Permitir consultar ocorrências e alterar o respectivo estado.
- Aplicar as permissões dos perfis Coordenador de Turno, Direcção e Administrador.
- Validar as respostas das APIs e o acesso às páginas protegidas.
- Preparar testes funcionais, de acessibilidade e de responsividade.
- Preparar e validar a publicação da aplicação na Vercel com PostgreSQL.

## 3. Histórias de Utilizador e Responsabilidades

| Trabalho | Responsável | Revisor |
|---|---|---|
| Gestão de turmas e alunos | Dário | Sílvio |
| Gestão de ocorrências | Dário | Enzo |
| Permissões e protecção dos perfis (PR 3A) | Sílvio | Enzo |
| Publicação na Vercel (PR 3B) | Sílvio | Enzo |
| Planeamento, documentação e testes | Enzo | Sílvio |

A distribuição de responsabilidades foi definida para permitir o desenvolvimento paralelo das funcionalidades e a revisão cruzada das contribuições.

## 4. Actividades Planeadas

### Dia 1 — 21/12/2026

- Confirmar o planeamento e as decisões da Fase A.
- Desenvolver a gestão de turmas e alunos.
- Desenvolver a gestão de ocorrências com associação de vários alunos.
- Implementar e rever a matriz de permissões por perfil.
- Actualizar a documentação dos casos de teste.
- Acompanhar as Pull Requests e realizar as revisões atribuídas.

### Dia 2 — 22/12/2026

- Integrar as funcionalidades concluídas.
- Preparar a publicação da aplicação na Vercel com PostgreSQL.
- Executar testes funcionais com os três perfis.
- Testar a associação de vários alunos a uma ocorrência.
- Verificar a acessibilidade por teclado e a responsividade a 360px.
- Registar os resultados da revisão e da retrospectiva.
- Preparar a demonstração da Sprint.

## 5. Critérios de Conclusão — Definition of Done

Uma funcionalidade seria considerada concluída quando cumprisse os seguintes critérios:

- Os critérios de aceitação da respectiva Issue estivessem satisfeitos.
- As permissões dos perfis estivessem correctamente aplicadas.
- As APIs respondessem com os códigos HTTP esperados.
- Os testes funcionais correspondentes fossem executados.
- O comportamento da interface fosse validado de acordo com o perfil.
- A aplicação estivesse publicada e testada na Vercel, quando aplicável.
- O código fosse submetido a revisão através de Pull Request.
- O Pull Request fosse integrado na branch `main`.
- A documentação e os resultados dos testes fossem actualizados.

## 6. Decisões da Fase A

### 6.1. Matriz de permissões

| Módulo | Coordenador de Turno | Direcção | Administrador |
|---|---|---|---|
| Ocorrências | Criar, consultar e alterar estado | Apenas consultar | Sem acesso |
| Turmas | Gerir pela página e API | Apenas consulta através de `GET /api/turmas`; sem acesso à página `/turmas` | Sem acesso |
| Alunos | Gerir | Apenas consultar | Sem acesso |
| Utilizadores | Sem acesso | Sem acesso | Gerir |

Regras de acesso:

- Os pedidos às APIs sem sessão autenticada devem responder com `401`.
- As operações não autorizadas devem responder com `403`.
- As páginas sem permissão devem redireccionar com `?aviso=sem-permissao` e apresentar o componente `AlertBanner`.
- Mantém-se a utilização de `middleware.ts`, sem migração para `proxy.ts`.

### 6.2. Limites do âmbito

- Testemunhas e intervenientes permanecem registados no campo `descricao`.
- A alteração de ocorrências nesta Sprint limita-se à mudança de estado.
- A edição completa de ocorrências fica fora do âmbito.
- O detalhe do aluno será apresentado através de um modal.
- A ficha completa do aluno fica para uma Sprint posterior.
- A funcionalidade de medidas disciplinares não faz parte do âmbito aprovado desta Sprint.

### 6.3. Regras de negócio

- **RN12:** não permitir desactivar uma turma que tenha alunos activos. A operação deve responder com `409`.
- **RN13:** o número de processo do aluno deve ser único (`409`). A associação a uma turma inactiva deve ser rejeitada (`400`).
- **RN14:** a desactivação do aluno deve alterar o seu estado para `INACTIVO`, sem eliminar o respectivo histórico de ocorrências.

## 7. Acompanhamento da Sprint

### 7.1. Participação de Enzo Adriano

A participação de Enzo esteve centrada no planeamento, na documentação, na preparação dos testes e no acompanhamento das integrações e revisões.

Entre os trabalhos documentados encontram-se:

- Preparação do ficheiro de planeamento `sprints/sprint-3.md`.
- Actualização de `docs/testes.md`.
- Organização de 19 casos de teste.
- Registo das decisões da Fase A e das regras de acesso.
- Acompanhamento das Pull Requests e das responsabilidades de revisão.

### 7.2. Registo diário

**Dia 1 — 21/12/2026**

O trabalho de acompanhamento incidiu no planeamento, nas decisões técnicas, na documentação dos testes e na organização das contribuições da equipa.

**Dia 2 — 22/12/2026**

O encerramento deveria consolidar a integração das funcionalidades, a validação dos testes, a situação da publicação e os resultados da demonstração. Os resultados individuais de cada actividade devem ser considerados apenas quando existirem registos que os comprovem.

**Impedimentos:** não fica registado neste documento um impedimento específico sem evidência suficiente.

## 8. Revisão da Sprint

### 8.1. Trabalho e rastreabilidade

O histórico de trabalho da Sprint inclui Pull Requests relacionadas com:

- **PR #38:** documentação e processo.
- **PR #39:** gestão de turmas e alunos.
- **PR #40:** gestão de ocorrências.
- **PR #41:** permissões e controlo de acesso.
- **PR #42:** documentação relacionada com a Vercel.
- **PR #43:** configuração da Vercel, com integração registada no histórico do projecto.

A existência de uma Pull Request demonstra que o trabalho foi submetido para integração; o seu estado final deve ser confirmado no GitHub antes de se afirmar que foi concluído.

### 8.2. Testes e documentação

Foi preparada documentação de testes em `docs/testes.md`, contendo 19 casos de teste.

A validação prevista abrange:

- Autenticação e autorização por perfil.
- Respostas HTTP das APIs.
- Gestão de turmas e alunos.
- Associação de vários alunos às ocorrências.
- Alteração do estado das ocorrências.
- Acessibilidade através do teclado.
- Responsividade em ecrãs com 360px.
- Funcionamento da aplicação no ambiente publicado.

A preparação dos casos de teste não deve ser confundida com a execução e aprovação de todos eles. Os resultados devem ser consultados nos registos de execução e nas Pull Requests correspondentes.

### 8.3. Publicação

A publicação na Vercel com PostgreSQL fez parte dos objectivos da Sprint. O histórico identifica a PR #43 como trabalho de configuração da Vercel integrado.

A configuração integrada não constitui, por si só, prova de que todos os testes de produção foram executados com sucesso.

## 9. Retrospectiva

### 9.1. O que correu bem

- O trabalho foi dividido por áreas de responsabilidade.
- Foram definidas regras de acesso para os três perfis.
- As decisões de âmbito e as regras de negócio foram documentadas.
- Foram preparados 19 casos de teste.
- O trabalho foi organizado através de branches e Pull Requests.
- A configuração da Vercel teve uma contribuição identificável no histórico do projecto.

### 9.2. O que correu menos bem

- A existência de Pull Requests não garante, por si só, que todos os critérios de aceitação tenham sido validados.
- A documentação dos testes e a evidência da sua execução precisam de estar claramente relacionadas.
- A situação final de cada entrega deve ser confirmada no GitHub antes do encerramento.
- A publicação e a validação em produção devem ser registadas como actividades distintas.

### 9.3. Melhorias para a Sprint seguinte

- Actualizar o estado das Issues no GitHub Projects de acordo com o trabalho efectivamente concluído.
- Garantir que cada Pull Request apresenta os testes executados e os respectivos resultados.
- Registar as revisões e aprovações formais no GitHub.
- Confirmar os critérios de aceitação antes de marcar uma história como concluída.
- Manter a documentação actualizada durante a Sprint, evitando concentrar todas as alterações no encerramento.
- Registar separadamente a configuração, a publicação e a validação do ambiente de produção.

## 10. Observações Finais

- Dário assumiu as funcionalidades inicialmente atribuídas a Aricleno.
- Sílvio ficou responsável pela revisão da documentação de Enzo.
- Enzo ficou responsável pela revisão da Pull Request de gestão de ocorrências e da PR 3A de permissões.
- Os testes finais deveriam ser realizados localmente e na aplicação publicada em HTTPS na Vercel.
- As contribuições individuais e os resultados de validação devem ser sustentados por registos do GitHub e evidências de teste.
- O âmbito de medidas disciplinares não pertence à Sprint 3, tendo sido tratado numa Sprint posterior.
