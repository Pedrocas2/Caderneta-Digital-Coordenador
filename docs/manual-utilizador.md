# Manual do Utilizador
## Caderneta Digital do Coordenador de Turno

**Versão:** 1.0

---

## 1. Introdução

A Caderneta Digital do Coordenador de Turno é uma aplicação web destinada ao registo e acompanhamento de ocorrências escolares, gestão de alunos e turmas, aplicação de medidas e consulta de relatórios.

Este manual apresenta as principais funcionalidades da aplicação e explica como utilizá-las, tendo em conta as permissões de cada perfil.

## 2. Acesso à aplicação

### 2.1. Iniciar sessão

1. Abra a aplicação no navegador.
2. Introduza o seu e-mail.
3. Introduza a sua palavra-passe.
4. Clique em **Entrar**.
5. Após a autenticação, será encaminhado para a página inicial correspondente ao seu perfil.

Se as credenciais estiverem incorrectas ou a conta estiver inactiva, será apresentada uma mensagem de erro.

### 2.2. Terminar sessão

1. Localize a opção de terminar sessão na área de navegação.
2. Clique em **Terminar sessão**.
3. A aplicação encerra a sessão e encaminha-o para a página de início de sessão.

Não partilhe as suas credenciais com outras pessoas.

## 3. Perfis de utilizador

A aplicação disponibiliza três perfis:

| Perfil | Permissões principais |
|---|---|
| Gestor Académico | Gestão de utilizadores. |
| Coordenador de Turno | Gestão de ocorrências, alunos e turmas, medidas e consulta de relatórios. |
| Direcção | Consulta de ocorrências, alunos, histórico, medidas e relatórios. |

As funcionalidades disponíveis dependem do perfil associado à conta.

## 4. Gestão de utilizadores

**Disponível para:** Gestor Académico.

### 4.1. Consultar utilizadores

1. Entre com o perfil Gestor Académico.
2. Aceda a **Utilizadores**.
3. Utilize a pesquisa pelo nome ou e-mail.
4. Utilize os filtros de perfil e estado para restringir os resultados.

### 4.2. Criar utilizador

1. Seleccione a opção para criar um novo utilizador.
2. Preencha o nome.
3. Introduza o e-mail.
4. Seleccione o perfil: Gestor Académico, Coordenador de Turno ou Direcção.
5. Defina a palavra-passe inicial.
6. Guarde o registo.

A palavra-passe deve ter pelo menos oito caracteres e incluir letras e números.

### 4.3. Editar utilizador

1. Localize o utilizador.
2. Seleccione **Editar**.
3. Actualize os dados pretendidos.
4. Se desejar alterar a palavra-passe, preencha o campo correspondente.
5. Guarde as alterações.

Se o campo da palavra-passe ficar vazio, a palavra-passe actual será mantida. O Gestor Académico não pode alterar o próprio perfil.

### 4.4. Activar ou desactivar utilizador

1. Localize a conta pretendida.
2. Seleccione a opção para alterar o estado.
3. Confirme a operação.

Uma conta desactivada deixa de poder iniciar sessão. Não é possível desactivar a própria conta.

---

## 5. Gestão de ocorrências

**Disponível para:** Coordenador de Turno e Direcção.

### 5.1. Consultar ocorrências

1. Aceda a **Ocorrências**.
2. Consulte a lista de registos.
3. Utilize os filtros de data de início, data de fim, turma, aluno e tipo de ocorrência.
4. Clique em **Pesquisar**.
5. Utilize **Limpar filtros** para retirar os critérios aplicados.

### 5.2. Registar ocorrência

**Disponível para:** Coordenador de Turno.

1. Aceda a **Ocorrências**.
2. Clique em **Nova ocorrência**.
3. Preencha o título.
4. Seleccione a categoria: Indisciplina, Agressão, Falta de respeito ou Outro.
5. Indique o local.
6. Introduza a data e a hora.
7. Descreva a ocorrência.
8. Seleccione um ou mais alunos envolvidos.
9. Se necessário, acrescente uma observação individual para cada aluno.
10. Clique em **Guardar ocorrência**.

