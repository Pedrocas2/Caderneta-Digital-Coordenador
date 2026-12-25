# Documento de Requisitos — Caderneta Digital do Coordenador de Turno

> **Versão:** Final consolidada — Sprint 5 (25 de Dezembro de 2026)  
> Preserva a especificação de base definida na Sprint 1 (`RF01`–`RF20`, `RNF01`–`RNF12`, `HU01`–`HU18`) e actualiza-a para reflectir o produto real entregue e os desvios/adiamentos documentados até ao fecho do projecto.

Este documento regista os actores e perfis de utilizador, a análise dos 15 pedidos do coordenador de turno (com propostas adicionais, exclusões justificadas e evolução até à entrega final), os requisitos funcionais (`RF01`–`RF20`), os requisitos não funcionais (`RNF01`–`RNF12`), a ordem da Lista do Produto e a rastreabilidade entre o plano inicial e o produto final da **Caderneta Digital do Coordenador de Turno**.

---

## 1. Actores e perfis de utilizador

### 1.1 Perfis com acesso ao sistema (autenticação por palavra-passe)

| Perfil na interface (enum interno BD) | O que pode ver e fazer | Justificação (cenários e pedidos do enunciado) |
| :--- | :--- | :--- |
| **Gestor Académico** (`ADMINISTRADOR`) | Acesso exclusivo a `/utilizadores`: gerir contas de utilizadores, redefinir palavras-passe, activar/desactivar contas e atribuir/alterar perfis. Não pode desactivar nem alterar o perfil da própria conta. Não acede a turmas, alunos, ocorrências, medidas nem relatórios. | Decorre do pedido 1 (*«Gerir utilizadores e permissões»*) e da exigência de segurança mínima com segregação estrita de acesso por perfil. *(Nota: na Sprint 5 o rótulo visível passou a «Gestor Académico», mantendo o enum `ADMINISTRADOR` na base de dados por estabilidade.)* |
| **Coordenador de Turno** (`COORDENADOR_DE_TURNO`) | Perfil operacional principal. Gerir **turmas** (`/turmas`, usando turnos, catálogo fixo de 6 cursos e classes validadas), **alunos** (`/alunos`), **ocorrências** (`/ocorrencias`, `/ocorrencias/nova`, `/ocorrencias/[id]`) com vários alunos associados e **medidas** (`/ocorrencias/[id]` e `/medidas`); consultar o **histórico individual** dos alunos (`/alunos/[id]`) e o **relatório de ocorrências por turma** (`/relatorios`). | Actua directamente nos cenários 1, 2 e 3 (registar a discussão no intervalo com três alunos, acompanhar a medida aplicada e consultar o resumo por turma pedido pela direcção). |
| **Direcção** (`DIRECCAO`) | Acesso exclusivamente de **consulta (só leitura)** a ocorrências (`/ocorrencias` e `/ocorrencias/[id]`), medidas (`/medidas`), alunos e histórico individual (`/alunos` e `/alunos/[id]`) e relatório de ocorrências por turma (`/relatorios`). Não cria, edita nem elimina registos e não acede a `/turmas` nem a `/utilizadores`. | Decorre do cenário 3 (*«No fim do trimestre, a direcção pede ao coordenador um resumo das ocorrências por turma»*) e garante supervisão sem risco de alteração indevida. |

### 1.2 Actores / entidades externas sem login directo na versão entregue

- **Aluno:** sujeito dos registos escolares e disciplinares; não necessita de conta própria na v1.
- **Encarregado de Educação:** contactado pelo coordenador para acompanhamento (cenário 2); permanece como evolução pós-MVP, sem login directo na v1.
- **Professor / Funcionário (Testemunha ou Interveniente):** referido no cenário 1 como quem presenciou a ocorrência; no MVP é registado no campo de descrição da ocorrência, sem necessidade de conta própria na v1.

---

## 2. Análise dos 15 pedidos do coordenador de turno

