# Documento de Requisitos — Caderneta Digital do Coordenador de Turno

Este documento regista os actores e perfis de utilizador, a análise priorizada dos 15 pedidos do coordenador de turno (com propostas adicionais e exclusões justificadas), os requisitos funcionais (`RF01`–`RF20`), os requisitos não funcionais (`RNF01`–`RNF12`) e a justificação da ordem da Lista do Produto da **Caderneta Digital do Coordenador de Turno**.

---

## 1. Actores e perfis de utilizador

### 1.1 Perfis com acesso ao sistema (autenticação por palavra-passe)

| Perfil | O que pode ver e fazer | Justificação (cenários e pedidos do enunciado) |
| :--- | :--- | :--- |
| **Administrador** | Gerir contas de utilizadores, redefinir acessos, atribuir/alterar perfis e permissões; consultar registos básicos de configuração. Não altera registos disciplinares sem permissão específica. | Decorre do pedido 1 (*«Gerir utilizadores e permissões»*) e da exigência de segurança mínima com acesso diferenciado por perfil. |
| **Coordenador de Turno** | Perfil operacional principal. Gerir turnos, cursos, classes, turmas e alunos; registar ocorrências escolares com descrição detalhada e vários alunos associados; registar e acompanhar medidas aplicadas; consultar o histórico individual dos alunos. *(Pós-MVP: gerir encarregados, testemunhas/intervenientes estruturados, contactos, reuniões, notificações e emitir relatórios.)* | Actua directamente nos cenários 1 e 2 (registar a discussão no intervalo com três alunos, acompanhar a medida aplicada e preparar dados para responder à direcção). |
| **Direcção** | Acesso de consulta/acompanhamento. Consultar o histórico dos alunos, ocorrências e estado das medidas em modo só leitura (sem criar ou apagar ocorrências). *(Pós-MVP: gerar e consultar relatórios e indicadores consolidados por turma.)* | Decorre do cenário 3 (*«No fim do trimestre, a direcção pede ao coordenador um resumo das ocorrências por turma»*) e garante supervisão sem risco de alteração indevida dos registos. |

### 1.2 Actores / entidades externas sem login directo na versão inicial

- **Aluno:** sujeito dos registos escolares e disciplinares; não necessita de conta própria na versão inicial.
- **Encarregado de Educação:** contactado pelo coordenador para acompanhamento (cenário 2); gerido como registo associado ao aluno na etapa pós-MVP, sem login directo na v1.
- **Professor / Funcionário (Testemunha ou Interveniente):** referido no cenário 1 como quem presenciou a ocorrência; registado pelo coordenador sem necessidade de acesso próprio ao sistema na v1.

---

## 2. Análise dos 15 pedidos do coordenador de turno

A classificação distingue o que integra o **Produto mínimo** (os 5 módulos obrigatórios exigidos no enunciado), o que fica em **Depois** (ordenado por prioridade de valor e dependências técnicas), o que propomos **Acrescentar** e o que propomos **Rejeitar** para a v1.

