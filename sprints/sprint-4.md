# Sprint 4 — Planeamento

## 1. Identificação

- **Projecto:** Caderneta Digital do Coordenador de Turno
- **Sprint:** 4
- **Período:** 23 a 24 de Dezembro de 2026
- **Scrum Master:** Enzo Adriano

## 2. Objectivo da Sprint

Desenvolver e integrar a gestão de medidas disciplinares, disponibilizar o histórico individual do aluno e assegurar a disponibilização do relatório básico de ocorrências por turma, garantindo o controlo de acesso por perfil, a validação funcional e a actualização da documentação.

**Âmbito:** o relatório incluído nesta Sprint corresponde à funcionalidade básica de ocorrências por turma (`/relatorios`), não representando a conclusão integral da HU16 — Gerar relatórios e indicadores.

## 3. Histórias de Utilizador e Responsabilidades

| Trabalho | Responsável | Revisor |
|---|---|---|
| Registar medidas disciplinares (HU10) | Dário | Sílvio |
| Acompanhar e actualizar medidas (HU11) | Dário | Sílvio |
| Histórico individual do aluno (HU12) | Dário | Sílvio |
| Relatório básico de ocorrências por turma | Sílvio | Conforme revisão registada na PR |
| Planeamento e documentação da Sprint 4 | Enzo | Sílvio |

**Reatribuição de responsabilidade:** o histórico individual do aluno (HU12) estava inicialmente previsto para Aricleno. Devido à impossibilidade de este avançar e confirmar a execução a tempo, Dário assumiu a tarefa para evitar atrasos na Sprint 4.

## 4. Actividades Planeadas

### Dia 1 — 23/12/2026

- Confirmar o planeamento e as Issues seleccionadas.
- Acompanhar o desenvolvimento das medidas disciplinares.
- Acompanhar a implementação do histórico individual do aluno, assumido por Dário.
- Confirmar a integração do relatório básico de ocorrências por turma.
- Actualizar os casos de teste.
- Registar decisões, impedimentos e revisões.

### Dia 2 — 24/12/2026

- Verificar a integração das funcionalidades na branch `main`.
- Executar os testes funcionais e de permissões.
- Validar o histórico e as medidas associadas aos alunos.
- Validar os filtros e totais dos relatórios por turma.
- Actualizar a documentação e os resultados dos testes.
- Realizar a demonstração e retrospectiva da Sprint.

## 5. Critérios de Conclusão (Definition of Done)

Uma funcionalidade será considerada concluída quando:

- Os critérios de aceitação da respectiva Issue forem cumpridos.
- As permissões dos perfis estiverem correctamente aplicadas.
- As APIs responderem com os códigos HTTP esperados.
- Os testes funcionais correspondentes forem executados e registados.
- A interface for validada nos perfis autorizados.
- A interface for verificada por teclado e em ecrã de 360px, quando aplicável.
- O código tiver sido revisto através de Pull Request.
- A revisão estiver formalmente registada no GitHub.
- A Pull Request estiver integrada na branch `main`.
- A documentação e os resultados dos testes estiverem actualizados.

## 6. Decisões da Fase A

### 6.1. Antecipação de funcionalidades

- O histórico individual do aluno, inicialmente previsto para uma Sprint posterior, foi antecipado para a Sprint 4.
- O relatório básico de ocorrências por turma foi incluído no âmbito desta Sprint.
- A inclusão do relatório básico não representa a conclusão integral da HU16.
- A implementação do relatório foi integrada na `main` através da PR #44.

### 6.2. Regras das medidas disciplinares

- **RN24:** o aluno associado à medida é obrigatório no MVP, apesar de `aluno_id` ser opcional no esquema da base de dados.
- **RN25 / D04:** os tipos permitidos no MVP são `Advertência`, `Suspensão` e `Outra`.
- O campo utilizado para a data é `data_aplicacao`; não existe coluna `prazo` no esquema consultado.
- O estado é armazenado como texto, com os valores `PENDENTE`, `EM_CUMPRIMENTO` e `CUMPRIDA`.
- Não estão previstas migrações da base de dados nesta Sprint.

### 6.3. Histórico do aluno

- O histórico deve permitir consultar as ocorrências associadas ao aluno.
- Deve apresentar as medidas aplicadas.
- A consulta deve respeitar as permissões definidas para cada perfil.
- O histórico não deve eliminar nem alterar os registos originais.
- A responsabilidade de implementação foi reatribuída de Aricleno para Dário.

### 6.4. Relatórios por turma

- O relatório básico contempla totais globais e por turma.
- Os filtros devem respeitar o período seleccionado.
- Os cálculos devem evitar contagens duplicadas de ocorrências.
- O acesso deve respeitar os perfis autorizados.
- A funcionalidade foi integrada através da PR #44, sem registo de revisão formal na informação consultada.

## 7. Reunião Diária

### Participação de Enzo Adriano

#### Dia 1 — 23/12/2026

- **O que fiz:** acompanhei o planeamento da Sprint 4, confirmei as Issues HU10, HU11 e HU12 no GitHub, actualizei a branch de documentação com a `origin/main` e preparei a documentação da Sprint.
- **O que vou fazer:** concluir o planeamento, acompanhar as PRs de medidas e histórico, actualizar a documentação e preparar os testes.
- **Impedimentos:** Aricleno não conseguiu avançar nem confirmar a execução do histórico individual do aluno dentro do prazo necessário. A responsabilidade foi reatribuída a Dário.

**Estado das entregas confirmado em 23/12/2026:**

- Relatório básico por turma: PR #44 integrada na `main`.
- Medidas disciplinares: PR de `feat/medidas` aberta.
- Histórico individual: assumido por Dário, em validação final para abertura da PR.
- Documentação da Sprint 4: em elaboração por Enzo.

#### Dia 2 — 24/12/2026

- **O que fiz:** [Preencher após a reunião.]
- **O que vou fazer:** [Preencher com as actividades acordadas.]
- **Impedimentos:** [Registar os impedimentos reais ou indicar "Nenhum".]

## 8. Revisão da Sprint

- **Funcionalidades concluídas:** [Preencher após validação.]
- **Testes executados:** [Registar testes e resultados.]
- **Pull Requests integradas:** PR #44 e outras a confirmar.
- **Revisões formais:** verificar os registos de aprovação das PRs antes de declarar a conclusão.
- **Demonstração:** [Registar realização e feedback recebido.]

## 9. Retrospectiva

- **O que correu bem:** [Preencher com evidências.]
- **O que correu menos bem:** [Preencher com dificuldades reais.]
- **O que melhorar:** [Registar acções concretas para a Sprint 5.]

## 10. Observações

- O histórico individual do aluno foi antecipado para a Sprint 4.
- A responsabilidade pelo histórico foi transferida de Aricleno para Dário.
- O relatório básico por turma foi incluído no âmbito desta Sprint, sem representar a conclusão integral da HU16.
- Sílvio ficou confirmado como revisor das PRs de Dário e da documentação de Enzo.
- A PR #44 foi integrada na `main`; não foi identificada revisão formal registada.
- As contribuições individuais devem ser confirmadas antes do encerramento.
- A tag `sprint-4` só deve ser criada após a validação do fecho da Sprint.