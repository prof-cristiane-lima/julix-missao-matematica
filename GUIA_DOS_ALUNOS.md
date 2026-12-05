# GUIA DE PERSONALIZAÇÃO – JÚLIA ADVENTURE

## O jogo já está programado. O que falta fazer?

Esta pasta contém uma versão inicial funcional do Júlia Adventure:
- 4 fases, representando do 6º ao 9º ano;
- 24 perguntas de Matemática (6 por fase), com quatro alternativas cada;
- dicas que descontam pontos;
- pontuação por respostas corretas e moedas;
- sistema de vidas;
- estrutura preparada para ranking online pelo Supabase.

**A primeira tarefa é executar e testar a versão original sem alterar nada. Depois, personalizem a aparência e melhorem a experiência do jogador.**
As perguntas já estão cadastradas. Não é necessário criar outro jogo do zero.

## Arquivos que as equipes podem personalizar

### 1. `mascot.svg` – Equipe de Design
Adapte o personagem para ficar mais parecido com o mascote oficial da escola.
- Preserve o nome `mascot.svg`.
- Mantenha o arquivo em formato SVG.
- Crie uma cópia de segurança antes de substituir.
- Se possível, prepare versões do personagem para corrida e salto como melhoria futura.

### 2. `style.css` – Equipe de Design/Interface
Personalize:
- cores e fontes;
- botões e caixas;
- tela inicial;
- tela de ranking;
- telas de resultado;
- adaptação para celular e computador.

### 3. `game.js` – Equipe de Programação
A lógica já está pronta para a primeira versão. Alterem este arquivo somente quando houver uma melhoria combinada e testada, por exemplo:
- animação do personagem;
- efeitos de som;
- novas animações de transição;
- ajustes de movimentação ou colisão.

Não apaguem funções existentes sem entender o que elas fazem.

### 4. `questions.js` – Equipe de Matemática
As 24 questões já estão cadastradas (6 por fase). A ordem das perguntas e das alternativas é embaralhada a cada partida. Cada questão tem 30 segundos nas fases 1 e 2 e 60 segundos nas fases 3 e 4, mostra a dificuldade (FÁCIL ou DIFÍCIL) e, se o jogador errar ou o tempo acabar, apresenta um macete sem revelar o gabarito. A equipe deve:
- conferir se os enunciados estão claros;
- verificar cálculos e respostas;
- avaliar se a dificuldade aumenta gradualmente;
- sugerir correções ao professor antes de alterar o arquivo.

Cada pergunta tem:
- `difficulty`: classificação FÁCIL ou DIFÍCIL;
- `q`: enunciado;
- `a`: quatro alternativas;
- `correct`: posição da alternativa correta (0, 1, 2 ou 3);
- `hint`: dica opcional, solicitada antes da resposta e com custo de 50 pontos;
- `macete`: orientação de Matemática exibida somente quando o jogador erra, sem revelar a resposta.

**Cuidado:** o jogo embaralha as alternativas automaticamente e ajusta a posição da resposta correta. Se editar as alternativas no arquivo, mantenha o valor de `correct` coerente com a lista original.

## Como executar

1. Baixe e extraia a pasta do projeto.
2. Abra a pasta no Visual Studio Code.
3. Instale a extensão Live Server.
4. Clique com o botão direito em `index.html`.
5. Escolha **Open with Live Server**.
6. Teste o jogo no navegador.

Sem configurar o Supabase, o jogo funciona localmente, mas o ranking online não salva nem carrega pontuações.

## Como testar

Cada equipe deve jogar e registrar:
- O personagem anda e pula corretamente?
- As quatro fases aparecem?
- As perguntas e alternativas estão corretas?
- A dica desconta 50 pontos?
- A resposta correta soma 100 pontos?
- A moeda soma 10 pontos?
- O erro retira meio coração?
- O jogo apresenta o resultado final?

## Ranking online

O ranking depende da configuração do Supabase:
1. O professor ou a equipe responsável cria o projeto Supabase.
2. Executa o script `database/supabase.sql` no SQL Editor.
3. Copia a URL e a chave publicável do projeto.
4. Preenche os campos em `config.js`.

Nunca coloquem no navegador a chave secreta/service_role do Supabase. A chave publicável só deve ser usada com as políticas RLS configuradas.

## Organização do trabalho

- Equipe de Design: mascote, cores e telas.
- Equipe de Cenários: aparência dos mundos e elementos visuais.
- Equipe de Programação: funcionamento, animações e correções.
- Equipe de Matemática: revisão das questões e dicas.
- Equipe de Testes: testar em diferentes computadores e registrar problemas.

## Regra importante para trabalhar em equipe

Não editem todos os arquivos diretamente na mesma cópia ao mesmo tempo. Mantenham a versão original guardada e combinem quem está trabalhando em cada arquivo. Antes de substituir um arquivo na pasta principal, testem a alteração e apresentem ao grupo.

**Objetivo final:** entregar um jogo de plataforma com identidade visual da escola, perguntas de Matemática revisadas e ranking online funcionando.


## Legenda para modificar os códigos

- 🟢 **PODE MODIFICAR:** áreas identificadas nos próprios arquivos.
- 🟡 **AJUSTE COM ORIENTAÇÃO:** mexa somente depois de compreender e testar.
- 🔴 **NÃO MODIFICAR:** lógica interna e conexões importantes.

Consulte `MAPA_DOS_CODIGOS.md` e `TESTE_INICIAL.md` antes de começar.


## Regras da versão para a Feira

- São 24 questões no total: seis por fase.
- A ordem das perguntas e das alternativas muda a cada partida.
- Cada questão tem 30 segundos nas fases 1 e 2 e 60 segundos nas fases 3 e 4.
- O nível aparece como FÁCIL ou DIFÍCIL.
- Ao errar ou deixar o tempo acabar, o jogador perde meio coração e recebe um macete, sem ver a resposta correta.
- Pedir uma dica custa 50 pontos; o tempo continua correndo.
