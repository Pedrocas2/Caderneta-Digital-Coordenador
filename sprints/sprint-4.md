# Sprint 4 — Planeamento, Acompanhamento e Encerramento

## 1. Identificação

- **Projecto:** Caderneta Digital do Coordenador de Turno
- **Sprint:** 4
- **Período:** 23 a 24 de Dezembro de 2026
- **Scrum Master:** Enzo Adriano

## 2. Objectivo da Sprint

Desenvolver e integrar a gestão de medidas disciplinares, disponibilizar o histórico individual do aluno e assegurar a disponibilização do relatório básico de ocorrências por turma, garantindo o controlo de acesso por perfil, a validação funcional e a actualização da documentação.

**Âmbito:** o relatório incluído nesta Sprint corresponde à funcionalidade básica de ocorrências por turma (`/relatorios`), não representando a conclusão integral da HU16 — Gerar relatórios e indicadores.

## 3. Histórias de Utilizador e Responsabilidades

| Trabalho | Responsável | Revisor indicado |
|---|---|---|
| Registar medidas disciplinares (HU10) | Dário | Sílvio |
| Acompanhar e actualizar medidas (HU11) | Dário | Sílvio |
| Histórico individual do aluno (HU12) | Dário | Sílvio |
| Relatório básico de ocorrências por turma | Sílvio | Conforme validação da equipa |
| Planeamento e documentação da Sprint 4 | Enzo | Sílvio |

**Reatribuição de responsabilidade:** o histórico individual do aluno (HU12) estava inicialmente previsto para Aricleno. Devido à impossibilidade de este avançar e confirmar a execução a tempo, Dário assumiu a tarefa para evitar atrasos na Sprint 4.

## 4. Actividades Planeadas

### Dia 1 — 23/12/2026

- Confirmar o planeamento e as Issues seleccionadas.
- Acompanhar o desenvolvimento das medidas disciplinares.
- Acompanhar a implementação do histórico individual do aluno, assumido por Dário.
- Confirmar a integração do relatório básico de ocorrências por turma.
- Actualizar a documentação e acompanhar os casos de teste.
- Registar decisões e impedimentos.

### Dia 2 — 24/12/2026

- Verificar a integração das funcionalidades na branch `main`.
- Confirmar o estado das Pull Requests.
- Acompanhar a validação funcional das funcionalidades entregues.
- Confirmar o funcionamento das medidas e do histórico individual.
- Realizar a demonstração das funcionalidades.
- Consolidar a documentação e encerrar a Sprint.

## 5. Critérios de Conclusão (Definition of Done)

Uma funcionalidade foi considerada concluída quando:

- Os critérios de aceitação da respectiva Issue foram implementados.
- As permissões dos perfis foram consideradas na implementação.
- As APIs foram implementadas com os respectivos códigos HTTP.
- Os testes funcionais foram descritos nas Pull Requests correspondentes.
- A interface foi integrada nas funcionalidades previstas.
- Foram consideradas a navegação por teclado e a adaptação a ecrãs pequenos.
- O código foi disponibilizado através de Pull Requests.
- As Pull Requests foram integradas na branch `main`.
- A documentação foi actualizada com os resultados e decisões da Sprint.

**Nota sobre revisão:** a integração das Pull Requests está confirmada. As consultas realizadas ao GitHub não identificaram aprovações formais de revisão (`APPROVED`). Os comentários positivos encontrados são registados como feedback, não como aprovações formais.

## 6. Decisões da Sprint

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
- Não foram previstas migrações da base de dados nesta Sprint.

### 6.3. Histórico do aluno

- O histórico permite consultar as ocorrências associadas ao aluno.
- Apresenta as medidas aplicadas.
- A consulta respeita as permissões definidas para cada perfil.
- O histórico não elimina nem altera os registos originais.
- A responsabilidade de implementação foi reatribuída de Aricleno para Dário.
- A funcionalidade foi integrada através da PR #47.

### 6.4. Relatórios por turma

- O relatório básico contempla totais globais e por turma.
- Inclui filtros por período.
- Os cálculos devem evitar contagens duplicadas de ocorrências.
- O acesso respeita os perfis autorizados.
- A funcionalidade foi integrada através da PR #44.

## 7. Reuniões Diárias

### 7.1. Dia 1 — 23/12/2026

**Participação de Enzo Adriano**

- **O que foi feito:** acompanhamento do planeamento da Sprint 4, confirmação das Issues HU10, HU11 e HU12 no GitHub, actualização da documentação e acompanhamento das integrações.
- **O que ficou previsto:** acompanhar as integrações, actualizar a documentação e verificar os resultados disponíveis.
- **Impedimentos:** Aricleno não conseguiu avançar nem confirmar a execução do histórico individual do aluno dentro do prazo necessário. A responsabilidade foi reatribuída a Dário.

**Estado inicial das entregas em 23/12/2026:**

- Relatório básico por turma: PR #44 integrada na `main`.
- Medidas disciplinares: em desenvolvimento e validação.
- Histórico individual: assumido por Dário, em validação final.
- Documentação da Sprint 4: em elaboração por Enzo.

**Actualização do estado em 23/12/2026:**

- PR #44 — relatório básico de ocorrências por turma: integrada na `main`.
- PR #45 — medidas disciplinares (HU10 e HU11): integrada na `main`.
- PR #47 — histórico individual do aluno (HU12): integrada na `main`.
- PR #46 — planeamento e documentação da Sprint 4: integrada na `main`.
- HU10, HU11 e HU12: marcadas como `Concluído` no quadro Scrum.
- HU10, HU11 e HU12: atribuídas a Dário no quadro Scrum.
- As quatro Pull Requests estavam integradas na branch principal.

