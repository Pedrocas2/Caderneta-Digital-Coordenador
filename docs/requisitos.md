# Documento de Requisitos — Caderneta Digital do Coordenador de Turno

Este documento regista os actores e perfis de utilizador, a análise priorizada dos 15 pedidos do coordenador de turno (com propostas adicionais e exclusões justificadas) e os requisitos funcionais da **Caderneta Digital do Coordenador de Turno**.

*(A secção «Requisitos não funcionais» e a secção «Justificação da ordem da Lista do Produto» serão acrescentadas nos Pull Requests seguintes da Sprint 1.)*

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
```[cite: 5, 6, 8, 17]

