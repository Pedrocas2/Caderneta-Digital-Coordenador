# Dados Fictícios de Exemplo — Caderneta Digital do Coordenador de Turno

**Versão:** 1.1 · **Data:** 19/12/2026 · **Alinhado com:** `especificacao-ecras-e-sprints.md` (`RN18`, `RN25`, `D04`)

> **Aviso legal (Lei n.º 22/11):** todos os nomes, e-mails, números de processo, turmas, ocorrências e medidas abaixo são **exclusivamente fictícios** e destinam-se apenas ao povoamento inicial (*seed*), testes e demonstrações académicas (`RNF12`).

---

## 0. Listas de valores permitidos (o *seed* tem de as respeitar)

| Campo | Valores permitidos | Origem |
| :--- | :--- | :--- |
| `utilizador.perfil` | Administrador, Coordenador de Turno, Direcção | `RN07` |
| `turma.turno` | Manhã, Tarde, Noite | `RN11` |
| `aluno.estado` | Activo, Inactivo | `RN13` |
| `ocorrencia.categoria` | Indisciplina, Agressão, Falta de respeito, Outro | `RN18` |
| `ocorrencia.estado` | Aberta, Em acompanhamento, Resolvida | `RN19` |
| `medida.tipo` | Advertência, Suspensão, Outra | `RN25` |
| `medida.estado` | Pendente, Em cumprimento, Cumprida | `RN27` |

**Alterações em relação à versão 1.0:**
- Categoria da ocorrência: «Comportamento / Conflito entre alunos» passou a *Indisciplina*.
- Tipos de medida: «Advertência escrita» e «Advertência verbal» passaram a *Advertência*; «Tarefa de reflexão» passou a *Outra*. O pormenor ficou na descrição.
- Medida com `aluno_id` obrigatório (`RN24`): cada medida abaixo está ligada a um aluno envolvido na ocorrência.

---

## 1. Utilizadores (1 por perfil — para `prisma/seed.ts`)

*(Na base de dados, guardar apenas o hash `bcrypt` da palavra-passe, nunca em texto simples — `RNF10`. Todas as palavras-passe têm no mínimo 8 caracteres, com letras e números — `RN03`.)*

| Nome | E-mail | Palavra-passe (apenas para teste local) | Perfil | Activo |
| :--- | :--- | :--- | :--- | :---: |
| Helena Tavares | `admin@caderneta.test` | `Admin@2026` | Administrador | `true` |
| Mateus Bastos | `coordenador@caderneta.test` | `Coord@2026` | Coordenador de Turno | `true` |
| Graça Nogueira | `direccao@caderneta.test` | `Direccao@2026` | Direcção | `true` |
| Paulo Mendes | `inactivo@caderneta.test` | `Teste@2026` | Coordenador de Turno | `false` |

O utilizador `inactivo@caderneta.test` serve para testar que uma conta inactiva não inicia sessão (`RN02`).

---

## 2. Turmas (estrutura escolar fictícia)

| ID sugerido | Designação | Turno | Curso | Classe | Ano Lectivo | Activa |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: |
| 1 | `10.ª A` | Manhã | Informática de Gestão | 10.ª Classe | 2026/2027 | `true` |
| 2 | `11.ª B` | Manhã | Electrónica e Telecomunicações | 11.ª Classe | 2026/2027 | `true` |
| 3 | `12.ª C` | Tarde | Contabilidade e Gestão | 12.ª Classe | 2026/2027 | `true` |

---

## 3. Alunos fictícios

| ID sugerido | Nome completo (fictício) | N.º de Processo | Turma | Estado |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Bruno Kalunga | `2026-0101` | `10.ª A` (Manhã) | Activo |
| 2 | Cátia Domingos | `2026-0102` | `10.ª A` (Manhã) | Activo |
| 3 | Edson Chissupa | `2026-0201` | `11.ª B` (Manhã) | Activo |
| 4 | Filipa Sebastião | `2026-0202` | `11.ª B` (Manhã) | Activo |
| 5 | Gelson Kiala | `2026-0301` | `12.ª C` (Tarde) | Activo |
| 6 | Inês Lourenço | `2026-0302` | `12.ª C` (Tarde) | Activo |

Cátia Domingos, Filipa Sebastião e Inês Lourenço não têm ocorrências: servem para testar o estado vazio do histórico (`RN30`).

---

## 4. Ocorrência escolar de exemplo (3 alunos de turmas diferentes — Cenário 1)

- **Título:** Discussão no pátio durante o intervalo da manhã
- **Categoria:** Indisciplina
- **Data e hora:** `2026-11-12 10:15`
- **Local:** Pátio central junto à cantina
- **Descrição:** Durante o intervalo das 10h00, ocorreu uma discussão verbal acesa entre três alunos de turmas distintas após desentendimento na fila da cantina. O episódio foi presenciado pelo funcionário de vigilância (Sr. Afonso, mencionado na descrição no MVP) e pela professora de turno, que encaminharam os alunos à coordenação.
- **Estado:** Em acompanhamento
- **Autor (`utilizador_id`):** Mateus Bastos (`coordenador@caderneta.test`)

### Alunos associados (`ocorrencia_aluno` — relação N:N)

| Aluno | Turma | Observação |
| :--- | :--- | :--- |
| Bruno Kalunga (`2026-0101`) | `10.ª A` | Iniciou a troca de palavras na fila. |
| Edson Chissupa (`2026-0201`) | `11.ª B` | Respondeu de forma exaltada durante a discussão. |
| Gelson Kiala (`2026-0301`) | `12.ª C` | Interveio no conflito e recusou afastar-se inicialmente. |

---

## 5. Medidas de exemplo (associadas à ocorrência acima)

Cada medida tem `aluno_id` obrigatório, e o aluno é um dos associados à ocorrência (`RN24`).

| Aluno | Tipo | Descrição | Data de aplicação | Estado | Autor |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Bruno Kalunga (`2026-0101`) | Advertência | Advertência escrita registada na caderneta e pedido de conversa com o encarregado de educação. | `2026-11-12` | Em cumprimento | Mateus Bastos |
| Edson Chissupa (`2026-0201`) | Advertência | Advertência verbal: chamada de atenção formal na sala da coordenação, com compromisso de comportamento. | `2026-11-12` | Cumprida | Mateus Bastos |
| Gelson Kiala (`2026-0301`) | Outra | Tarefa de reflexão: redacção de texto sobre convivência escolar, a entregar em 48 horas. | `2026-11-12` | Pendente | Mateus Bastos |

**Notas:**
- «Encarregado de educação» aparece apenas como texto livre na descrição. Não existe ecrã nem campo próprio, porque a gestão de encarregados é Pós-MVP (`HU13`).
- Os três estados cobrem as três opções de `RN27`: Pendente, Em cumprimento e Cumprida. Servem para testar o filtro por estado em `/medidas` e as transições permitidas.
- O histórico do Bruno deve mostrar só a sua medida, nunca as do Edson e do Gelson (`RN29`).

---

## 6. Checklist rápida para o *seed*

- [ ] Todas as categorias, tipos e estados estão nas listas da secção 0.
- [ ] Nenhuma palavra-passe fica em texto simples na base de dados.
- [ ] Cada medida tem `aluno_id` e `ocorrencia_id` preenchidos.
- [ ] Os 3 alunos da ocorrência pertencem a turmas diferentes.
- [ ] Nenhum nome, e-mail ou número é real.