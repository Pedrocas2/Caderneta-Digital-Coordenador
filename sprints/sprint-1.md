# Sprint 1 — 17 de Dezembro de 2026 (Semanas simuladas 1 e 2)

- **Duração:** 1 dia real — **17 de Dezembro de 2026** (quinta-feira)
- **Semanas simuladas:** Semanas 1 (manhã) e 2 (tarde)
- **Etiqueta Git:** `sprint-1`

---

## Planeamento da Sprint

- **Objectivo da Sprint:** Ter a base organizacional e documental completa na `main` — acordo de trabalho (`docs/processo.md`), requisitos completos (`docs/requisitos.md` com actores, perfis, análise dos 15 pedidos, `RF01`–`RF20`, `RNF01`–`RNF12` e justificação da ordem da Lista do Produto), modelo de dados (`docs/modelo-dados.md`), diagrama de casos de uso (`docs/casos-de-uso.md`) e as 18 histórias criadas como issues (`#10`–`#27`) no quadro Kanban público (com `judsonp` com permissão *Write*) e sprint prevista atribuída.
- **Issues seleccionadas:** Nenhuma issue de desenvolvimento de código (`HU01`–`HU12`) ficou atribuída à Sprint 1, de modo a respeitar a Definição de Pronto e evitar itens inacabados no fecho do dia. O trabalho desta sprint foi entregue via Pull Requests de documentação e organização do Product Backlog (`#10`–`#27`), ficando o MVP distribuído como previsão pelas Sprints 2 a 5:
  - **Sprint 2 (18/12):** `#10` (HU01), `#11` (HU02), `#12` (HU03) — etiqueta `mvp`
  - **Sprint 3 (19/12):** `#13` (HU04), `#14` (HU05), `#15` (HU06) — etiqueta `mvp`
  - **Sprint 4 (20/12):** `#16` (HU07), `#17` (HU08), `#18` (HU09) — etiqueta `mvp`
  - **Sprint 5 (21/12):** `#19` (HU10), `#20` (HU11), `#21` (HU12) — etiqueta `mvp`
  - **Pós-MVP (sem sprint):** `#22` a `#27` (`HU13`–`HU18`, apenas etiqueta `historia`)
- **Decisão técnica confirmada para a Sprint 2 (Stack):** Aprovada por consenso dos membros activos (Dário, Enzo e Sílvio): **Next.js** (frontend + validação de sessões e acesso por perfil no servidor, `RNF11`) + **PostgreSQL** (alinhado com o modelo relacional de `docs/modelo-dados.md`, incluindo a relação N:N `ocorrencia_aluno`) + **Vercel** (publicação e pré-visualização rápida nas Revisões). Cuidados no arranque da Sprint 2: escolher o serviço de PostgreSQL, garantir que ficheiros `.env`/credenciais nunca vão para o Git e utilizar exclusivamente dados fictícios (Lei n.º 22/11).

---

## Reuniões Diárias (17/12/2026)

### Entrada de arranque (manhã / início da sprint)

