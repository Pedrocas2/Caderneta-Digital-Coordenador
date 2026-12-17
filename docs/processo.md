# Processo de Trabalho — Caderneta Digital do Coordenador de Turno

Este documento define o acordo de trabalho do grupo para o desenvolvimento da **Caderneta Digital do Coordenador de Turno** (Engenharia de Software I, ISPTEC — 2026/2027), integrando os valores ágeis, o Scrum, o Kanban, o Git/GitHub e as regras de utilização da inteligência artificial.

---

## Valores do grupo

*(Secção a preencher no Pull Request da Actividade 1 — tabela com os 4 valores do Manifesto Ágil, decisões do grupo, o que continua a ter valor e parágrafo explicativo.)*

---

## Equipa

A equipa Scrum é composta por quatro membros, sem hierarquias internas, assumindo as responsabilidades definidas no *Scrum Guide 2020*:

| Membro | Responsabilidade | Tarefas no projecto |
| :--- | :--- | :--- |
| **Dário Vicente** | Product Owner (e Developer) | Gerir e ordenar a Lista do Produto; analisar os 15 pedidos do coordenador de turno; redigir o Objectivo do Produto e critérios de aceitação; representar o coordenador quando necessário; colaborar no desenvolvimento, testes e revisão de PRs. |
| **Enzo Adriano** | Scrum Master (e Developer) | Configurar e manter o repositório e o quadro Kanban no GitHub Projects; facilitar os eventos Scrum; remover impedimentos; garantir o cumprimento do `processo.md`; colaborar no desenvolvimento, testes e revisão de PRs. |
| **Sílvio Silveiro** | Developer | Estruturar a documentação do processo; desenvolver funcionalidades da Caderneta Digital; criar testes; trabalhar em ramos por issue; abrir e rever Pull Requests dos colegas. |
| **Ariclene Gaspar** | Developer | Definir os valores ágeis e as regras de uso da IA; desenvolver funcionalidades da Caderneta Digital; criar testes; trabalhar em ramos por issue; abrir e rever Pull Requests dos colegas. |

**Responsabilidades (*accountabilities*) vs. papéis (*roles*):**  
Na edição de 2020 do *Scrum Guide*, o termo «papéis» (*roles*) foi substituído por «responsabilidades» (*accountabilities*). Esta mudança não é apenas terminológica: enquanto «papel» pode sugerir um cargo fixo, uma função isolada ou uma hierarquia tradicional, «responsabilidade» reforça que a equipa Scrum é uma unidade coesa onde todos respondem pelo sucesso do produto. Além disso, numa equipa académica de quatro elementos, quem assume a responsabilidade de Product Owner ou Scrum Master também contribui tecnicamente como Developer (incluindo programação, testes e revisões), mantendo sempre claras as suas responsabilidades específicas perante o produto e o processo.

*Fonte: Schwaber e Sutherland (2020), The Scrum Guide, secção «Scrum Team» (scrumguides.org).*

---

## Eventos

Com a alteração do prazo de entrega, o grupo organiza o trabalho em **5 sprints de 1 dia real cada** (de **17 a 21 de Dezembro de 2026**), sincronizadas com o campo de iteração do GitHub Projects:

| Sprint | Data real (2026) | Blocos / Semanas simuladas | Etiqueta Git |
| :--- | :--- | :--- | :--- |
| **Sprint 1** | 17 de Dezembro (quinta-feira) | Semanas 1 (manhã) e 2 (tarde) | `sprint-1` |
| **Sprint 2** | 18 de Dezembro (sexta-feira) | Semanas 3 (manhã) e 4 (tarde) | `sprint-2` |
| **Sprint 3** | 19 de Dezembro (sábado) | Semanas 5 (manhã) e 6 (tarde) | `sprint-3` |
| **Sprint 4** | 20 de Dezembro (domingo) | Semanas 7 (manhã) e 8 (tarde) | `sprint-4` |
| **Sprint 5** | 21 de Dezembro (segunda-feira) | Semanas 9 (manhã) e 10 (tarde) | `sprint-5` |

Os cinco eventos do Scrum foram adaptados a sprints de **1 dia real**:

