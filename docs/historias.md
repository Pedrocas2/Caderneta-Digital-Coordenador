# Histórias de Utilizador — Caderneta Digital do Coordenador de Turno

Este documento define as histórias de utilizador da **Caderneta Digital do Coordenador de Turno**, alinhadas com `docs/requisitos.md` (`RF01`–`RF20`). Todas as histórias possuem a etiqueta `historia` no GitHub; as histórias **HU01 a HU12** integram o **Produto Mínimo (MVP)** e recebem também a etiqueta `mvp`. As histórias **HU13 a HU18** pertencem ao âmbito **Pós-MVP** (sem sprint atribuída) e estão ordenadas por prioridade.

## Rastreabilidade com o GitHub Projects (sprints de 2 dias)

| Histórias | Issues | Módulo | Etiquetas | Sprint prevista (2026) |
| :--- | :--- | :--- | :--- | :--- |
| **HU01–HU03** | `#10`–`#12` | Módulo 1 — Autenticação, perfis e utilizadores | `historia`, `mvp` | Sprint 2 (19–20/12) |
| **HU04–HU06** | `#13`–`#15` | Módulo 2 — Estrutura escolar e alunos | `historia`, `mvp` | Sprint 3 (21–22/12) |
| **HU07–HU09** | `#16`–`#18` | Módulo 3 — Ocorrências escolares | `historia`, `mvp` | Sprint 4 (23–24/12) |
| **HU10–HU12** | `#19`–`#21` | Módulos 4 e 5 — Medidas e histórico individual | `historia`, `mvp` | Sprint 5 (25–26/12) |
| **HU13–HU18** | `#22`–`#27` | Funcionalidades Pós-MVP | `historia` | Lista do produto (sem sprint) |

---

## Produto Mínimo (MVP) — Etiquetas `historia` e `mvp`

### Módulo 1 — Autenticação, utilizadores e permissões

#### HU01 — Iniciar e terminar sessão (`#10` · `RF01`, `RF02`)
**Como** utilizador (Administrador, Coordenador de Turno ou Direcção), **quero** autenticar-me com e-mail/identificador e palavra-passe e poder terminar a sessão, **para** aceder com segurança às funcionalidades do sistema.

**Critérios de aceitação:**
- **Dado** que tenho uma conta activa e estou na página de login, **quando** introduzo credenciais válidas e submeto, **então** entro no sistema na vista correspondente ao meu perfil.
- **Dado** que introduzo um e-mail ou palavra-passe inválidos, **quando** submeto o formulário, **então** o acesso é recusado com uma mensagem clara que explica como corrigir (sem revelar se o e-mail existe).
- **Dado** que estou autenticado, **quando** selecciono «Terminar sessão», **então** a minha sessão é encerrada e sou redireccionado para a página de login sem poder voltar a páginas protegidas.

#### HU02 — Controlo de acesso por perfil (`#11` · `RF03`)
**Como** utilizador autenticado, **quero** visualizar e executar apenas as acções permitidas ao meu perfil, **para** proteger a integridade dos registos escolares e disciplinares.

**Critérios de aceitação:**
- **Dado** que iniciei sessão com o perfil **Direcção**, **quando** acedo a ocorrências ou históricos, **então** consigo apenas consultar os dados (sem botões nem permissão no servidor para criar, editar ou apagar).
- **Dado** que iniciei sessão com o perfil **Coordenador de Turno**, **quando** tento aceder à gestão de utilizadores e perfis, **então** o acesso é bloqueado.
- **Dado** que não estou autenticado, **quando** tento abrir directamente uma rota interna, **então** sou redireccionado para a página de login.

#### HU03 — Gerir contas de utilizadores e perfis (`#12` · `RF04`)
**Como** Administrador, **quero** criar, editar, activar/desactivar contas e atribuir perfis de acesso, **para** garantir que apenas pessoas autorizadas utilizam a aplicação.

**Critérios de aceitação:**
- **Dado** que estou autenticado como Administrador, **quando** crio um utilizador com nome, e-mail único, palavra-passe inicial e perfil válido, **então** a conta fica guardada e o utilizador consegue iniciar sessão.
- **Dado** que tento criar uma conta com um e-mail já registado, **quando** submeto o formulário, **então** o sistema impede a gravação e indica o erro no campo correspondente.
- **Dado** que desactivo uma conta existente, **quando** esse utilizador tenta iniciar sessão, **então** o acesso é recusado.

---

