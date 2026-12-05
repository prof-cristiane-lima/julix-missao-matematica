/*
  ARQUIVO: game.js
  FUNÇÃO: controlar o jogo: telas, personagem, colisões, perguntas, pontuação e ranking.

  LEGENDA:
  [NÃO MODIFICAR] lógica central; preserve funções, nomes de variáveis e IDs usados no HTML.
  [AJUSTE COM ORIENTAÇÃO] parâmetros de movimento e regras abaixo. Teste após qualquer mudança.
  [ÁREA VISUAL] desenho do cenário no Canvas; mudanças aqui exigem cuidado.

  Para começar, os alunos devem testar o jogo sem alterar este arquivo.
*/

const $ = (id) => document.getElementById(id);
const canvas = $("game-canvas");
const ctx = canvas.getContext("2d");
// Músicas de cada fase
const musicas = [
  "floresta.mp3",
  "laboratorio.mp3",
  "cidade.mp3",
  "castelo.mp3"
];

const musicaFundo = new Audio();
musicaFundo.loop = true;
musicaFundo.volume = 0.25;

const musicaInicial = new Audio("musica-inicial.mp3");
musicaInicial.loop = true;
musicaInicial.volume = 0.25;

const somMoeda = new Audio("moeda.wav");
somMoeda.preload = "auto";
somMoeda.volume = 0.40;

const somCaixa = new Audio("caixa-pergunta.wav");
somCaixa.volume = 0.30;
const somRespostaErrada = new Audio("resposta-errada.mp3");
const somSemVidas = new Audio("sem-vidas.mp3");
somSemVidas.volume = 0.80;

function tocarEfeito(som) {
  som.currentTime = 0;
  som.play().catch(erro => {
    if (erro.name !== "AbortError") console.warn(erro);
  });
}

function tocarMusicaInicial() {
  if ($("home-screen").classList.contains("hidden") || !musicaInicial.paused) return;
  musicaInicial.play().catch(erro => {
    // O navegador pode exigir um clique ou uma tecla antes de liberar o áudio.
    if (erro.name !== "NotAllowedError" && erro.name !== "AbortError") console.warn(erro);
  });
}

function tocarMusicaFase() {
  musicaFundo.pause();
  musicaFundo.src = musicas[faseAtual];
  musicaFundo.currentTime = 0;
  musicaFundo.play().catch(console.warn);
}
const fundos = [
  "floresta.png",
  "laboratorio.png",
  "cidade.png",
  "castelo.png"
].map(caminho => {
  const imagem = new Image();
  imagem.src = caminho;
  return imagem;
});

/*
  [AJUSTE COM ORIENTAÇÃO] CONFIGURAÇÕES DO JOGO
  Podem ser ajustadas depois que a equipe compreender o funcionamento.
  Se mudar pontuação, vidas ou custo da dica, revise também as instruções do jogo
  e converse com o professor. Não altere os nomes destas propriedades.
*/
const REGRAS = {
  pontosRespostaCorreta: 100, // pontos recebidos por resposta correta
  pontosPorMoeda: 10,         // pontos recebidos ao coletar uma moeda
  custoDaDica: 50,            // pontos descontados ao pedir uma dica
  vidasIniciais: 3,
  perdaDeVida: 0.5,
  segundosPorFase: [30, 30, 60, 60]
};

/* [AJUSTE COM ORIENTAÇÃO] Velocidade e física do personagem. */
const MOVIMENTO = {
  velocidade: 260, // velocidade horizontal
  forcaDoPulo: 570, // força do salto
  gravidade: 1450 // intensidade da gravidade
};

const telas = ["home-screen","game-screen","ranking-screen","result-screen","gameover-screen"];
function mostrarTela(id) {
  telas.forEach(tela => $(tela).classList.toggle("hidden", tela !== id));
  limparToques();
  somCaixa.pause();
  somRespostaErrada.pause();
  somSemVidas.pause();
  $("question-modal").classList.add("hidden");
  $("pause-overlay").classList.add("hidden");
  if (id === "home-screen") tocarMusicaInicial();
  else musicaInicial.pause();
}

