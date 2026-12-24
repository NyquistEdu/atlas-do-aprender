"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

/* Textos curtos escritos para este Laboratório. Cada missão: as pistas ficam na mesa do detetive. */
const MISSOES: MissaoAlfa[] = [
  { id: "en-chuva", hist: "Texto: Pedro entrou em casa, deixou o guarda-chuva pingando na porta e tirou os tênis encharcados.", dica: "Junte as pistas do texto com o que você já sabe.",
    itens: [{ e: "☂️", rot: "guarda-chuva pingando" }, { e: "👟", rot: "tênis encharcados" }, { e: "🌧️", rot: "chuva" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "Que pista mostra que estava molhado lá fora?", op: ["o guarda-chuva pingando", "a porta", "o nome Pedro"], certa: "o guarda-chuva pingando", diz: "Pista 1: o guarda-chuva pingando." },
      { p: "Que outra pista confirma?", op: ["os tênis encharcados", "a casa", "a palavra entrou"], certa: "os tênis encharcados", diz: "Pista 2: os tênis encharcados." },
      { p: "O que o texto não diz, mas dá para descobrir?", op: ["que estava chovendo", "que era aniversário de Pedro", "que Pedro estava com fome"], certa: "que estava chovendo", diz: "Pistas + o que eu sei = estava chovendo." }], fim: "O texto não diz que chovia, mas as pistas mostram: isso é inferência." },
  { id: "en-sentimento", hist: "Texto: Quando viu o boletim, Lara pulou, abraçou a mãe e saiu correndo para mostrar ao avô.", dica: "Pense: quando a gente pula e abraça, como está se sentindo?",
    itens: [{ e: "📄", rot: "boletim" }, { e: "🤸", rot: "pulou" }, { e: "🤗", rot: "abraçou" }, { e: "😄", rot: "feliz" }], marca: [[1, 2], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "O que Lara fez ao ver o boletim?", op: ["pulou e abraçou a mãe", "chorou", "escondeu o boletim"], certa: "pulou e abraçou a mãe", diz: "Ela pulou e abraçou a mãe." },
      { p: "Como devia estar o boletim?", op: ["com notas boas", "rasgado", "em branco"], certa: "com notas boas", diz: "Provavelmente com notas boas." },
      { p: "Como Lara estava se sentindo?", op: ["feliz e orgulhosa", "triste", "com medo"], certa: "feliz e orgulhosa", diz: "Feliz e orgulhosa: o texto mostra pelas ações." }], fim: "Os sentimentos dos personagens aparecem nas ações, mesmo sem ser ditos." },
  { id: "en-palavra", hist: "Texto: O pátio estava imundo: papel no chão, latas viradas e lama por todo lado.", dica: "Leia o que vem depois dos dois-pontos: é a explicação.",
    itens: [{ e: "🧻", rot: "papel no chão" }, { e: "🥫", rot: "latas viradas" }, { e: "🟤", rot: "lama" }], marca: [[0, 1, 2], [0, 1, 2]],
    passos: [{ p: "O que havia no pátio?", op: ["papel, latas e lama", "flores e bancos", "crianças brincando"], certa: "papel, latas e lama", diz: "Papel, latas e lama." },
      { p: "Então IMUNDO quer dizer…", op: ["muito sujo", "muito bonito", "muito grande"], certa: "muito sujo", diz: "IMUNDO = muito sujo, pelo contexto." }], fim: "Dá para descobrir o sentido de uma palavra pelas outras ao redor: o contexto." },
  { id: "en-intencao", hist: "Texto: Téo escondeu o presente atrás das costas, chamou a irmã e pediu: — Fecha os olhos!", dica: "Por que alguém esconde um presente e pede para fechar os olhos?",
    itens: [{ e: "🎁", rot: "presente escondido" }, { e: "🙈", rot: "fecha os olhos" }, { e: "🎉", rot: "surpresa" }], marca: [[0], [0, 1, 2]],
    passos: [{ p: "O que Téo escondeu?", op: ["um presente", "um sapato", "um livro da escola"], certa: "um presente", diz: "Um presente." },
      { p: "O que Téo queria fazer?", op: ["fazer uma surpresa para a irmã", "brigar com a irmã", "esconder o presente para sempre"], certa: "fazer uma surpresa para a irmã", diz: "Ele queria fazer uma surpresa." }], fim: "Entender a intenção de um personagem é ler nas entrelinhas." },
  { id: "en-prever", hist: "Texto: O céu escureceu, o vento balançou as árvores e as pessoas da praça começaram a recolher as toalhas do piquenique.", dica: "O que costuma vir depois de céu escuro e vento forte?",
    itens: [{ e: "🌑", rot: "céu escuro" }, { e: "🌬️", rot: "vento" }, { e: "🧺", rot: "recolher o piquenique" }, { e: "⛈️", rot: "tempestade" }], marca: [[0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "Que pistas aparecem sobre o tempo?", op: ["céu escuro e vento", "sol forte", "neve"], certa: "céu escuro e vento", diz: "Céu escuro e vento forte." },
      { p: "Por que as pessoas recolhem as toalhas?", op: ["porque vai chover", "porque acabou a comida", "porque é noite"], certa: "porque vai chover", diz: "Elas percebem que vai chover." },
      { p: "O que deve acontecer em seguida?", op: ["uma chuva forte", "um dia de sol", "uma festa na praça"], certa: "uma chuva forte", diz: "Previsão: uma chuva forte." }], fim: "Prever o que vem depois, usando as pistas, ajuda a ler com atenção." },
];

