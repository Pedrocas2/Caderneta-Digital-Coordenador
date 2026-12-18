# Processo de Trabalho — Caderneta Digital do Coordenador de Turno

Este documento define o acordo de trabalho do grupo para o desenvolvimento da **Caderneta Digital do Coordenador de Turno** (Engenharia de Software I, ISPTEC — 2026/2027), integrando os valores ágeis, o Scrum, o Kanban, o Git/GitHub e as regras de utilização da inteligência artificial.

---

## Valores do grupo

Seguindo o *Manifesto para Desenvolvimento Ágil de Software* (2001), o grupo adopta os quatro valores ágeis nas decisões do projecto:

| Valor do Manifesto Ágil | Decisão concreta na Caderneta Digital | O que continua a ter valor |
| :--- | :--- | :--- |
| **Indivíduos e interacções** mais que processos e ferramentas | Resolvemos bloqueios directamente na Reunião Diária e no WhatsApp (como redistribuir tarefas quando um colega está indisponível ou sem energia), em vez de ficarmos parados à espera do quadro. | O GitHub, o quadro Kanban e as regras de `processo.md` continuam essenciais para rastreabilidade e organização. |
| **Software em funcionamento** mais que documentação abrangente | Priorizamos entregar os 5 módulos do MVP a correr localmente e testáveis no computador e no telemóvel logo a partir da Sprint 2. | `docs/requisitos.md`, `docs/modelo-dados.md` e `docs/casos-de-uso.md` continuam necessários para alinhar a equipa e sustentar a defesa. |
| **Colaboração com o cliente** mais que negociação de contratos | Enviamos capturas ou demonstrações curtas ao coordenador de turno no final de cada sprint e ajustamos a Lista do Produto com base no retorno recebido. | O enunciado, os 15 pedidos iniciais e a análise priorizada continuam a servir de referência de âmbito e prazos. |
| **Responder à mudança** mais que seguir um plano | Reajustámos a cadência de 1 para 2 dias reais por sprint (17 a 26 de Dezembro) quando surgiram imprevistos de disponibilidade e energia eléctrica na Sprint 1, preservando a participação de toda a equipa. | O planeamento das 5 sprints e o Objectivo do Produto continuam a dar direcção à equipa. |

A expressão **«mais que»** não significa **«em vez de»**: o Manifesto Ágil reconhece explicitamente que os elementos do lado direito (processos, ferramentas, documentação, contratos e planos) continuam a ter valor e são necessários num projecto real. O que muda é a **prioridade** quando há tensão entre os dois lados — privilegiamos comunicação humana, produto funcional, diálogo com o utilizador e adaptação rápida, sem abdicar da disciplina documental e técnica.

*Fonte: Beck et al. (2001), Manifesto for Agile Software Development (agilemanifesto.org).*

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

Após avaliar os constrangimentos iniciais da Sprint 1 (indisponibilidade pontual de membros e falhas de energia eléctrica), o grupo ajustou o ritmo inicial de 1 dia para **5 sprints consecutivas de 2 dias reais cada** (de **17 a 26 de Dezembro de 2026**), sincronizadas com o campo de iteração do GitHub Projects:

| Sprint | Datas reais (2026) | Semanas simuladas | Etiqueta Git |
| :--- | :--- | :--- | :--- |
| **Sprint 1** | 17 e 18 de Dezembro (quinta e sexta-feira) | Semanas 1 (dia 1) e 2 (dia 2) | `sprint-1` |
| **Sprint 2** | 19 e 20 de Dezembro (sábado e domingo) | Semanas 3 (dia 1) e 4 (dia 2) | `sprint-2` |
| **Sprint 3** | 21 e 22 de Dezembro (segunda e terça-feira) | Semanas 5 (dia 1) e 6 (dia 2) | `sprint-3` |
| **Sprint 4** | 23 e 24 de Dezembro (quarta e quinta-feira) | Semanas 7 (dia 1) e 8 (dia 2) | `sprint-4` |
| **Sprint 5** | 25 e 26 de Dezembro (sexta-feira e sábado) | Semanas 9 (dia 1) e 10 (dia 2) | `sprint-5` |

Os cinco eventos do Scrum foram adaptados a sprints de **2 dias reais**:

