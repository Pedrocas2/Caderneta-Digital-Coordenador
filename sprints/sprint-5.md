# Sprint 5 — Planeamento, Acompanhamento e Encerramento

## 1. Identificação

- **Projecto:** Caderneta Digital do Coordenador de Turno
- **Sprint:** 5
- **Período:** 25 a 26 de Dezembro de 2026
- **Scrum Master:** Enzo Adriano
- **Estado:** Concluída

## 2. Objectivo da Sprint

Concluir e consolidar as funcionalidades relacionadas com as medidas disciplinares e o histórico individual do aluno, garantindo o acompanhamento do estado das medidas, a disponibilização do ecrã global de gestão, a validação das regras académicas, a melhoria da acessibilidade e a actualização da documentação técnica e funcional.

**Âmbito oficial:** HU10 — Registar medidas e decisões aplicadas; HU11 — Acompanhar e actualizar o estado das medidas; HU12 — Consultar histórico individual do aluno.

O relatório básico de ocorrências por turma (`/relatorios`) já tinha sido antecipado e disponibilizado numa Sprint anterior. A sua existência não representa a conclusão integral da HU16 — Gerar relatórios e indicadores.

## 3. Planeamento e Histórias Seleccionadas

| Issue | História | Prioridade na Sprint | Estado final |
|---|---|---|---|
| #19 | HU10 — Registar medidas e decisões aplicadas | Planeada | Concluído |
| #20 | HU11 — Acompanhar e actualizar o estado das medidas | Planeada | Concluído |
| #21 | HU12 — Consultar histórico individual do aluno | Planeada | Concluído |

As três histórias foram associadas à iteração `Sprints 5` e actualizadas para o estado `Concluído` no GitHub Project.

As histórias HU13, HU14 e HU15 foram retiradas da iteração Sprint 5 e mantidas na `Lista do produto`, por pertencerem ao âmbito futuro e não ao MVP planeado para esta Sprint.

## 4. Responsabilidades e Desenvolvimento

| Trabalho | Responsável | Observações |
|---|---|---|
| Medidas disciplinares (HU10) | Dário | Funcionalidade integrada anteriormente e confirmada no âmbito do MVP |
| Acompanhamento das medidas (HU11) | Dário | Incluiu a evolução do ecrã global `/medidas` |
| Histórico individual (HU12) | Dário | Funcionalidade integrada anteriormente |
| Planeamento e acompanhamento da Sprint | Enzo | Scrum Master |
| Documentação, testes e validação | Enzo | Actualização dos documentos e consolidação das evidências |
| Revisão e acompanhamento | Equipa | Conforme os registos disponíveis nas Pull Requests |

A responsabilidade pelas funcionalidades HU10, HU11 e HU12 foi mantida com Dário, conforme o trabalho anteriormente definido pela equipa.

## 5. Desenvolvimento, Integrações e Documentação

### 5.1. Entregas funcionais

- **HU10:** funcionalidade de registo de medidas e decisões disciplinares integrada na aplicação.
- **HU11:** acompanhamento e actualização do estado das medidas, com disponibilização do ecrã global `/medidas`, através da PR #55.
- **HU12:** consulta do histórico individual do aluno, com apresentação das ocorrências e medidas associadas.

As integrações anteriores das funcionalidades HU10 e HU12 encontram-se registadas nas PRs #45 e #47, respectivamente. A PR #55 acrescentou o ecrã global de gestão das medidas.

### 5.2. Pull Requests integradas durante a fase de consolidação da Sprint 5

| PR | Entrega | Classificação |
|---|---|---|
| #52 | Reforço das validações académicas e identificação do Gestor Académico | Validação e estabilização |
| #53 | Actualização da documentação técnica no README | Documentação |
| #54 | Actualização do plano de testes | Testes e documentação |
| #55 | Implementação do ecrã global `/medidas` | Entrega funcional HU11 |
| #56 | Correcções de acessibilidade WCAG e manual do utilizador | Acessibilidade e documentação |
| #57 | Alinhamento dos requisitos com a entrega final da Sprint 5 | Documentação |
| #58 | Adição do URL de produção à documentação | Entrega e documentação |

Todas as PRs acima foram identificadas como integradas (`MERGED`) nas consultas realizadas ao GitHub.

### 5.3. Documentação

Foram actualizados ou consolidados os seguintes documentos:

- README técnico e instruções do projecto.
- Plano de testes em `docs/testes.md`.
- Manual do utilizador em `docs/manual-utilizador.md`.
- Requisitos consolidados em `docs/requisitos.md`.
- Documentação de acessibilidade e correcções WCAG.
- Referência ao URL de produção.

## 6. Testes e Validação Técnica

### 6.1. Validação técnica

Foram executados os seguintes comandos no ambiente local:

| Verificação | Comando | Resultado |
|---|---|---|
| TypeScript | `npx tsc --noEmit` | Concluído sem erros |
| ESLint | `npm run lint` | Concluído com código de saída 0 |
| Build de produção | `npm run build` | Concluído com sucesso |
| Verificação de diferenças | `git diff --check` | Sem problemas identificados |

A compilação de produção concluiu a geração das 23 páginas estáticas previstas.