| N.º | Pedido original do coordenador | Decisão | Ordem pós-MVP / Justificação |
| :---: | :--- | :--- | :--- |
| 1 | Gerir utilizadores e permissões | **Produto mínimo** | Módulo 1 obrigatório (autenticação por palavra-passe e acesso por perfil). Garante segurança mínima desde o arranque. |
| 2 | Gerir turnos, cursos, classes e turmas | **Produto mínimo** | Módulo 2 obrigatório. Estrutura indispensável para organizar alunos e permitir futuros resumos por turma (cenário 3). |
| 3 | Registar e consultar alunos | **Produto mínimo** | Módulo 2 obrigatório. Entidade central do sistema, necessária para ocorrências, medidas e histórico individual. |
| 4 | Registar e associar encarregados de educação | **Depois** | **1.º na fila pós-MVP.** O enunciado coloca explicitamente os encarregados fora do produto mínimo; é a base necessária para registar contactos (pedido 11) e responder ao cenário 2. |
| 5 | Registar ocorrências escolares | **Produto mínimo** | Módulo 3 obrigatório. Actividade central da caderneta do coordenador de turno (cenário 1). |
| 6 | Associar vários alunos a uma ocorrência | **Produto mínimo** | Módulo 3 obrigatório. Exigido expressamente no produto mínimo e no cenário 1 (discussão envolvendo três alunos de turmas diferentes). |
| 7 | Descrever detalhadamente os acontecimentos | **Produto mínimo** | Parte integrante do Módulo 3. Sem relato detalhado (data, hora, local, descrição), o registo não cumpre o cenário 1 (*«registar o que aconteceu»*). |
| 8 | Registar testemunhas e intervenientes | **Depois** | **2.º na fila pós-MVP.** Permite estruturar professores e funcionários testemunhas (cenário 1) em entidade própria; no MVP, menções breves podem constar na descrição da ocorrência. |
| 9 | Registar medidas e decisões | **Produto mínimo** | Módulo 4 obrigatório. Regista a decisão tomada para cada aluno envolvido numa ocorrência. |
| 10 | Acompanhar o cumprimento das medidas | **Produto mínimo** | Incluído em versão básica no Módulo 4 (estado *Pendente / Em cumprimento / Cumprida* e data de actualização), respondendo directamente ao cenário 2 sem complexidade extra. |
| 11 | Registar contactos com encarregados | **Depois** | **3.º na fila pós-MVP.** Depende do pedido 4 (encarregados); completa a resposta ao cenário 2 (*«se o encarregado já foi contactado»*). |
| 12 | Agendar reuniões | **Depois** | **5.º na fila pós-MVP.** Útil após existirem encarregados e registos de contacto; não bloqueia o fluxo principal de ocorrências e medidas. |
| 13 | Enviar notificações e lembretes | **Depois** | **6.º na fila pós-MVP (lembretes internos na aplicação).** Depende de reuniões e acompanhamento de medidas estarem implementados para gerar alertas relevantes. |
| 14 | Consultar o histórico individual dos alunos | **Produto mínimo** | Módulo 5 obrigatório. Consolida ocorrências e medidas de um aluno para consulta rápida e acompanhamento contínuo. |
| 15 | Gerar relatórios e indicadores | **Depois** | **4.º na fila pós-MVP.** Responde ao cenário 3 (resumo trimestral por turma para a direcção); requer base prévia de turmas, alunos, ocorrências e medidas. |

### Propostas adicionais e rejeições justificadas

| ID | Item | Decisão | Justificação |
| :---: | :--- | :--- | :--- |
| A1 | Registo de auditoria básico (autor e data/hora de criação e alteração em ocorrências e medidas) | **Acrescentar** | Aumenta a fiabilidade e transparência em processos disciplinares, identificando quem registou ou alterou cada decisão. |
| A2 | Pesquisa e filtragem de alunos e ocorrências (por nome, número, turma, data ou estado da medida) | **Acrescentar** | Essencial para a usabilidade da aplicação (heurísticas de Nielsen) quando o volume de registos aumenta ao longo do trimestre. |
| R1 | Envio automático de notificações via SMS / WhatsApp pago por gateway externo na v1 | **Rejeitar** | Exige integração paga com serviços externos e credenciais de produção fora do âmbito académico da v1; substitui-se por lembretes internos na aplicação (pedido 13, em *Depois*). |

---

## 3. Requisitos funcionais

*(Cada requisito indica o pedido ou proposta de origem e se integra o **MVP** ou uma fase **Pós-MVP**.)*

### Módulo 1 — Autenticação, utilizadores e permissões
- **RF01 (MVP — Pedido 1):** O sistema deve permitir que os utilizadores se autentiquem com identificador/e-mail e palavra-passe.
- **RF02 (MVP — Pedido 1):** O sistema deve permitir terminar sessão de forma segura.
- **RF03 (MVP — Pedido 1):** O sistema deve restringir as funcionalidades e vistas disponíveis de acordo com o perfil do utilizador (Administrador, Coordenador de Turno ou Direcção).
- **RF04 (MVP — Pedido 1):** O sistema deve permitir ao Administrador criar, editar, activar/desactivar contas de utilizador e atribuir perfis de acesso.