let jogador = "";
let escolaJogador = "";
let faseAtual = 0;
let perguntaAtual = 0;
let perguntasDaFase = [];
let perguntaEmbaralhada = null;
let tempoRestante = 0;
let temporizadorQuestao = null;
let pontos = 0;
let acertos = 0;
let erros = 0;
let dicas = 0;
let vidas = REGRAS.vidasIniciais;
let pausado = false;
let perguntaAberta = false;
let perguntaRespondida = false;
let dicaUsadaNestaPergunta = false;
let jogoFinalizado = false;
let ultimaPontuacaoEnviada = false;
let partidaCompleta = false;
let blocoAtivo = null;
let quadroDoJogo = null;

const mundo = {
  camera: 0,
  player: null,
  plataformas: [],
  blocos: [],
  moedas: [],
  teclas: {},
  ultimoTempo: 0
};

const botoesToque = document.querySelectorAll("[data-acao-toque]");
const toquesAtivos = new Map();
let puloToquePendente = false;

function limparToques() {
  toquesAtivos.clear();
  puloToquePendente = false;
  botoesToque.forEach(botao => botao.classList.remove("ativo"));
}

const mascot = new Image();
mascot.src = "mascot.svg";
const alturaQuadroJulix = 511;
const spritesJulix = {
  parado: { arquivo: "julix_idle.png", base: 637 },
  correndo1: { arquivo: "julix_walk_1.png", base: 637 },
  correndo2: { arquivo: "julix_walk_2.png", base: 637 },
  pulando: { arquivo: "julix_jump.png", base: 550 },
  caindo: { arquivo: "julix_fall.png", base: 1338, largura: 942, altura: 1104 }
};
for (const [pose, sprite] of Object.entries(spritesJulix)) {
  const imagem = new Image();
  if (pose === "parado") {
    imagem.addEventListener("load", () => {
      const retrato = $("hero-mascot-image");
      retrato.src = imagem.src;
      retrato.classList.add("julix-retrato");
    });
  }
  imagem.src = `julix/${sprite.arquivo}`;
  sprite.imagem = imagem;
}

// [NÃO MODIFICAR SEM ORIENTAÇÃO] Inicializa uma nova partida e zera os dados.
function iniciarJogo() {
  const nome = $("player-name").value.trim();
  if (nome.length < 2) {
    alert("Digite seu nome (pelo menos duas letras) para começar.");
    $("player-name").focus();
    return;
  }
  const escola = $("player-school");
  if (!escola.reportValidity()) return;
  jogador = nome.slice(0,18);
  escolaJogador = escola.value;
  faseAtual = 0; perguntaAtual = 0; pontos = 0; acertos = 0; erros = 0; dicas = 0; vidas = REGRAS.vidasIniciais;
  jogoFinalizado = false; ultimaPontuacaoEnviada = false; partidaCompleta = false;
  pararTemporizador();
  pausado = false;
  perguntaAberta = false;
  blocoAtivo = null;
  mundo.teclas = {};
  mundo.ultimoTempo = 0;
  $("pause-button").textContent = "Pausar";
  $("hud-player").textContent = jogador;
  mostrarTela("game-screen");
  carregarFase();
  atualizarHUD();
  cancelAnimationFrame(quadroDoJogo);
  quadroDoJogo = requestAnimationFrame(loop);
}

function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function carregarFase() {
    tocarMusicaFase();
  // [NÃO MODIFICAR] Cada partida recebe uma ordem aleatória das 6 perguntas da fase.
  perguntasDaFase = embaralhar(fases[faseAtual].perguntas);
  perguntaEmbaralhada = null;
  mundo.camera = 0;
  mundo.player = {x:70,y:300,w:42,h:54,vx:0,vy:0,noChao:false,direcao:1,tempoCorrida:0};
  mundo.plataformas = [
    {x:0,y:470,w:2600,h:90},
    {x:210,y:390,w:145,h:18},{x:440,y:335,w:145,h:18},
    {x:700,y:405,w:150,h:18},{x:930,y:345,w:155,h:18},
    {x:1190,y:390,w:155,h:18},{x:1450,y:325,w:160,h:18},
    {x:1740,y:390,w:160,h:18},{x:2020,y:335,w:170,h:18},
    {x:2290,y:410,w:160,h:18}
  ];
  mundo.blocos = [
  {x:250, y:348, w:42, h:42, usado:false},
  {x:480, y:293, w:42, h:42, usado:false},
  {x:740, y:363, w:42, h:42, usado:false},
  {x:970, y:303, w:42, h:42, usado:false},
  {x:1230,y:348, w:42, h:42, usado:false},
  {x:1490,y:283, w:42, h:42, usado:false}
];
  // Moedas distribuídas pelo percurso.
  mundo.moedas = Array.from({length:22},(_,i)=>({x:i<5?110+i*40:390+(i-5)*112,y:i<5?420:(i%2===0?420:300),coletada:false}));
  $("hud-world").textContent = fases[faseAtual].ano;
  desenhar();
}

