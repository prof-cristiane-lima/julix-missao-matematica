# Júlia Adventure – Missão Matemática

Jogo educativo de plataforma 2D para revisão de Matemática do 6º ao 9º ano.
Tecnologias: HTML, CSS, JavaScript Canvas e Supabase.

## Sobre o projeto

Projeto desenvolvido em equipe para uma feira escolar. O jogador controla a personagem por quatro fases (floresta, cidade, castelo e laboratório), coleta moedas e bate em blocos `?` que abrem perguntas de Matemática (24 no total, com dicas, tempo limite e vidas). Ao final, a pontuação vai para um ranking online.

**Como rodar:** baixe os arquivos e abra o `index.html` no navegador (ou use a extensão Live Server do VS Code). O ranking online só funciona depois de configurar o Supabase (veja abaixo).

**Estrutura:**
- `index.html`, `style.css`: telas e visual do jogo
- `game.js`: lógica principal (movimento, fases, perguntas, pontuação)
- `questions.js`: banco de perguntas
- `config.js`: conexão com o Supabase (ranking)
- `database/`: scripts SQL do ranking
- `julix/`, `*.png`, `*.mp3`, `*.wav`, `mascot.svg`: personagem, cenários e sons

---

Abaixo, a documentação completa usada pela equipe durante o desenvolvimento.

## 1. Antes de modificar: teste inicial obrigatório

1. Faça uma cópia da pasta original e trabalhe somente na cópia.
2. Abra a pasta no Visual Studio Code.
3. Instale a extensão Live Server.
4. Abra `index.html` com **Open with Live Server**.
5. Digite um nome de pelo menos duas letras e comece.
6. Teste movimento, salto, moedas, blocos de perguntas, dicas, respostas e vidas.
7. Registre o que funcionou e qualquer erro.

**Não altere os códigos antes de concluir esse primeiro teste.**

## 2. Testar no computador

1. Extraia a pasta `JULIA-ADVENTURE`.
2. Abra a pasta no Visual Studio Code.
3. Instale a extensão **Live Server** (opcional, mas recomendada).
4. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.
5. Para testar, digite um nome, selecione sua escola ou **Sem escola** e comece a aventura.

Sem configurar o Supabase, o jogo funciona localmente, mas o ranking online não salva nem carrega resultados.

## 3. Criar o banco de dados online

1. Acesse https://supabase.com/ e crie uma conta.
2. Crie um projeto chamado `julia-adventure`.
3. Escolha uma senha forte para o banco e guarde-a em local seguro.
4. No painel do projeto, abra **SQL Editor**.
5. Abra `database/supabase.sql`, copie todo o conteúdo e cole no SQL Editor.
6. Clique em **Run**.
7. Abra **Project Settings > API Keys** (ou o diálogo Connect, dependendo da interface).
8. Copie a **Project URL** e a **Publishable key** (`sb_publishable_...`).
   - Projetos antigos também podem apresentar a chave `anon`.
   - Não use a chave `secret` nem `service_role` no navegador.

### Adicionar escolas a um ranking existente

No SQL Editor do Supabase, execute `database/ranking-escola.sql` uma vez no projeto que contém a tabela `ranking`. Em seguida, teste uma partida e confira a coluna **Escola**. Os resultados anteriores continuam visíveis e mostram um traço no campo da escola.

## 4. Conectar o jogo ao Supabase

1. Abra `config.js`.
2. Substitua `COLE_AQUI_A_URL_DO_PROJETO` pela URL copiada.
3. Substitua `COLE_AQUI_A_CHAVE_PUBLICAVEL` pela chave publicável.
4. Salve o arquivo.
5. Atualize o jogo no navegador.
6. Termine uma partida de teste.
7. Abra o ranking e confira se o resultado apareceu.

A chave publicável pode ficar no navegador quando as políticas RLS estiverem corretamente configuradas. A chave secreta nunca pode ser publicada. Consulte:
https://supabase.com/docs/guides/database/secure-data

## 5. Publicar na internet com Netlify