A tabela mantém a decisão inicial da Sprint 1 e assinala o **estado final real na entrega da Sprint 5**.

| N.º | Pedido original do coordenador | Decisão inicial | Estado final (Sprint 5) / Justificação |
| :---: | :--- | :--- | :--- |
| 1 | Gerir utilizadores e permissões | **Produto mínimo** | **Entregue.** Autenticação, sessão por cookie seguro e gestão de contas em `/utilizadores` (**Gestor Académico**). |
| 2 | Gerir turnos, cursos, classes e turmas | **Produto mínimo** | **Entregue com simplificação controlada.** Gestão completa de **turmas** (`/turmas`), com turnos fixos (*Manhã*, *Tarde*, *Noite*), catálogo fixo de **6 cursos** e classes validadas segundo a regra de Angola (Ensino Geral: 10.ª–12.ª; Técnico-Profissional: 10.ª–13.ª). Tabela dinâmica de `Curso` / ecrã `/cursos` **adiado**. |
| 3 | Registar e consultar alunos | **Produto mínimo** | **Entregue.** Gestão em `/alunos` com pesquisa, filtro por turma e desactivação lógica que preserva o histórico. |
| 4 | Registar e associar encarregados de educação | **Depois** | **Adiado (pós-MVP — 1.º na fila).** Fora do MVP; pré-requisito para contactos (pedido 11) e reuniões (pedido 12). |
| 5 | Registar ocorrências escolares | **Produto mínimo** | **Entregue.** Criação, listagem e alteração de estado em `/ocorrencias`, `/ocorrencias/nova` e `/ocorrencias/[id]`. |
| 6 | Associar vários alunos a uma ocorrência | **Produto mínimo** | **Entregue.** Associação N:N (incluindo alunos de turmas diferentes) com observação individual opcional por aluno. |
| 7 | Descrever detalhadamente os acontecimentos | **Produto mínimo** | **Entregue.** Título, 6 categorias fixas (incluindo *Pontualidade* e *Assiduidade*), data, hora (fuso `Africa/Luanda`), local e descrição detalhada. |
| 8 | Registar testemunhas e intervenientes | **Depois** | **Adiado (pós-MVP — 2.º na fila).** No MVP, testemunhas e intervenientes constam no texto da descrição da ocorrência. |
| 9 | Registar medidas e decisões | **Produto mínimo** | **Entregue.** Registo de medidas por aluno envolvido directamente em `/ocorrencias/[id]`. |
| 10 | Acompanhar o cumprimento das medidas | **Produto mínimo** | **Entregue.** Estados controlados (*Pendente*, *Em cumprimento*, *Cumprida*) com data de actualização e listagem global filtrável em `/medidas` (E09). |
| 11 | Registar contactos com encarregados | **Depois** | **Adiado (pós-MVP — 3.º na fila).** Depende do pedido 4 (encarregados). |
| 12 | Agendar reuniões | **Depois** | **Adiado (pós-MVP — 5.º na fila).** Depende da existência de encarregados e registos de contacto. |
| 13 | Enviar notificações e lembretes | **Depois** | **Adiado (pós-MVP — 6.º na fila).** Prevista como lembretes internos na aplicação após reuniões e prazos de medidas. |
| 14 | Consultar o histórico individual dos alunos | **Produto mínimo** | **Entregue.** Ficha individual cronológica em `/alunos/[id]`, exibindo ocorrências e apenas as medidas do próprio aluno. |
| 15 | Gerar relatórios e indicadores | **Depois** | **Entregue parcialmente (antecipado no MVP final).** Ecrã `/relatorios` implementado com resumo e totais de ocorrências por turma (Coordenador e Direcção em só leitura). Indicadores avançados ou exportação permanecem como evolução futura. |

### Propostas adicionais e rejeições justificadas

