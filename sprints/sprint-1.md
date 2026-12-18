# Sprint 1 — 17 e 18 de Dezembro de 2026 (Semanas simuladas 1 e 2)

- **Duração:** 2 dias reais — **17 e 18 de Dezembro de 2026** (quinta e sexta-feira)
- **Semanas simuladas:** Semana 1 (dia 17/12) e Semana 2 (dia 18/12)
- **Etiqueta Git:** `sprint-1`

---

## Planeamento da Sprint

- **Objectivo da Sprint:** Ter a base organizacional e documental completa e revista na `main` — acordo de trabalho (`docs/processo.md`), requisitos completos (`docs/requisitos.md` com actores, perfis, análise dos 15 pedidos, `RF01`–`RF20`, `RNF01`–`RNF12` e justificação da ordem da Lista do Produto), modelo de dados (`docs/modelo-dados.md`), diagrama de casos de uso (`docs/casos-de-uso.md`) e as 18 histórias criadas como issues (`#10`–`#27`) no quadro Kanban público (com `judsonp` com permissão *Write*) e sprint prevista atribuída.
- **Adaptação da duração das sprints:** A Sprint 1 arrancou originalmente prevista para 1 dia real (17/12). No dia 18/12, após confirmar com o docente a continuidade normal do ciclo já iniciado e perante imprevistos reais (indisponibilidade temporária e falha de energia eléctrica que impediu a ligação de um membro durante o dia), a equipa decidiu passar para **5 sprints consecutivas de 2 dias reais** (17 a 26 de Dezembro), usando o 2.º dia da Sprint 1 (18/12) para correcções, alinhamento documental e ajuste final do quadro Kanban.
- **Issues seleccionadas:** Nenhuma issue de desenvolvimento de código (`HU01`–`HU12`) ficou atribuída à Sprint 1, de modo a respeitar a Definição de Pronto e evitar itens inacabados no fecho da sprint. O trabalho desta sprint foi entregue via Pull Requests de documentação e organização do Product Backlog (`#10`–`#27`), ficando o MVP distribuído como previsão pelas Sprints 2 a 5:
  - **Sprint 2 (19–20/12):** `#10` (HU01), `#11` (HU02), `#12` (HU03) — etiqueta `mvp`
  - **Sprint 3 (21–22/12):** `#13` (HU04), `#14` (HU05), `#15` (HU06) — etiqueta `mvp`
  - **Sprint 4 (23–24/12):** `#16` (HU07), `#17` (HU08), `#18` (HU09) — etiqueta `mvp`
  - **Sprint 5 (25–26/12):** `#19` (HU10), `#20` (HU11), `#21` (HU12) — etiqueta `mvp`
  - **Pós-MVP (sem sprint):** `#22` a `#27` (`HU13`–`HU18`, apenas etiqueta `historia`)
- **Decisão técnica confirmada para a Sprint 2 (Stack):** Aprovada por consenso dos membros activos (Dário, Enzo e Sílvio): **Next.js** (frontend + validação de sessões e acesso por perfil no servidor, `RNF11`) + **PostgreSQL** (alinhado com o modelo relacional de `docs/modelo-dados.md`, incluindo a relação N:N `ocorrencia_aluno`) + **Vercel** (publicação e pré-visualização rápida nas Revisões). Cuidados no arranque da Sprint 2: escolher o serviço de PostgreSQL, garantir que ficheiros `.env`/credenciais nunca vão para o Git e utilizar exclusivamente dados fictícios (Lei n.º 22/11).

---

## Reuniões Diárias (17 e 18/12/2026)

### Dia 1 — 17/12/2026 (arranque e documentação base)

