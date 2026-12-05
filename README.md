# Júlia Adventure – Missão Matemática

Jogo educativo de plataforma 2D para revisão de Matemática do 6º ao 9º ano, feito em equipe para uma feira escolar.

O jogador controla o mascote Julix por quatro fases (floresta, laboratório, cidade e castelo), coleta moedas e bate em blocos `?` que abrem perguntas de Matemática. São 24 perguntas, com dica, tempo limite e vidas. No final, a pontuação vai para um ranking online.

**Tecnologias:** HTML, CSS, JavaScript (Canvas) e Supabase (ranking).

## Como jogar

- Andar: setas ← → ou A / D
- Pular: Espaço, ↑ ou W (no celular, botões na tela)
- Bloco `?`: abre uma pergunta. Acerto = +100 pontos
- Moeda: +10 pontos
- Dica: −50 pontos
- Erro ou tempo esgotado: perde meio coração (começa com 3 vidas)

## Como rodar

Abra o `index.html` no navegador (ou use a extensão Live Server do VS Code). O jogo funciona sem configuração, mas o ranking online só salva e carrega depois de conectar ao Supabase.

## Ranking online (opcional)

1. Crie um projeto em https://supabase.com e uma tabela `public.ranking` com as colunas `player_name`, `school`, `score`, `correct_answers`, `wrong_answers`, `hints_used`, `completed` e `created_at`.
2. Se a tabela ainda não tiver a coluna `school`, rode `database/ranking-escola.sql` no SQL Editor.
3. Preencha a URL do projeto e a chave **publicável** em `js/config.js`. Nunca use a chave `secret` ou `service_role`.

## Estrutura

```
index.html          página do jogo
css/style.css       visual
js/game.js          lógica (movimento, fases, perguntas, pontuação, ranking)
js/questions.js     as 24 perguntas
js/config.js        conexão com o Supabase
database/           script SQL do ranking
assets/img/         cenários, mascote e sprites do Julix
assets/audio/       músicas e efeitos sonoros
```
