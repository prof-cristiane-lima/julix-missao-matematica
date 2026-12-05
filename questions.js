/*
  ARQUIVO: questions.js
  FUNÇÃO: guardar as quatro fases e 24 perguntas de Matemática.

  [PODE MODIFICAR]
  - nome e ano: nome exibido da fase e ano escolar.
  - ceu, ceu2 e chao: cores do cenário (use códigos hexadecimais).
  - q: enunciado; a: alternativas; correct: índice da resposta certa (0=A, 1=B, 2=C, 3=D).
  - hint: dica opcional que o jogador pode solicitar por 50 pontos.
  - macete: orientação exibida quando o jogador erra ou o tempo termina. Não deve conter a resposta.
  - difficulty: use somente FÁCIL ou DIFÍCIL.

  [NÃO MODIFICAR SEM ORIENTAÇÃO]
  Preserve os nomes dos campos e mantenha 6 perguntas em cada fase.
  O jogo embaralha a ordem das perguntas e das alternativas automaticamente.
*/

const fases = [
  {
    nome: "Floresta dos Números", ano: "6º ANO",
    ceu: "#79d9ff", ceu2: "#c8f3ff", chao: "#38a84a",
    perguntas: [
      {
        q: "Quanto é 7 × 8?",
        a: ["54", "56", "60", "64"],
        correct: 1,
        hint: "Pense na tabuada do 7 ou do 8.",
        macete: "Na multiplicação, você pode trocar a ordem dos fatores. Se lembrar de 8 × 7, chegará ao mesmo resultado.",
        difficulty: "FÁCIL",
      },
      {
        q: "Qual fração representa a metade de um inteiro?",
        a: ["1/2", "1/3", "1/4", "2/3"],
        correct: 0,
        hint: "Pense em dividir algo em partes iguais.",
        macete: "Na fração, o denominador indica em quantas partes iguais o inteiro foi dividido.",
        difficulty: "FÁCIL",
      },
      {
        q: "Um retângulo tem 4 cm de largura e 3 cm de altura. Qual é sua área?",
        a: ["7 cm²", "12 cm²", "14 cm²", "24 cm²"],
        correct: 1,
        hint: "Área mede a superfície que fica dentro da figura.",
        macete: "Para calcular a área do retângulo, identifique a base e a altura e use a multiplicação.",
        difficulty: "FÁCIL",
      },
      {
        q: "Quanto é 3/5 de 20?",
        a: ["8", "10", "12", "15"],
        correct: 2,
        hint: "Descubra primeiro quanto vale 1/5.",
        macete: "Para encontrar uma fração de uma quantidade, divida pelo denominador e depois multiplique pelo numerador.",
        difficulty: "DIFÍCIL",
      },
      {
        q: "Um terreno retangular mede 5 m de comprimento e 3 m de largura. Qual é seu perímetro?",
        a: ["8 m", "15 m", "16 m", "30 m"],
        correct: 2,
        hint: "Perímetro é a medida de toda a volta da figura.",
        macete: "Some os quatro lados. Em um retângulo, os lados opostos têm medidas iguais.",
        difficulty: "DIFÍCIL",
      },
      {
        q: "Quanto é 2,4 + 1,35?",
        a: ["3,65", "3,75", "3,85", "4,75"],
        correct: 1,
        hint: "Organize os números com as vírgulas alinhadas.",
        macete: "Na adição de decimais, alinhe vírgula com vírgula e complete com zeros se necessário.",
        difficulty: "DIFÍCIL",
      },
    ]
  },
  {
    nome: "Laboratório dos Desafios", ano: "7º ANO",
    ceu: "#78cfff", ceu2: "#d7f6ff", chao: "#268f77",
    perguntas: [
      {
        q: "Quanto é -3 + 8?",
        a: ["-11", "-5", "5", "11"],
        correct: 2,
        hint: "Imagine uma reta numérica: comece no -3 e avance 8 unidades.",
        macete: "Na soma de números com sinais diferentes, compare os valores absolutos e mantenha o sinal do número de maior valor absoluto.",
        difficulty: "FÁCIL",
      },
      {
        q: "Quanto é 10% de 100?",
        a: ["1", "10", "20", "50"],
        correct: 1,
        hint: "Porcentagem significa uma quantidade em cada 100.",
        macete: "Para calcular uma porcentagem simples, transforme o percentual em uma fração de denominador 100.",
        difficulty: "FÁCIL",
      },
      {
        q: "Resolva: x + 5 = 12.",
        a: ["5", "6", "7", "8"],
        correct: 2,
        hint: "Pense em qual operação desfaz a adição de 5.",
        macete: "Para deixar a incógnita sozinha, faça a operação inversa nos dois lados da igualdade.",
        difficulty: "FÁCIL",
      },
      {
        q: "Qual é o volume de um bloco de 2 cm × 3 cm × 2 cm?",
        a: ["7 cm³", "10 cm³", "12 cm³", "14 cm³"],
        correct: 2,
        hint: "Volume mede o espaço ocupado por um sólido.",
        macete: "Em um bloco retangular, multiplique as três dimensões: comprimento, largura e altura.",
        difficulty: "DIFÍCIL",
      },
      {
        q: "Três cadernos custam R$ 12. Quanto custam cinco cadernos pelo mesmo preço unitário?",
        a: ["R$ 15", "R$ 18", "R$ 20", "R$ 24"],
        correct: 2,
        hint: "Descubra primeiro o preço de um caderno.",
        macete: "Em problemas de preço proporcional, encontre o valor de uma unidade e multiplique pela nova quantidade.",
        difficulty: "DIFÍCIL",
      },
      {
        q: "Um triângulo tem base de 8 cm e altura de 5 cm. Qual é sua área?",
        a: ["13 cm²", "20 cm²", "40 cm²", "80 cm²"],
        correct: 1,
        hint: "A área do triângulo está relacionada à área de um retângulo com a mesma base e altura.",
        macete: "A fórmula da área do triângulo usa base e altura; lembre que o triângulo ocupa metade do retângulo correspondente.",
        difficulty: "DIFÍCIL",
      },
    ]
  },
  {
    nome: "Cidade da Álgebra", ano: "8º ANO",
    ceu: "#8e9df4", ceu2: "#e4dcff", chao: "#5963b9",
    perguntas: [
      {
        q: "Quanto é 2³?",
        a: ["5", "6", "8", "9"],
        correct: 2,
        hint: "O expoente indica quantas vezes a base aparece como fator.",
        macete: "Potenciação é uma multiplicação de fatores iguais. Leia a base e o expoente separadamente.",
        difficulty: "FÁCIL",
      },
      {
        q: "Qual é a raiz quadrada de 81?",
        a: ["7", "8", "9", "10"],
        correct: 2,
        hint: "Procure um número que multiplicado por ele mesmo resulte em 81.",
        macete: "A raiz quadrada desfaz a potência de expoente 2. Pense nos quadrados perfeitos conhecidos.",
        difficulty: "FÁCIL",
      },
      {
        q: "Se x = 3, quanto vale 2x + 1?",
        a: ["5", "6", "7", "8"],
        correct: 2,
        hint: "Substitua a letra pelo valor informado.",
        macete: "Em expressões algébricas, substitua a variável pelo número e respeite a ordem das operações.",
        difficulty: "FÁCIL",
      },
      {
        q: "Qual é a média aritmética de 6, 8 e 10?",
        a: ["7", "8", "9", "10"],
        correct: 1,
        hint: "A média considera todos os valores do conjunto.",
        macete: "Para calcular a média aritmética simples, some os valores e divida pela quantidade de valores.",
        difficulty: "DIFÍCIL",
      },
      {
        q: "Resolva a equação 2x + 4 = 10.",
        a: ["2", "3", "4", "7"],
        correct: 1,
        hint: "Retire primeiro o número que está somando; depois observe o fator de x.",
        macete: "Resolva equações em etapas: desfaça primeiro a soma ou subtração e depois a multiplicação ou divisão.",
        difficulty: "DIFÍCIL",
      },
      {
        q: "Qual é a mediana dos números 4, 7 e 9?",
        a: ["4", "7", "8", "9"],
        correct: 1,
        hint: "Coloque os valores em ordem e observe o que fica no meio.",
        macete: "A mediana é o valor central depois de ordenar os dados. Se houver quantidade par, faça a média dos dois centrais.",
        difficulty: "DIFÍCIL",
      },
    ]
  },
  {
    nome: "Castelo da Matemática", ano: "9º ANO",
    ceu: "#f4b96b", ceu2: "#ffe8ba", chao: "#a66a39",
    perguntas: [
      {
        q: "Quanto é √49?",
        a: ["6", "7", "8", "9"],
        correct: 1,
        hint: "Pense no número que elevado ao quadrado produz 49.",
        macete: "Para encontrar uma raiz quadrada exata, procure o número que, multiplicado por ele mesmo, forma o radicando.",
        difficulty: "FÁCIL",
      },
      {
        q: "Se y = 2x + 1, quanto vale y quando x = 3?",
        a: ["5", "6", "7", "8"],
        correct: 2,
        hint: "Substitua x pelo valor informado e respeite a ordem das operações.",
        macete: "Em uma função, substitua a variável pelo valor dado. Faça primeiro a multiplicação e depois a adição.",
        difficulty: "FÁCIL",
      },
      {
        q: "Qual é a solução positiva de x² = 36?",
        a: ["4", "5", "6", "9"],
        correct: 2,
        hint: "Procure o número positivo que elevado ao quadrado resulta em 36.",
        macete: "Uma equação do tipo x² = a pode ser resolvida usando a raiz quadrada. Observe se o enunciado pede a solução positiva.",
        difficulty: "FÁCIL",
      },
      {
        q: "Ao lançar um dado comum, qual é a probabilidade de sair um número par?",
        a: ["1/6", "2/6", "3/6", "5/6"],
        correct: 2,
        hint: "Liste os resultados pares possíveis e compare com todos os resultados do dado.",
        macete: "Probabilidade é a razão entre o número de casos favoráveis e o número de casos possíveis, quando todos têm a mesma chance.",
        difficulty: "DIFÍCIL",
      },
      {
        q: "Resolva a equação 3x - 6 = 12.",
        a: ["4", "5", "6", "8"],
        correct: 2,
        hint: "Desfaça primeiro a subtração e depois a multiplicação.",
        macete: "Para resolver uma equação do 1º grau, use operações inversas para deixar a incógnita isolada.",
        difficulty: "DIFÍCIL",
      },
      {
        q: "Em dois triângulos semelhantes, um lado de 4 cm corresponde a um lado de 8 cm. Qual é o fator de ampliação?",
        a: ["1", "2", "3", "4"],
        correct: 1,
        hint: "Compare a medida maior com a medida correspondente menor.",
        macete: "Em figuras semelhantes, compare lados correspondentes por meio de uma divisão. A mesma razão vale para os demais lados.",
        difficulty: "DIFÍCIL",
      },
    ]
  }
]

// [NÃO MODIFICAR] Mantém as alternativas como texto simples para o jogo.
fases.forEach(fase => fase.perguntas.forEach(p => p.a = p.a.map(opcao => String(opcao))));
