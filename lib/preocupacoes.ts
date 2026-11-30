/**
 * Atlas Habilidades: páginas de entrada pela preocupação da família ("meu filho troca letras").
 * Cada página explica, indica o teste gratuito, dá orientações para casa e lista o material
 * que já existe no catálogo (por slug). Só entra aqui o que tem material pronto.
 */

export type Teste = "consciencia" | "fluencia" | "olhar";

export type Preocupacao = {
  slug: string;
  frase: string; // como o pai diz
  titulo: string; // título da página (SEO)
  descricao: string; // meta description
  emoji: string;
  intro: string;
  porTras: [string, string][]; // causas comuns: [título, explicação]
  teste: { qual: Teste; texto: string };
  emCasa: string[];
  material: string[]; // slugs do catálogo (apostila, treino, kit) ou "viva:slug"
  ajuda: string;
  faq: [string, string][];
};

export const PREOCUPACOES: Preocupacao[] = [
  {
    slug: "troca-de-letras",
    frase: "Meu filho troca letras",
    titulo: "Meu filho troca letras ao ler e escrever: o que fazer em casa",
    descricao: "Troca de T e D, P e B, F e V: por que acontece, como identificar e atividades para treinar em casa, 10 minutos por dia, com treino gratuito para imprimir.",
    emoji: "🔁",
    intro: "Escrever “dadu” no lugar de “tatu” ou ler “bato” no lugar de “pato” é muito comum na alfabetização. Na maioria das vezes, a troca acontece entre letras de sons parecidos e diminui com treino direcionado: ouvir a diferença, sentir a diferença na boca e só depois escrever.",
    porTras: [
      ["Sons parecidos", "T e D, P e B, F e V, C e G, S e Z são pares que se fazem com a boca na mesma posição. A única diferença é a vibração da garganta: o D vibra, o T não. Para o ouvido da criança, eles ainda soam quase iguais."],
      ["Consciência fonológica ainda em construção", "Para escrever a letra certa, a criança precisa perceber o som isolado dentro da palavra. Se ela ainda não separa bem os sons, a escrita sai aproximada."],
      ["Pressa e automatização", "Às vezes ela sabe a diferença, mas troca quando escreve rápido ou lê com pressa. Aí o treino é de atenção e de leitura cuidadosa."],
    ],
    teste: { qual: "fluencia", texto: "No teste de fluência, você marca o tipo de cada erro. Se aparecerem várias trocas de letra, o resultado mostra isso e indica o treino certo. Se a criança ainda não lê, comece pelo teste de consciência fonológica." },
    emCasa: [
      "Mão na garganta: diga “ta-ta-ta” e “da-da-da” com a mão no pescoço da criança. No D, a garganta vibra; no T, não. Depois ela mesma testa.",
      "Ditado de pares: fale palavras como tatu, dado, tela, dela, e ela levanta um cartão com T ou D antes de escrever.",
      "Um par por vez: treine T e D até firmar, só então passe para P e B ou F e V. Misturar tudo confunde.",
      "Leia junto apontando com o dedo, devagar, e peça para ela conferir a palavra antes de seguir.",
    ],
    material: ["treino-t-ou-d", "/fluencia", "ouvir-as-letras", "viva:ouvir-as-letras"],
    ajuda: "Se as trocas aparecem também na fala (a criança fala “dadu” em vez de “tatu”), ou se continuam depois de alguns meses de treino, depois dos 8 anos, converse com a escola e procure um fonoaudiólogo.",
    faq: [
      ["Trocar letras é normal?", "Na alfabetização, sim: até os 7 ou 8 anos é comum trocar letras de sons parecidos. O que importa é ver se a troca diminui com o treino."],
      ["Troca de letras é dislexia?", "Não necessariamente. A maioria das trocas é parte do aprendizado. Só um profissional pode avaliar dislexia, e ele olha muito mais do que as trocas: leitura, memória, histórico da criança e da família."],
      ["Quanto tempo de treino por dia?", "De 5 a 10 minutos, todos os dias, rende mais do que uma hora no fim de semana. O treino T ou D tem 30 folhas pensadas para isso: uma por dia."],
    ],
  },
  {
    slug: "le-devagar",
    frase: "Meu filho lê muito devagar",
    titulo: "Meu filho lê muito devagar: como ajudar a ganhar fluência leitora",
    descricao: "Leitura lenta, silabada ou com muitas pausas: o que é fluência leitora, quantas palavras por minuto esperar e como treinar em casa com leitura repetida, 15 minutos por dia.",
    emoji: "🐢",
    intro: "A criança já sabe ler, mas cada frase é um esforço: lê silabando, para, volta, perde o fio. Isso é falta de fluência leitora, e fluência se treina. Com a leitura repetida, um texto curto lido três vezes por dia, a maioria das crianças ganha velocidade e segurança em poucas semanas.",
    porTras: [
      ["Decodificação ainda lenta", "Ela ainda precisa juntar as letras uma a uma. Enquanto a decodificação não fica automática, a leitura sai silabada."],
      ["Pouca prática de leitura em voz alta", "Fluência vem de volume: ler muitas vezes os mesmos textos até eles saírem com naturalidade. Muitas crianças leem pouco em voz alta fora da escola."],
      ["Insegurança", "Algumas leem devagar por medo de errar. Ler textos fáceis, várias vezes, com alguém ao lado que não corrige a cada palavra, devolve a confiança."],
    ],
    teste: { qual: "fluencia", texto: "Em 10 minutos, o teste de fluência leitora mede quantas palavras corretas por minuto a criança lê, com que precisão e se entende o texto. O resultado mostra o perfil de leitor e o programa certo para ele." },
    emCasa: [
      "Leitura repetida: escolha um texto curto e fácil. A criança lê três vezes seguidas; na terceira, quase sempre sai mais rápido e com mais expressão.",
      "Leitura em eco: você lê uma frase com expressão e ela repete a mesma frase, olhando o texto.",
      "Leitura em dupla: vocês leem juntos, em voz alta, no mesmo ritmo. Você puxa um pouco a velocidade.",
      "Meça uma vez por semana: 1 minuto de leitura, contando as palavras certas. Ver o número subir motiva muito.",
    ],
    material: ["/fluencia", "leitor-30-dias", "ler-bonito", "leitor-fluente"],
    ajuda: "Se a leitura não evolui depois de 2 ou 3 meses de treino diário, ou se a criança tem muita dificuldade para reconhecer letras e sons, converse com a escola e procure um fonoaudiólogo ou psicopedagogo.",
    faq: [
      ["Quantas palavras por minuto uma criança deve ler?", "Nas avaliações de fluência aplicadas no 2º ano, o leitor fluente lê mais de 65 palavras corretas por minuto, com pelo menos 90% de precisão. Nos anos seguintes a velocidade continua crescendo. O mais importante é comparar a criança com ela mesma."],
      ["Ler rápido é o objetivo?", "Não. O objetivo é ler sem esforço, para sobrar atenção para entender. Velocidade, precisão e expressão andam juntas."],
      ["O que é leitura repetida?", "É ler o mesmo texto curto mais de uma vez seguida. É uma das estratégias com mais evidência para desenvolver fluência, e é a base do programa Leitor em 30 Dias."],
    ],
  },
  {
    slug: "nao-junta-silabas",
    frase: "Meu filho não junta as sílabas",
    titulo: "Meu filho não consegue juntar as sílabas: como ajudar a começar a ler",
    descricao: "A criança conhece as letras mas não consegue juntar e ler: o papel da consciência fonológica, como identificar e atividades para fazer em casa, com teste e materiais gratuitos.",
    emoji: "🧩",
    intro: "Ela conhece as letras, sabe o BA, o BE, mas não consegue juntar para ler BOLA. Esse é um dos momentos mais comuns de travar na alfabetização. Quase sempre o que falta é a consciência fonológica: perceber, de ouvido, que as palavras são feitas de pedaços e sons que se juntam.",
    porTras: [
      ["Consciência fonológica", "Antes de juntar letras no papel, a criança precisa juntar sons de ouvido: ouvir BO e LA e descobrir BOLA. Se isso ainda é difícil falando, será mais difícil lendo."],
      ["Letras sem som", "Muitas crianças aprendem o nome das letras (bê, cê, dê) e não o som delas. Para ler, o que importa é o som."],
      ["Salto grande demais", "Ir direto das letras para frases cansa. O caminho é: sons, sílabas, palavras curtas e só depois frases."],
    ],
    teste: { qual: "consciencia", texto: "Em 10 minutos, só com a voz, o teste de consciência fonológica mostra se a criança já percebe rimas, sílabas e sons, e em que ponto do caminho ela está." },
    emCasa: [
      "Palmas nas sílabas: fale palavras e batam uma palma em cada pedaço: SA-PA-TO, três palmas.",
      "Robô que fala devagar: você fala a palavra em pedaços (CA... SA) e ela descobre qual é.",
      "Som da letra, não o nome: o M faz /mmm/, o S faz /sss/. Ensine o som, alongando.",
      "Leia palavras curtas e conhecidas, de duas sílabas, apontando com o dedo, antes de partir para frases.",
    ],
    material: ["/consciencia-fonologica", "brincar-com-as-palavras", "viva:brincar-com-as-palavras", "ouvir-as-letras", "primeiras-leituras", "alem-do-ba-be-bi"],
    ajuda: "Se a criança tem mais de 7 anos e ainda não percebe rimas e sílabas falando, ou se também tem dificuldade para falar algumas palavras, converse com a escola e procure um fonoaudiólogo.",
    faq: [
      ["Com que idade a criança deve juntar as sílabas?", "Em geral, durante o 1º ano, entre os 6 e os 7 anos. Cada criança tem seu ritmo; o importante é ela avançar um pouquinho de cada vez."],
      ["É melhor ensinar pelo nome ou pelo som das letras?", "Para ler, pelo som. O nome ajuda a conversar sobre as letras, mas é o som que se junta para formar as palavras."],
      ["Quanto tempo por dia?", "15 minutos, todos os dias, com brincadeiras de sons e um pouco de leitura de palavras. Pouco e frequente funciona melhor do que muito e raro."],
    ],
  },
  {
    slug: "le-mas-nao-entende",
    frase: "Meu filho lê, mas não entende",
    titulo: "Meu filho lê, mas não entende o que leu: como trabalhar a compreensão",
    descricao: "A criança lê em voz alta, mas não sabe contar o que leu: por que acontece, como identificar e estratégias de compreensão leitora para usar em casa.",
    emoji: "🤔",
    intro: "Ela lê o texto inteiro, sem errar, e quando você pergunta do que se tratava, não sabe dizer. Ler e entender são coisas diferentes: a leitura em voz alta é só a porta de entrada. A compreensão se ensina com perguntas, conversa e textos variados.",
    porTras: [
      ["Leitura ainda pesada", "Se toda a atenção vai para decifrar as palavras, não sobra energia para o sentido. Melhorar a fluência costuma melhorar a compreensão."],
      ["Vocabulário", "Uma ou duas palavras desconhecidas no lugar errado derrubam o sentido de um parágrafo inteiro."],
      ["Leitura passiva", "Muitas crianças leem como quem cumpre uma tarefa, sem se perguntar nada. Bons leitores conversam com o texto: preveem, imaginam, conferem."],
    ],
    teste: { qual: "fluencia", texto: "O teste de fluência leitora termina com cinco perguntas sobre o texto. Ele mostra se o problema está na leitura (velocidade e precisão) ou na compreensão, e indica o caminho para cada caso." },
    emCasa: [
      "Antes de ler: olhe o título e as imagens e pergunte “do que você acha que vai falar?”.",
      "Durante: pare uma vez no meio e pergunte “o que aconteceu até aqui?”.",
      "Depois: peça para ela contar a história com as próprias palavras, como se fosse para um amigo.",
      "Palavras novas: anote 2 ou 3 por texto, converse sobre o sentido e use-as no dia seguinte.",
    ],
    material: ["/fluencia", "leitor-fluente", "textos-do-dia-a-dia", "viva:textos-do-dia-a-dia", "versos-de-bolso"],
    ajuda: "Se a criança também tem dificuldade para entender textos lidos em voz alta por você, ou para seguir instruções faladas, vale conversar com a escola e procurar uma avaliação com fonoaudiólogo ou psicopedagogo.",
    faq: [
      ["Por que ela lê bem e não entende?", "Às vezes ela lê bem as palavras, mas ainda com esforço, e a atenção vai toda para isso. Outras vezes falta vocabulário ou o hábito de pensar sobre o texto. O teste de fluência ajuda a separar uma coisa da outra."],
      ["Ler em voz alta ou em silêncio?", "Os dois. Em voz alta você acompanha a fluência; em silêncio ela treina ler para si. Depois, sempre uma conversa sobre o que leu."],
      ["Que tipo de texto usar?", "Variar: histórias, notícias curtas, receitas, poemas, bilhetes. Cada tipo pede um jeito de ler e amplia o vocabulário."],
    ],
  },
  {
    slug: "nao-sabe-as-letras",
    frase: "Meu filho ainda não sabe as letras",
    titulo: "Meu filho ainda não conhece as letras: como ensinar o alfabeto em casa",
    descricao: "Como ensinar as letras e o som de cada uma em casa, com brincadeiras de 15 minutos, teste de consciência fonológica e materiais para imprimir.",
    emoji: "🔤",
    intro: "Conhecer as letras é saber três coisas: a forma, o nome e, principalmente, o som de cada uma. Decorar o alfabeto em ordem ajuda pouco. O que faz diferença é ligar cada letra a um som e a palavras que a criança já conhece, um pouco por dia, brincando.",
    porTras: [
      ["Muitas letras de uma vez", "Apresentar o alfabeto inteiro ao mesmo tempo confunde. Algumas letras por semana, com repetição, funcionam melhor."],
      ["Letra sem significado", "A letra precisa se ligar a algo da vida da criança: o M de mamãe, o B de bola, a primeira letra do próprio nome."],
      ["Ouvido ainda em treino", "Se a criança ainda não percebe sons nas palavras faladas, a letra fica sem função. Brincar com rimas e sílabas prepara o terreno."],
    ],
    teste: { qual: "consciencia", texto: "O teste de consciência fonológica, feito só com a voz, mostra se a criança já percebe os sons que as letras vão representar. Ele indica por onde começar." },
    emCasa: [
      "Comece pelas letras do nome dela e da família.",
      "Ensine o som junto com a letra: M faz /mmm/, como em macaco.",
      "Caça às letras: procurem a letra da semana em embalagens, placas e livros.",
      "Massinha, areia e dedo no ar: desenhar a letra com o corpo ajuda a memorizar a forma.",
    ],
    material: ["/consciencia-fonologica", "ouvir-as-letras", "viva:ouvir-as-letras", "brincar-com-as-palavras", "escrever-o-nome"],
    ajuda: "Se a criança tem mais de 6 anos e não guarda o nome nem o som de nenhuma letra mesmo com treino frequente, converse com a escola e procure um fonoaudiólogo.",
    faq: [
      ["Com que idade a criança deve conhecer as letras?", "Muitas crianças conhecem várias letras aos 5 anos, e a maioria aprende o alfabeto completo ao longo do 1º ano. O ritmo varia bastante."],
      ["Começar pelas maiúsculas ou minúsculas?", "Pela letra de forma maiúscula, que é mais simples de traçar e de reconhecer. As minúsculas vêm depois."],
      ["Precisa decorar o alfabeto em ordem?", "Não é o mais importante. Saber o som de cada letra e reconhecê-la fora de ordem vale mais para começar a ler."],
    ],
  },
];

export const preocupacao = (slug: string) => PREOCUPACOES.find((p) => p.slug === slug);