Foi apresentado um aviso relativo à convenção de Middleware do Next.js, que recomenda a migração para `proxy`. Este aviso não impediu a conclusão do build e permanece como dívida técnica.

### 6.2. Testes funcionais e acessibilidade

- O plano de testes CT01–CT22 foi actualizado e documentado.
- Foi confirmada a utilização do ambiente publicado para a verificação do acesso através do CT01.
- Foram documentadas verificações de acessibilidade e correcções relacionadas com WCAG.
- Foi actualizado o manual do utilizador.

**Limitação da evidência:** a documentação dos casos de teste não significa que todos os CT01–CT22 tenham sido executados e aprovados manualmente. Apenas devem ser considerados aprovados os casos cuja execução tenha evidência correspondente.

## 7. Métricas e Evidências

As evidências consultadas para o encerramento incluem:

- GitHub Project #2 — Caderneta Digital - Gestão Scrum.
- Issues #19, #20 e #21.
- Pull Requests #52 a #58.
- Histórico de integrações na branch `main`.
- Resultados dos comandos de validação técnica.
- Documentação de requisitos, testes e manual do utilizador.

### 7.1. Estado final do quadro Scrum

| História | Iteração | Estado |
|---|---|---|
| HU10 (#19) | Sprints 5 | Concluído |
| HU11 (#20) | Sprints 5 | Concluído |
| HU12 (#21) | Sprints 5 | Concluído |
| HU13 (#22) | Sem iteração | Lista do produto |
| HU14 (#23) | Sem iteração | Lista do produto |
| HU15 (#24) | Sem iteração | Lista do produto |

A consulta final ao GitHub Project confirmou os estados e as iterações apresentados.

### 7.2. Métricas de fluxo

Não foram incluídos valores numéricos de Lead Time, Cycle Time, Throughput ou outras métricas de fluxo sem uma extracção e cálculo específicos dos dados históricos do GitHub.

As métricas deverão ser calculadas a partir das datas reais de criação, início, conclusão e integração das Issues e Pull Requests.

## 8. Problemas, Limitações e Trabalho Futuro

### 8.1. Limitações identificadas

- Nem todos os casos de teste funcionais têm evidência de execução manual.
- O aviso de descontinuação da convenção Middleware continua por resolver.
- A HU16 dispõe de uma versão operacional de relatórios, mas os indicadores avançados e funcionalidades adicionais continuam fora da entrega integral.
- Algumas histórias futuras ainda não possuem critérios de aceitação detalhados.

### 8.2. Trabalho futuro

As seguintes histórias permanecem no backlog:

- HU13 — Registar encarregados de educação.
- HU14 — Registar testemunhas e intervenientes.
- HU15 — Registar contactos com encarregados de educação.
- HU17 — Agendar e acompanhar reuniões.
- HU18 — Visualizar notificações e lembretes internos.

A HU16 — Gerar relatórios e indicadores — dispõe de uma versão operacional antecipada, mas mantém trabalho futuro relativo aos indicadores avançados e à exportação.

A migração de Middleware para `proxy` deverá ser acompanhada como dívida técnica.

## 9. Retrospectiva e Conclusão

### 9.1. O que correu bem

- As três histórias oficiais da Sprint 5 ficaram concluídas no GitHub Project.
- O ecrã global `/medidas` foi integrado através da PR #55.
- Foram reforçadas as validações académicas.
- A documentação técnica e funcional foi actualizada.
- Foram introduzidas correcções de acessibilidade.
- As verificações TypeScript, ESLint e build foram concluídas com sucesso.
- As PRs #52 a #58 foram integradas na branch `main`.
- O quadro Scrum foi corrigido para reflectir o âmbito oficial da Sprint 5.

### 9.2. O que correu menos bem e limitações

- A recolha de evidências dos testes funcionais exigiu a consulta de diferentes documentos e Pull Requests.
- Nem todos os casos de teste possuem confirmação independente de execução.
- O quadro Scrum apresentava inicialmente uma associação incorrecta das histórias à Sprint 5, tendo sido necessária a sua correcção.
- A dívida técnica relativa ao Middleware permanece pendente.
- Algumas funcionalidades originalmente previstas para o futuro continuam sem critérios de aceitação completos.

### 9.3. Melhorias identificadas

- Manter o GitHub Project actualizado durante toda a execução da Sprint.
- Registar a execução dos testes e os respectivos resultados.
- Recolher dados de fluxo desde o início de cada Sprint.
- Garantir critérios de aceitação claros antes de seleccionar histórias.
- Continuar a reforçar as revisões formais das Pull Requests.
- Acompanhar a dívida técnica sem a confundir com funcionalidades concluídas.

### 9.4. Estado final e encerramento

A Sprint 5 fica documentada como concluída relativamente ao âmbito oficial do MVP, constituído pelas HU10, HU11 e HU12.

As três histórias encontram-se associadas à iteração `Sprints 5` e marcadas como `Concluído` no GitHub Project.

As entregas funcionais, as melhorias técnicas e a documentação foram integradas na branch `main`, de acordo com as Pull Requests identificadas.

**Estado final:** Sprint 5 concluída e quadro Scrum actualizado, mantendo as funcionalidades futuras no backlog.

**Próxima etapa:** consolidação das evidências das cinco Sprints, análise das métricas de fluxo e preparação da entrega final do projecto.