function atualizarHUD() {
  $("hud-score").textContent = pontos;
  const coracoes = $("hud-lives");
  coracoes.setAttribute("aria-label", `${vidas.toLocaleString("pt-BR")} de ${REGRAS.vidasIniciais} vidas`);
  coracoes.innerHTML = Array.from({ length: REGRAS.vidasIniciais }, (_, indice) => {
    const restante = vidas - indice;
    const estado = restante >= 1 ? "cheio" : restante > 0 ? "metade" : "vazio";
    return `<span class="hud-heart ${estado}" aria-hidden="true">♥</span>`;
  }).join("");
}

// [NÃO MODIFICAR SEM ORIENTAÇÃO] Abre a pergunta correspondente ao bloco tocado.
function abrirPergunta(indice) {
  if (perguntaAberta || mundo.blocos[indice].usado) return;
  limparToques();
  blocoAtivo = indice;
  perguntaAberta = true;
  perguntaRespondida = false;
  dicaUsadaNestaPergunta = false;
  const p = perguntasDaFase[perguntaAtual];
  // [NÃO MODIFICAR] Embaralha as alternativas sem perder a associação com a resposta correta.
  const alternativas = embaralhar(p.a.map((texto, indice) => ({ texto, correta: indice === p.correct })));
  perguntaEmbaralhada = { ...p, a: alternativas.map(item => item.texto), correct: alternativas.findIndex(item => item.correta) };
  $("question-stage").textContent = `FASE ${faseAtual+1} • ${fases[faseAtual].ano}`;
  $("question-number").textContent = `DESAFIO ${perguntaAtual+1}/6`;
  $("question-difficulty").textContent = p.difficulty;
  $("question-difficulty").className = `difficulty-badge ${p.difficulty === "FÁCIL" ? "easy" : "hard"}`;
  $("question-title").textContent = p.q;
  $("hint-box").classList.add("hidden");
  $("hint-box").textContent = "";
  $("hint-button").disabled = false;
  $("hint-button").classList.remove("hidden");
  $("hint-button").textContent = "💡 Pedir uma dica (−50 pontos)";
  $("answers").innerHTML = "";
  $("question-feedback").textContent = "";
  $("question-feedback").className = "feedback";
  $("continue-button").classList.add("hidden");
  tempoRestante = REGRAS.segundosPorFase[faseAtual];
  atualizarTemporizador();

  perguntaEmbaralhada.a.forEach((alternativa,i)=>{
    const botao = document.createElement("button");
    botao.className = "answer-button";
    botao.textContent = `${String.fromCharCode(65+i)}) ${alternativa}`;
    botao.addEventListener("click",()=>responder(i));
    $("answers").appendChild(botao);
  });
  $("question-modal").classList.remove("hidden");
  iniciarTemporizador();
  tocarEfeito(somCaixa);
}

function atualizarTemporizador() {
  const visor = $("question-timer");
  visor.textContent = `⏱ ${String(tempoRestante).padStart(2,"0")}s`;
  visor.classList.toggle("urgent", tempoRestante <= 10);
}

function iniciarTemporizador() {
  clearInterval(temporizadorQuestao);
  temporizadorQuestao = setInterval(() => {
    if (perguntaRespondida || !perguntaAberta) return;
    tempoRestante--;
    atualizarTemporizador();
    if (tempoRestante <= 0) responder(null, true);
  }, 1000);
}

function pararTemporizador() {
  clearInterval(temporizadorQuestao);
  temporizadorQuestao = null;
}

function pedirDica() {
  if (dicaUsadaNestaPergunta || perguntaRespondida) return;
  if (pontos < REGRAS.custoDaDica) {
    $("question-feedback").textContent = "Você precisa ter pelo menos 50 pontos para pedir uma dica.";
    $("question-feedback").className = "feedback bad";
    return;
  }
  pontos -= REGRAS.custoDaDica;
  dicas++;
  dicaUsadaNestaPergunta = true;
  $("hint-box").textContent = "💡 DICA: " + perguntaEmbaralhada.hint;
  $("hint-box").classList.remove("hidden");
  $("hint-button").disabled = true;
  $("hint-button").textContent = "Dica utilizada (-50 pontos)";
  atualizarHUD();
}