| Evento | Propósito | Quem participa | Duração máxima no Guia (sprint de 1 mês) | Duração escolhida pelo grupo (sprint de 2 dias) | O que sai do evento |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Sprint** | Contentor de todos os outros eventos; transformar ideias em valor num ciclo de duração fixa. | Toda a Equipa Scrum | 1 mês (ou menos) | 2 dias reais (2 semanas simuladas — 1 semana simulada por dia) | Um Incremento utilizável marcado com a etiqueta Git `sprint-N`. |
| **Planeamento da Sprint** | Definir o que pode ser entregue na Sprint, porque é valioso e como o trabalho será feito. | Toda a Equipa Scrum | 8 horas | 20 a 30 minutos (no arranque do 1.º dia da sprint) | Objectivo da Sprint e Lista da Sprint registados em `sprints/sprint-N.md` e na vista «Sprint actual». |
| **Reunião Diária (Daily Scrum)** | Inspeccionar o progresso em direcção ao Objectivo da Sprint e adaptar o plano de trabalho. | Developers (no nosso grupo, todos os 4 membros) | 15 minutos *(duração fixa no Guia)* | 10 a 15 minutos por dia (no 1.º e no 2.º dia da sprint, ou formato escrito em `sprints/sprint-N.md`) | Plano ajustado para as próximas 24 horas e impedimentos registados em `sprints/sprint-N.md`. |
| **Revisão da Sprint** | Inspeccionar o resultado da Sprint (Incremento) e determinar adaptações futuras com o cliente. | Equipa Scrum e Coordenador de Turno (ou PO a representá-lo) | 4 horas | 20 a 30 minutos (no final do 2.º dia da sprint) | Demonstração enviada, retorno registado em `sprints/sprint-N.md` e Lista do Produto actualizada. |
| **Retrospectiva da Sprint** | Planear formas de aumentar a qualidade e a eficácia do processo da equipa. | Toda a Equipa Scrum | 3 horas | 15 a 20 minutos (logo após a Revisão, no final do 2.º dia) | Pelo menos uma melhoria concreta para a sprint seguinte e actualização da secção «Desafio a vigiar». |

**Justificação das durações e adaptações:**  
Segundo o *Scrum Guide 2020*, para sprints mais curtas os eventos de Planeamento, Revisão e Retrospectiva são habitualmente mais curtos. A mudança de 1 para **2 dias reais por sprint** foi decidida durante a Sprint 1 porque, em ciclos de apenas 1 dia, qualquer imprevisto (como cortes de energia eléctrica ou indisponibilidade temporária) deixava um membro completamente fora da sprint. Com 2 dias fixos por sprint:
- **Planeamento objectivo (20 a 30 min no 1.º dia):** Possível porque a Lista do Produto é mantida priorizada e com critérios de aceitação claros antes do arranque de cada sprint.
- **Reunião Diária (10 a 15 min nos dias 1 e 2):** O *Scrum Guide 2020* fixa o limite máximo de 15 minutos para a Reunião Diária independentemente da duração da sprint. Realizamos uma sessão breve por dia (presencial/WhatsApp ou escrita em `sprints/sprint-N.md` com o que cada membro fez, vai fazer e impedimentos), permitindo ajustar rapidamente a distribuição do trabalho entre o 1.º e o 2.º dia.
- **Revisão e Retrospectiva no final do 2.º dia (em sequência, com propósitos separados):** Realizam-se após a integração dos Pull Requests da sprint. Primeiro inspecciona-se o **produto** (enviando captura ou demonstração curta ao coordenador de turno; caso não haja resposta no próprio dia, o Product Owner representa-o e regista esse facto em `sprints/sprint-N.md`). Em seguida, inspecciona-se o **processo** na Retrospectiva.
- **Rastreabilidade:** Todos os eventos são registados em `sprints/sprint-N.md` através de Pull Requests, e o encerramento de cada sprint é marcado com a etiqueta Git `sprint-N`.

*Fonte: Schwaber e Sutherland (2020), The Scrum Guide, secção «Scrum Events» (scrumguides.org).*

---

## Objectivo do Produto e Definição de Pronto

### Objectivo do Produto

Disponibilizar aos coordenadores de turno de uma instituição de ensino médio técnico-profissional uma aplicação web centralizada, responsiva e segura — a **Caderneta Digital do Coordenador de Turno** — que substitua registos dispersos por um acompanhamento único e estruturado de alunos, turmas, ocorrências disciplinares, medidas aplicadas e histórico individual.

### Objectivo da Sprint 1

Estabelecer a base organizacional e documental do projecto (repositório e quadro Kanban configurados, acordo de trabalho completo em `docs/processo.md`, requisitos completos com actores e perfis, modelo de dados inicial, histórias do produto mínimo criadas como issues com sprint atribuída e ordem justificada, e diagrama de casos de uso na `main`), preparando o arranque do desenvolvimento dos cinco módulos obrigatórios na Sprint 2.

### Definição de Pronto