const PISTAS_FESTA: ItemVitrine[] = [{ e: "🎈", rot: "balões" }, { e: "🎂", rot: "bolo com velas" }, { e: "🎁", rot: "presentes" }, { e: "🎶", rot: "música" }];
const PISTAS_PRAIA: ItemVitrine[] = [{ e: "🏖️", rot: "areia nos pés" }, { e: "🩴", rot: "chinelo" }, { e: "🧴", rot: "protetor solar" }, { e: "🐚", rot: "concha no bolso" }];
const PISTAS_FRIO: ItemVitrine[] = [{ e: "🧣", rot: "cachecol" }, { e: "🧤", rot: "luvas" }, { e: "☕", rot: "chocolate quente" }, { e: "🥶", rot: "nariz vermelho" }];
const PISTAS_DOENTE: ItemVitrine[] = [{ e: "🤒", rot: "termômetro" }, { e: "🛌", rot: "ficou na cama" }, { e: "🍵", rot: "chá" }, { e: "🤧", rot: "espirros" }];
const SOLTAS: ItemVitrine[] = [{ e: "📚", rot: "livros" }, { e: "🚲", rot: "bicicleta" }, { e: "🪴", rot: "planta" }, { e: "🔑", rot: "chave" }];
const RODADAS = [
  () => montarRodada("Caso 1: Ninguém disse, mas era um aniversário. Toque nas pistas que mostram isso.", PISTAS_FESTA, [...SOLTAS, ...PISTAS_FRIO], 3, 3, "Balões, bolo com velas e presentes: era uma festa de aniversário."),
  () => montarRodada("Caso 2: A família voltou da praia. Toque nas pistas.", PISTAS_PRAIA, [...SOLTAS, ...PISTAS_FRIO], 3, 3, "Areia nos pés, chinelo e protetor solar: eles estavam na praia."),
  () => montarRodada("Caso 3: Estava muito frio lá fora. Toque nas pistas.", PISTAS_FRIO, [...SOLTAS, ...PISTAS_PRAIA], 3, 3, "Cachecol, luvas e chocolate quente: fazia frio."),
  () => montarRodada("Caso 4: Bia não foi à escola porque estava doente. Toque nas pistas.", PISTAS_DOENTE, [...SOLTAS, ...PISTAS_FESTA], 3, 3, "Termômetro, cama e chá: Bia estava doente."),
];

