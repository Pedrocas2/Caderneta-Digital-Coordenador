\# Modelo de Dados — Caderneta Digital do Coordenador de Turno



Este documento descreve as entidades principais e as relações do produto mínimo (MVP) da Caderneta Digital. Todos os dados utilizados em desenvolvimento, testes e demonstrações devem ser \*\*fictícios\*\*, em conformidade com a Lei n.º 22/11 (Protecção de Dados Pessoais).



\## Entidades e atributos



\* \*\*Utilizador (`utilizador`):\*\* pessoas com acesso ao sistema.

&#x20; \* `id` (chave primária), `nome`, `email` (único), `palavra\_passe\_hash` (nunca em texto simples), `perfil` (\*Administrador\*, \*Coordenador de Turno\* ou \*Direcção\*), `activo`.

\* \*\*Turma (`turma`):\*\* turmas geridas pela coordenação.

&#x20; \* `id` (chave primária), `designacao` (ex.: 10.ª A), `turno` (\*Manhã\*, \*Tarde\* ou \*Noite\*), `ano\_lectivo`.

\* \*\*Aluno (`aluno`):\*\* estudantes pertencentes a uma turma.

&#x20; \* `id` (chave primária), `nome\_completo` (fictício), `numero\_processo` (único), `turma\_id` (chave estrangeira → `turma`).

\* \*\*Ocorrência (`ocorrencia`):\*\* registo de um incidente disciplinar ou pedagógico.

&#x20; \* `id` (chave primária), `data\_hora`, `categoria`, `descricao`, `estado` (\*Aberta\*, \*Em acompanhamento\* ou \*Resolvida\*), `utilizador\_id` (chave estrangeira → `utilizador`, quem registou).

\* \*\*Ocorrência-Aluno (`ocorrencia\_aluno`):\*\* tabela associativa que liga ocorrências e alunos (permite vários alunos numa mesma ocorrência e várias ocorrências por aluno).

&#x20; \* `id` (chave primária), `ocorrencia\_id` (chave estrangeira → `ocorrencia`), `aluno\_id` (chave estrangeira → `aluno`), `observacao` (opcional, papel ou contexto do aluno na ocorrência).

\* \*\*Medida (`medida`):\*\* acção tomada em resposta a uma ocorrência.

&#x20; \* `id` (chave primária), `ocorrencia\_id` (chave estrangeira → `ocorrencia`), `aluno\_id` (chave estrangeira opcional → `aluno`, quando a medida se aplica a um envolvido específico), `utilizador\_id` (chave estrangeira → `utilizador`, quem aplicou), `tipo`, `descricao`, `data\_aplicacao`, `estado`.



\## Relações principais



\* \*\*Turma — Aluno (1:N):\*\* uma turma tem vários alunos; cada aluno pertence a uma única turma.

\* \*\*Utilizador — Ocorrência (1:N):\*\* um utilizador (coordenador/administrador) regista várias ocorrências; cada ocorrência é registada por um utilizador.

\* \*\*Ocorrência — Aluno (N:N, via `ocorrencia\_aluno`):\*\* uma ocorrência pode envolver vários alunos e um aluno pode estar associado a várias ocorrências.

\* \*\*Ocorrência — Medida (1:N):\*\* uma ocorrência pode gerar uma ou mais medidas; cada medida pertence a uma ocorrência.

\* \*\*Utilizador — Medida (1:N):\*\* um utilizador pode registar várias medidas; cada medida tem um utilizador responsável.



\## Diagrama Entidade-Relação



```mermaid

erDiagram

&#x20;   UTILIZADOR ||--o{ OCORRENCIA : regista

&#x20;   UTILIZADOR ||--o{ MEDIDA : aplica

&#x20;   TURMA ||--o{ ALUNO : agrupa

&#x20;   OCORRENCIA ||--|{ OCORRENCIA\_ALUNO : envolve

&#x20;   ALUNO ||--o{ OCORRENCIA\_ALUNO : participa

&#x20;   OCORRENCIA ||--o{ MEDIDA : gera

&#x20;   ALUNO o|--o{ MEDIDA : recebe



&#x20;   UTILIZADOR {

&#x20;       int id PK

&#x20;       string nome

&#x20;       string email UK

&#x20;       string palavra\_passe\_hash

&#x20;       string perfil

&#x20;       boolean activo

&#x20;   }

&#x20;   TURMA {

&#x20;       int id PK

&#x20;       string designacao

&#x20;       string turno

&#x20;       string ano\_lectivo

&#x20;   }

&#x20;   ALUNO {

&#x20;       int id PK

&#x20;       string nome\_completo

&#x20;       string numero\_processo UK

&#x20;       int turma\_id FK

&#x20;   }

&#x20;   OCORRENCIA {

&#x20;       int id PK

&#x20;       datetime data\_hora

&#x20;       string categoria

&#x20;       text descricao

&#x20;       string estado

&#x20;       int utilizador\_id FK

&#x20;   }

&#x20;   OCORRENCIA\_ALUNO {

&#x20;       int id PK

&#x20;       int ocorrencia\_id FK

&#x20;       int aluno\_id FK

&#x20;       string observacao

&#x20;   }

&#x20;   MEDIDA {

&#x20;       int id PK

&#x20;       int ocorrencia\_id FK

&#x20;       int aluno\_id FK

&#x20;       int utilizador\_id FK

&#x20;       string tipo

&#x20;       text descricao

&#x20;       date data\_aplicacao

&#x20;       string estado

&#x20;   }

