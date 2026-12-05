# MAPA DOS CÓDIGOS – JÚLIA ADVENTURE

## Legenda
- 🟢 **PODE MODIFICAR:** área de personalização indicada no próprio arquivo.
- 🟡 **AJUSTE COM ORIENTAÇÃO:** pode ser alterada após compreender e testar.
- 🔴 **NÃO MODIFICAR:** lógica interna ou conexão entre arquivos.

## Arquivo por arquivo

| Arquivo | Para que serve | O que pode ser alterado | O que deve ser preservado |
|---|---|---|---|
| `index.html` | Estrutura das telas e elementos | Textos visíveis indicados pelos comentários; imagem do mascote mantendo o caminho | `id`, `class`, estrutura das telas e ordem dos scripts |
| `style.css` | Aparência do jogo | Cores em `:root`, estilos identificados e regras responsivas com cuidado | Seletores usados pelo HTML e estados como `.hidden` |
| `game.js` | Regras, movimento, perguntas, colisões e ranking | Valores em `REGRAS` e `MOVIMENTO`, somente com orientação | Funções centrais, nomes de variáveis, IDs HTML e integração Supabase |
| `questions.js` | Fases e perguntas | Nome/ano/cores e campos `q`, `a`, `correct`, `hint`, `macete` | Quatro fases, seis perguntas por fase e formato dos campos |
| `mascot.svg` | Desenho do personagem | Formas, cores e detalhes no Inkscape | Formato SVG, proporção/viewBox e nome/caminho do arquivo |
| `config.js` | Conexão Supabase | Somente URL e chave publicável nos campos indicados | Função de conexão; nunca inserir chave secreta |
| `database/supabase.sql` | Tabela e permissões do ranking | Nada nesta etapa | Tabela, restrições e políticas; só professor orienta mudanças |

## Onde cada participante começa

1. **Coordenação:** `README.md`, `MAPA_DOS_CODIGOS.md` e organização das cópias.
2. **Programação:** primeiro leia `game.js`; teste antes de tocar em qualquer função. Comece apenas pelos parâmetros `REGRAS` e `MOVIMENTO` se houver autorização.
3. **Design:** `mascot.svg` e `style.css`; preserve os nomes dos seletores e do arquivo.
4. **Cenários:** converse com Programação; o cenário é desenhado pelo Canvas em `game.js`, não há uma pasta pronta de fundos.
5. **Matemática:** `questions.js`; confira cálculos e `correct` antes de salvar.
6. **Testes/ranking:** teste local primeiro; `config.js` e `database/supabase.sql` só com orientação do professor.

## Regra de ouro

Antes de editar, faça uma cópia. Altere uma coisa por vez. Salve, atualize o navegador e teste. Se parar de funcionar, volte à cópia anterior e peça ajuda com um print e a mensagem de erro.


## Atualização da versão – perguntas e feedback

- O arquivo `questions.js` contém 24 perguntas, 6 por fase.
- O jogo embaralha as perguntas e as alternativas a cada partida.
- `macete` contém uma orientação curta exibida somente quando o jogador erra; não deve informar a resposta.
- A lógica que embaralha perguntas/alternativas e preserva o índice correto está em `game.js`. Não altere essa lógica sem orientação.


## Regras da rodada

- O jogo tem 24 perguntas: 6 por fase.
- A ordem das perguntas e das alternativas é sorteada a cada partida.
- Cada pergunta tem 30 segundos nas fases 1 e 2 e 60 segundos nas fases 3 e 4. Ao terminar o tempo, o jogador perde meio coração.
- A dificuldade aparece como FÁCIL ou DIFÍCIL.
- Ao errar ou deixar o tempo acabar, aparece um macete sem revelar a alternativa correta.
- O jogador pode pedir uma dica por 50 pontos; o cronômetro continua correndo.