export const DADOS: DadosAlfa = {
  slug: "ler-nas-entrelinhas", titulo: "Ler nas Entrelinhas", kick: "Português · 4º ano · Fase 4", materia: "por", serie: "4º ano",
  formula: "pista + o que eu sei = inferência", mao: "livros com capítulos e leitura inferencial: descobrir o que o texto não diz",
  desc: { 2: "a mesa do detetive", 3: "4 jogos relâmpago", 4: "casos misteriosos", 5: "bilhete, capa, tirinha e anúncio", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Casos misteriosos", curto: "Casos", icone: "🔍" },
  capa: [
    { itens: [{ e: "☂️", rot: "guarda-chuva molhado" }, { e: "👟", rot: "tênis sujos de lama" }, { e: "🌧️", rot: "choveu!" }], marcados: [2], legenda: "O texto não disse que choveu, mas as pistas mostram." },
    { itens: [{ e: "🎈", rot: "balões" }, { e: "🎂", rot: "bolo com velas" }, { e: "🥳", rot: "aniversário" }], marcados: [2], legenda: "Balões e bolo com velas: era uma festa." },
    { itens: [{ e: "📖", rot: "capa" }, { e: "📑", rot: "sumário" }, { e: "🔖", rot: "capítulo" }], marcados: [], legenda: "Livros com capítulos: capa, sumário e um capítulo por dia." },
    { itens: [{ e: "🔍", rot: "pista" }, { e: "🧠", rot: "o que eu sei" }, { e: "💡", rot: "inferência" }], marcados: [2], legenda: "Pista + o que eu sei = inferência." },
  ],
  oficina: { titulo: "Oficina: a mesa do detetive", sub: "Leia o texto curtinho, encontre as pistas e descubra o que não foi escrito. As pistas que você achou brilham na mesa 3D.", missoes: MISSOES, aoVivo: "Mesa do detetive em 3D · as pistas" },
  jogos: [
    { id: "inferir", titulo: "O que dá para saber?", sub: "Pista + o que eu sei.", icone: "💡", hab: "inferir", banco: [
      ["🧥", "Ana vestiu o casaco, o gorro e as luvas antes de sair. Como estava o tempo?", "frio", ["muito quente", "abafado"], "Casaco, gorro e luvas: fazia frio."],
      ["🍽️", "O prato voltou limpinho para a cozinha. O que aconteceu com a comida?", "foi toda comida", ["caiu no chão", "ninguém comeu"], "Prato limpinho: comeram tudo."],
      ["⏰", "Davi olhou o relógio, arregalou os olhos e saiu correndo para a escola. Por quê?", "estava atrasado", ["estava adiantado", "era domingo"], "Olhou o relógio e correu: estava atrasado."],
      ["🐕", "O rabo do cachorro não parava quando o dono chegou. Como ele estava?", "contente", ["bravo", "dormindo"], "Rabo abanando: contente."],
      ["🌂", "Todo mundo na rua abriu o guarda-chuva. O que começou?", "a chover", ["a nevar", "a fazer sol forte"], "Guarda-chuva aberto: começou a chover."],
    ] },
    { id: "sentir", titulo: "Como o personagem se sente?", sub: "As ações mostram.", icone: "🎭", hab: "sentir", banco: [
      ["😢", "Caio abaixou a cabeça e as lágrimas caíram quando o time perdeu. Ele estava…", "triste", ["feliz", "com sono"], "Cabeça baixa e lágrimas: triste."],
      ["😠", "Lia bateu o pé e cruzou os braços quando não pôde ir ao parque. Ela estava…", "brava", ["contente", "calma"], "Bater o pé e cruzar os braços: brava."],
      ["😨", "Ouvindo o trovão, o menino se escondeu debaixo do cobertor. Ele estava…", "com medo", ["com fome", "alegre"], "Esconder-se do trovão: medo."],
      ["😊", "Ao receber a carta, a vó sorriu e guardou a carta junto ao peito. Ela ficou…", "emocionada e feliz", ["irritada", "entediada"], "Sorrir e guardar a carta perto do coração: emoção e alegria."],
    ] },
    { id: "contexto", titulo: "Palavra pelo contexto", sub: "As vizinhas explicam.", icone: "📖", hab: "contexto", banco: [
      ["🥵", "O dia estava tórrido: o asfalto queimava e todos procuravam sombra. TÓRRIDO é…", "muito quente", ["muito frio", "muito curto"], "Asfalto queimando e procura por sombra: muito quente."],
      ["🐢", "A tartaruga andava vagarosa, um passinho de cada vez. VAGAROSA é…", "devagar", ["rápida", "zangada"], "Um passinho de cada vez: devagar."],
      ["🤫", "A sala ficou silenciosa: não se ouvia nem um cochicho. SILENCIOSA é…", "sem barulho", ["cheia de música", "escura"], "Nem um cochicho: sem barulho."],
      ["🌊", "Depois da tempestade, o rio ficou caudaloso, com água até a margem. CAUDALOSO é…", "com muita água", ["seco", "gelado"], "Água até a margem: com muita água."],
    ] },
    { id: "livro", titulo: "O livro por dentro", sub: "Capa, sumário e capítulos.", icone: "📚", hab: "livro", banco: [
      ["📑", "Onde vemos a lista dos capítulos e as páginas?", "no sumário", ["na capa", "na contracapa"], "O sumário mostra os capítulos e as páginas."],
      ["📕", "Onde estão o título e o nome do autor?", "na capa", ["no meio do capítulo 3", "no sumário só"], "A capa traz o título e o autor."],
      ["🔖", "Para que serve o marcador de página?", "para saber onde parei", ["para enfeitar a capa", "para escrever o título"], "O marcador guarda o lugar onde paramos."],
      ["🔮", "Antes de ler o próximo capítulo, é bom…", "prever o que vai acontecer", ["pular para o fim", "não pensar em nada"], "Prever ajuda a ler com atenção e conferir depois."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: casos misteriosos", sub: "Em cada caso, o texto não conta tudo. Ouça e toque nas pistas que comprovam o que aconteceu.", icone: "🔍", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Mesa do detetive em 3D · toque nas pistas" },
  mundo: { titulo: "No mundo: bilhete, capa, tirinha e anúncio", sub: "A gente lê nas entrelinhas o tempo todo. Acertar de primeira vale 3 estrelas.", selo: "leitura de verdade", mao: "Escolha um livro com capítulos e leia um capítulo por dia. Antes de começar o próximo, escreva num papel o que você acha que vai acontecer. Depois confira se acertou.",
    situs: [
      { id: "bilhete", e: "💌", titulo: "O bilhete", lido: "Bilhete na geladeira: Fui ao mercado. O bolo está no forno. Desligue às 4 horas! Beijos, mãe.", texto: <p className="g4-conta">Fui ao mercado. O bolo está no forno. Desligue às 4 horas!</p>, p: "O que a mãe espera que o filho faça?", op: ["desligue o forno às 4 horas", "coma o bolo agora", "vá ao mercado"], certa: "desligue o forno às 4 horas", explica: "Ela não pode desligar porque saiu: espera que o filho desligue." },
      { id: "capa", e: "📕", titulo: "A capa", lido: "Na capa do livro há um menino com lanterna olhando para um sótão escuro. O título é O Barulho no Sótão.", texto: <p className="g4-conta">O Barulho no Sótão</p>, p: "Que tipo de história deve ser?", op: ["de mistério", "receita de bolo", "livro de matemática"], certa: "de mistério", explica: "Lanterna, sótão escuro e barulho: pistas de mistério." },
      { id: "tirinha", e: "🗯️", titulo: "A tirinha", lido: "Na tirinha, o menino diz: Mãe, eu não comi o chocolate! E a boca dele está toda marrom.", texto: <p className="g4-conta">— Eu não comi o chocolate! (boca toda marrom)</p>, p: "O que a imagem mostra que o menino não diz?", op: ["que ele comeu o chocolate", "que ele não gosta de chocolate", "que a mãe comeu"], certa: "que ele comeu o chocolate", explica: "A boca marrom é a pista: ele comeu, sim." },
      { id: "anuncio", e: "📢", titulo: "O anúncio", lido: "Anúncio: Procura-se gato cinza de olhos verdes. Atende pelo nome de Fumaça. Recompensa!", texto: <p className="g4-conta">Procura-se gato cinza. Atende por Fumaça. Recompensa!</p>, p: "O que aconteceu com o gato?", op: ["ele se perdeu", "ele está à venda", "ele ganhou um prêmio"], certa: "ele se perdeu", explica: "Procura-se e recompensa: o gato se perdeu." },
    ] },
  desafio: { chefe: "o Ladrão de Pistas", emoji: "🕵️", sub: "Ele apagou partes dos textos! Use as pistas que sobraram para descobrir o que aconteceu.", questoes: [
    { cena: "☂️👟", texto: "Guarda-chuva pingando e tênis molhados. O que aconteceu?", op: ["choveu", "fez sol", "nevou"], certa: 0, hab: "inferir", passos: ["Pista 1: guarda-chuva pingando.", "Pista 2: tênis molhados.", "Choveu!"] },
    { cena: "😭", texto: "Rui chorou abraçado ao cachorro no dia da mudança, porque o cachorro ia ficar com a vizinha. Rui sentia…", op: ["tristeza", "alegria", "tédio"], certa: 0, hab: "sentir", passos: ["Chorou abraçado.", "Ia se separar do cachorro.", "Tristeza!"] },
    { cena: "🧊", texto: "A água do lago estava gélida: ninguém aguentou pôr o pé. GÉLIDA é…", op: ["muito fria", "muito quente", "muito funda"], certa: 0, hab: "contexto", passos: ["Ninguém aguentou pôr o pé.", "Lembra GELO.", "Muito fria!"] },
    { cena: "📑", texto: "Para achar o capítulo 4 num livro, você olha…", op: ["o sumário", "a capa", "o marcador"], certa: 0, hab: "livro", passos: ["Os capítulos estão listados…", "…com o número da página.", "No sumário!"] },
    { cena: "🌑🌬️", texto: "Céu escuro, vento forte, pessoas correndo para se abrigar. O que deve acontecer?", op: ["uma tempestade", "um dia de praia", "um arco-íris agora"], certa: 0, hab: "inferir", passos: ["Céu escuro e vento.", "Pessoas buscando abrigo.", "Vem uma tempestade!"] },
  ] },
  resumo: {
    itens: [
      { t: "Inferência", f: "pista + o que eu sei", ex: "Guarda-chuva pingando + o que eu sei = estava chovendo." },
      { t: "Sentimentos", f: "aparecem nas ações", ex: "Pular e abraçar mostram alegria; cruzar os braços, raiva." },
      { t: "Intenções", f: "por que o personagem faz", ex: "Esconder o presente: queria fazer uma surpresa." },
      { t: "Palavra pelo contexto", f: "as vizinhas explicam", ex: "Imundo: papel, latas e lama. Então é muito sujo." },
      { t: "Prever", f: "o que vem depois", ex: "Antes do próximo capítulo, imagine e depois confira." },
      { t: "O livro por dentro", f: "capa, sumário, capítulos", ex: "Um capítulo por dia, com diário de leitura e marcador." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Inferência não é chute: ela precisa de pistas do texto." },
      { cor: "#f4a6c0", d: "Cuidado com as pistas falsas: confira se outras partes do texto confirmam." },
      { cor: "#a9d3f5", d: "A imagem também é pista: em tirinhas e capas, ela conta o que o texto não diz." },
    ],
    habs: { inferir: "Inferência", sentir: "Sentimentos", contexto: "Palavra pelo contexto", livro: "O livro por dentro", estacao: "Casos misteriosos", mundo: "Entrelinhas no mundo", lab: "Oficina" },
    links: [["/apostilas/ler-nas-entrelinhas", "📘 Apostila Ler nas Entrelinhas, com o treino diário"], ["/trilhas/portugues/4-ano#tema-4", "🗺️ A fase 4 na trilha de Português do 4º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function EntrelinhasViva() { return <VivaAlfa d={DADOS} />; }