Os campos obrigatórios devem estar preenchidos e deve ser seleccionado pelo menos um aluno.

### 5.3. Consultar detalhes

1. Na lista de ocorrências, seleccione o título do registo.
2. Consulte a categoria, estado, data, hora, local, autor, descrição e alunos envolvidos.
3. Consulte também as observações individuais e as medidas associadas, quando existirem.

Pode seleccionar o nome de um aluno para consultar o seu histórico individual.

### 5.4. Actualizar estado

**Disponível para:** Coordenador de Turno.

1. Abra os detalhes da ocorrência.
2. Localize a opção de actualização do estado.
3. Seleccione o novo estado disponível.
4. Clique em **Actualizar estado**.

Os estados são:

- **Aberta:** ocorrência registada e ainda não resolvida.
- **Em acompanhamento:** ocorrência que continua a ser acompanhada.
- **Resolvida:** acompanhamento concluído.

A Direcção tem acesso de consulta, sem permissão para alterar o estado.

## 6. Gestão de medidas

As medidas são consultadas e registadas dentro dos detalhes da ocorrência a que pertencem.

**Disponível para:** Coordenador de Turno e Direcção. Apenas o Coordenador pode criar e actualizar medidas.

### 6.1. Consultar medidas

1. Aceda a **Ocorrências**.
2. Abra a ocorrência pretendida.
3. Localize a secção **Medidas**.
4. Consulte o aluno, tipo, descrição, data de aplicação, estado e autor.

### 6.2. Registar medida

1. Abra os detalhes da ocorrência.
2. Na secção **Medidas**, clique em **Adicionar medida**.
3. Seleccione um aluno envolvido na ocorrência.
4. Escolha o tipo: Advertência, Suspensão ou Outra.
5. Introduza a data de aplicação.
6. Preencha a descrição.
7. Guarde a medida.

### 6.3. Actualizar estado da medida

1. Localize a medida na secção **Medidas**.
2. Seleccione a opção de actualização do estado.
3. Escolha um estado permitido.
4. Guarde a alteração.

Os estados são:

- **Pendente:** medida ainda não iniciada.
- **Em cumprimento:** medida em execução.
- **Cumprida:** medida concluída.

As transições permitidas são Pendente para Em cumprimento, Pendente para Cumprida e Em cumprimento para Cumprida. Uma medida cumprida é considerada final.

## 7. Gestão de alunos

A área de alunos está disponível para o Coordenador de Turno e para a Direcção. A Direcção tem acesso apenas para consulta.

Na lista de alunos, é possível:
- Pesquisar pelo nome ou número de processo.
- Filtrar os alunos por turma.
- Consultar o nome, número de processo, turma, turno e estado.

O Coordenador de Turno pode criar e editar alunos. Os campos principais são:
- Nome completo.
- Número de processo.
- Turma.
- Estado do aluno.

Ao desactivar um aluno, o sistema solicita confirmação. Um aluno inactivo não pode ser associado a novas ocorrências, mas o seu histórico permanece disponível.

Para consultar o histórico individual, seleccione o nome do aluno. A página apresenta os seus dados, incluindo curso, turma, classe e ano lectivo, bem como o histórico de ocorrências e medidas aplicadas.

A Direcção pode consultar estas informações, mas não pode alterar os dados.

## 8. Gestão de turmas

A gestão de turmas está disponível apenas para o Coordenador de Turno.

A lista permite:
- Pesquisar pela designação, curso ou classe.
- Filtrar por turno e ano lectivo.
- Criar e editar turmas.
- Activar ou desactivar turmas.

Os dados de uma turma incluem:
- Designação.
- Turno: Manhã, Tarde ou Noite.
- Curso.
- Classe.
- Ano lectivo.

Os cursos disponíveis estão organizados da seguinte forma:

**Cursos técnicos**
- Informática de Gestão.
- Electrónica e Telecomunicações.
- Contabilidade e Gestão.