### Módulo 2 — Turnos, cursos, classes, turmas e alunos
- **RF05 (MVP — Pedido 2):** O sistema deve permitir ao Coordenador de Turno registar, consultar, editar e desactivar turnos, cursos, classes e turmas.
- **RF06 (MVP — Pedido 3):** O sistema deve permitir ao Coordenador de Turno registar, consultar e editar dados fictícios de alunos (nome, número de processo, turma e estado).
- **RF07 (MVP — Proposta A2):** O sistema deve permitir pesquisar e filtrar alunos por nome, número de processo ou turma.

### Módulo 3 — Ocorrências escolares
- **RF08 (MVP — Pedidos 5 e 7):** O sistema deve permitir ao Coordenador de Turno registar uma ocorrência escolar com título/tipo, data, hora, local e descrição detalhada do acontecimento.
- **RF09 (MVP — Pedido 6):** O sistema deve permitir associar um ou mais alunos (incluindo de turmas diferentes) à mesma ocorrência escolar.
- **RF10 (MVP — Proposta A2):** O sistema deve permitir consultar, pesquisar e filtrar ocorrências por data, turma, aluno envolvido ou tipo.
- **RF11 (MVP — Proposta A1):** O sistema deve registar automaticamente o utilizador autor e a data/hora de criação e última actualização em cada ocorrência e medida.

### Módulo 4 — Medidas e decisões aplicadas
- **RF12 (MVP — Pedido 9):** O sistema deve permitir ao Coordenador de Turno registar uma ou mais medidas/decisões disciplinares associadas a uma ocorrência e ao(s) aluno(s) correspondente(s).
- **RF13 (MVP — Pedido 10):** O sistema deve permitir actualizar e consultar o estado de cumprimento de cada medida (*Pendente*, *Em cumprimento* ou *Cumprida*) e a respectiva data.

### Módulo 5 — Histórico individual do aluno
- **RF14 (MVP — Pedido 14):** O sistema deve permitir ao Coordenador de Turno e à Direcção (só leitura) consultar o histórico individual completo de um aluno, apresentando por ordem cronológica as ocorrências em que esteve envolvido e as medidas aplicadas com o seu estado.

### Funcionalidades pós-MVP (por ordem de prioridade)
- **RF15 (Pós-MVP — Pedido 4):** O sistema deve permitir registar encarregados de educação e associá-los a um ou mais alunos.
- **RF16 (Pós-MVP — Pedido 8):** O sistema deve permitir registar testemunhas e intervenientes estruturados (professores, funcionários ou outros) associados a uma ocorrência.
- **RF17 (Pós-MVP — Pedido 11):** O sistema deve permitir registar contactos realizados com encarregados de educação (data, meio, resumo e resultado), ligados a uma ocorrência ou medida.
- **RF18 (Pós-MVP — Pedido 15):** O sistema deve permitir gerar relatórios e indicadores de ocorrências e medidas por turma e por período (ex.: trimestre), acessíveis à Direcção e ao Coordenador de Turno.
- **RF19 (Pós-MVP — Pedido 12):** O sistema deve permitir agendar, consultar e actualizar o estado de reuniões de acompanhamento com encarregados, alunos ou equipa escolar.
- **RF20 (Pós-MVP — Pedido 13):** O sistema deve apresentar notificações e lembretes internos sobre reuniões agendadas e medidas pendentes ou próximas do prazo.

*Nota de conformidade: todos os dados utilizados para demonstração, testes e povoamento inicial são exclusivamente fictícios, em cumprimento da Lei n.º 22/11, de 17 de Junho (Lei da Protecção de Dados Pessoais).*

---

## 4. Requisitos não funcionais

Os requisitos abaixo definem critérios de qualidade, acessibilidade, segurança e protecção de dados para a Caderneta Digital do Coordenador de Turno (produto mínimo e evoluções futuras).