- **Dário Vicente (Product Owner / Developer):**
  - *O que fiz:* Configurei o Git, concluí a Actividade 4 em `docs/processo.md` (PR #3), criei `docs/requisitos.md` (PR #5) e `sprints/sprint-1.md`, e assumi as entregas pendentes do Ariclene (`docs/historias.md`, `docs/casos-de-uso.md` e `docs/valores-grupo` — PR #9). Validei as 18 issues (`#10`–`#27`) e adicionei a justificação da Lista do Produto em `docs/requisitos.md` (PR #28).
  - *O que vou fazer:* Rever a consistência geral dos documentos e fechar o registo da Sprint 1.
  - *Impedimentos:* Indisponibilidade do colega Ariclene Gaspar, exigindo redistribuição de tarefas para não bloquear a equipa.
- **Enzo Adriano (Scrum Master / Developer):**
  - *O que fiz:* Criei as etiquetas (`mvp`, `historia`, `requisito`, `documentação`), criei e ordenei as 18 issues (`#10`–`#27`) a partir de `docs/historias.md` e alinhei a distribuição prevista das histórias pelas sprints.
  - *O que vou fazer:* Acompanhar o quadro Kanban e preparar a passagem das primeiras histórias do MVP para a Sprint 2.
  - *Impedimentos:* Alinhamento inicial da atribuição de sprints (`HU01` retirada da Sprint 1) e remoção da etiqueta `mvp` da `HU13` (`#22`).
- **Sílvio Silveiro (Developer):**
  - *O que fiz:* Concluí e integrei as secções Equipa e Eventos em `docs/processo.md` (PR #1), revi e fundi o PR #5 do Dário, adicionei os requisitos não funcionais (`RNF01`–`RNF12`) em `docs/requisitos.md` e criei `docs/modelo-dados.md` com diagrama ER (PR #6).
  - *O que vou fazer:* Apoiar a revisão final dos documentos e preparar o arranque técnico da Sprint 2 (Next.js + PostgreSQL).
  - *Impedimentos:* Dependência inicial do merge do PR de requisitos e necessidade de reforçar a revisão formal nos PRs.
- **Ariclene Gaspar (Developer):**
  - *Estado:* Indisponível durante o Dia 1. As suas tarefas (`docs/historias.md`, `docs/casos-de-uso.md` e secção «Valores do grupo» em `docs/processo.md`) foram redistribuídas e assumidas por Dário Vicente.

### Dia 2 — 18/12/2026 (correcções, reajuste para sprints de 2 dias e fecho)

- **Dário Vicente (Product Owner / Developer):**
  - *O que fiz:* Confirmei com o docente a continuidade do ciclo já iniciado, alinhei com a equipa a passagem para sprints de 2 dias reais (17–26/12), validei a nova configuração do quadro Kanban (vistas «Lista do produto» e «Sprint actual», iterações de 2 dias e distribuição de `HU01`–`HU12` pelas Sprints 2 a 5) e actualizei todos os documentos da Sprint 1 num Pull Request único de revisão e correcção.
  - *O que vou fazer:* Actualizar a etiqueta Git `sprint-1` após revisão/merge do PR e preparar o Planeamento da Sprint 2 (19/12).
  - *Impedimentos:* Falha de energia eléctrica do Enzo durante o dia e indisponibilidade contínua do Ariclene, resolvidos com o alargamento das sprints para 2 dias.
- **Enzo Adriano (Scrum Master / Developer):**
  - *Estado:* Condicionado por falha de energia eléctrica ao longo do dia 18/12, o que evidenciou o risco das sprints de 1 dia real. Retoma o acompanhamento activo do quadro no arranque da Sprint 2 (19/12).
- **Sílvio Silveiro (Developer):**
  - *O que fiz:* Apoiei a reconfiguração do quadro no GitHub Projects para iterações de 2 dias (`Sprint 1` a `Sprint 5`, 17–26/12), a correcção das vistas («Lista do produto» e «Sprint actual»), o reposicionamento das histórias (`HU01`–`HU12` nas Sprints 2 a 5 e `HU13`–`HU18` sem sprint) e a revisão formal do PR final de fecho da Sprint 1.
  - *O que vou fazer:* Arrancar amanhã (19/12) a configuração inicial de Next.js + PostgreSQL + Vercel e o Módulo 1 na Sprint 2.
  - *Impedimentos:* Nenhum bloqueio técnico após o reajuste do calendário.
- **Ariclene Gaspar (Developer):**
  - *Estado:* Manteve-se indisponível até ao fecho da Sprint 1; receberá o resumo dos documentos integrados para entrar alinhado na Sprint 2 e preparar a defesa.

---

## Revisão da Sprint

- **O que foi demonstrado na `main`:**
  - `docs/processo.md` completo, revisto e coerente com sprints de 2 dias reais (17–26/12/2026).
  - `docs/requisitos.md` completo (actores e perfis, análise dos 15 pedidos, `RF01`–`RF20`, `RNF01`–`RNF12` e secção 5 de justificação da ordem da Lista do Produto).
  - `docs/modelo-dados.md` com entidades, relações e diagrama ER.
  - `docs/historias.md` (`HU01`–`HU18`) e 18 issues correspondentes (`#10`–`#27`) ordenadas na vista «Lista do produto» no GitHub Projects público (com vista «Sprint actual», iterações de 2 dias e `judsonp` com permissão *Write*).
  - `docs/casos-de-uso.md` com diagrama de casos de uso em Mermaid.
  - **Objectivo da Sprint 1 atingido:** sim, integralmente.
- **Demonstração enviada ao coordenador de turno (WhatsApp/aula) e retorno recebido:** Enviada captura de ecrã da vista «Lista do produto» ordenada (`#10`–`#27`) e do diagrama de casos de uso via WhatsApp. Como não foi recebida resposta do coordenador de turno até ao encerramento da Sprint 1 (18/12/2026), o Product Owner (**Dário Vicente**) representou-o conforme previsto em `docs/processo.md`, validando a cobertura dos 5 módulos do Produto Mínimo e a prioridade definida para a Sprint 2.

---

## Retrospectiva da Sprint

- **O que correu bem:**
  - Organização clara dos requisitos, do modelo de dados, do diagrama de casos de uso e do Product Backlog completo com 18 issues (`#10`–`#27`), etiquetas e sprints configuradas.
  - Capacidade de inspecção e adaptação da equipa: redistribuição rápida das tarefas do Ariclene e ajuste atempado da cadência de 1 para 2 dias reais por sprint face a imprevistos de energia e disponibilidade.
  - Consenso rápido e fundamentado na escolha da stack técnica para a Sprint 2 (Next.js + PostgreSQL + Vercel).
- **O que melhorar:**
  - Cumprimento rigoroso do fluxo de Pull Requests: no dia 17/12, o PR #5 teve apenas comentários curtos, o PR #6 entrou sem revisão registada e alguns commits de fecho foram feitos directamente na `main`.
  - Acompanhamento activo das tarefas no quadro Kanban e registo das datas de início e conclusão das issues para permitir o cálculo efectivo do *Cycle Time*.
  - Validação imediata de etiquetas e atribuição de sprints no quadro (foi necessário mover `HU01`–`HU03` da Sprint 1 para a Sprint 2 e retirar a etiqueta `mvp` de `HU13` / `#22`).
- **Mudança concreta para a Sprint 2:**
  1. **Cadência de 2 dias reais por sprint:** absorve imprevistos pontuais (como falhas de energia) sem excluir nenhum colega da sprint.
  2. **Zero commits directos na `main` e revisão formal obrigatória:** nenhum Pull Request será fundido sem descrição preenchida, ligação à issue (`Closes #n`) e revisão aprovada em **«Files changed»** com comentário técnico concreto.
  3. **Actualização do quadro em tempo real:** acompanhar diariamente `HU01` (`#10`), `HU02` (`#11`) e `HU03` (`#12`), movendo cada issue por todas as colunas («A fazer» → «Em curso» → «Em revisão» → «Concluído») e registando as datas de início/conclusão para medir o *Cycle Time* e respeitar a Definição de Pronto.
- **Actualização da secção «Desafio a vigiar» em `docs/processo.md`:** O desafio escolhido (*falta de conhecimento e experiência com o Kanban*) manifestou-se parcialmente na Sprint 1 (trabalho inicial entregue sobretudo por PRs antes de mover issues no quadro, falta de datas de início/conclusão para o *Cycle Time* e ajustes na atribuição inicial das histórias e etiquetas). A secção «Desafio a vigiar» em `docs/processo.md` foi actualizada neste mesmo Pull Request de revisão e fecho da Sprint 1.

---

## Medidas de fluxo (Kanban)

| Medida | Valor na Sprint 1 | Nota / Explicação |
| :--- | :--- | :--- |
| **Trabalho em curso (WIP máximo atingido: «Em curso» + «Em revisão»)** | **0** *(observado no quadro)* | No encerramento da Sprint 1 havia 0 itens activos em «Em curso» e «Em revisão», porque todas as 18 issues de histórias (`#10`–`#27`) foram criadas na coluna «Lista do produto» para arranque do código na Sprint 2. |
| **Débito (*Throughput* — itens concluídos na sprint)** | **0 issues concluídas** | Nenhuma issue de história de utilizador pertencia à Sprint 1. As entregas desta sprint foram integradas via Pull Requests de documentação e requisitos (PR #1, #3, #5, #6, #9, #28 e PR final de revisão), que não são contabilizados automaticamente como issues concluídas no quadro. |
| **Idade do item mais antigo ainda em curso** | **Não aplicável** | Não existem itens nas colunas «Em curso» nem «Em revisão» no encerramento da Sprint 1. |
| **Tempo de ciclo (*Cycle Time*) de 3 issues concluídas** | **Não calculável** | Ainda não existem 3 issues fechadas nem registo de datas de início/conclusão no quadro; a medição inicia-se na Sprint 2 com `#10`, `#11` e `#12`. |

**Interpretação e ajuste para a Sprint 2:** Como a Sprint 1 foi dedicada à documentação, requisitos e montagem inicial do Product Backlog, o fluxo de issues no quadro ainda não arrancou. Na Sprint 2 (19–20/12), todas as tarefas de desenvolvimento (`#10`, `#11` e `#12`) passarão pelas colunas do quadro com registo das datas de entrada em «Em curso» e chegada a «Concluído», permitindo medir o WIP real, o débito e o tempo de ciclo.

---

## Contribuições e revisões de código

| Membro | Contribuição na Sprint 1 (código, testes ou documentação) | Revisão feita a um colega |
| :--- | :--- | :--- |
| **Dário Vicente** | Actividade 4 em `docs/processo.md` (PR #3); actores, análise dos 15 pedidos e `RF01`–`RF20` em `docs/requisitos.md` (PR #5); criação e fecho de `sprints/sprint-1.md`; assumiu por indisponibilidade do Ariclene `docs/historias.md`, `docs/casos-de-uso.md` e `docs/valores-grupo` em `docs/processo.md` (PR #9); justificação da Lista do Produto e correcção estrutural de `docs/requisitos.md` (PR #28); revisão documental completa para sprints de 2 dias. | Revisão e validação da ordem, atribuição de sprints, vistas e etiquetas das 18 issues (`#10`–`#27`) no GitHub Projects, identificando e corrigindo a atribuição de `HU01`–`HU03` (Sprint 1 → Sprint 2) e a etiqueta `mvp` da `HU13` (`#22`). |
| **Enzo Adriano** | Criação das etiquetas (`mvp`, `historia`, `requisito`, `documentação`), criação e ordenação inicial das 18 issues (`#10`–`#27`), distribuição prevista pelas sprints e levantamento inicial das métricas da Sprint 1. | Comentou e aprovou o PR #5 do Dário e reviu/integrou PRs de documentação da Sprint 1 (incluindo `docs/historias.md`, PR #9 e PR #28). |
| **Sílvio Silveiro** | Secções Equipa e Eventos em `docs/processo.md` (PR #1, commit `753bf3e`); requisitos não funcionais (`RNF01`–`RNF12`) em `docs/requisitos.md` e criação de `docs/modelo-dados.md` com diagrama ER (PR #6, commit `8e29fd5`); reconfiguração das iterações de 2 dias e vistas no GitHub Projects no dia 18/12. | Comentou, aprovou e fundiu o PR #5 (`docs/requisitos-actores`, commit `52ed222`) do Dário e reviu o PR final de revisão da Sprint 1. |
| **Ariclene Gaspar** | Indisponível durante a Sprint 1. As tarefas previstas (`docs/historias.md`, `docs/casos-de-uso.md` e «Valores do grupo» em `docs/processo.md`) foram redistribuídas e concluídas por Dário Vicente para manter o calendário do grupo. | Sem revisões registadas na Sprint 1 devido à indisponibilidade. |