**Cursos gerais**
- Ciências Económicas e Jurídicas.
- Ciências Físicas e Biológicas.
- Ciências Humanas.

As classes disponíveis são:
- Cursos gerais: 10.ª, 11.ª e 12.ª classes.
- Cursos técnicos: 10.ª, 11.ª, 12.ª e 13.ª classes.

O ano lectivo deve seguir o formato `AAAA/AAAA`, com anos consecutivos.

A designação da turma deve conter pelo menos uma letra e um número, por exemplo, `10.ª A`.

Uma turma que tenha alunos activos não pode ser desactivada. Primeiro, é necessário desactivar esses alunos ou transferi-los para outra turma.

## 9. Relatórios de ocorrências

A área de relatórios está disponível para o Coordenador de Turno e para a Direcção. O Gestor Académico não tem acesso a esta área.

O relatório apresenta um resumo geral com:
- Total de ocorrências.
- Ocorrências em acompanhamento.
- Ocorrências concluídas.

Também apresenta os resultados por turma, incluindo o total de ocorrências, as que estão em acompanhamento, as concluídas e a respectiva proporção.

É possível filtrar os resultados por data de início e data de fim. Para voltar a consultar todos os dados, utilize a opção de limpar os filtros.

O relatório apresenta os resultados numa tabela em computadores e em cartões em dispositivos móveis. As turmas são ordenadas pelo número total de ocorrências, da maior para a menor.

Cada ocorrência é contabilizada uma única vez no total geral. As turmas sem ocorrências também aparecem no relatório, com valores iguais a zero.

São consideradas:
- **Em acompanhamento:** ocorrências nos estados Aberta e Em acompanhamento.
- **Concluídas:** ocorrências no estado Resolvida.

As datas são interpretadas de acordo com o fuso horário de África/Luanda.

## 10. Navegação e dispositivos móveis

A aplicação disponibiliza um menu lateral para facilitar o acesso às diferentes áreas, de acordo com o perfil do utilizador.

Em dispositivos móveis, o menu pode ser aberto através do respectivo controlo de navegação.

A opção **Saltar para o conteúdo** permite passar directamente para a área principal da página, facilitando a navegação pelo teclado.

A interface adapta-se a diferentes tamanhos de ecrã, permitindo consultar as principais funcionalidades em computadores, tablets e telemóveis.

## 11. Problemas comuns

**Não consigo iniciar sessão.**
- Confirme se o endereço de e-mail e a palavra-passe estão correctos.
- Verifique se a conta está activa.
- Se o problema continuar, contacte o responsável pela gestão dos utilizadores.

**A sessão expirou.**
- Volte à página de início de sessão e autentique-se novamente.

**Não tenho permissão para aceder a uma área.**
- Confirme se o seu perfil tem autorização para utilizar essa funcionalidade.

**Não consigo guardar um formulário.**
- Verifique se todos os campos obrigatórios estão preenchidos.
- Corrija os dados indicados pelo sistema e tente novamente.

**Os dados não aparecem ou demoram a carregar.**
- Aguarde alguns instantes e tente novamente.
- Se o problema persistir, contacte o responsável pelo sistema.

**Não consigo desactivar uma turma.**
- Verifique se ainda existem alunos activos associados à turma.
- Desactive esses alunos ou transfira-os antes de repetir a operação.

**Não consigo alterar o estado de uma medida.**
- Verifique se a transição pretendida é permitida. Uma medida concluída não pode voltar aos estados anteriores.

## 12. Boas práticas de utilização

Para utilizar a Caderneta Digital de forma correcta e segura:
- Introduza informações verdadeiras, completas e actualizadas.
- Confirme os dados antes de guardar qualquer registo.
- Mantenha a confidencialidade das informações dos alunos.
- Não partilhe as suas credenciais de acesso.
- Termine a sessão quando deixar de utilizar a aplicação.
- Utilize apenas as funcionalidades autorizadas ao seu perfil.

---

**Fim do Manual do Utilizador**

Documento elaborado no âmbito do projecto académico Caderneta Digital do Coordenador de Turno.