function responder(indice, tempoEsgotado = false) {
  if (perguntaRespondida) return;
  perguntaRespondida = true;
  pararTemporizador();
  const p = perguntaEmbaralhada;
  const botoes = [...$("answers").children];
  botoes.forEach((b,i)=>{
    b.disabled = true;
    // Não destacar nem revelar a alternativa correta. Só marcar a escolha errada do jogador.
    if (!tempoEsgotado && indice !== p.correct && i === indice) b.classList.add("incorrect");
  });

  if (!tempoEsgotado && indice === p.correct) {
    acertos++;
    pontos += REGRAS.pontosRespostaCorreta;
    $("question-feedback").textContent = "Muito bem! Você acertou e ganhou +100 pontos." + (dicaUsadaNestaPergunta ? " A dica ajudou na sua missão!" : "");
    $("question-feedback").className = "feedback good";
  } else {
    erros++;
    vidas = Math.max(0, vidas - REGRAS.perdaDeVida);
    if (!tempoEsgotado) {
      somCaixa.pause();
      tocarEfeito(somRespostaErrada);
    }
    const mensagem = tempoEsgotado ? "Tempo esgotado! Você perdeu meio coração." : "Não foi dessa vez! Você perdeu meio coração.";
    $("question-feedback").textContent = `${mensagem} 💡 MACETE: ${p.macete}`;
    $("question-feedback").className = "feedback bad";
  }
  atualizarHUD();
  $("hint-button").classList.add("hidden");
  $("continue-button").classList.remove("hidden");
  $("continue-button").textContent = perguntaAtual === 5 && faseAtual === 3 ? "VER RESULTADO 🏆" : "CONTINUAR ▶";
}

function continuarDepoisDaPergunta() {
  pararTemporizador();
  somRespostaErrada.pause();
  $("question-modal").classList.add("hidden");
  perguntaAberta = false;
  if (blocoAtivo !== null) mundo.blocos[blocoAtivo].usado = true;
  blocoAtivo = null;
  if (vidas <= 0) {
    terminarJogo(false);
    return;
  }
  perguntaAtual++;
  if (perguntaAtual >= 6) {
    if (faseAtual < 3) {
      faseAtual++;
      perguntaAtual = 0;
      carregarFase();
    } else {
      terminarJogo(true);
    }
  }
  atualizarHUD();
}

function terminarJogo(completo) {
  musicaFundo.pause();
  jogoFinalizado = true;
  partidaCompleta = completo;
  if (completo) {
    $("result-name").textContent = jogador;
    $("result-score").textContent = pontos;
    $("result-correct").textContent = acertos;
    $("result-wrong").textContent = erros;
    $("result-hints").textContent = dicas;
    mostrarTela("result-screen");
    salvarPontuacaoOnline();
  } else {
    $("over-score").textContent = pontos;
    $("over-correct").textContent = acertos;
    $("over-wrong").textContent = erros;
    $("over-hints").textContent = dicas;
    mostrarTela("gameover-screen");
    tocarEfeito(somSemVidas);
    salvarPontuacaoOnline();
  }
}

// [NÃO MODIFICAR] Envia o resultado para o banco de dados Supabase.
async function salvarPontuacaoOnline() {
  const status = $(partidaCompleta ? "save-status" : "save-status-over");
  if (ultimaPontuacaoEnviada) return;
  ultimaPontuacaoEnviada = true;
  if (!supabaseClient) {
    status.textContent = "Ranking online ainda não configurado. Complete a configuração do Supabase no arquivo config.js.";
    status.className = "status-line bad";
    return;
  }
  status.textContent = "Enviando resultado para o ranking online...";
  const { error } = await supabaseClient.from("ranking").insert([{
    player_name: jogador,
    school: escolaJogador,
    score: pontos,
    correct_answers: acertos,
    wrong_answers: erros,
    hints_used: dicas,
    completed: partidaCompleta
  }]);
  if (error) {
    console.error(error);
    status.textContent = error.code === "PGRST204"
      ? "Atualize a tabela do ranking com database/ranking-escola.sql no Supabase."
      : "Não foi possível salvar online. Verifique a conexão e as configurações do Supabase.";
    status.className = "status-line bad";
  } else {
    status.textContent = "✅ Resultado salvo no ranking online!";
    status.className = "status-line good";
  }
}