| ID | Item | Decisão | Estado final / Justificação |
| :---: | :--- | :--- | :--- |
| A1 | Registo de auditoria básico (autor e datas de criação e actualização em ocorrências e medidas) | **Acrescentar** | **Entregue.** Identificação de autoria e datas de criação/actualização (`Africa/Luanda`) nos registos de ocorrências e medidas. |
| A2 | Pesquisa e filtragem de alunos e ocorrências (e medidas por estado) | **Acrescentar** | **Entregue.** Pesquisa/filtros em `/alunos` (nome, processo, turma), `/ocorrencias` (datas, turma, aluno, categoria) e `/medidas` (estado), todos com «Limpar filtros». |
| R1 | Envio automático de notificações via SMS / WhatsApp pago por gateway externo na v1 | **Rejeitar** | **Mantido fora de âmbito.** Exigiria serviços pagos e credenciais externas; substituível por lembretes internos em etapa pós-MVP (pedido 13). |

---

## 3. Requisitos funcionais

*(Cada requisito indica o pedido/proposta de origem e o estado final real na entrega da Sprint 5.)*

### Módulo 1 — Autenticação, utilizadores e permissões
- **RF01 (MVP — Pedido 1 — Entregue):** O sistema autentica utilizadores por e-mail e palavra-passe, devolvendo mensagem genérica em credenciais inválidas ou conta inactiva (HTTP `401`), sem revelar se o e-mail existe.
- **RF02 (MVP — Pedido 1 — Entregue):** O sistema permite terminar sessão de forma segura, invalidando o cookie de sessão e redireccionando acessos protegidos para `/login`.
- **RF03 (MVP — Pedido 1 — Entregue):** O sistema restringe vistas e APIs conforme o perfil (**Gestor Académico**, **Coordenador de Turno** ou **Direcção**), validado no servidor.
- **RF04 (MVP — Pedido 1 — Entregue):** O sistema permite ao **Gestor Académico** criar, editar, redefinir palavra-passe e activar/desactivar contas em `/utilizadores`, impedindo e-mail duplicado e impedindo que o próprio utilizador desactive ou mude o seu perfil.

### Módulo 2 — Turnos, cursos, classes, turmas e alunos
- **RF05 (MVP — Pedido 2 — Entregue com simplificação):** O sistema permite ao Coordenador de Turno criar, consultar, editar e desactivar **turmas** (`/turmas`), utilizando turnos predefinidos (*Manhã*, *Tarde*, *Noite*), catálogo fixo de **6 cursos** e validação de classes segundo o sistema educativo de Angola (**Ensino Geral:** 10.ª–12.ª; **Técnico-Profissional:** 10.ª–13.ª), ano lectivo consecutivo (`AAAA/AAAA`) e bloqueio de desactivação quando existem alunos activos (HTTP `409`).
- **RF06 (MVP — Pedido 3 — Entregue):** O sistema permite ao Coordenador de Turno criar, consultar, editar e desactivar dados fictícios de alunos (`/alunos`), validando nome completo (mínimo 2 palavras sem números), número de processo único (`AAAA-NNNN`) e associação obrigatória a turma activa. A inactivação preserva o histórico disciplinar.
- **RF07 (MVP — Proposta A2 — Entregue):** O sistema permite pesquisar e filtrar alunos por nome, número de processo e turma, com botão «Limpar filtros».

### Módulo 3 — Ocorrências escolares
- **RF08 (MVP — Pedidos 5 e 7 — Entregue):** O sistema permite ao Coordenador de Turno registar ocorrências escolares (`/ocorrencias/nova`) com título, **6 categorias fixas** (incluindo *Pontualidade* e *Assiduidade*), data e hora (sem datas futuras no fuso `Africa/Luanda`), local e descrição detalhada, bem como actualizar o estado (*Aberta*, *Em acompanhamento*, *Resolvida*).
- **RF09 (MVP — Pedido 6 — Entregue):** O sistema permite associar um ou mais alunos activos (incluindo de turmas diferentes) à mesma ocorrência, com observação individual opcional por aluno.
- **RF10 (MVP — Proposta A2 — Entregue):** O sistema permite consultar e filtrar ocorrências (`/ocorrencias`) por intervalo de datas, turma, aluno envolvido e categoria, com modo só leitura para a Direcção.
- **RF11 (MVP — Proposta A1 — Entregue):** O sistema regista automaticamente a autoria e as datas/horas de criação e última actualização em ocorrências e medidas (apresentadas no fuso `Africa/Luanda`).