1. Configure e teste o jogo localmente.
2. Acesse https://app.netlify.com/drop
3. Extraia o arquivo ZIP, se ainda não tiver extraído.
4. Arraste a pasta `JULIA-ADVENTURE` para a área de publicação do Netlify.
5. Aguarde a criação do endereço público.
6. Abra o endereço em um computador e em um celular e faça partidas de teste.
7. Para divulgar por QR code, use o endereço HTTPS do jogo publicado e teste a leitura com a câmera do celular.

Documentação oficial: https://docs.netlify.com/deploy/create-deploys/

## 6. Como jogar

- Andar: setas esquerda/direita ou teclas A/D.
- Pular: Espaço, seta para cima ou W.
- No celular, use as setas na tela para andar e o botão **Pular**. Gire a tela para a horizontal para ampliar a área do jogo.
- Encostar nos blocos amarelos com `?` para abrir uma pergunta.
- Resposta correta: +100 pontos.
- Coletar moeda: +10 pontos e efeito sonoro.
- Pedir dica: -50 pontos.
- Uma resposta errada ou o tempo esgotado custa meio coração.
- O jogo começa com três vidas.
- Ao concluir as 24 questões ou perder todas as vidas, o resultado da partida é enviado ao ranking online (quando o Supabase estiver configurado).

## 7. Personalizar perguntas

Abra `questions.js`. Cada questão tem:
- `q`: enunciado.
- `a`: lista com quatro alternativas.
- `correct`: posição da alternativa correta (começa em zero: 0, 1, 2 ou 3).
- `hint`: texto da dica.
- `macete`: orientação de Matemática exibida quando o jogador erra. Não escreva a resposta neste campo.

Cada fase possui seis questões. A ordem das perguntas e das alternativas é sorteada a cada partida. Cada questão tem 30 segundos nas fases 1 e 2 e 60 segundos nas fases 3 e 4, e exibe a classificação FÁCIL ou DIFÍCIL. Quando o jogador erra ou o tempo termina, perde meio coração e recebe um macete de Matemática sem a resposta correta. Se alterar a quantidade, revise também a lógica de progresso em `game.js` e as restrições SQL.

## 8. Personalizar o mascote

O arquivo `mascot.svg` é uma ilustração vetorial inicial em estilo pixelado. Ele pode ser substituído por uma arte do mascote oficial, mantendo o nome `mascot.svg`, ou atualizando o caminho da imagem no `index.html` e no `game.js`.

A imagem enviada como referência mostra o mascote dentro de uma composição gráfica, não um arquivo original isolado. Por isso, o SVG incluído é uma versão inicial estilizada, não uma reprodução oficial exata.

## 9. Limitações e cuidados importantes

- O ranking desta versão é público: qualquer visitante pode ler os resultados.
- O envio público com chave publicável e RLS permite que visitantes enviem pontuações. As verificações SQL limitam os valores, mas não provam que a pessoa realmente jogou. Para uma competição oficial com premiação, será necessário validar pontuações no servidor (por exemplo, com uma Edge Function) e adicionar controles contra abuso.
- O jogo solicita um nome e a escola para o ranking. Para uso com estudantes, prefira apelidos ou primeiro nome e siga as orientações da escola sobre privacidade.
- Não apague nem compartilhe a senha do banco ou uma chave secreta.
- O jogo requer internet para consultar e salvar o ranking online.


## Guia para os alunos
Consulte também `GUIA_DOS_ALUNOS.md`. A versão atual contém 24 perguntas (6 por fase), com ordem das perguntas e das alternativas embaralhadas em cada partida, 30 segundos por questão nas fases 1 e 2, 60 segundos nas fases 3 e 4, classificação FÁCIL/DIFÍCIL e macete após erro ou tempo esgotado. A lógica principal já está implementada. O foco inicial das equipes deve ser personalizar o mascote, os cenários e a interface, sem alterar a lógica ou o banco de questões sem combinar com o professor.


## 10. Legenda dos códigos

- **[PODE MODIFICAR]**: área segura para personalização, seguindo a instrução.
- **[AJUSTE COM ORIENTAÇÃO]**: pode ser alterada depois de entender o trecho e testar.
- **[NÃO MODIFICAR]**: parte central do funcionamento; não alterar sem autorização do professor.

Consulte também `MAPA_DOS_CODIGOS.md` para saber exatamente onde começar.
