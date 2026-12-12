/**
 * Dúvidas comuns das famílias, respondidas em páginas próprias (/duvidas/<slug>).
 * Fazem parte do Guia dos Pais: usam o formato Artigo (lib/guia/tipos.ts) e o componente <ArtigoGuia>.
 * Artigos novos ficam em lib/guia/artigos/, um arquivo por artigo.
 */
import { APOSTILAS, KITS } from "./apostilas";
import { REF, type Artigo } from "./guia/tipos";
import { NOVOS } from "./guia/artigos";

export type Duvida = Artigo & { grupo: "ano" | "geral"; ano?: string };

const ATUALIZADO = "2026-11-30";

const ANOS_TXT: Record<string, { intro: string[]; casa: string[] }> = {
  "1": {
    intro: [
      "O 1º ano é o ano da alfabetização. A criança descobre que as palavras são feitas de sons, aprende as letras e os sons que elas representam e começa a ler e escrever palavras e frases curtas. Pela BNCC, a alfabetização deve estar consolidada até o fim do 2º ano, então é normal que, no 1º ano, a leitura ainda esteja no começo.",
      "Na Matemática, o foco é entender o que os números querem dizer: contar objetos, ler e escrever números até 100, comparar quantidades e resolver pequenas somas e subtrações com material concreto. Em Ciências, a criança conhece o próprio corpo, os cuidados com a saúde, os materiais do dia a dia e as mudanças entre o dia e a noite.",
    ],
    casa: ["Brincar com rimas, parlendas e sílabas (bater palmas a cada pedaço da palavra).", "Ler em voz alta todos os dias, apontando as palavras de vez em quando.", "Contar tudo: degraus, frutas, carros de uma cor.", "Deixar a criança escrever do jeito dela (lista de compras, bilhete) e conversar sobre como pensou."],
  },
  "2": {
    intro: [
      "No 2º ano a alfabetização se consolida: a criança passa a ler frases e pequenos textos com mais fluência, aprende as sílabas mais difíceis (como BR, LH, NH) e começa a cuidar da ortografia. Ela também escreve textos com função, como bilhetes, listas e convites, e reconta histórias.",
      "Na Matemática entram o sistema de numeração decimal (unidades, dezenas e centenas), somas e subtrações com reagrupamento, dinheiro, calendário e relógio. Em Ciências, a criança estuda os seres vivos e seus ambientes, as plantas, os animais e a relação entre luz, sombra e Sol.",
    ],
    casa: ["Pedir que a criança leia placas, rótulos e receitas.", "Escrever juntos bilhetes e convites de verdade.", "Brincar de mercadinho com moedas e notas.", "Usar o calendário da casa para contar quantos dias faltam para uma data."],
  },
  "3": {
    intro: [
      "No 3º ano a criança já lê e passa a ler para aprender: ganha fluência, entende textos maiores e começa a estudar regras de ortografia (R e RR, S e SS, M antes de P e B), pontuação e parágrafo. Também conhece gêneros como fábulas e poemas e aprende a reconhecer substantivos e adjetivos.",
      "Na Matemática chegam a multiplicação e a tabuada, a divisão como repartir e agrupar, as medidas de comprimento, massa e capacidade, tabelas e gráficos e as primeiras frações (metade, terço, quarto). Em Ciências, os temas são o ciclo de vida dos animais, som e vibração, solo, água e ar, e o céu.",
    ],
    casa: ["Ler junto livros com capítulos e conversar sobre o que aconteceu.", "Cozinhar medindo ingredientes com copo medidor e balança.", "Repartir lanches e brinquedos em partes iguais.", "Jogar jogos de cartas e de tabuleiro que envolvam somar e multiplicar pontos."],
  },
  "4": {
    intro: [
      "No 4º ano a leitura fica mais exigente: livros com capítulos, leitura de inferência (entender o que não está escrito com todas as letras) e gêneros do cotidiano, como notícia, carta e receita. Entram os verbos e tempos verbais e a acentuação.",
      "Na Matemática, a criança multiplica e divide números maiores, compara frações equivalentes, conhece os números decimais pelo dinheiro e calcula área e perímetro. Em Ciências, estuda cadeias alimentares, microrganismos, misturas e transformações, pontos cardeais e o movimento aparente do Sol.",
    ],
    casa: ["Ler notícias para crianças e conversar sobre elas.", "Fazer contas de troco e comparar preços no mercado.", "Medir a área de um cômodo com fita métrica.", "Observar fermento, iogurte ou mofo para falar de microrganismos."],
  },
  "5": {
    intro: [
      "O 5º ano fecha os anos iniciais. Na Língua Portuguesa a criança aprende a dar opinião e argumentar, revisa os próprios textos, lê crônicas e literatura brasileira e faz pesquisas, resumos e apresentações orais.",
      "Na Matemática aparecem frações, decimais e porcentagem, números grandes, volume, probabilidade e o plano cartesiano. Em Ciências, estuda a digestão, a respiração e a circulação, o ciclo da água, o sistema solar, energia e eletricidade, e sustentabilidade.",
    ],
    casa: ["Pedir a opinião da criança sobre um livro ou filme e perguntar “por quê?”.", "Calcular descontos em porcentagem em folhetos de loja.", "Fazer uma pequena pesquisa e apresentar para a família.", "Separar o lixo de casa e conversar sobre o que é reciclável."],
  },
};