| ID | Categoria | Requisito | Critério de verificação |
| :--- | :--- | :--- | :--- |
| **RNF01** | Usabilidade (Nielsen) | **Visibilidade do estado do sistema:** o sistema deve dar retorno imediato após cada acção do utilizador (guardar, editar, eliminar ou pesquisar). | Exibição de mensagens claras de sucesso/erro e indicação visual de processamento durante o envio de formulários. |
| **RNF02** | Usabilidade (Nielsen) | **Linguagem do domínio e consistência:** a interface deve usar termos familiares ao contexto escolar (turma, aluno, ocorrência, medida, turno) e manter padrões visuais e menus consistentes em todas as páginas. | Ausência de jargão técnico nas telas do utilizador final e reutilização dos mesmos rótulos e acções em todos os módulos. |
| **RNF03** | Usabilidade (Nielsen) | **Prevenção de erros:** acções destrutivas ou sensíveis (como eliminar um registo ou alterar permissões) devem pedir confirmação antes de serem executadas, e os formulários devem validar campos obrigatórios antes do envio. | Diálogo de confirmação apresentado antes da eliminação e bloqueio de submissão quando faltam campos obrigatórios. |
| **RNF04** | Acessibilidade | **Contraste de cores:** o texto e os botões devem ter contraste suficiente em relação ao fundo, e o estado de um elemento (erro, alerta, concluído) não deve depender apenas da cor. | Razão de contraste mínima de 4,5:1 para texto normal (3:1 para texto grande) e uso conjunto de texto ou ícone com a cor. |
| **RNF05** | Acessibilidade | **Texto alternativo:** imagens informativas, logótipos e botões compostos apenas por ícones devem incluir descrição textual alternativa. | Presença do atributo `alt` adequado nas imagens e rótulos acessíveis (`aria-label` ou texto visível) nos botões de ícone. |
| **RNF06** | Acessibilidade | **Utilização só por teclado:** todas as funcionalidades essenciais (iniciar sessão, navegar nos menus, preencher formulários e accionar botões) devem funcionar sem rato. | Navegação lógica através de `Tab` / `Shift+Tab`, activação com `Enter` ou `Espaço`, fecho de janelas com `Esc` e indicação visual de foco sempre visível. |
| **RNF07** | Acessibilidade | **Etiquetas nos campos:** todos os campos de formulário devem ter uma etiqueta (`<label>`) visível e associada ao respectivo campo, sem depender apenas de texto de exemplo (*placeholder*). | Cada `input`, `select` e `textarea` está correctamente ligado à sua etiqueta e continua identificável mesmo após preenchido. |
| **RNF08** | Acessibilidade | **Mensagens de erro que explicam como corrigir:** quando ocorrer um erro de preenchimento ou submissão, a mensagem deve identificar o campo em causa, explicar o problema e indicar como resolver. | Nenhum aviso genérico (ex.: «Erro inválido»); cada mensagem orienta claramente a acção correctiva (ex.: «A palavra-passe tem de ter pelo menos 8 caracteres»). |
| **RNF09** | Acessibilidade | **Desenho responsivo:** a interface deve adaptar-se correctamente a ecrãs de computador e de telemóvel, sem texto cortado nem sobreposição de elementos. | Layout funcional e legível desde 360 px de largura (telemóvel) até ecrãs de secretária, sem rolagem horizontal desnecessária. |
| **RNF10** | Segurança | **Protecção de palavras-passe:** as palavras-passe devem ser ocultadas ao digitar e armazenadas exclusivamente com algoritmo de *hash* seguro (ex.: bcrypt ou Argon2), nunca em texto simples no código ou na base de dados. | Campos do tipo `password` na interface e verificação na base de dados de que nenhuma palavra-passe real fica legível. |
| **RNF11** | Segurança | **Controlo de acesso por perfil:** cada utilizador autenticado só pode ver e executar as acções permitidas ao seu perfil (Administrador, Coordenador de Turno e Direcção), validado no servidor em cada pedido. | Tentativa de aceder a uma rota ou operação sem sessão iniciada ou sem permissão devolve bloqueio/redireccionamento e não expõe dados. |
| **RNF12** | Privacidade e Dados | **Dados fictícios (Lei n.º 22/11):** durante todo o desenvolvimento, testes, demonstrações e capturas de ecrã do relatório devem ser utilizados apenas nomes, turmas, ocorrências e contactos fictícios, em conformidade com a Lei n.º 22/11 (Lei da Protecção de Dados Pessoais de Angola). | Revisão do repositório e da base de dados de teste confirmando ausência de dados pessoais reais de alunos ou funcionários. |

