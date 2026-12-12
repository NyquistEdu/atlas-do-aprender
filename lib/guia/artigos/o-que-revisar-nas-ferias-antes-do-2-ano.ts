import { REF, type Artigo } from "../tipos";

const artigo: Artigo = {
  slug: "o-que-revisar-nas-ferias-antes-do-2-ano",
  caminho: "/duvidas/o-que-revisar-nas-ferias-antes-do-2-ano",
  tema: "ferias",
  emoji: "🔤",
  pergunta: "O que revisar nas férias antes do 2º ano?",
  titulo: "O que revisar nas férias antes do 2º ano: leitura, escrita e números",
  descricao: "As habilidades do 1º ano que mais pesam no 2º, um teste rápido para fazer em casa e uma rotina de 15 minutos por dia para revisar nas férias, sem adiantar conteúdo.",
  resposta: "Antes do 2º ano, revise o que sustenta a alfabetização e os primeiros cálculos: os sons das letras, a leitura de sílabas e palavras simples, a escrita do próprio nome e de palavras do dia a dia, a contagem até 100 e somas e subtrações pequenas com objetos. Quinze minutos por dia, com leitura em voz alta e brincadeiras, bastam. Pela BNCC, a alfabetização se completa até o fim do 2º ano: o objetivo das férias é firmar a base, e não adiantar conteúdo.",
  explicacao: [
    { kick: "o que vem", h: "O que o 2º ano vai pedir", p: [
      "No 2º ano a alfabetização se consolida. A criança passa a ler frases e pequenos textos, aprende sílabas mais difíceis (como BR, LH e NH) e começa a cuidar da ortografia. Na Matemática, entram as dezenas e as centenas e as contas com reagrupamento, o famoso “vai um”.",
      "Tudo isso se apoia no que o 1º ano construiu. A criança que ainda hesita no som das letras gasta toda a energia decifrando a palavra e sobra pouca para entender o texto. Por isso vale revisar a base, mesmo que pareça simples.",
    ] },
    { kick: "português", h: "Português: o que revisar do 1º ano", lista: [
      "Perceber os sons das palavras: rimas (mão e pão), sílabas (SA-PA-TO) e o som do começo (bola começa com /b/).",
      "Reconhecer as letras do alfabeto e o som que cada uma representa.",
      "Ler sílabas simples e juntá-las para formar palavras (CA + SA = CASA).",
      "Escrever o próprio nome sem copiar e escrever palavras do dia a dia pensando nos sons.",
      "Ler textos que já sabe de memória, como parlendas e cantigas, acompanhando com o dedo.",
    ] },
    { kick: "matemática", h: "Matemática: o que revisar do 1º ano", lista: [
      "Contar objetos um a um e ler e escrever números até 100.",
      "Comparar quantidades: quem tem mais, quem tem menos, quantos a mais.",
      "Juntar, acrescentar e tirar com objetos e desenhos, em problemas com números até 20.",
      "Perceber a sequência dos números e contar de 2 em 2 e de 10 em 10.",
      "Reconhecer círculo, quadrado, triângulo e retângulo e continuar uma sequência.",
    ] },
    { kick: "em 5 minutos", h: "Como saber o que está firme", p: [
      "Faça estas perguntas num momento tranquilo, como uma brincadeira. Não é uma prova: é um jeito de escolher por onde começar.",
    ], numerada: [
      "Peça palavras que rimam com PÃO e pergunte quantos pedaços tem BORBOLETA, batendo palmas.",
      "Mostre seis letras soltas e pergunte o som de cada uma.",
      "Peça para ler cinco palavras simples: BOLA, PATO, CASA, MESA e SAPO.",
      "Dite o nome dela e duas palavras curtas para escrever do jeito que souber.",
      "Separe 15 tampinhas e pergunte quantas são. Depois tire 4 e pergunte quantas ficaram.",
    ] },
    { kick: "por quê", h: "Por que revisar, e não adiantar", p: [
      "Pesquisas sobre férias longas mostram que o desempenho tende a cair um pouco no período sem aulas, com perdas maiores em cálculo e ortografia (Cooper e colegas, 1996). Revisar o que já foi aprendido protege essa base.",
      "Duas estratégias de estudo têm muita evidência a favor: espalhar a prática por vários dias e pedir que a criança tente lembrar sozinha antes de ver a resposta (Dunlosky e colegas, 2013). Na prática: pouco, quase todo dia, com a criança tentando primeiro.",
    ] },
  ],
  exemplos: { h: "Uma semana de revisão, 15 minutos por dia", lista: [
    "Segunda: rimas e sílabas no carro ou no banho e leitura de um livro curto juntos.",
    "Terça: caça às letras nos rótulos da cozinha; a criança lê as palavras que conseguir.",
    "Quarta: mercadinho com tampinhas: comprar, pagar e conferir quanto sobrou.",
    "Quinta: escrever a lista do lanche ou um bilhete para alguém da casa.",
    "Sexta: jogo de tabuleiro com dado, contando as casas em voz alta.",
    "Fim de semana: só leitura por prazer, sem tarefa.",
  ] },
  emCasa: [
    "Leia em voz alta todos os dias e, às vezes, aponte as palavras enquanto lê.",
    "Deixe a criança tentar sozinha antes de ajudar e elogie o esforço, não só o acerto.",
    "Use objetos de verdade na matemática: tampinhas, palitos, dinheiro de brinquedo.",
    "Escolha um ou dois pontos para revisar por semana, e não tudo de uma vez.",
    "Pare enquanto ainda está bom: 15 minutos com atenção rendem mais do que uma hora de briga.",
  ],
  teste: { href: "/consciencia-fonologica", botao: "Fazer o teste de consciência fonológica", texto: "O teste gratuito mostra como a criança percebe rimas, sílabas e sons, a base para ler. Se ela já lê palavras sozinha, o teste de fluência leitora mostra o próximo passo." },
  recomendados: ["/consciencia-fonologica", "/fluencia", "/diagnostico", "brincar-com-as-palavras", "separar-e-comparar", "viva:contar-ate-cem", "mao:caca-as-letras-na-rua", "mao:mercadinho-em-casa", "ferias-1-ano", "primeiras-leituras", "contar-ate-cem", "juntar-e-tirar"],
  destaque: "ferias-1-ano",
  ajuda: "Se, ao fim do 1º ano, a criança ainda não percebe rimas e sílabas, não reconhece a maioria das letras ou foge de qualquer atividade com letras, converse com a professora. Se a dificuldade continuar depois de alguns meses de prática, vale procurar uma avaliação com fonoaudiólogo ou psicopedagogo. Os testes do Atlas são educativos e não substituem um diagnóstico.",
  faq: [
    ["Meu filho terminou o 1º ano sem ler. Ele vai acompanhar o 2º?", "Muitas crianças terminam o 1º ano ainda no começo da leitura, e a BNCC prevê a alfabetização consolidada até o fim do 2º ano. Nas férias, foque nos sons das letras e na leitura de sílabas simples, um pouco todo dia, e conte para a escola em que ponto ele está."],
    ["Quanto tempo de revisão por dia nas férias?", "Cerca de 15 minutos por dia, além da leitura em voz alta. Vale mais fazer pouco e quase todo dia do que muito de uma vez."],
    ["Preciso ensinar letra cursiva nas férias?", "Não. Siga o tipo de letra que a escola usa. Nas férias, o mais importante é ler e escrever com o que ela já domina."],
    ["A apostila de férias substitui a escola?", "Não. Ela organiza uma revisão de 30 dias, 15 minutos por dia, com o que o 1º ano trabalhou em Português e Matemática. O conteúdo novo continua sendo papel da escola."],
  ],
  referencias: [REF.bncc, REF.pna, REF.cooper, REF.dunlosky],
  atualizado: "2026-12-11",
  publicado: "2026-12-11",
  relacionados: ["/duvidas/atividades-educativas-para-as-ferias", "/duvidas/preparar-para-o-proximo-ano", "/duvidas/o-que-a-crianca-aprende-no-1-ano", "/duvidas/o-que-a-crianca-aprende-no-2-ano", "/duvidas/como-saber-se-meu-filho-esta-alfabetizado", "/duvidas/senso-numerico", "/duvidas/o-que-revisar-nas-ferias-antes-do-3-ano"],
};
export default artigo;
