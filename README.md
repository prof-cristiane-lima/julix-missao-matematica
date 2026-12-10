# Júlia Adventure – Missão Matemática

Jogo educativo de plataforma 2D para revisão de Matemática do 6º ao 9º ano, feito em equipe para uma feira escolar.

O jogador controla o mascote Julix por quatro fases (floresta, laboratório, cidade e castelo), coleta moedas e bate em blocos `?` que abrem perguntas de Matemática. São 4 fases com 4 rodadas de 6 perguntas (a rodada muda a cada partida), com dica, tempo limite e vidas. No final, a pontuação vai para um ranking online.

**Tecnologias:** HTML, CSS, JavaScript (Canvas) e Supabase (ranking).

## Como jogar

- Andar: setas ← → ou A / D
- Pular: Espaço, ↑ ou W (no celular, botões na tela)
- Bloco `?`: abre uma pergunta. Acerto = +100 pontos
- Moeda: +10 pontos
- Dica: −50 pontos
- Erro ou tempo esgotado: perde meio coração (começa com 3 vidas)
- A cada 3 acertos na mesma fase: ganha meio coração (máximo de 3 corações)

## Como rodar

Abra o `index.html` no navegador (ou use a extensão Live Server do VS Code). O jogo funciona sem configuração, mas o ranking online só salva e carrega depois de conectar ao Supabase.

## Ranking online (Supabase)

O jogo funciona sem configuração, mas o ranking só salva e carrega depois de conectar ao Supabase. Passo a passo (cerca de 5 minutos):

1. Crie uma conta e um projeto gratuito em https://supabase.com.
2. No painel, abra **SQL Editor > New query**, cole todo o conteúdo de `database/ranking.sql` e clique em **Run**. Isso cria a tabela `ranking`, as validações e as regras de segurança (qualquer pessoa vê e envia resultados; ninguém altera nem apaga).
3. Abra **Project Settings > API** (ou **API Keys**) e copie:
   - a **Project URL** (algo como `https://xxxx.supabase.co`);
   - a chave **publishable** (ou `anon public`). Nunca use a chave `secret` / `service_role`.
4. Cole os dois valores em `js/config.js`, no lugar de `COLE_AQUI_A_URL_DO_PROJETO` e `COLE_AQUI_A_CHAVE_PUBLICAVEL`.
5. Suba os arquivos para o GitHub e ative o **GitHub Pages** (Settings > Pages > Deploy from a branch > `main` / root).
6. Abra o site, jogue uma partida e confira o resultado em **Ranking**. Os dados também aparecem em **Table Editor > ranking** no Supabase.

Para zerar o ranking depois da feira, rode no SQL Editor: `truncate table public.ranking restart identity;`

## Estrutura

```
index.html          página do jogo
css/style.css       visual
js/game.js          lógica (movimento, fases, perguntas, pontuação, ranking)
js/questions.js     banco de perguntas (4 fases x 4 rodadas x 6)
js/config.js        conexão com o Supabase
js/vendor/          biblioteca do Supabase (cópia local, funciona sem CDN)
assets/fonts/       fontes Nunito e Press Start 2P (cópia local)
database/ranking.sql  script SQL do ranking (rodar no Supabase)
assets/img/         cenários, mascote e sprites do Julix
assets/audio/       músicas e efeitos sonoros
```