Uma issue só é movida para **Concluído** quando cumpre todas as condições seguintes:

- [ ] Os critérios de aceitação definidos na issue estão totalmente cumpridos.
- [ ] O código, teste ou documentação foi desenvolvido num ramo próprio e integrado na `main` através de Pull Request ligado à issue (`Closes #n`).
- [ ] O Pull Request foi revisto e aprovado por pelo menos outro membro da equipa.
- [ ] Quando aplicável (alterações de código), a aplicação executa localmente sem erros, seguindo as instruções do `README.md`.
- [ ] Funcionalidades com interface foram testadas no computador e no telemóvel (responsividade) e respeitam os requisitos mínimos de acessibilidade (contraste, etiquetas claras em formulários, navegação por teclado, texto alternativo em imagens informativas e mensagens de erro úteis).
- [ ] Todos os dados utilizados nos testes e exemplos são exclusivamente fictícios, em cumprimento da Lei n.º 22/11 (Lei da Protecção de Dados Pessoais).

### Compromissos dos artefactos e itens inacabados

Segundo o *Scrum Guide 2020*, cada um dos três artefactos do Scrum contém um **compromisso** específico cuja função é garantir **transparência e foco**, oferecendo um ponto de referência concreto para medir o progresso:

- **Lista do Produto (*Product Backlog*)** → compromisso: **Objectivo do Produto** (descreve o estado futuro do produto que orienta o planeamento da equipa a médio/longo prazo).
- **Lista da Sprint (*Sprint Backlog*)** → compromisso: **Objectivo da Sprint** (define o propósito único da sprint, mantendo a equipa alinhada mesmo que seja necessário ajustar o plano de tarefas).
- **Incremento (*Increment*)** → compromisso: **Definição de Pronto** (estabelece os critérios de qualidade obrigatórios para que o trabalho seja considerado utilizável e transparente para todos).

Caso um item da Lista da Sprint **não cumpra a Definição de Pronto** no final da sprint, ele **não pode ser lançado nem sequer apresentado na Revisão da Sprint**: regressa à Lista do Produto para ser reavaliado e considerado numa sprint futura.

*Fonte: Schwaber e Sutherland (2020), The Scrum Guide, secção «Scrum Artifacts» (scrumguides.org).*

---

## Regras do quadro

O nosso quadro Kanban no GitHub Projects implementa as **três práticas do Kanban** definidas no *The Kanban Guide (2020)*:
1. **Definir e visualizar o fluxo de trabalho:** Todas as tarefas são representadas por issues no quadro, distribuídas por cinco colunas claras que reflectem o estado real do trabalho.
2. **Gerir activamente os itens no fluxo:** Controlamos o limite de trabalho em curso (WIP), acompanhamos itens bloqueados na Reunião Diária e priorizamos concluir o que já começou antes de puxar novas tarefas.
3. **Melhorar o fluxo:** No fim de cada sprint, calculamos as quatro medidas de fluxo (WIP máximo, débito, idade do item mais antigo e tempo de ciclo) para identificar gargalos e ajustar o processo na Retrospectiva.

### Colunas do fluxo de trabalho

| Coluna | Significado (quando um item está nesta coluna) | Limite WIP |
| :--- | :--- | :--- |
| **Lista do produto** | Todas as issues identificadas e ordenadas por prioridade pelo Product Owner, ainda não seleccionadas para a sprint actual. | Sem limite |
| **A fazer** | Issues seleccionadas no Planeamento da Sprint para serem executadas na sprint em curso, prontas a serem iniciadas. | Sem limite |
| **Em curso** | Issues em desenvolvimento activo por um membro do grupo, com ramo criado no GitHub. | **Máximo: 4 itens** |
| **Em revisão** | Issues cujo Pull Request já foi aberto e aguarda revisão de código e aprovação por outro membro. | **Máximo: 3 itens** |
| **Concluído** | Issues cujo Pull Request foi aprovado, integrado na `main` e que cumprem integralmente a Definição de Pronto. | Sem limite |

**O que conta como trabalho em curso (WIP):** um item está em curso desde que é iniciado até ser concluído. Por isso, o WIP do grupo é a soma dos itens em «Em curso» e em «Em revisão» (no máximo 7 em simultâneo), e é esta soma que usamos para medir o «WIP máximo atingido» no fim de cada sprint.

**Justificação dos limites:**  
O limite de **4 itens** em «Em curso» equivale a 1 item por membro do grupo. Evita a troca constante de contexto (*multitasking*), reduz o tempo de ciclo e impede que acumulemos tarefas inacabadas no fim da sprint. O limite de **3 itens** em «Em revisão» impede que os Pull Requests fiquem à espera: uma revisão parada atrasa o item e bloqueia quem o escreveu.