### Módulo 2 — Turnos, cursos, classes, turmas e alunos

#### HU04 — Gerir turnos, cursos, classes e turmas (`#13` · `RF05`)
**Como** Coordenador de Turno, **quero** registar, consultar, editar e desactivar turnos, cursos, classes e turmas, **para** manter a estrutura escolar organizada antes de associar alunos.

**Critérios de aceitação:**
- **Dado** que estou autenticado como Coordenador de Turno, **quando** crio uma turma associada a um turno, curso e classe válidos, **então** a turma surge na listagem e fica disponível para associar alunos.
- **Dado** que edito o nome ou turno de uma turma, **quando** guardo as alterações, **então** os dados actualizados aparecem na listagem e nos perfis dos alunos dessa turma.
- **Dado** que deixo campos obrigatórios em branco ao criar uma turma, **quando** submeto, **então** o sistema mostra mensagens de erro junto aos campos em falta e não grava.

#### HU05 — Registar e editar alunos com dados fictícios (`#14` · `RF06`)
**Como** Coordenador de Turno, **quero** registar, consultar e editar fichas de alunos associadas a uma turma, **para** manter um cadastro centralizado para ocorrências e histórico.

**Critérios de aceitação:**
- **Dado** que existe pelo menos uma turma activa, **quando** registo um aluno com nome fictício, número de processo único, turma e estado, **então** o aluno fica guardado e visível na listagem.
- **Dado** que tento registar dois alunos com o mesmo número de processo, **quando** submeto, **então** o sistema rejeita a duplicação com mensagem clara.
- **Dado** que edito a turma de um aluno existente, **quando** guardo, **então** a alteração reflecte-se na listagem sem perder as ocorrências antigas do aluno.

#### HU06 — Pesquisar e filtrar alunos (`#15` · `RF07`)
**Como** Coordenador de Turno, **quero** pesquisar e filtrar alunos por nome, número de processo ou turma, **para** localizar rapidamente um aluno sem percorrer toda a lista.

**Critérios de aceitação:**
- **Dado** que existem vários alunos registados, **quando** escrevo parte do nome ou o número de processo na pesquisa, **então** apenas os alunos correspondentes são apresentados.
- **Dado** que selecciono uma turma no filtro, **quando** aplico o filtro, **então** a lista mostra apenas os alunos dessa turma.
- **Dado** que não existem resultados para os critérios escolhidos, **quando** a pesquisa termina, **então** o sistema apresenta uma mensagem informativa e permite limpar os filtros.

---

### Módulo 3 — Ocorrências escolares

#### HU07 — Registar ocorrência escolar com descrição detalhada (`#16` · `RF08`, `RF11`)
**Como** Coordenador de Turno, **quero** registar uma ocorrência com título/tipo, data, hora, local e descrição detalhada, **para** documentar fielmente o incidente e saber quem o registou.

**Critérios de aceitação:**
- **Dado** que estou no formulário de nova ocorrência, **quando** preencho tipo, data, hora, local, descrição detalhada e selecciono pelo menos um aluno, **então** a ocorrência é guardada com o meu utilizador como autor e a data/hora de criação registada automaticamente.
- **Dado** que submeto uma ocorrência sem descrição ou sem data/local, **quando** confirmo, **então** o sistema assinala os campos obrigatórios em falta e impede a gravação.
- **Dado** que a ocorrência é editada posteriormente, **quando** guardo as alterações, **então** a data/hora da última actualização é actualizada automaticamente.

#### HU08 — Associar vários alunos a uma ocorrência (`#17` · `RF09`)
**Como** Coordenador de Turno, **quero** associar vários alunos (incluindo de turmas diferentes) à mesma ocorrência, **para** registar incidentes com múltiplos envolvidos sem duplicar o registo.

**Critérios de aceitação:**
- **Dado** que estou a registar ou editar uma ocorrência, **quando** selecciono três alunos de turmas distintas e guardo, **então** todos ficam associados ao mesmo registo de ocorrência.
- **Dado** que abro o detalhe dessa ocorrência, **quando** consulto a lista de envolvidos, **então** vejo o nome e a turma de cada aluno associado.
- **Dado** que tento guardar uma ocorrência sem nenhum aluno seleccionado, **quando** submeto, **então** o sistema informa que é necessário associar pelo menos um aluno.

#### HU09 — Consultar, pesquisar e filtrar ocorrências (`#18` · `RF10`)
**Como** Coordenador de Turno ou Direcção, **quero** consultar, pesquisar e filtrar ocorrências por data, turma, aluno ou tipo, **para** encontrar rapidamente incidentes anteriores.