const ANOS_EXTRA: Record<string, { resposta: string; exemplos: string[]; faq: [string, string][] }> = {
  "1": {
    resposta: "É o ano de aprender a ler e escrever as primeiras palavras e frases e de entender os números até 100. Pela BNCC, a alfabetização se completa até o fim do 2º ano, então é normal que a leitura ainda esteja começando.",
    exemplos: [
      "Bater palmas nas sílabas (SA-PA-TO) e perceber que mão rima com pão.",
      "Ligar cada letra ao seu som e ler palavras curtas, como BOLA e CASA.",
      "Escrever o próprio nome e uma lista de compras, ainda com erros de ortografia.",
      "Contar objetos, comparar quantidades (quem tem mais?) e resolver “tinha 5 figurinhas e ganhei 3”.",
      "Reconhecer círculo, quadrado, triângulo e retângulo e continuar uma sequência de cores.",
    ],
    faq: [
      ["Meu filho terminou o 1º ano sem ler. É normal?", "Pode ser. A BNCC prevê a alfabetização consolidada até o fim do 2º ano. O importante é ver se ele avançou: percebe rimas e sílabas, conhece as letras e seus sons, lê algumas sílabas. Se nada disso aparece, faça o teste de consciência fonológica e converse com a escola."],
      ["Letra de forma ou cursiva?", "A letra de forma maiúscula costuma vir primeiro, porque é mais simples de reconhecer e de traçar. A cursiva entra quando a escola decidir; em casa, siga o que a escola usa."],
      ["Quanto tempo estudar em casa no 1º ano?", "De 15 a 20 minutos por dia, com brincadeiras, já ajudam muito. Mais importante que a duração é fazer um pouco todo dia, além de ler para a criança."],
    ],
  },
  "2": {
    resposta: "É o ano de firmar a alfabetização: ler pequenos textos com mais fluência e começar a cuidar da ortografia. Na Matemática, o centro é entender dezenas e centenas para somar e subtrair com segurança.",
    exemplos: [
      "Ler sozinha um bilhete, uma receita curta ou um livro de poucas páginas.",
      "Escrever palavras como BRUXA, PALHAÇO e GALINHA.",
      "Recontar uma história com começo, meio e fim.",
      "Resolver 38 + 25 entendendo o “vai um”: 13 unidades viram 1 dezena e 3 unidades.",
      "Ler as horas cheias no relógio e pagar com moedas numa brincadeira de mercadinho.",
    ],
    faq: [
      ["Como saber se a alfabetização está consolidada?", "A criança lê com autonomia pequenos textos que nunca viu, entende o que leu e escreve palavras novas de forma que outra pessoa consiga ler, mesmo com erros de ortografia. O teste de fluência leitora ajuda a ver isso em 10 minutos."],
      ["Meu filho do 2º ano ainda troca letras. É normal?", "Trocas entre letras de sons parecidos (T e D, P e B, F e V) são comuns nessa fase e costumam diminuir com treino direcionado. O guia sobre troca de letras explica como treinar em casa."],
      ["A matemática ficou difícil. Por onde começar?", "Volte ao concreto: palitos, tampinhas e dinheiro de brinquedo. Muitas dificuldades do 2º ano vêm de não ter entendido o valor de cada algarismo, ou seja, o que é dezena e o que é unidade."],
    ],
  },
  "3": {
    resposta: "É o ano em que a criança passa a ler para aprender, com textos maiores e regras de ortografia. Na Matemática, chegam a multiplicação, a divisão, as medidas e as primeiras frações.",
    exemplos: [
      "Ler um livro curto com capítulos e contar o que aconteceu em cada um.",
      "Usar R e RR, S e SS, e M antes de P e B (campo, sombra).",
      "Pontuar um diálogo e separar o texto em parágrafos.",
      "Entender 3 × 4 como 3 grupos de 4, e repartir 12 balas entre 3 amigos.",
      "Medir a mesa com régua, ler um gráfico de barras e saber o que é a metade de uma pizza.",
    ],
    faq: [
      ["Meu filho está no 3º ano e ainda não sabe ler. E agora?", "Dá para recuperar, começando pelo ponto em que a alfabetização parou, e não pelo conteúdo da turma. O Guia dos Pais tem um artigo inteiro sobre isso, com teste e passo a passo."],
      ["Quando a criança deve decorar a tabuada?", "Primeiro ela precisa entender o que é multiplicar (juntar grupos iguais). Depois, memorizar aos poucos, começando pelas tabuadas do 2, do 5 e do 10. Repetição curta todos os dias e jogos funcionam melhor do que decorar tudo de uma vez."],
      ["Como ajudar com textos maiores?", "Leiam juntos, alternando os parágrafos, e conversem ao fim de cada capítulo: o que aconteceu, o que você acha que vai acontecer?"],
    ],
  },
  "4": {
    resposta: "É o ano de entender textos maiores, inclusive o que não está escrito com todas as letras. Na Matemática, operações com números maiores, frações, decimais, área e perímetro.",
    exemplos: [
      "Ler uma notícia para crianças e explicar o que aconteceu, onde e por quê.",
      "Perceber o que o texto não diz com todas as letras: se o personagem pegou o guarda-chuva, provavelmente estava chovendo.",
      "Contar a mesma história no passado, no presente e no futuro.",
      "Dividir 84 por 4 e conferir o resultado multiplicando.",
      "Medir o contorno do quarto com fita métrica para achar o perímetro.",
    ],
    faq: [
      ["Meu filho lê bem, mas não entende o que leu. É comum no 4º ano?", "Sim. É quando os textos ficam mais longos e passam a exigir inferência. O guia “lê, mas não entende” mostra estratégias simples para antes, durante e depois da leitura."],
      ["Como ajudar com frações?", "Com coisas que se repartem: pizza, chocolate, uma folha dobrada. Dobrar uma folha ao meio e depois em quatro mostra, sem conta nenhuma, que 1/2 e 2/4 são a mesma quantidade."],
      ["Quanto tempo de estudo em casa no 4º ano?", "Entre 30 minutos e 1 hora por dia, somando tudo e dividido em blocos curtos, além da leitura por prazer."],
    ],
  },
  "5": {
    resposta: "É o ano que fecha os anos iniciais: argumentar, revisar os próprios textos e pesquisar. Na Matemática, porcentagem, decimais e números grandes; em Ciências, corpo humano, sistema solar e energia.",
    exemplos: [
      "Escrever um texto de opinião com um motivo e um exemplo.",
      "Reler o próprio texto procurando repetições e erros.",
      "Calcular quanto fica um desconto de 10% num folheto de loja.",
      "Comparar 0,5 e 0,25 e dizer qual é maior, e por quê.",
      "Pesquisar um tema, resumir e apresentar para a família.",
    ],
    faq: [
      ["Como preparar a criança para o 6º ano?", "Organização (agenda, mochila, horário de estudo), leitura todos os dias e segurança nas quatro operações e nas frações. No 6º ano há mais professores e mais matérias, e a criança precisa de mais autonomia."],
      ["O que vale revisar nas férias depois do 5º ano?", "Leitura e compreensão, tabuada, frações e decimais. Pouco e todo dia funciona melhor do que maratonas de estudo."],
      ["Meu filho ainda erra a tabuada no 5º ano. O que fazer?", "Revise só as tabuadas que faltam, poucas por vez, com jogos rápidos todos os dias. A multiplicação é a base da divisão e das frações, então vale o esforço agora."],
    ],
  },
};

