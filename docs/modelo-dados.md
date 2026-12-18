# Modelo de Dados — Caderneta Digital do Coordenador de Turno

Este documento descreve as entidades principais e as relações do Produto Mínimo (MVP) da **Caderneta Digital do Coordenador de Turno**, a implementar em **PostgreSQL** na Sprint 2. Todos os dados utilizados em desenvolvimento, testes e demonstrações são exclusivamente **fictícios**, em conformidade com a Lei n.º 22/11 (Lei da Protecção de Dados Pessoais).

---

## Entidades e atributos

- **Utilizador (`utilizador`):** pessoas com acesso autenticado ao sistema (`RF01`–`RF04`, `RNF10`, `RNF11`).
  - `id` (PK), `nome`, `email` (único), `palavra_passe_hash` (nunca em texto simples), `perfil` (*Administrador*, *Coordenador de Turno* ou *Direcção*), `activo`.
- **Turma (`turma`):** estrutura escolar gerida pela coordenação (`RF05`).
  - `id` (PK), `designacao` (ex.: `10.ª A`), `turno` (*Manhã*, *Tarde* ou *Noite*), `curso`, `classe`, `ano_lectivo`, `activa`.
- **Aluno (`aluno`):** estudantes pertencentes a uma turma (`RF06`, `RF07`).
  - `id` (PK), `nome_completo` (fictício), `numero_processo` (único), `turma_id` (FK → `turma`), `estado` (*Activo* ou *Inactivo*).
- **Ocorrência (`ocorrencia`):** registo de um incidente disciplinar ou pedagógico (`RF08`–`RF11`).
  - `id` (PK), `titulo`, `categoria`, `data_hora`, `local`, `descricao`, `estado` (*Aberta*, *Em acompanhamento* ou *Resolvida*), `utilizador_id` (FK → `utilizador`, autor do registo), `criado_em`, `actualizado_em`.
- **Ocorrência-Aluno (`ocorrencia_aluno`):** tabela associativa N:N que liga ocorrências e alunos, permitindo associar vários alunos (inclusive de turmas distintas) à mesma ocorrência (`RF09`).
  - `id` (PK), `ocorrencia_id` (FK → `ocorrencia`), `aluno_id` (FK → `aluno`), `observacao` (opcional, papel ou contexto do aluno na ocorrência).
- **Medida (`medida`):** medida ou decisão disciplinar aplicada em resposta a uma ocorrência (`RF11`–`RF13`).
  - `id` (PK), `ocorrencia_id` (FK → `ocorrencia`), `aluno_id` (FK opcional → `aluno`, quando a medida se aplica a um envolvido específico), `utilizador_id` (FK → `utilizador`, autor), `tipo`, `descricao`, `data_aplicacao`, `estado` (*Pendente*, *Em cumprimento* ou *Cumprida*), `criado_em`, `actualizado_em`.

---

## Relações principais

- **Turma — Aluno (1:N):** uma turma agrupa vários alunos; cada aluno pertence a uma única turma.
- **Utilizador — Ocorrência (1:N):** um utilizador (Coordenador de Turno) regista várias ocorrências; cada ocorrência tem um utilizador autor.
- **Ocorrência — Aluno (N:N, via `ocorrencia_aluno`):** uma ocorrência pode envolver vários alunos e um aluno pode participar em várias ocorrências.
- **Ocorrência — Medida (1:N):** uma ocorrência pode gerar uma ou mais medidas; cada medida pertence a uma ocorrência.
- **Aluno — Medida (0..1:N):** uma medida pode visar um aluno específico envolvido na ocorrência, alimentando o histórico individual (`RF14`).
- **Utilizador — Medida (1:N):** um utilizador pode registar várias medidas; cada medida regista o utilizador autor.

---

## Diagrama Entidade-Relação

```mermaid
erDiagram
    UTILIZADOR ||--o{ OCORRENCIA : regista
    UTILIZADOR ||--o{ MEDIDA : aplica
    TURMA ||--o{ ALUNO : agrupa
    OCORRENCIA ||--|{ OCORRENCIA_ALUNO : envolve
    ALUNO ||--o{ OCORRENCIA_ALUNO : participa
    OCORRENCIA ||--o{ MEDIDA : gera
    ALUNO o|--o{ MEDIDA : recebe

    UTILIZADOR {
        int id PK
        string nome
        string email UK
        string palavra_passe_hash
        string perfil
        boolean activo
    }
    TURMA {
        int id PK
        string designacao
        string turno
        string curso
        string classe
        string ano_lectivo
        boolean activa
    }
    ALUNO {
        int id PK
        string nome_completo
        string numero_processo UK
        int turma_id FK
        string estado
    }
    OCORRENCIA {
        int id PK
        string titulo
        string categoria
        datetime data_hora
        string local
        text descricao
        string estado
        int utilizador_id FK
        datetime criado_em
        datetime actualizado_em
    }
    OCORRENCIA_ALUNO {
        int id PK
        int ocorrencia_id FK
        int aluno_id FK
        string observacao
    }
    MEDIDA {
        int id PK
        int ocorrencia_id FK
        int aluno_id FK
        int utilizador_id FK
        string tipo
        text descricao
        date data_aplicacao
        string estado
        datetime criado_em
        datetime actualizado_em
    }