**Critérios de aceitação:**
- **Dado** que existem ocorrências registadas, **quando** aplico filtros por intervalo de datas, turma, aluno ou tipo, **então** apenas as ocorrências correspondentes são listadas.
- **Dado** que sou um utilizador com perfil **Direcção**, **quando** abro uma ocorrência, **então** vejo todos os detalhes, os alunos envolvidos e o autor em modo só leitura.

---

### Módulo 4 — Medidas e decisões aplicadas

#### HU10 — Registar medidas e decisões aplicadas (`#19` · `RF12`, `RF11`)
**Como** Coordenador de Turno, **quero** registar uma ou mais medidas disciplinares ligadas a uma ocorrência e ao(s) aluno(s) correspondente(s), **para** formalizar a decisão tomada para cada envolvido.

**Critérios de aceitação:**
- **Dado** que existe uma ocorrência com alunos associados, **quando** adiciono uma medida indicando descrição, aluno alvo e data da decisão, **então** a medida fica associada à ocorrência e ao aluno, com autor e data/hora de criação automáticos.
- **Dado** que uma ocorrência envolve vários alunos, **quando** aplico medidas diferentes a alunos diferentes da mesma ocorrência, **então** cada aluno recebe apenas as suas respectivas medidas no histórico individual.

#### HU11 — Acompanhar e actualizar o estado das medidas (`#20` · `RF13`)
**Como** Coordenador de Turno, **quero** consultar e actualizar o estado de cumprimento de cada medida (*Pendente*, *Em cumprimento* ou *Cumprida*) e a respectiva data, **para** saber rapidamente se as decisões foram executadas.

**Critérios de aceitação:**
- **Dado** que existe uma medida no estado *Pendente*, **quando** altero o estado para *Em cumprimento* ou *Cumprida* e guardo, **então** o novo estado e a data de actualização ficam registados e visíveis.
- **Dado** que quero verificar medidas por concluir, **quando** filtro as medidas por estado *Pendente*, **então** vejo apenas as que ainda aguardam execução.

---

### Módulo 5 — Histórico individual do aluno

#### HU12 — Consultar histórico individual do aluno (`#21` · `RF14`)
**Como** Coordenador de Turno ou Direcção, **quero** consultar o histórico individual cronológico de um aluno, **para** acompanhar todas as ocorrências e medidas associadas ao longo do tempo.

**Critérios de aceitação:**
- **Dado** que abro a ficha de um aluno com ocorrências e medidas registadas, **quando** acedo ao separador/secção de histórico, **então** vejo todas as ocorrências em que participou e as respectivas medidas (com estado actual) ordenadas cronologicamente.
- **Dado** que um aluno ainda não tem ocorrências registadas, **quando** consulto o seu histórico, **então** é apresentada uma mensagem clara a indicar ausência de registos.
- **Dado** que estou autenticado como **Direcção**, **quando** acedo ao histórico de um aluno, **então** consigo consultar toda a informação sem opções de edição.

---

## Pós-MVP (Depois — etiqueta `historia`, sem sprint atribuída)

- **HU13 (`#22` · `RF15` — Pedido 4):** Como Coordenador de Turno, quero registar encarregados de educação e associá-los a um ou mais alunos, para manter os dados de contacto actualizados.
- **HU14 (`#23` · `RF16` — Pedido 8):** Como Coordenador de Turno, quero registar testemunhas e intervenientes estruturados numa ocorrência, para identificar formalmente quem presenciou o incidente.
- **HU15 (`#24` · `RF17` — Pedido 11):** Como Coordenador de Turno, quero registar contactos realizados com encarregados de educação, para comprovar o acompanhamento efectuado.
- **HU16 (`#25` · `RF18` — Pedido 15):** Como Direcção ou Coordenador de Turno, quero gerar relatórios e indicadores por turma e por período, para avaliar a evolução das ocorrências no trimestre.
- **HU17 (`#26` · `RF19` — Pedido 12):** Como Coordenador de Turno, quero agendar e acompanhar reuniões com encarregados, alunos ou equipa escolar, para organizar o seguimento dos casos.
- **HU18 (`#27` · `RF20` — Pedido 13):** Como Coordenador de Turno, quero visualizar notificações e lembretes internos sobre reuniões agendadas e medidas pendentes, para não falhar prazos de acompanhamento.