const porAno: Duvida[] = ["1", "2", "3", "4", "5"].map((a) => ({
  slug: `o-que-a-crianca-aprende-no-${a}-ano`,
  caminho: `/duvidas/o-que-a-crianca-aprende-no-${a}-ano`,
  tema: "anos",
  pergunta: `O que a criança aprende no ${a}º ano do ensino fundamental?`,
  titulo: `O que a criança aprende no ${a}º ano: Português, Matemática e Ciências pela BNCC`,
  descricao: `O que a BNCC espera em Português, Matemática e Ciências no ${a}º ano, com exemplos práticos, os temas do ano, ideias para ajudar em casa, perguntas frequentes e materiais gratuitos.`,
  grupo: "ano",
  ano: a,
  resposta: ANOS_EXTRA[a].resposta,
  explicacao: [{ kick: `${a}º ano`, h: "Visão geral do ano", p: ANOS_TXT[a].intro }],
  exemplos: { h: `Exemplos do que a criança aprende a fazer no ${a}º ano`, lista: ANOS_EXTRA[a].exemplos },
  emCasa: ANOS_TXT[a].casa,
  recomendados: [
    a === "1" ? "/consciencia-fonologica" : "/fluencia", "/diagnostico",
    ...APOSTILAS.filter((x) => x.ano === a).map((x) => x.slug),
    ...KITS.filter((k) => k.slug === `ferias-${a}-ano`).map((k) => k.slug),
  ],
  faq: ANOS_EXTRA[a].faq,
  referencias: a === "1" || a === "2" ? [REF.bncc, REF.pna] : [REF.bncc],
  atualizado: ATUALIZADO,
  relacionados: [
    ...(a !== "1" ? [`/duvidas/o-que-a-crianca-aprende-no-${Number(a) - 1}-ano`] : []),
    ...(a !== "5" ? [`/duvidas/o-que-a-crianca-aprende-no-${Number(a) + 1}-ano`] : []),
    "/trilhas/portugues/" + a + "-ano", "/trilhas/matematica/" + a + "-ano", "/trilhas/ciencias/" + a + "-ano",
    ...(a === "1" ? ["/duvidas/como-alfabetizar-meu-filho-em-casa", "/duvidas/senso-numerico"] : []),
    ...(a === "2" ? ["/duvidas/como-saber-se-meu-filho-esta-alfabetizado", "/duvidas/como-ensinar-adicao-e-subtracao"] : []),
    ...(a === "3" ? ["/duvidas/crianca-no-3-ano-nao-sabe-ler", "/duvidas/como-ensinar-a-tabuada"] : []),
    ...(a !== "5" ? [`/duvidas/o-que-revisar-nas-ferias-antes-do-${Number(a) + 1}-ano`] : []),
    "/duvidas/preparar-para-o-proximo-ano", "/duvidas/o-que-e-a-bncc",
  ],
}));