### Módulo 4 — Medidas e decisões aplicadas
- **RF12 (MVP — Pedido 9 — Entregue):** O sistema permite ao Coordenador de Turno registar medidas disciplinares no detalhe da ocorrência (`/ocorrencias/[id]`), associadas a um aluno envolvido, com tipo de medida do catálogo, descrição (5 a 1000 caracteres) e `dataAplicacao` igual ou posterior à data da ocorrência (sem data futura).
- **RF13 (MVP — Pedido 10 — Entregue):** O sistema disponibiliza o ecrã global `/medidas` (E09) com filtro por estado (*Todos*, *Pendente*, *Em cumprimento*, *Cumprida*) e actualização controlada de cumprimento (`RN27`: *Pendente* → *Em cumprimento* → *Cumprida*, ou directo para *Cumprida*, bloqueando *Cumprida* como estado final). Direcção consulta em só leitura.

### Módulo 5 — Histórico individual do aluno
- **RF14 (MVP — Pedido 14 — Entregue):** O sistema permite ao Coordenador de Turno e à Direcção (só leitura) consultar a ficha individual do aluno (`/alunos/[id]`), apresentando por ordem cronológica inversa (mais recente primeiro) as ocorrências em que esteve envolvido e apenas as medidas aplicadas a esse aluno.

### Funcionalidades pós-MVP e antecipações
- **RF15 (Pós-MVP — Pedido 4 — Adiado):** Registar encarregados de educação e associá-los a um ou mais alunos.
- **RF16 (Pós-MVP — Pedido 8 — Adiado):** Registar testemunhas e intervenientes estruturados em entidade própria (no MVP constam na descrição da ocorrência).
- **RF17 (Pós-MVP — Pedido 11 — Adiado):** Registar contactos realizados com encarregados de educação ligados a uma ocorrência ou medida.
- **RF18 (Originalmente Pós-MVP — Pedido 15 — Entregue em versão operacional):** Ecrã `/relatorios` implementado com resumo e totais de ocorrências por turma para Coordenador de Turno e Direcção (só leitura). Indicadores consolidados avançados e exportações permanecem como evolução futura.
- **RF19 (Pós-MVP — Pedido 12 — Adiado):** Agendar, consultar e actualizar reuniões de acompanhamento.
- **RF20 (Pós-MVP — Pedido 13 — Adiado):** Notificações e lembretes internos sobre reuniões agendadas e medidas pendentes ou próximas do prazo.

*Nota de conformidade: todos os dados utilizados em desenvolvimento, seed, testes, demonstrações e capturas de ecrã são exclusivamente fictícios, em cumprimento da **Lei n.º 22/11, de 17 de Junho** (Lei da Protecção de Dados Pessoais de Angola).*

---

## 4. Requisitos não funcionais

