# Diagrama de Casos de Uso — Caderneta Digital do Coordenador de Turno

Este diagrama apresenta os actores com acesso ao sistema e os respectivos casos de uso, distinguindo o **Produto Mínimo (MVP)** das funcionalidades **Pós-MVP**.

```mermaid
flowchart LR
    Admin["Administrador"]
    Coord["Coordenador de Turno"]
    Dir["Direcção"]

    subgraph Sistema["Caderneta Digital do Coordenador de Turno"]
        subgraph MVP["Produto Mínimo (MVP)"]
            UC01(["UC01: Autenticar-se"])
            UC02(["UC02: Terminar sessão"])
            UC03(["UC03: Gerir utilizadores e perfis"])
            UC04(["UC04: Gerir turnos, cursos, classes e turmas"])
            UC05(["UC05: Registar e editar alunos"])
            UC06(["UC06: Pesquisar e filtrar alunos"])
            UC07(["UC07: Registar ocorrência escolar"])
            UC08(["UC08: Associar um ou mais alunos"])
            UC09(["UC09: Consultar e filtrar ocorrências"])
            UC10(["UC10: Registar medidas e decisões"])
            UC11(["UC11: Actualizar estado da medida"])
            UC12(["UC12: Consultar histórico individual do aluno"])
        end

        subgraph PosMVP["Pós-MVP (Depois)"]
            UC13(["UC13: Gerir encarregados de educação"])
            UC14(["UC14: Registar testemunhas e intervenientes"])
            UC15(["UC15: Registar contactos com encarregados"])
            UC16(["UC16: Gerar relatórios e indicadores"])
            UC17(["UC17: Agendar reuniões"])
            UC18(["UC18: Consultar notificações e lembretes"])
        end
    end

    Admin --> UC01
    Admin --> UC02
    Admin --> UC03

    Coord --> UC01
    Coord --> UC02
    Coord --> UC04
    Coord --> UC05
    Coord --> UC06
    Coord --> UC07
    Coord --> UC09
    Coord --> UC10
    Coord --> UC11
    Coord --> UC12
    Coord --> UC13
    Coord --> UC14
    Coord --> UC15
    Coord --> UC16
    Coord --> UC17
    Coord --> UC18

    Dir --> UC01
    Dir --> UC02
    Dir --> UC09
    Dir --> UC12
    Dir --> UC16

    UC07 -.->|"«include»"| UC08
    UC10 -.->|"«extend»"| UC07
    UC11 -.->|"«extend»"| UC10
```

## Notas sobre actores e relações

- **Actores externos sem login directo na v1:** *Aluno*, *Encarregado de Educação* e *Professor / Funcionário (Testemunha)* são registados no sistema pelo Coordenador de Turno e não possuem credenciais próprias.
- **Perfil Direcção:** actua em modo de **só leitura** nos casos de uso `UC09`, `UC12` e (no pós-MVP) `UC16`.
- **`«include»` (`UC07` → `UC08`):** toda a ocorrência registada tem obrigatoriamente pelo menos um aluno associado.
- **`«extend»` (`UC10` → `UC07` e `UC11` → `UC10`):** o registo de medidas disciplinares estende uma ocorrência quando há decisão a aplicar, e a actualização do estado de cumprimento estende uma medida já registada.