**Regra para puxar uma nova issue (única, válida em todo o documento):**  
Antes de puxar uma nova issue de «A fazer», o membro (1) confirma que não tem outra issue em «Em curso» e que o limite de 4 não está cheio; e (2) olha para «Em revisão» e, se houver um Pull Request à espera, revê-o primeiro. Se o limite de «Em revisão» estiver cheio, ninguém puxa novas issues até que um Pull Request seja revisto.

*Fontes: Vacanti e Coleman (2020), The Kanban Guide (kanbanguides.org); GitHub Docs.*

---

## Desafio a vigiar

Com base na revisão sistemática da literatura de **Ahmad, Markkula e Oivo (2013)** sobre o uso do Kanban no desenvolvimento de software, destacam-se:
- **Dois benefícios relatados:** (1) menor tempo de entrega do software (*lead time*); (2) melhor comunicação e coordenação da equipa. O estudo refere ainda melhor qualidade do software e maior consistência nas entregas.
- **Dois desafios relatados:** (1) falta de conhecimento e de formação especializada; (2) dificuldades de natureza organizacional, como mudar a cultura da organização.

**Desafio escolhido para vigiar no nosso projecto:**  
O desafio que esperamos enfrentar com maior probabilidade é a **falta de conhecimento e de experiência com o Kanban**, pois é a primeira vez que o grupo aplica o método num projecto, em sprints curtas de 2 dias reais. Na prática, isto pode levar a um quadro desactualizado ou ao incumprimento dos limites de WIP.

**Como vamos reduzir este risco:**
- Todos os membros lêem o *The Kanban Guide* antes da Sprint 1 e consultam-no sempre que houver dúvidas sobre as regras do quadro.
- O Scrum Master verifica o estado do quadro todos os dias na Reunião Diária, com atenção à idade dos itens em «Em curso» e «Em revisão».
- Aplicamos a regra única para puxar issues descrita na secção «Regras do quadro».
- Revemos esta secção em **todas as Retrospectivas da Sprint** para avaliar se o desafio se manifestou e ajustar as nossas regras se necessário.

**Acompanhamento na Sprint 1 (17–18/12/2026):**  
O desafio manifestou-se parcialmente: na primeira utilização do quadro, o trabalho documental foi entregue maioritariamente por Pull Requests antes de existirem issues em fluxo, faltaram datas de início/conclusão para calcular o *Cycle Time* e foi necessário corrigir a atribuição inicial das histórias (`HU01`–`HU03` movidas da Sprint 1 para a Sprint 2, removendo também a etiqueta `mvp` da `HU13` / `#22`). Além disso, a duração da sprint foi alargada de 1 para 2 dias reais para absorver imprevistos de energia e disponibilidade. Para a Sprint 2, a equipa acordou mover cada issue por todas as colunas em tempo real e exigir revisão formal em «Files changed» antes de qualquer merge.

*Fonte: Ahmad, M. O.; Markkula, J.; Oivo, M. «Kanban in software development: A systematic literature review», SEAA 2013.*

---

## Como combinamos o Scrum e o Kanban

### Comparação entre Scrum e Kanban

| Dimensão | Scrum | Kanban |
| :--- | :--- | :--- |
| **Ritmo das entregas** | Iterativo em ciclos de duração fixa (Sprints). | Fluxo contínuo, com entregas assim que os itens ficam prontos. |
| **Responsabilidades** | Define três responsabilidades claras: Product Owner, Scrum Master e Developers. | Não prescreve papéis ou responsabilidades específicas. |
| **Mudanças a meio do ciclo** | Não se fazem mudanças que coloquem em risco o Objectivo da Sprint. | Permite alterações a qualquer momento, desde que respeitem o limite WIP. |
| **Medidas usadas** | Centra-se no Objectivo da Sprint, no Incremento e na Definição de Pronto; o Guia não prescreve medidas numéricas. | Quatro medidas de fluxo: Trabalho em Curso (WIP), Débito (*Throughput*), Idade do Item (*Work Item Age*) e Tempo de Ciclo (*Cycle Time*). |

### A nossa combinação no projecto
Seguindo o *The Kanban Guide for Scrum Teams*, adoptamos o **Scrum como estrutura base** (sprints de 2 dias reais, responsabilidades definidas, artefactos e os cinco eventos) e integramos o **Kanban para gerir o fluxo dentro de cada sprint** (quadro visual no GitHub Projects, limites de WIP em «Em curso» e «Em revisão» e políticas explícitas por coluna).