| ID | Categoria | Requisito | Critério de verificação / Estado na Sprint 5 |
| :--- | :--- | :--- | :--- |
| **RNF01** | Usabilidade (Nielsen) | **Visibilidade do estado do sistema:** retorno imediato após cada acção (guardar, editar, filtrar ou terminar sessão). | Banners de sucesso/erro, estados de carregamento, contadores e estados vazios distintos («sem registos» vs. «sem resultados para o filtro»). |
| **RNF02** | Usabilidade (Nielsen) | **Linguagem do domínio e consistência:** termos familiares ao contexto escolar angolano e padrões visuais consistentes. | Terminologia uniforme (*Gestor Académico*, *turma*, *aluno*, *ocorrência*, *medida*, *Só leitura*), design system partilhado e ausência de rótulos internos («Administrador») na UI. |
| **RNF03** | Usabilidade (Nielsen) | **Prevenção de erros:** confirmação antes de acções sensíveis e validação no cliente e no servidor. | Diálogos de confirmação para inactivar utilizador/turma/aluno ou mudar perfil; bloqueio de estados finais (`Cumprida`) e de turmas com alunos activos. |
| **RNF04** | Acessibilidade | **Contraste de cores:** contraste mínimo 4,5:1 (texto normal) e 3:1 (texto grande), sem depender só da cor. | Badges combinam sempre cor + texto. Na Sprint 5 (`F01` em `app/globals.css`), texto suave (`#55657a`) e cor de erro (`#b91c1c`) foram ajustados para cumprir WCAG AA. |
| **RNF05** | Acessibilidade | **Texto alternativo:** imagens informativas e botões só com ícone com descrição textual acessível. | Imagens de fundo tratadas como decorativas, ícones com `aria-hidden="true"` e botões só de ícone com `aria-label` descritivo (e texto `sr-only` em acções repetidas). |
| **RNF06** | Acessibilidade | **Utilização só por teclado:** navegação integral sem rato. | `Tab` / `Shift+Tab` / `Enter` / `Espaço`, foco visível, `Esc` nos modais (`<dialog>` nativo) e gaveta mobile, hierarquia de títulos corrigida em `/login` (`F02`). |
| **RNF07** | Acessibilidade | **Etiquetas nos campos:** todos os campos com `<label htmlFor>` visível e associado, sem depender de placeholder. | Garantido pelo componente reutilizável `Campo.tsx` e pelos formulários com `<textarea>`/`fieldset` dedicados. |
| **RNF08** | Acessibilidade | **Mensagens de erro orientadoras:** erro junto ao campo a explicar como corrigir, associado via ARIA. | Ligação por `aria-invalid` e `aria-describedby` corrigida na Sprint 5 (`F03` — sem IDs inexistentes no DOM em estado de erro). |
| **RNF09** | Acessibilidade | **Desenho responsivo:** adaptação de `360 px` (telemóvel) até computador, sem rolagem horizontal indevida. | Barra superior + gaveta lateral abaixo de `lg`, tabelas convertidas em cartões (ex.: `/medidas`) e modais em folha móvel. Validação final registada em `docs/testes.md`. |
| **RNF10** | Segurança | **Protecção de palavras-passe:** ocultadas ao digitar (com opção mostrar/ocultar) e guardadas exclusivamente com *hash* seguro. | `CampoPalavraPasse` na UI; nunca há palavras-passe em texto simples nem segredos `.env` no repositório. |
| **RNF11** | Segurança | **Controlo de acesso por perfil:** validado no servidor em todas as páginas e APIs. | Sessão verificada em cada rota (`getSessionVerificada` / `requireRole` / `lib/acesso.ts`); cookie `httpOnly`, `sameSite: "lax"` e `secure` em produção; respostas `401`/`403` consistentes. |
| **RNF12** | Privacidade e Dados | **Dados fictícios (Lei n.º 22/11):** apenas nomes, turmas, ocorrências, medidas e capturas fictícias. | Verificado no seed, nos testes e nas 9 capturas do manual em `docs/imagens/manual/`. |

---

## 5. Ordem da Lista do Produto e execução real por sprints

A ordem das 18 histórias (`#10` a `#27`) manteve a priorização definida pelo Product Owner (dependências técnicas, entrega prioritária do MVP e redução de risco), com os ajustes de execução registados abaixo:

### 5.1 Produto Mínimo (MVP) — Issues `#10` a `#21` e relatório operacional