// [NÃO MODIFICAR] Consulta e apresenta os resultados do ranking online.
async function carregarRanking() {
  if (!$("game-screen").classList.contains("hidden")) {
    musicaFundo.pause();
    pararTemporizador();
  }
  mostrarTela("ranking-screen");
  const status = $("ranking-status");
  const corpo = $("ranking-body");
  corpo.innerHTML = '<tr><td colspan="8">Carregando...</td></tr>';
  if (!supabaseClient) {
    status.textContent = "Configure o Supabase para consultar o ranking compartilhado.";
    corpo.innerHTML = '<tr><td colspan="8">Ranking ainda não configurado.</td></tr>';
    return;
  }
  const {data,error} = await supabaseClient.from("ranking")
    .select("player_name,school,score,correct_answers,hints_used,created_at,completed")
    .order("score",{ascending:false})
    .order("created_at",{ascending:true})
    .limit(50);
  if (error) {
    console.error(error);
    status.textContent = error.code === "42703"
      ? "Atualize a tabela do ranking com database/ranking-escola.sql no Supabase."
      : "Erro ao consultar o ranking. Confira as políticas e a conexão.";
    corpo.innerHTML = '<tr><td colspan="8">Não foi possível carregar.</td></tr>';
    return;
  }
  status.textContent = `Exibindo ${data.length} resultado(s) • Atualizado agora`;
  if (!data.length) {
    corpo.innerHTML = '<tr><td colspan="8">Ainda não há jogadores. Seja o primeiro!</td></tr>';
    return;
  }
  corpo.innerHTML = data.map((item,i)=>{
    const dataFormatada = new Date(item.created_at).toLocaleDateString("pt-BR");
    return `<tr><td>${i+1}</td><td>${escaparHTML(item.player_name)}</td><td>${escaparHTML(item.school || "—")}</td><td>${item.score}</td><td>${item.correct_answers}</td><td>${item.hints_used}</td><td>${dataFormatada}</td><td>${item.completed ? "Concluiu" : "Em andamento"}</td></tr>`;
  }).join("");
}