const gerais: Duvida[] = [
  {
    slug: "crianca-no-3-ano-nao-sabe-ler",
    caminho: "/duvidas/crianca-no-3-ano-nao-sabe-ler",
    tema: "alfabetizacao",
    emoji: "🧭",
    pergunta: "Meu filho está no 3º ano e ainda não sabe ler. O que fazer?",
    titulo: "Meu filho está no 3º ano e não sabe ler: o que fazer e por onde recomeçar",
    descricao: "Criança no 3º ano (ou mais velha) que ainda não lê: como descobrir onde a alfabetização parou, o que fazer em casa todos os dias, quando procurar ajuda e materiais para recomeçar do ponto certo, sem constrangimento.",
    grupo: "geral",
    resposta: "Dá para recuperar. Descubra em que ponto a alfabetização parou (um teste de 10 minutos, só com a voz, ajuda), recomece por essa fase, mesmo que pareça “coisa de pequeno”, e pratique de 15 a 20 minutos todos os dias. Ao mesmo tempo, converse com a escola e, se a dificuldade continuar, procure uma avaliação.",
    explicacao: [
      { kick: "primeiro", h: "Respire: isso tem solução", p: ["Muitas crianças chegam ao 3º ano sem ler com autonomia, por muitos motivos: pandemia, troca de escola, faltas, uma alfabetização que não funcionou para elas, uma história de vida difícil. Quanto antes começar, melhor. O mais importante é partir de onde a criança está, e não de onde a turma está."] },
      { kick: "entender", h: "O que costuma estar por trás", cards: [
        ["Uma lacuna lá atrás", "Quase sempre falta uma peça da base: perceber os sons das palavras, ligar letras a sons ou juntar sílabas. Sem ela, o resto não se sustenta, por mais que a criança se esforce."],
        ["Material da série, não do ponto dela", "Textos do 3º ano são longos para quem ainda junta sílabas. A criança se frustra e passa a evitar a leitura. Ela precisa de material do tamanho do seu passo, com cara de criança grande."],
        ["Confiança abalada", "Depois de alguns anos com dificuldade, muitas crianças acham que “não conseguem”. Pequenas vitórias diárias, que ela mesma enxerga, valem tanto quanto o conteúdo."],
      ] },
      { kick: "observar", h: "Descubra onde a criança está", lista: ["Ela reconhece todas as letras pelo nome e pelo som?", "Consegue separar uma palavra em sílabas batendo palmas?", "Lê sílabas simples (BA, MI, TO)? E palavras curtas?", "Escreve o próprio nome e palavras do dia a dia?"] },
    ],
    exemplos: { h: "Um caminho possível, fase por fase", numerada: [
      "Se ainda não percebe rimas e sílabas: brincadeiras de consciência fonológica, só com a voz.",
      "Se percebe os sons, mas não conhece as letras: uma ou duas letras por semana, sempre com o som.",
      "Se conhece as letras, mas não junta: sílabas simples e palavras curtas, apontando com o dedo.",
      "Se já lê palavras: frases e textos curtos, lidos mais de uma vez, para ganhar fluência.",
    ] },
    teste: { href: "/consciencia-fonologica", botao: "Fazer o teste de consciência fonológica", texto: "Em 10 minutos, só com a voz, o teste mostra se a base (rimas, sílabas e sons) está firme. Se ela já lê algumas palavras, faça também o teste de fluência leitora para ver de onde partir." },
    emCasa: [
      "Descubra o ponto de partida com os testes, sem dizer à criança que é “prova”: é um jogo de descobrir o que ela já sabe.",
      "Recomece pela fase certa, mesmo que pareça “coisa de pequeno”. Explique que é como treino de atleta: base primeiro.",
      "De 15 a 20 minutos por dia, no mesmo horário, valem mais que uma hora no fim de semana. Termine sempre com um acerto.",
      "Leia em voz alta para ela todos os dias livros mais interessantes do que ela consegue ler sozinha.",
      "Marque o progresso num calendário que ela mesma pinta. Comemore cada palavra lida e evite comparar com irmãos ou colegas.",
    ],
    recomendados: ["/fluencia", "brincar-com-as-palavras", "viva:ouvir-as-letras", "alem-do-ba-be-bi", "ouvir-as-letras", "primeiras-leituras"],
    ajuda: "Converse com a escola sobre o que estão vendo em sala. Se, mesmo com prática diária por alguns meses, a criança continua com muita dificuldade, troca letras com frequência ou se cansa demais para ler, vale uma avaliação: oftalmologista (para descartar problema de visão), audiometria e fonoaudiólogo ou psicopedagogo. O treino em casa ajuda muito, mas não deve esperar pela avaliação, nem substituí-la.",
    faq: [
      ["É tarde demais para aprender a ler?", "Não. Com o material certo, crianças mais velhas muitas vezes avançam mais rápido do que as pequenas, porque já têm mais vocabulário e mais atenção."],
      ["Devo usar material do 1º ano?", "Sim, no conteúdo; mas apresente como treino de base, não como “coisa de bebê”. O Atlas organiza o material por fase, e não por idade, justamente para isso."],
      ["Quanto tempo leva?", "Depende do ponto de partida. Com 15 minutos por dia, muitas famílias já percebem diferença em algumas semanas. Refaça os testes a cada mês para acompanhar."],
    ],
    referencias: [REF.pna, REF.nrp],
    atualizado: ATUALIZADO,
    relacionados: ["/duvidas/como-saber-se-meu-filho-esta-alfabetizado", "/habilidades/nao-junta-silabas", "/habilidades/nao-sabe-as-letras", "/habilidades/le-devagar", "/duvidas/o-que-a-crianca-aprende-no-3-ano", "/duvidas/quanto-tempo-estudar-em-casa"],
  },
  {
    slug: "quanto-tempo-estudar-em-casa",
    caminho: "/duvidas/quanto-tempo-estudar-em-casa",
    tema: "rotina",
    pergunta: "Quanto tempo a criança deve estudar em casa por dia?",
    descricao: "Para os anos iniciais, blocos curtos funcionam melhor que sessões longas. Veja quanto tempo faz sentido e como distribuir na semana.",
    grupo: "geral",
    resposta: "Para crianças da alfabetização ao 5º ano, blocos de 15 a 20 minutos funcionam melhor do que uma hora seguida. Somando tudo, de 30 minutos a 1 hora por dia em casa já é bastante para quem estuda na escola.",
    explicacao: [
      { h: "Pouco e todo dia", p: ["A atenção dura pouco nessa idade, e a memória se fixa melhor com prática espaçada: rever um pouco em vários dias seguidos rende mais do que estudar muito de uma vez. Essa é uma das técnicas de estudo com mais evidência na pesquisa em psicologia da aprendizagem."] },
      { h: "Uma referência", lista: ["Quem estuda na escola: de 30 minutos a 1 hora por dia em casa, somando tudo, já é bastante.", "Divida em blocos: um depois do lanche, outro mais tarde.", "Inclua a leitura em voz alta antes de dormir, que conta muito e não parece tarefa.", "Deixe o fim de semana para atividades práticas: cozinhar medindo, um experimento, um jogo."] },
      { h: "Sinais de que passou do ponto", p: ["Choro, irritação, “não sei” para tudo, olhar perdido. Pare antes do cansaço: o objetivo é que a criança queira voltar no dia seguinte."] },
    ],
    referencias: [REF.dunlosky],
    atualizado: ATUALIZADO,
    relacionados: ["/duvidas/dever-de-casa-sem-brigas", "/duvidas/como-criar-o-habito-de-leitura", "/guia"],
  },
  {
    slug: "como-criar-o-habito-de-leitura",
    caminho: "/duvidas/como-criar-o-habito-de-leitura",
    tema: "rotina",
    pergunta: "Como criar o hábito de leitura nas crianças?",
    descricao: "Ler junto todos os dias, deixar a criança escolher e conversar sobre as histórias: ideias práticas para formar leitores em casa.",
    grupo: "geral",
    resposta: "O hábito nasce da companhia: ler em voz alta todos os dias, num horário fixo, deixar a criança escolher os livros e conversar sobre as histórias. Nunca use a leitura como castigo.",
    explicacao: [
      { h: "O hábito nasce da companhia", p: ["Crianças que ouvem histórias todos os dias tendem a gostar de ler. Ler em voz alta, mesmo para quem já lê sozinho, amplia o vocabulário e mostra que a leitura é um momento bom, não uma obrigação."] },
      { h: "Ideias que funcionam", lista: ["Um horário fixo: 15 minutos antes de dormir.", "Comece por livros curtos e engraçados, mesmo que pareçam fáceis para a idade.", "Deixe a criança escolher na biblioteca ou no sebo.", "Converse depois: do que você mais gostou? O que você faria no lugar do personagem?", "Deixe livros à vista e leia perto dela: o exemplo pesa.", "Nunca use a leitura como castigo."] },
    ],
    atualizado: ATUALIZADO,
    relacionados: ["/livros", "/habilidades/le-mas-nao-entende", "/duvidas/quanto-tempo-estudar-em-casa"],
  },
  {
    slug: "dever-de-casa-sem-brigas",
    caminho: "/duvidas/dever-de-casa-sem-brigas",
    tema: "rotina",
    pergunta: "Como ajudar com o dever de casa sem brigas?",
    descricao: "Rotina, lugar certo, ajuda na medida e elogio ao esforço: como acompanhar a lição de casa sem estresse.",
    grupo: "geral",
    resposta: "Combine a rotina antes (mesmo horário, mesmo lugar, material separado), deixe a criança tentar primeiro, pergunte como ela pensou antes de corrigir e elogie o esforço. Se a lição vira briga todos os dias, converse com a professora.",
    explicacao: [
      { h: "Combine a rotina antes", lista: ["Mesmo horário todos os dias, depois de um lanche e de um tempo livre.", "Um lugar com luz, mesa e sem tela ligada.", "Material separado antes de começar."] },
      { h: "Ajude na medida", lista: ["Fique por perto, mas deixe a criança tentar primeiro.", "Quando ela errar, pergunte “como você pensou?” antes de corrigir: o erro mostra onde está a dúvida.", "Divida tarefas longas em partes, com pequenas pausas.", "Elogie o esforço e a estratégia, não só o acerto."] },
      { h: "Quando a tarefa vira briga", p: ["Pare, respire e volte mais tarde. Se a lição é sempre difícil demais, converse com a professora: ela precisa saber onde a criança está."] },
    ],
    atualizado: ATUALIZADO,
    relacionados: ["/duvidas/quanto-tempo-estudar-em-casa", "/diagnostico"],
  },
  {
    slug: "o-que-e-a-bncc",
    caminho: "/duvidas/o-que-e-a-bncc",
    tema: "anos",
    pergunta: "O que é a BNCC e por que ela importa para as famílias?",
    titulo: "O que é a BNCC: o que a criança deve aprender em cada ano e como usar em casa",
    descricao: "A Base Nacional Comum Curricular define o que toda criança deve aprender em cada ano. Entenda como ler os códigos e como ela ajuda a acompanhar o estudo em casa.",
    grupo: "geral",
    resposta: "A BNCC (Base Nacional Comum Curricular) é o documento oficial que define as aprendizagens essenciais de cada ano da educação básica no Brasil. Todas as escolas, públicas e particulares, montam o currículo a partir dela. Para a família, ela mostra o que esperar de cada ano.",
    explicacao: [
      { h: "O que é", p: ["A BNCC define as aprendizagens essenciais de cada ano da educação básica no Brasil. A parte da educação infantil e do ensino fundamental foi homologada em 2017. Todas as escolas, públicas e particulares, montam seus currículos a partir dela."] },
      { h: "Como ler os códigos", p: ["Cada habilidade tem um código. Em EF03MA09, por exemplo: EF é ensino fundamental, 03 é o 3º ano, MA é Matemática e 09 é o número da habilidade. Essa, especificamente, trata de metade, terça, quarta, quinta e décima parte."] },
      { h: "Por que importa em casa", p: ["Saber o que se espera em cada ano ajuda a família a perceber se a criança está no caminho, a reforçar o que a escola está ensinando e a voltar a um ano anterior quando há lacunas, sem pular etapas. As trilhas do Atlas seguem a BNCC, ano a ano."] },
    ],
    referencias: [REF.bncc],
    atualizado: ATUALIZADO,
    relacionados: ["/duvidas/o-que-a-crianca-aprende-no-1-ano", "/duvidas/o-que-a-crianca-aprende-no-3-ano", "/duvidas/o-que-a-crianca-aprende-no-5-ano", "/trilhas/portugues/1-ano"],
  },
  {
    slug: "jogos-de-tabuleiro-para-aprender",
    caminho: "/duvidas/jogos-de-tabuleiro-para-aprender",
    tema: "rotina",
    pergunta: "Jogos de tabuleiro ajudam a criança a aprender?",
    descricao: "Memória, atenção, contagem, estratégia e saber perder: o que os jogos desenvolvem e como aproveitar a partida.",
    grupo: "geral",
    resposta: "Ajudam: jogos de tabuleiro e de cartas treinam memória, atenção, contagem, cálculo, linguagem e estratégia, além de esperar a vez e lidar com a derrota. O segredo é jogar junto e conversar sobre as jogadas.",
    explicacao: [
      { h: "O que os jogos desenvolvem", lista: ["Memória e atenção (jogo da memória, Lince).", "Números e cálculo (dominó, UNO, jogos de pontos).", "Linguagem (Stop, Perfil Júnior).", "Estratégia e planejamento (damas, xadrez).", "Lidar com frustração, esperar a vez e seguir regras."] },
      { h: "Como aproveitar", p: ["Jogue junto e converse depois: qual foi a jogada decisiva? O que você faria diferente? Comece por jogos curtos e aumente a dificuldade aos poucos. Muitos jogos têm versões caseiras, feitas com papel."] },
    ],
    atualizado: ATUALIZADO,
    relacionados: ["/jogos", "/mao-na-massa", "/duvidas/atividades-educativas-para-as-ferias"],
  },
];

export const DUVIDAS: Duvida[] = [...porAno, ...gerais, ...NOVOS.map((n) => ({ ...n, grupo: "geral" as const }))];
export const duvida = (slug: string) => DUVIDAS.find((d) => d.slug === slug);