### 7.2. Dia 2 — 24/12/2026

**Participação de Enzo Adriano**

- **O que foi feito:** confirmação da integração das alterações na branch `main`, verificação do estado das Pull Requests, acompanhamento da documentação e preparação do encerramento da Sprint.
- **Validação:** foram consultadas as evidências disponíveis nas Pull Requests e nos comentários do GitHub. Foi também realizada a demonstração das funcionalidades à equipa.
- **Impedimentos:** não ficou registado um novo impedimento técnico para o encerramento da Sprint.

## 8. Revisão da Sprint

### 8.1. Funcionalidades concluídas

- **HU10 — Registar medidas e decisões aplicadas:** implementada e integrada através da PR #45.
- **HU11 — Acompanhar e actualizar o estado das medidas:** implementada e integrada através da PR #45.
- **HU12 — Consultar histórico individual do aluno:** implementada e integrada através da PR #47.
- **Relatório básico de ocorrências por turma:** implementado e integrado através da PR #44.
- **Planeamento e documentação da Sprint:** integrados através da PR #46 e actualizados posteriormente através da PR #49.

### 8.2. Testes e validação

As descrições das Pull Requests registam as seguintes validações:

- Na PR #45 foram descritos testes de API, validação de permissões, regras RN24–RN28, compilação TypeScript, ESLint, build e verificação da interface.
- Na PR #47 foram descritos testes de acesso por perfil, respostas de erro, regras RN29 e RN30, compilação TypeScript, ESLint, build e verificação responsiva.
- Na PR #44 foi implementado o relatório básico por turma, tendo sido registado feedback positivo sobre o seu funcionamento nos comentários do GitHub.
- A equipa realizou a demonstração das funcionalidades.

Os resultados acima são os registados nas descrições das Pull Requests. Não representam uma execução independente de todos os testes por parte do Scrum Master.

### 8.3. Pull Requests integradas

| PR | Entrega | Estado |
|---|---|---|
| #44 | Relatório básico por turma | MERGED |
| #45 | Medidas disciplinares — HU10 e HU11 | MERGED |
| #47 | Histórico individual — HU12 | MERGED |
| #46 | Planeamento da Sprint 4 | MERGED |
| #49 | Actualização do estado das entregas | MERGED |

Todas as Pull Requests indicadas foram integradas na branch `main`.

### 8.4. Feedback e revisões

Foram encontrados comentários positivos nas discussões do GitHub:

- PR #44: Enzo comentou «boa».
- PR #44: Dário comentou «ta funcionar».
- PR #47: Enzo comentou «boa».

Não foram identificadas aprovações formais de revisão (`APPROVED`) nas consultas realizadas ao GitHub. Os comentários positivos são considerados feedback da equipa e não substituem uma aprovação formal.

### 8.5. Demonstração

A demonstração das funcionalidades foi realizada durante o encerramento da Sprint.

As entregas apresentadas corresponderam às medidas disciplinares, ao histórico individual do aluno e ao relatório básico de ocorrências por turma.

## 9. Retrospectiva

### 9.1. O que correu bem

- As funcionalidades principais previstas para a Sprint foram integradas na branch `main`.
- A equipa conseguiu concluir o histórico individual do aluno após a reatribuição da responsabilidade a Dário.
- O relatório básico por turma foi integrado dentro do âmbito definido.
- As Pull Requests permitiram acompanhar as entregas e manter o histórico das alterações.
- A documentação da Sprint foi actualizada e integrada no repositório.
- Foram registados comentários positivos sobre o funcionamento das entregas.

### 9.2. O que correu menos bem

- A tarefa do histórico individual precisou de ser reatribuída devido à indisponibilidade de Aricleno.
- Nem todas as Pull Requests apresentam registos de revisão formal no GitHub.
- A confirmação das validações e dos resultados exigiu consulta de várias Pull Requests e do quadro Scrum.
- O âmbito do relatório teve de ser delimitado para não confundir a entrega básica com a conclusão integral da HU16.

### 9.3. O que melhorar na Sprint 5

- Confirmar a disponibilidade dos responsáveis antes do início da Sprint.
- Definir responsáveis e revisores para todas as histórias seleccionadas.
- Garantir que as revisões sejam registadas formalmente no GitHub.
- Manter as Issues actualizadas com critérios de aceitação claros.
- Registar os resultados dos testes nas respectivas Pull Requests.
- Actualizar a documentação durante a execução da Sprint, evitando concentrar todas as alterações no encerramento.

## 10. Observações Finais e Encerramento

- O histórico individual do aluno foi antecipado para a Sprint 4.
- A responsabilidade pelo histórico foi transferida de Aricleno para Dário.
- O relatório básico por turma foi incluído no âmbito desta Sprint, sem representar a conclusão integral da HU16.
- Sílvio foi indicado como revisor das PRs de Dário e da documentação de Enzo.
- As PRs #44, #45, #46 e #47 foram integradas na `main`.
- A PR #49 actualizou posteriormente o acompanhamento documental da Sprint.
- Foram encontrados comentários positivos nas PRs #44 e #47.
- Não foram identificadas aprovações formais de revisão nas consultas realizadas ao GitHub.
- As entregas técnicas previstas para a Sprint foram integradas e a demonstração foi realizada.
- As melhorias identificadas na retrospectiva deverão ser consideradas no planeamento da Sprint 5.

**Estado final:** Sprint 4 documentada e entregas principais integradas na branch `main`.

**Próxima etapa:** iniciar o planeamento e a execução da Sprint 5, com início previsto para 25/12/2026.