As medidas de fluxo do Kanban apoiam directamente os eventos do Scrum:
- Na **Reunião Diária**, observamos a *idade dos itens* em «Em curso» e «Em revisão» para detectar rapidamente tarefas paradas ou bloqueadas.
- No **Planeamento da Sprint**, usamos o *débito* (número de issues concluídas nas sprints anteriores) para escolher uma quantidade realista de trabalho.
- Na **Retrospectiva da Sprint**, analisamos o *WIP máximo* e o *tempo de ciclo* de três issues concluídas para identificar onde perdemos tempo e melhorar o processo na sprint seguinte.

*Fontes: Scrum.org (2021), The Kanban Guide for Scrum Teams; The Scrum Guide (2020); The Kanban Guide (2020).*

---

## Ferramentas

Para aplicar o processo na plenitude, o grupo utiliza as seguintes ferramentas (todas funcionais, usadas pelos quatro membros e com evidência no relatório):

| Ferramenta | Finalidade | Justificação |
| :--- | :--- | :--- |
| **Git e GitHub** | Controlo de versões, ramos, Pull Requests, revisões de código e registo das sprints. | Obrigatório; garante histórico verificável, colaboração segura e rastreabilidade. |
| **GitHub Projects** | Quadro Kanban, vistas «Lista do produto» e «Sprint actual», e campo de iteração. | Obrigatório; integra-se nativamente com as issues e PRs do repositório. |
| **WhatsApp** | Comunicação rápida diária e envio de demonstrações/dúvidas ao coordenador de turno. | Permite coordenação ágil entre os membros e contacto directo com o coordenador de turno. |
| **Visual Studio Code** | Editor de código e escrita de ficheiros Markdown (incluindo o `processo.md` e os ficheiros das sprints). | Leve, multiplataforma e com integração nativa com Git. |
| **Ferramentas de IA (ChatGPT e Gemini)** | Apoio à explicação de conceitos, revisão de texto e sugestões de código. | Acelera a aprendizagem e o desenvolvimento, sempre sujeita a verificação nas fontes oficiais (ver secção «Regras de uso da IA»). |

---

## Regras de uso da IA

O grupo utiliza ferramentas de inteligência artificial apenas como **apoio** ao estudo, à revisão de texto e à programação, respeitando rigorosamente as seguintes regras de verificação:
1. **Confirmar nas fontes oficiais:** Toda a informação teórica ou técnica gerada pela IA (especialmente sobre Scrum, Kanban, Git ou acessibilidade) é validada nos guias oficiais (*Scrum Guide 2020*, *Kanban Guide*, *GitHub Docs*, *WCAG 2.2*) antes de ser usada.
2. **Registar o uso no relatório:** Sempre que a IA for utilizada, registamos no relatório a ferramenta, a finalidade e a parte do trabalho onde serviu de apoio.
3. **Domínio individual obrigatório:** Nenhum código ou texto sugerido pela IA é aceite sem que o autor do PR (e quem o revê) compreenda integralmente o que faz e seja capaz de o explicar sozinho na defesa.
4. **Processo humano e autêntico:** As issues, os ramos, os commits, as revisões de código e os registos das sprints são realizados pelos membros do grupo.

### Exercício de verificação da IA

- **Ferramenta utilizada:** ChatGPT (OpenAI)
- **Data da consulta:** 17/12/2026
- **Pergunta exacta feita:** «Quais são os papéis do Scrum e os seus eventos?»
- **Resumo da resposta obtida:** *O Scrum é um framework ágil que organiza o trabalho em equipa através de três papéis: Product Owner, Scrum Master e Developers. Possui cinco eventos principais: Sprint, Sprint Planning, Daily Scrum, Sprint Review e Sprint Retrospective, que permitem planear, acompanhar e avaliar o trabalho. O seu objectivo é melhorar a colaboração, a qualidade e a entrega de valor no desenvolvimento do produto.*
- **Análise crítica face ao *Scrum Guide 2020*:** Ao analisar a resposta da IA com o *Scrum Guide 2020*, verificou-se que existe uma pequena diferença na terminologia, pois a IA utilizou a palavra «papéis» em vez de «responsabilidades» (*accountabilities*), como aparece no Guia, na secção «Scrum Team». A IA utilizou correctamente o termo «Developers», em vez do antigo «Development Team». Também apresentou os cinco eventos do Scrum, incluindo a Sprint, não deixando nenhum de fora. No geral, a resposta está correcta, mas poderia ser mais precisa na utilização dos termos oficiais do *Scrum Guide 2020*.

*Fonte: Schwaber e Sutherland (2020), The Scrum Guide (scrumguides.org).*