- **Dário Vicente (Product Owner / Developer):**
  - *O que fiz:* Configurei o Git, concluí a Actividade 4 em `docs/processo.md` (PR #3 integrado na `main`) e abri o ficheiro de registo da Sprint 1.
  - *O que vou fazer:* Criar `docs/requisitos.md` (actores, perfis, análise dos 15 pedidos e requisitos funcionais), acompanhar o desbloqueio da equipa, assumir tarefas pendentes em caso de indisponibilidade e justificar a ordem da Lista do Produto.
  - *Impedimentos:* Indisponibilidade do colega Ariclene Gaspar, exigindo redistribuição de tarefas para não bloquear o quadro.
- **Enzo Adriano (Scrum Master / Developer):**
  - *O que fiz:* Organização inicial das histórias de utilizador e criação das etiquetas necessárias no repositório.
  - *O que vou fazer:* Criar e organizar as 18 issues (`#10`–`#27`), distribuir as histórias pelas sprints no GitHub Projects e verificar o quadro e as contribuições da equipa.
  - *Impedimentos:* Necessidade de alinhar a distribuição das histórias com a Definição de Pronto e a prioridade definida pelo Product Owner.
- **Sílvio Silveiro (Developer):**
  - *O que vou fazer:* Rever o PR de actores e requisitos funcionais do Dário (`docs/requisitos-actores`), concluir as secções Equipa e Eventos em `docs/processo.md`, acrescentar os requisitos não funcionais (`RNF01`–`RNF12`) em `docs/requisitos.md` e criar `docs/modelo-dados.md`.
  - *Impedimentos:* Dependência inicial do merge do PR de requisitos do Dário e alinhamento de sincronização no Git.
- **Ariclene Gaspar (Developer):**
  - *Estado:* Indisponível durante a Sprint 1. As suas tarefas em aberto (`docs/historias.md`, `docs/casos-de-uso.md` e secção «Valores do grupo» em `docs/processo.md`) foram redistribuídas e assumidas por Dário Vicente.

### Actualização (transição / fim da sprint)

- **Dário Vicente (Product Owner / Developer):**
  - *O que fiz:* Integrei na `main` `docs/requisitos.md` (PR #5), `sprints/sprint-1.md`, e as entregas assumidas do Ariclene (`docs/historias.md`, `docs/casos-de-uso.md` e `docs/valores-grupo` — PR #9). Validei as 18 issues (`#10`–`#27`), corrigi a estrutura de `docs/requisitos.md` e adicionei a justificação da Lista do Produto (PR #28).
  - *O que vou fazer:* Fechar este registo da Sprint 1, actualizar «Desafio a vigiar» em `docs/processo.md` e finalizar a etiqueta `sprint-1`.
  - *Impedimentos:* Nenhum para o encerramento da Sprint 1.
- **Enzo Adriano (Scrum Master / Developer):**
  - *O que fiz:* Criação e ordenação das 18 issues (`#10`–`#27`), aplicação correcta das etiquetas (`mvp` apenas em `HU01`–`HU12`, após remoção na `#22`), distribuição prevista pelas Sprints 2 a 5, confirmação do quadro público e da permissão *Write* para `judsonp`, e envio das capturas de ecrã.
  - *O que vou fazer:* Preparar o arranque da Sprint 2 e mover `#10`, `#11` e `#12` para «A fazer» no Planeamento de amanhã.
  - *Impedimentos:* Resolvido o alinhamento inicial da distribuição das histórias (retirada de `HU01` da Sprint 1 para a Sprint 2).
- **Sílvio Silveiro (Developer):**
  - *O que fiz:* Concluídas e integradas na `main` as secções Equipa e Eventos em `docs/processo.md` (PR #1), revisão e merge do PR #5 do Dário, `RNF01`–`RNF12` em `docs/requisitos.md` e o modelo de dados com diagrama ER em `docs/modelo-dados.md` (PR #6).
  - *O que vou fazer:* Apoiar a revisão final dos PRs de fecho e preparar o arranque técnico da Sprint 2 (Next.js + PostgreSQL).
  - *Impedimentos:* Nenhum bloqueio técnico; apenas reforçar a revisão formal de PRs a partir da Sprint 2.
- **Ariclene Gaspar (Developer):**
  - *Estado:* Manteve-se indisponível até ao encerramento da Sprint 1; receberá o resumo da documentação integrada para entrar alinhado na Sprint 2 e preparar a defesa.

---

## Revisão da Sprint

- **O que foi demonstrado na `main`:**
  - `docs/processo.md` completo e coerente com sprints de 1 dia real (17–21/12/2026).
  - `docs/requisitos.md` completo (actores e perfis, análise dos 15 pedidos, `RF01`–`RF20`, `RNF01`–`RNF12` e secção 5 de justificação da ordem da Lista do Produto).
  - `docs/modelo-dados.md` com entidades, relações e diagrama ER.
  - `docs/historias.md` (`HU01`–`HU18`) e 18 issues correspondentes (`#10`–`#27`) ordenadas na vista «Lista do Produto» no GitHub Projects público (com `judsonp` com permissão *Write*).
  - `docs/casos-de-uso.md` com diagrama de casos de uso em Mermaid.
  - **Objectivo da Sprint 1 atingido:** sim, integralmente.
- **Demonstração enviada ao coordenador de turno (WhatsApp/aula) e retorno recebido:** Enviada captura de ecrã da vista «Lista do Produto» ordenada (`#10`–`#27`) e do diagrama de casos de uso via WhatsApp. Como não foi recebida resposta até ao fecho do dia (17/12/2026), o Product Owner (**Dário Vicente**) representou o coordenador de turno conforme previsto em `docs/processo.md`, validando a cobertura dos 5 módulos do Produto Mínimo e a prioridade definida para a Sprint 2.

---

## Retrospectiva da Sprint

- **O que correu bem:**
  - Organização clara dos requisitos, do modelo de dados, do diagrama de casos de uso e do Product Backlog completo com 18 issues (`#10`–`#27`), etiquetas e sprints configuradas.
  - Rápida adaptação da equipa face à indisponibilidade do Ariclene, redistribuindo tarefas sem bloquear a entrega da Sprint 1.
  - Consenso rápido e fundamentado na escolha da stack técnica para a Sprint 2 (Next.js + PostgreSQL + Vercel).
- **O que melhorar:**
  - Cumprimento rigoroso do fluxo de Pull Requests: o PR #5 teve apenas comentários curtos, o PR #6 entrou sem revisão registada e alguns commits de fecho acabaram por ser feitos directamente na `main`.
  - Acompanhamento activo das tarefas no quadro Kanban e registo das datas de início e conclusão das issues para permitir o cálculo efectivo do *Cycle Time*.
  - Validação imediata de etiquetas e atribuição de sprints no quadro (foi necessário mover `HU01` da Sprint 1 para a Sprint 2 e retirar a etiqueta `mvp` de `HU13` / `#22`).
- **Mudança concreta para a Sprint 2:**
  1. **Zero commits directos na `main` e revisão formal obrigatória:** nenhum Pull Request será fundido sem descrição preenchida, ligação à issue (`Closes #n`) e revisão aprovada em **«Files changed»** com comentário técnico concreto.
  2. **Actualização do quadro em tempo real:** acompanhar diariamente `HU01` (`#10`), `HU02` (`#11`) e `HU03` (`#12`), movendo cada issue por todas as colunas («A fazer» → «Em curso» → «Em revisão» → «Concluído») e registando as datas de início/conclusão para medir o *Cycle Time* e respeitar a Definição de Pronto.
- **Actualização da secção «Desafio a vigiar» em `docs/processo.md`:** O desafio escolhido (*falta de conhecimento e experiência com o Kanban*) manifestou-se parcialmente na Sprint 1 (trabalho inicial entregue sobretudo por PRs antes de mover issues no quadro, falta de datas de início/conclusão para o *Cycle Time* e ajustes na `HU01` e `HU13`). A secção «Desafio a vigiar» em `docs/processo.md` foi actualizada neste mesmo Pull Request de fecho da Sprint 1.

---

## Medidas de fluxo (Kanban)

| Medida | Valor na Sprint 1 | Nota / Explicação |
| :--- | :--- | :--- |
| **Trabalho em curso (WIP máximo atingido: «Em curso» + «Em revisão»)** | **0** *(observado no quadro)* | Na última verificação do quadro havia 0 itens activos em «Em curso» e «Em revisão», porque todas as 18 issues de histórias (`#10`–`#27`) foram criadas na coluna «Lista do produto» para arranque do código na Sprint 2. |
| **Débito (*Throughput* — itens concluídos na sprint)** | **0 issues concluídas** | Nenhuma issue de história de utilizador pertencia à Sprint 1. As entregas desta sprint foram integradas via Pull Requests de documentação e requisitos (incluindo PR #1, #3, #5, #6, #9 e #28), que não são contabilizados automaticamente como issues concluídas no quadro. |
| **Idade do item mais antigo ainda em curso** | **Não aplicável** | Não existem itens nas colunas «Em curso» nem «Em revisão» no encerramento da Sprint 1. |
| **Tempo de ciclo (*Cycle Time*) de 3 issues concluídas** | **Não calculável** | Ainda não existem 3 issues fechadas nem registo de datas de início/conclusão no quadro; a medição inicia-se na Sprint 2 com `#10`, `#11` e `#12`. |

**Interpretação e ajuste para a Sprint 2:** Como a Sprint 1 foi dedicada à documentação, requisitos e montagem inicial do Product Backlog, o fluxo de issues no quadro ainda não arrancou. Na Sprint 2 (18/12), todas as tarefas de desenvolvimento (`#10`, `#11` e `#12`) passarão pelas colunas do quadro com registo das datas de entrada em «Em curso» e chegada a «Concluído», permitindo medir o WIP real, o débito e o tempo de ciclo.

---

## Contribuições e revisões de código

| Membro | Contribuição na Sprint 1 (código, testes ou documentação) | Revisão feita a um colega |
| :--- | :--- | :--- |
| **Dário Vicente** | Actividade 4 em `docs/processo.md` (PR #3); actores, análise dos 15 pedidos e `RF01`–`RF20` em `docs/requisitos.md` (PR #5); criação e fecho de `sprints/sprint-1.md`; assumiu por indisponibilidade do Ariclene `docs/historias.md`, `docs/casos-de-uso.md` e `docs/valores-grupo` em `docs/processo.md` (PR #9); justificação da Lista do Produto e correcção estrutural de `docs/requisitos.md` (PR #28). | Revisão e validação da ordem, atribuição de sprints e etiquetas das 18 issues (`#10`–`#27`) criadas pelo Enzo, identificando e corrigindo `HU01` (Sprint 1 → Sprint 2) e `HU13` (`#22`, remoção de `mvp`). *(Confirmar no GitHub se reviste também algum PR de documentação.)* |
| **Enzo Adriano** | Criação das etiquetas (`mvp`, `historia`, `requisito`, `documentação`), criação e ordenação das 18 issues (`#10`–`#27`), distribuição prevista pelas Sprints 2 a 5, confirmação do quadro público e permissão *Write* para `judsonp`, e levantamento das métricas da Sprint 1. | Comentou e aprovou o PR #5 do Dário e reviu/integrou os PRs de documentação da Sprint 1 (incluindo `docs/historias.md`, PR #9 e PR #28). |
| **Sílvio Silveiro** | Secções Equipa e Eventos em `docs/processo.md` (PR #1, commit `753bf3e`); requisitos não funcionais (`RNF01`–`RNF12`) em `docs/requisitos.md` e criação de `docs/modelo-dados.md` com diagrama ER (PR #6, commit `8e29fd5`). | Comentou, aprovou e fundiu o PR #5 (`docs/requisitos-actores`, commit `52ed222`) do Dário. |
| **Ariclene Gaspar** | Indisponível durante a Sprint 1. *(Se tiver participado na redacção inicial da secção de IA em `docs/processo.md`, manter essa nota; caso contrário, indicar apenas indisponibilidade.)* As tarefas de `docs/historias.md`, `docs/casos-de-uso.md` e «Valores do grupo» foram assumidas por Dário Vicente. | Sem revisões registadas na Sprint 1 devido à indisponibilidade. |