1. **Sprint 1 (17–18/12):** Documentação inicial, requisitos, modelo de dados, casos de uso, histórias e backlog no GitHub Projects (`sprint-1`).
2. **Sprint 2 (19–20/12) — Módulo 1 (`#10` HU01, `#11` HU02, `#12` HU03):** Setup técnico, autenticação, RBAC e gestão de utilizadores (`sprint-2`).
3. **Sprint 3 (21–22/12) — Módulo 2 (`#13` HU04, `#14` HU05, `#15` HU06):** Estrutura escolar (turmas) e alunos (`sprint-3`).
4. **Sprint 4 (23–24/12) — Módulo 3 (`#16` HU07, `#17` HU08, `#18` HU09) e base de Medidas/Relatórios:** Ocorrências multi-aluno, APIs e secção de medidas no detalhe da ocorrência (`sprint-4`).
5. **Sprint 5 (25–26/12) — Conclusão dos Módulos 4 e 5 (`#19`–`#21`), qualidade e entrega (`sprint-5`):**
   - Ecrã global **E09 (`/medidas`)** (`#20`, PR #55) eliminando o erro 404;
   - Validações académicas (regra de Angola para 6 cursos e 6 categorias) e rótulo **Gestor Académico** (PR #52);
   - Documentação técnica no `README.md` (PR #53), plano e auditoria de testes em `docs/testes.md` (PR #54);
   - Correcções cirúrgicas de acessibilidade WCAG AA (`F01`–`F03`), consolidação de `docs/testes.md` (`CT01`–`CT22`) e **Manual do utilizador** com 9 capturas fictícias (`docs/a11y-e-manual-sprint5`).

### 5.2 Funcionalidades Pós-MVP — Issues `#22` a `#27`

| Issue | História | Estado na entrega final |
| :---: | :--- | :--- |
| `#22` | `HU13` — Encarregados de educação | **Adiada (pós-MVP)** — 1.ª prioridade futura |
| `#23` | `HU14` — Testemunhas e intervenientes estruturados | **Adiada (pós-MVP)** — 2.ª prioridade futura |
| `#24` | `HU15` — Contactos com encarregados | **Adiada (pós-MVP)** — 3.ª prioridade futura |
| `#25` | `HU16` — Relatórios e indicadores | **Entregue em versão operacional (`/relatorios`)**; indicadores avançados e exportação ficam para evolução futura |
| `#26` | `HU17` — Reuniões | **Adiada (pós-MVP)** — 5.ª prioridade futura |
| `#27` | `HU18` — Notificações e lembretes internos | **Adiada (pós-MVP)** — 6.ª prioridade futura |

---

## 6. Registo de desvios, pedidos adiados e dívida técnica (Sprint 1 → Sprint 5)

| Tema | Plano inicial (Sprint 1) | Estado real entregue (Sprint 5) | Motivo / Impacto |
| :--- | :--- | :--- | :--- |
| **Nome do perfil administrativo** | «Administrador» em docs e interface | **Gestor Académico** na UI; enum interno `ADMINISTRADOR` mantido na BD | Alinhamento semântico na interface sem risco de migração destrutiva do enum no fecho do projecto. |
| **Gestão de cursos / turnos / classes** | CRUD para as 4 entidades (`RF05`) | CRUD de **turmas** com catálogo fixo de **6 cursos**, 3 turnos e regra de classes de Angola | Cumpre o fluxo académico real com menor complexidade; tabela dinâmica `Curso` e ecrã `/cursos` **adiados**. |
| **Relatório por turma (`/relatorios`)** | Classificado como Pós-MVP (`RF18`) | **Entregue** para Coordenador e Direcção (só leitura) | Fecha directamente o cenário 3 (resumo por turma para a direcção). |
| **Migração `middleware` → `proxy` (Next.js 16)** | Não aplicável na análise inicial | Aviso de descontinuação mantido como **dívida técnica separada** | Evita refacções estruturais durante o congelamento de código da Sprint 5. |
| **Execução final de testes (`CT01`–`CT22`)** | Plano inicial `CT01`–`CT19` (Sprint 3) | Expandido em `docs/testes.md` até `CT22` e matriz `RNF04`–`RNF09` (com `F01`–`F03` corrigidas) | .