---

## 5. Justificação da ordem da Lista do Produto

A ordem das 18 histórias na vista **«Lista do produto»** (`#10` a `#27`) foi validada pelo Product Owner seguindo três critérios combinados: **dependências técnicas entre módulos**, **entrega prioritária dos 5 módulos obrigatórios do Produto Mínimo (MVP)** e **redução de risco** em sprints de 2 dias reais.

### 5.1 Produto Mínimo (MVP) — Issues `#10` a `#21` (etiqueta `mvp`)

1. **Sprint 2 (19–20/12) — Módulo 1: Autenticação, perfis e utilizadores (`#10` HU01, `#11` HU02, `#12` HU03):** vem em primeiro lugar porque protege todas as rotas seguintes desde o arranque e estabelece o controlo de acesso por perfil (`Administrador`, `Coordenador de Turno` e `Direcção`) e a autoria automática dos registos (`RF01`–`RF04`, `RNF11`).
2. **Sprint 3 (21–22/12) — Módulo 2: Estrutura escolar e alunos (`#13` HU04, `#14` HU05, `#15` HU06):** depende da autenticação já funcional e é pré-requisito directo das ocorrências — não é possível registar incidentes nem histórico sem turnos, cursos, classes, turmas e fichas de alunos (com dados fictícios, Lei n.º 22/11).
3. **Sprint 4 (23–24/12) — Módulo 3: Ocorrências escolares (`#16` HU07, `#17` HU08, `#18` HU09):** constitui o núcleo operacional da Caderneta Digital, suportando a associação N:N de vários alunos à mesma ocorrência (inclusive de turmas distintas) e a pesquisa/filtragem rápida pelo Coordenador e pela Direcção.
4. **Sprint 5 (25–26/12) — Módulo 4: Medidas disciplinares e Módulo 5: Histórico individual (`#19` HU10, `#20` HU11, `#21` HU12):** fecha o ciclo completo de acompanhamento disciplinar. As medidas dependem das ocorrências já existentes (`#16`–`#17`), e o histórico individual cronológico do aluno (`#21`) consolida todos os módulos anteriores (ficha do aluno, ocorrências e medidas com estado actualizado).

### 5.2 Funcionalidades Pós-MVP — Issues `#22` a `#27` (sem sprint atribuída)

As histórias pós-MVP permanecem ordenadas abaixo do MVP (apenas com a etiqueta `historia`, sem etiqueta `mvp`) e só entram em sprint se houver capacidade após a conclusão dos 5 módulos obrigatórios:

1. **`#22` (HU13 — Encarregados de educação):** primeira prioridade pós-MVP por ser pré-requisito para o registo de contactos e reuniões.
2. **`#23` (HU14 — Testemunhas e intervenientes):** enriquece formal e operacionalmente o registo de ocorrências sem depender de novos fluxos de comunicação.
3. **`#24` (HU15 — Contactos com encarregados):** depende de `#22` e acrescenta rastreabilidade directa ao acompanhamento familiar.
4. **`#25` (HU16 — Relatórios e indicadores):** entrega valor directo à Direcção sobre os dados já consolidados nos módulos 2 a 4.
5. **`#26` (HU17 — Reuniões):** depende dos encarregados (`#22`) e complementa os contactos com agendamento formal.
6. **`#27` (HU18 — Notificações e lembretes internos):** fica por último por depender das datas de reuniões (`#26`) e dos estados de medidas (`#20`), acrescentando automação sobre processos já estáveis.

*Nota de planeamento Scrum:* a atribuição das Sprints 2 a 5 no campo de iteração do GitHub Projects representa uma previsão inicial equilibrada (3 histórias por sprint) e será confirmada ou ajustada no Planeamento de cada sprint de acordo com o débito real da equipa.