function escaparHTML(texto) {
  return String(texto).replace(/[&<>"']/g, letra => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[letra]));
}

// [ÁREA VISUAL] Esta função desenha céu, plataformas, moedas, blocos e personagem.
// Para personalizar cores e artes, trabalhe primeiro com o participante de Design.
function desenhar() {
  const fase = fases[faseAtual];
  const camera = mundo.camera;
    // Fundo de cada fase
  const fundo = fundos[faseAtual];

  if (fundo && fundo.complete && fundo.naturalWidth > 0) {
    ctx.drawImage(fundo, 0, 0, 960, 540);
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, 540);
    grad.addColorStop(0, fase.ceu);
    grad.addColorStop(1, fase.ceu2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 960, 540);
  }

  // Nuvens e colinas decorativas
  ctx.fillStyle="#ffffff99";
  for(let i=0;i<8;i++){let x=((i*190-camera*.25)%1100+1100)%1100-70;ctx.beginPath();ctx.arc(x,90+(i%3)*45,22,0,Math.PI*2);ctx.arc(x+25,83+(i%3)*45,28,0,Math.PI*2);ctx.arc(x+52,92+(i%3)*45,19,0,Math.PI*2);ctx.fill();}

  // Plataformas
  mundo.plataformas.forEach(p=>{
    const x=p.x-camera; 
if(x + p.w < -200 || x > 1000) return;
    ctx.fillStyle=fase.chao;ctx.fillRect(x,p.y,p.w,p.h);
    ctx.fillStyle="#8cf56b";ctx.fillRect(x,p.y,p.w,8);
    ctx.fillStyle="#00000018";
    for(let k=0;k<p.w;k+=28)ctx.fillRect(x+k,p.y+20,13,8);
  });

  // Moedas
  mundo.moedas.forEach(m=>{
    if(m.coletada)return;
    const x=m.x-camera;
    ctx.fillStyle="#ffdb39";ctx.beginPath();ctx.ellipse(x,m.y,10,14,0,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle="#d68b00";ctx.lineWidth=3;ctx.stroke();
  });

  // Blocos de pergunta
  mundo.blocos.forEach((b,i)=>{
    const x=b.x-camera;
    ctx.fillStyle=b.usado?"#8b7659":"#f7b733";ctx.fillRect(x,b.y,b.w,b.h);
    ctx.strokeStyle="#8a4d12";ctx.lineWidth=4;ctx.strokeRect(x,b.y,b.w,b.h);
    ctx.fillStyle="#fff";ctx.font="bold 30px Nunito";ctx.textAlign="center";ctx.fillText(b.usado?"✓":"?",x+b.w/2,b.y+31);ctx.textAlign="left";
  });

  // Portal final
  const portalX=2460-camera;
  ctx.fillStyle="#6b38ce";ctx.fillRect(portalX,365,55,105);
  ctx.strokeStyle="#e5d5ff";ctx.lineWidth=5;ctx.strokeRect(portalX,365,55,105);
  ctx.fillStyle="#fff";ctx.font="bold 13px Nunito";ctx.fillText("FIM",portalX+12,420);

  const p = mundo.player;
  desenharJulix(p, camera);

  // Faixa superior com o nome da fase e o progresso no percurso.
  ctx.save();
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvas.width, 48);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 24px Nunito";
  ctx.textBaseline = "middle";
  ctx.fillText(fase.nome, 25, 24);

  const larguraProgresso = 175;
  const inicioProgresso = canvas.width - 25 - larguraProgresso;
  ctx.fillStyle = "#484848";
  ctx.fillRect(inicioProgresso, 18, larguraProgresso, 12);
  ctx.fillStyle = "#4cf56b";
  ctx.fillRect(inicioProgresso, 18, larguraProgresso * Math.min(1, p.x / 2460), 12);
  ctx.restore();
}

function desenharJulix(p, camera) {
  let sprite = spritesJulix.parado;
  if (!p.noChao) {
    sprite = p.vy < 0 ? spritesJulix.pulando : spritesJulix.caindo;
  } else if (p.vx !== 0) {
    sprite = Math.floor(p.tempoCorrida * 8) % 2 === 0
      ? spritesJulix.correndo1 : spritesJulix.correndo2;
  }

  const quadro = [sprite, spritesJulix.parado, { imagem: mascot }]
    .find(({ imagem }) => imagem.complete && imagem.naturalWidth > 0);
  if (!quadro) {
    ctx.fillStyle = "#f28b27";
    ctx.fillRect(p.x - camera, p.y, p.w, p.h);
    return;
  }

  // Use a base da caixa de colisão para manter os pés alinhados com a plataforma.
  const {
    imagem,
    base = imagem.naturalHeight,
    largura: larguraOriginal = imagem.naturalWidth,
    altura: alturaOriginal = imagem === mascot ? imagem.naturalHeight : alturaQuadroJulix
  } = quadro;
  const altura = 64;
  const largura = altura * larguraOriginal / alturaOriginal;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(Math.round(p.x - camera + p.w / 2), Math.round(p.y + p.h));
  ctx.scale(p.direcao, 1);
  ctx.drawImage(imagem, 0, base - alturaOriginal, larguraOriginal, alturaOriginal,
    -largura / 2, -altura, largura, altura);
  ctx.restore();
}

// [NÃO MODIFICAR SEM ORIENTAÇÃO] Física, colisões e detecção dos blocos.
function atualizarFisica(delta) {
  const p=mundo.player;
  if (delta <= 0) return;
  const velocidade=MOVIMENTO.velocidade;
  p.vx=0;
  if (mundo.teclas.ArrowLeft || mundo.teclas.a || mundo.teclas.A || toquesAtivos.has("esquerda")) p.vx = -velocidade;
  if (mundo.teclas.ArrowRight || mundo.teclas.d || mundo.teclas.D || toquesAtivos.has("direita")) p.vx = velocidade;
  if (p.vx !== 0) p.direcao = Math.sign(p.vx);
  p.x+=p.vx*delta;
  p.x=Math.max(0,Math.min(2510,p.x));

  const querPular = mundo.teclas[" "] || mundo.teclas.ArrowUp || mundo.teclas.w ||
    mundo.teclas.W || puloToquePendente || toquesAtivos.has("pular");
  puloToquePendente = false;
  if (querPular && p.noChao) {
    p.vy=-MOVIMENTO.forcaDoPulo;p.noChao=false;
  }
  p.vy+=MOVIMENTO.gravidade*delta;
  p.y+=p.vy*delta;
  p.noChao=false;

  mundo.plataformas.forEach(pl=>{
    if(p.x+p.w>pl.x&&p.x<pl.x+pl.w&&p.y+p.h>=pl.y&&p.y+p.h<=pl.y+22&&p.vy>=0){
      p.y=pl.y-p.h;p.vy=0;p.noChao=true;
    }
  });
  p.tempoCorrida = p.noChao && p.vx !== 0 ? p.tempoCorrida + delta : 0;
  if (p.y > 560) {
    p.y = 300;
    p.vy = 0;
    vidas = Math.max(0, vidas - REGRAS.perdaDeVida);
    atualizarHUD();
    if (vidas <= 0) {
      terminarJogo(false);
      return;
    }
  }

  mundo.moedas.forEach(m=>{
    if(!m.coletada&&Math.abs((p.x+p.w/2)-m.x)<24&&Math.abs((p.y+p.h/2)-m.y)<35){
      m.coletada=true;pontos+=REGRAS.pontosPorMoeda;atualizarHUD();
      tocarEfeito(somMoeda);
    }
  });
  mundo.blocos.forEach((b,i)=>{
    if(!b.usado&&p.x+p.w>b.x&&p.x<b.x+b.w&&p.y+p.h>b.y&&p.y<b.y+b.h){
      abrirPergunta(i);
    }
  });
  mundo.camera=Math.max(0,Math.min(1600,p.x-300));
}

function loop(tempo) {
  if(jogoFinalizado||$("game-screen").classList.contains("hidden"))return;
  if(!mundo.ultimoTempo)mundo.ultimoTempo=tempo;
  const delta=Math.min((tempo-mundo.ultimoTempo)/1000,.035);
  mundo.ultimoTempo=tempo;
  if(!pausado&&!perguntaAberta)atualizarFisica(delta);
  desenhar();
  quadroDoJogo = requestAnimationFrame(loop);
}

function pausar() {
  pausado=!pausado;
  if (pausado) limparToques();
  $("pause-overlay").classList.toggle("hidden",!pausado);
  $("pause-button").textContent = pausado ? "Continuar" : "Pausar";
}
function reiniciar() {
  $("player-name").value = jogador;
  $("player-school").value = escolaJogador;
  iniciarJogo();
}

$("start-button").addEventListener("click",iniciarJogo);
$("player-name").addEventListener("keydown",e=>{if(e.key==="Enter")iniciarJogo();});
$("show-ranking-top").addEventListener("click",carregarRanking);
$("show-ranking-home").addEventListener("click",carregarRanking);
$("close-ranking").addEventListener("click",()=>mostrarTela("home-screen"));
$("refresh-ranking").addEventListener("click",carregarRanking);
$("hint-button").addEventListener("click",pedirDica);
$("continue-button").addEventListener("click",continuarDepoisDaPergunta);
$("pause-button").addEventListener("click",pausar);
$("resume-button").addEventListener("click",pausar);
$("result-ranking").addEventListener("click",carregarRanking);
$("over-ranking").addEventListener("click",carregarRanking);
$("play-again").addEventListener("click",reiniciar);
$("retry-button").addEventListener("click",reiniciar);

botoesToque.forEach(botao => {
  const acao = botao.dataset.acaoToque;
  botao.addEventListener("pointerdown", evento => {
    if (evento.button !== 0 || pausado || perguntaAberta || toquesAtivos.has(acao)) return;
    evento.preventDefault();
    botao.setPointerCapture(evento.pointerId);
    toquesAtivos.set(acao, evento.pointerId);
    if (acao === "pular") puloToquePendente = true;
    botao.classList.add("ativo");
  });
  const soltar = evento => {
    if (toquesAtivos.get(acao) !== evento.pointerId) return;
    toquesAtivos.delete(acao);
    if (acao === "pular" && evento.type !== "pointerup") puloToquePendente = false;
    botao.classList.remove("ativo");
  };
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(tipo => botao.addEventListener(tipo, soltar));
});

window.addEventListener("keydown",e=>{
  if ($("game-screen").classList.contains("hidden") || perguntaAberta || pausado) return;
  if(["ArrowLeft","ArrowRight","ArrowUp"," "].includes(e.key))e.preventDefault();
  mundo.teclas[e.key]=true;
});
window.addEventListener("keyup",e=>{mundo.teclas[e.key]=false;});
window.addEventListener("blur", () => {
  mundo.teclas = {};
  limparToques();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) limparToques();
});
document.addEventListener("click", tocarMusicaInicial);
document.addEventListener("keydown", tocarMusicaInicial);
mostrarTela("home-screen");
