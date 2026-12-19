# Sprint 2 — Planeamento

## 1. Identificação

- **Projecto:** Caderneta Digital do Coordenador de Turno
- **Sprint:** 2
- **Período:** 19 a 20 de Dezembro de 2026
- **Scrum Master:** Enzo Adriano

## 2. Objectivo da Sprint

Colocar a aplicação Next.js com PostgreSQL (Prisma) a funcionar localmente, utilizando dados fictícios para testes, e concluir o Módulo 1 — Autenticação e Gestão de Utilizadores.

A Sprint pretende implementar:
- Autenticação com palavras-passe protegidas por hash bcrypt.
- Controlo de acesso baseado nos perfis dos utilizadores.
- Gestão de contas de utilizadores e respectivos perfis.
- Preparação dos protótipos de baixa/média fidelidade dos cinco módulos, para computador e telemóvel.
- Documentação dos casos de teste da Sprint.

## 3. Histórias de Utilizador

| Issue | História | Responsável |
|---|---|---|
| #10 | HU01 — Iniciar e terminar sessão | Sílvio |
| #11 | HU02 — Controlo de acesso por perfil | Sílvio |
| #12 | HU03 — Gerir contas de utilizadores e perfis | Enzo |

## 4. Actividades Planeadas

### Dia 1 — 19/12/2026
- Realizar o planeamento da Sprint 2.
- Configurar o quadro Kanban e as Issues da Sprint.
- Preparar a documentação dos testes em `docs/testes.md`.
- Desenvolver os protótipos da interface em `docs/prototipo/`.
- Preparar o ambiente de desenvolvimento.

### Dia 2 — 20/12/2026
- Implementar e integrar as funcionalidades de autenticação.
- Implementar o controlo de acesso por perfil.
- Implementar a gestão de contas de utilizadores e perfis.
- Executar os testes funcionais.
- Rever os protótipos e concluir as histórias previstas.

## 5. Critérios de Conclusão (Definition of Done)

Uma história será considerada concluída quando:
- A funcionalidade estiver implementada.
- Os critérios de aceitação da Issue forem cumpridos.
- Os testes correspondentes forem executados.
- O código tiver sido revisto através de Pull Request.
- O Pull Request estiver integrado na branch `main`.
- A documentação necessária estiver actualizada.

## 6. Reunião Diária — Dia 1 (19/12/2026)

### Participação de Enzo Adriano

- **O que fiz:** Configurei a vista da Sprint 2 no quadro Kanban, corrigi a atribuição das Issues #10, #11 e #12 à Sprint 2 e movi as três histórias para o estado "A fazer". Criei o ramo `docs/sprint-2-planeamento` e iniciei o planeamento da Sprint.
- **O que vou fazer:** Concluir o ficheiro de planeamento, preparar os casos de teste e desenvolver os protótipos da interface.
- **Impedimentos:** Aguardando confirmação de `judsonp` para o adicionar ao Project.

## 7. Observações

- As histórias #10, #11 e #12 constituem o âmbito de desenvolvimento desta Sprint.
- As funcionalidades de gestão de classes, turmas, alunos e incidentes ficam para Sprints posteriores.
- Os protótipos dos cinco módulos serão organizados em `docs/prototipo/`.
