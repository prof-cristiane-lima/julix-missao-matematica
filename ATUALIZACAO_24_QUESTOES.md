# Atualização – Júlia Adventure (versão para a Feira)

## Configuração
- 24 perguntas no total: 6 por fase (6º, 7º, 8º e 9º anos).
- Ordem das perguntas sorteada a cada partida.
- Ordem das alternativas sorteada em cada pergunta.
- 30 segundos por questão nas fases 1 e 2 e 60 segundos nas fases 3 e 4.
- Identificação de dificuldade: FÁCIL ou DIFÍCIL.
- Ao errar ou esgotar o tempo: perde meio coração e recebe um macete matemático sem revelar a alternativa correta.
- Dica opcional por 50 pontos; o cronômetro continua contando.
- Resposta correta: +100 pontos; moeda: +10 pontos; 3 vidas iniciais.

## Arquivos atualizados
- `questions.js`: 24 questões, seis por fase, com dificuldade e macete.
- `game.js`: sorteio, cronômetro, perda de vida por tempo esgotado e feedback sem gabarito.
- `index.html`: indicadores de dificuldade e cronômetro.
- `style.css`: aparência dos indicadores.
- `database/supabase.sql`: limites de acertos, erros e dicas ajustados para 24.
- `README.md`, `GUIA_DOS_ALUNOS.md`, `MAPA_DOS_CODIGOS.md` e `TESTE_INICIAL.md`: instruções atualizadas.

## Teste obrigatório antes da Feira
1. Responder uma questão antes do tempo.
2. Deixar outra questão chegar a zero.
3. Pedir uma dica e conferir que o tempo continua.
4. Errar uma questão e conferir que o macete não revela a resposta.
5. Concluir as seis perguntas de cada fase e verificar o avanço.
6. Repetir uma partida para conferir o sorteio.