| Evento | Propósito | Quem participa | Duração máxima no Guia (sprint de 1 mês) | Duração escolhida pelo grupo (sprint de 1 dia) | O que sai do evento |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Sprint** | Contentor de todos os outros eventos; transformar ideias em valor num ciclo de duração fixa. | Toda a Equipa Scrum | 1 mês (ou menos) | 1 dia real (2 blocos / 2 semanas simuladas) | Um Incremento utilizável marcado com a etiqueta Git `sprint-N`. |
| **Planeamento da Sprint** | Definir o que pode ser entregue na Sprint, porque é valioso e como o trabalho será feito. | Toda a Equipa Scrum | 8 horas | 15 a 20 minutos (no arranque da sprint) | Objectivo da Sprint e Lista da Sprint registados em `sprints/sprint-N.md` e na vista «Sprint actual». |
| **Reunião Diária (Daily Scrum)** | Inspeccionar o progresso em direcção ao Objectivo da Sprint e adaptar o plano de trabalho. | Developers (no nosso grupo, todos os 4 membros) | 15 minutos *(duração fixa no Guia)* | 5 a 10 minutos (ou formato escrito: 3 linhas por membro na transição manhã/tarde) | Plano ajustado para o restante do dia e impedimentos registados em `sprints/sprint-N.md`. |
| **Revisão da Sprint** | Inspeccionar o resultado da Sprint (Incremento) e determinar adaptações futuras com o cliente. | Equipa Scrum e Coordenador de Turno (ou PO a representá-lo) | 4 horas | 15 a 20 minutos (no final do dia da sprint) | Demonstração enviada, retorno registado em `sprints/sprint-N.md` e Lista do Produto actualizada. |
| **Retrospectiva da Sprint** | Planear formas de aumentar a qualidade e a eficácia do processo da equipa. | Toda a Equipa Scrum | 3 horas | 10 a 15 minutos (logo após a Revisão, ainda no mesmo dia) | Pelo menos uma melhoria concreta para a sprint seguinte e actualização da secção «Desafio a vigiar». |

**Justificação das durações e adaptações:**  
Segundo o *Scrum Guide 2020*, para sprints mais curtas os eventos de Planeamento, Revisão e Retrospectiva são habitualmente mais curtos. Como cada sprint dura apenas **1 dia real**, adoptámos eventos breves e objectivos, mantendo intacto o propósito de cada um:
- **Planeamento curto (15 a 20 min):** Possível porque a Lista do Produto é mantida priorizada e com critérios de aceitação claros antes do arranque de cada sprint.
- **Reunião Diária na transição manhã/tarde (5 a 10 min ou escrita):** Embora o *Scrum Guide 2020* fixe os 15 minutos da Reunião Diária para qualquer tamanho de sprint (não sendo proporcional a 1 mês), reduzimos a nossa sessão para 5 a 10 minutos a meio do dia (passagem do 1.º para o 2.º bloco da sprint), podendo ser escrita em `sprints/sprint-N.md` (o que fiz, o que vou fazer e impedimentos). Isto permite ajustar o trabalho para o restante do dia sem bloquear o desenvolvimento.
- **Revisão e Retrospectiva no final do dia (em sequência, com propósitos separados):** Realizam-se logo após o fecho dos Pull Requests da sprint. Primeiro inspecciona-se o **produto** (enviando captura ou vídeo curto ao coordenador de turno; caso não haja resposta no próprio dia, o Product Owner representa-o e regista esse facto em `sprints/sprint-N.md`). Em seguida, inspecciona-se o **processo** na Retrospectiva.
- **Rastreabilidade:** Todos os eventos são registados no próprio dia em `sprints/sprint-N.md` através de Pull Requests, e o fim de cada sprint é marcado com a etiqueta Git `sprint-N`.

*Fonte: Schwaber e Sutherland (2020), The Scrum Guide, secção «Scrum Events» (scrumguides.org).*

---

## Objectivo do Produto e Definição de Pronto

*(Secção a preencher no Pull Request da Actividade 4 — Objectivo do Produto, Objectivo da Sprint 1, Definição de Pronto e explicação sobre compromissos e itens inacabados.)*

---

## Regras do quadro

*(Secção a preencher no Pull Request da Actividade 5 — três práticas do Kanban, colunas do quadro, limite WIP e regra para puxar issues.)*

---

## Desafio a vigiar

*(Secção a preencher no Pull Request da Actividade 6 — benefícios e desafios de Ahmad, Markkula e Oivo (2013), desafio escolhido, plano para o reduzir e espaço para actualizações das retrospectivas.)*

---

## Como combinamos o Scrum e o Kanban

*(Secção a preencher no Pull Request da Actividade 7 — comparação entre Scrum e Kanban e como as medidas de fluxo apoiam os eventos.)*

---

## Ferramentas

*(Secção a preencher no Pull Request da Actividade 7 — ferramentas utilizadas pelo grupo, finalidade e justificação, incluindo eventuais ferramentas de testes.)*

---

## Regras de uso da IA

*(Secção a preencher no Pull Request da Actividade 8 — regras de verificação da IA e exercício comparativo com o Scrum Guide 2020.)*