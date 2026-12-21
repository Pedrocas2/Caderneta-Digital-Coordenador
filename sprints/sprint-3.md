# Sprint 3 — Planeamento

## 1. Identificação

- **Projecto:** Caderneta Digital do Coordenador de Turno
- **Sprint:** 3
- **Período:** 21 a 22 de Dezembro de 2026
- **Scrum Master:** Enzo Adriano

## 2. Objectivo da Sprint

Concluir a gestão de turmas e alunos, implementar a gestão de ocorrências associadas a vários alunos, garantir o controlo de acesso por perfil e disponibilizar a aplicação num ambiente de produção na Vercel, utilizando PostgreSQL.

A Sprint pretende:
- Implementar a gestão de turmas e alunos, incluindo pesquisa e filtros.
- Permitir associar vários alunos a uma ocorrência.
- Permitir consultar ocorrências e alterar o seu estado.
- Aplicar as permissões definidas para os perfis Coordenador de Turno, Direcção e Administrador.
- Validar as respostas das APIs e o acesso às páginas protegidas.
- Preparar e executar testes funcionais, de acessibilidade e de responsividade.
- Publicar e validar a aplicação na Vercel com PostgreSQL.

## 3. Histórias de Utilizador e Responsabilidades

| Trabalho | Responsável | Revisor |
|---|---|---|
| Gestão de turmas e alunos | Dário | Sílvio |
| Gestão de ocorrências | Dário | Enzo |
| Permissões e protecção dos perfis (PR 3A) | Sílvio | Enzo |
| Publicação na Vercel (PR 3B) | Sílvio | Enzo |
| Planeamento, documentação e testes | Enzo | Sílvio |

## 4. Actividades Planeadas

### Dia 1 — 21/12/2026
- Confirmar o planeamento e as decisões da Fase A.
- Desenvolver e integrar a gestão de turmas e alunos.
- Desenvolver a gestão de ocorrências com associação de vários alunos.
- Implementar e rever a matriz de permissões por perfil.
- Actualizar a documentação dos casos de teste.
- Acompanhar as Pull Requests e realizar as revisões atribuídas.

### Dia 2 — 22/12/2026
- Integrar as funcionalidades concluídas.
- Publicar a aplicação na Vercel com PostgreSQL.
- Executar testes funcionais com os três perfis.
- Testar a associação de três alunos a uma ocorrência.
- Verificar acessibilidade por teclado e responsividade a 360px.
- Registar os resultados da revisão e da retrospectiva.
- Preparar a demonstração da Sprint.

## 5. Critérios de Conclusão (Definition of Done)

Uma funcionalidade será considerada concluída quando:
- Os critérios de aceitação da respectiva Issue forem cumpridos.
- As permissões dos perfis estiverem correctamente aplicadas.
- As APIs responderem com os códigos HTTP esperados.
- Os testes funcionais correspondentes forem executados.
- O comportamento da interface for validado por perfil.
- A aplicação estiver publicada e testada na Vercel.
- O código tiver sido revisto através de Pull Request.
- O Pull Request estiver integrado na branch `main`.
- A documentação e os resultados dos testes estiverem actualizados.

## 6. Decisões da Fase A

### 6.1. Matriz de permissões

| Módulo | Coordenador de Turno | Direcção | Administrador |
|---|---|---|---|
| Ocorrências | Criar, consultar e alterar estado | Apenas consultar | Sem acesso |
| Turmas | Gerir pela página e API | Apenas consulta (`GET /api/turmas`), sem acesso à página `/turmas` | Sem acesso |
| Alunos | Gerir | Apenas consultar | Sem acesso |
| Utilizadores | Sem acesso | Sem acesso | Gerir |

- APIs sem sessão devem responder com `401`.
- Operações não autorizadas devem responder com `403`.
- As páginas sem permissão devem redireccionar com `?aviso=sem-permissao` e apresentar `AlertBanner`.
- Mantém-se `middleware.ts`; não será feita a migração para `proxy.ts`.

### 6.2. Limites do âmbito

- Testemunhas e intervenientes permanecem registados no campo `descricao`.
- A alteração de ocorrências nesta Sprint limita-se à mudança de estado.
- A edição completa de ocorrências fica fora do âmbito.
- O detalhe do aluno será apresentado através de modal.
- A ficha completa do aluno fica para uma Sprint posterior.
- A funcionalidade de medidas disciplinares não faz parte do âmbito aprovado desta Sprint.

### 6.3. Regras de negócio

- **RN12:** não permitir desactivar uma turma que tenha alunos activos (`409`).
- **RN13:** o número de processo deve ser único (`409`); a associação a uma turma inactiva deve ser rejeitada (`400`).
- **RN14:** a desactivação do aluno deve alterar o seu estado para `INACTIVO`, sem eliminar o respectivo histórico de ocorrências.

## 7. Reunião Diária

### Participação de Enzo Adriano

#### Dia 1 — 21/12/2026
- **O que fiz:** [Preencher com as actividades efectivamente realizadas.]
- **O que vou fazer:** [Preencher com as actividades previstas.]
- **Impedimentos:** [Registar impedimentos ou indicar "Nenhum".]

#### Dia 2 — 22/12/2026
- **O que fiz:** [Preencher com as actividades efectivamente realizadas.]
- **O que vou fazer:** [Preencher com as actividades previstas.]
- **Impedimentos:** [Registar impedimentos ou indicar "Nenhum".]

## 8. Revisão da Sprint

- **Funcionalidades concluídas:** [Preencher após validação.]
- **Testes executados:** [Registar os testes e respectivos resultados.]
- **Pull Requests integradas:** [Indicar números e referências.]
- **Demonstração:** [Registar a realização e o feedback recebido.]

## 9. Retrospectiva

- **O que correu bem:** [Preencher com os pontos positivos.]
- **O que correu menos bem:** [Preencher com as dificuldades.]
- **O que melhorar:** [Registar acções concretas para a próxima Sprint.]

## 10. Observações

- Dário assume as funcionalidades inicialmente atribuídas a Aricleno.
- Sílvio é responsável pela revisão da documentação de Enzo.
- Enzo revê a Pull Request de gestão de ocorrências e a PR 3A de permissões.
- Os testes finais devem ser realizados localmente e na aplicação publicada em HTTPS na Vercel.
- As contribuições individuais devem ser registadas antes do encerramento da Sprint.