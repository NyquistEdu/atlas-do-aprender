"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const SENT: Record<string, ItemVitrine> = { olho: { e: "👀", rot: "visão" }, orelha: { e: "👂", rot: "audição" }, mao: { e: "🖐️", rot: "tato" }, nariz: { e: "👃", rot: "olfato" }, lingua: { e: "👅", rot: "paladar" } };
const CINCO = [SENT.olho, SENT.orelha, SENT.mao, SENT.nariz, SENT.lingua];

const MISSOES: MissaoAlfa[] = [
  { id: "cs-caixa", hist: "Na caixa misteriosa tem uma coisa escondida. Sem olhar, você coloca a mão lá dentro e sente algo macio e fofinho.", dica: "Você não olhou, não ouviu, não cheirou: só pegou com a mão.",
    itens: [{ e: "📦", rot: "caixa" }, SENT.mao, { e: "🧸", rot: "ursinho" }], marca: [[1], [2]],
    passos: [{ p: "Que sentido você usou?", op: ["tato", "visão", "paladar"], certa: "tato", diz: "O tato, com a pele das mãos." },
      { p: "O que pode ser macio e fofinho?", op: ["um ursinho", "uma pedra", "uma colher"], certa: "um ursinho", diz: "Um ursinho de pelúcia!" }], fim: "O tato sente macio, duro, quente, frio, liso e áspero." },
  { id: "cs-som", hist: "Você fechou os olhos e ouviu: au, au! Depois, piu, piu!", dica: "Os sons entram pelas orelhas.",
    itens: [SENT.orelha, { e: "🐶", rot: "cachorro" }, { e: "🐦", rot: "passarinho" }, { e: "🐱", rot: "gato" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "Que sentido percebe os sons?", op: ["audição", "olfato", "tato"], certa: "audição", diz: "A audição, pelas orelhas." },
      { p: "Quem faz au, au?", op: ["o cachorro", "o gato", "o passarinho"], certa: "o cachorro", diz: "O cachorro late: au, au!" },
      { p: "E quem faz piu, piu?", op: ["o passarinho", "o gato", "o cachorro"], certa: "o passarinho", diz: "O passarinho canta: piu, piu!" }], fim: "Com a audição reconhecemos os sons sem precisar ver." },
  { id: "cs-cheiro", hist: "Alguém está fazendo pão na cozinha. Você ainda nem viu, mas já sabe!", dica: "Que parte do rosto sente cheiro?",
    itens: [SENT.nariz, { e: "🍞", rot: "pão" }, SENT.olho], marca: [[0], [0, 1]],
    passos: [{ p: "Que sentido avisou que tinha pão?", op: ["olfato", "visão", "audição"], certa: "olfato", diz: "O olfato, pelo nariz." },
      { p: "O cheiro chegou até você pelo…", op: ["ar", "chão", "olho"], certa: "ar", diz: "O cheiro viaja pelo ar até o nariz." }], fim: "O olfato sente cheiros bons e também avisa de perigos, como fumaça e comida estragada." },
  { id: "cs-gosto", hist: "Você provou três comidas: limão, mel e pipoca com sal.", dica: "O gosto a gente sente na boca, com a língua.",
    itens: [SENT.lingua, { e: "🍋", rot: "limão" }, { e: "🍯", rot: "mel" }, { e: "🍿", rot: "pipoca" }], marca: [[0], [0, 1], [0, 2]],
    passos: [{ p: "Que sentido sente o gosto?", op: ["paladar", "tato", "audição"], certa: "paladar", diz: "O paladar, pela língua." },
      { p: "O limão é…", op: ["azedo", "doce", "salgado"], certa: "azedo", diz: "O limão é azedo!" },
      { p: "E o mel é…", op: ["doce", "azedo", "amargo"], certa: "doce", diz: "O mel é doce." }], fim: "A língua sente doce, salgado, azedo e amargo." },
  { id: "cs-juntos", hist: "No piquenique você come uma maçã vermelha, crocante e cheirosa.", dica: "Quantos sentidos você usa ao comer?",
    itens: CINCO, marca: [[0], [0, 1], [0, 1, 3, 4]],
    passos: [{ p: "Para ver que a maçã é vermelha, você usa a…", op: ["visão", "audição", "olfato"], certa: "visão", diz: "A visão mostra a cor." },
      { p: "O croc, croc ao morder, você percebe com a…", op: ["audição", "visão", "tato"], certa: "audição", diz: "A audição ouve o croc!" },
      { p: "Então ao comer a maçã você usa…", op: ["vários sentidos juntos", "só o paladar", "só a visão"], certa: "vários sentidos juntos", diz: "Vários sentidos trabalham juntos." }], fim: "Os sentidos trabalham em equipe o tempo todo." },
];

const SIM = { cheiro: [{ e: "🌹", rot: "flor" }, { e: "🍞", rot: "pão" }, { e: "🧼", rot: "sabonete" }, { e: "☕", rot: "café" }, { e: "🍊", rot: "laranja" }],
  som: [{ e: "🥁", rot: "tambor" }, { e: "🔔", rot: "sino" }, { e: "📯", rot: "corneta" }, { e: "🐶", rot: "cachorro" }, { e: "🎹", rot: "piano" }],
  macio: [{ e: "🧸", rot: "ursinho" }, { e: "🪶", rot: "pena" }, { e: "☁️", rot: "algodão" }, { e: "🧶", rot: "lã" }, { e: "🐑", rot: "ovelha" }],
  doce: [{ e: "🍯", rot: "mel" }, { e: "🍌", rot: "banana" }, { e: "🍉", rot: "melancia" }, { e: "🍓", rot: "morango" }, { e: "🥭", rot: "manga" }] };
const NAO = { cheiro: [{ e: "🪨", rot: "pedra" }, { e: "🔑", rot: "chave" }, { e: "🧱", rot: "tijolo" }, { e: "🥄", rot: "colher" }],
  som: [{ e: "🪨", rot: "pedra" }, { e: "🍎", rot: "maçã" }, { e: "🧦", rot: "meia" }, { e: "📗", rot: "livro fechado" }],
  macio: [{ e: "🪨", rot: "pedra" }, { e: "🔨", rot: "martelo" }, { e: "🥄", rot: "colher" }, { e: "🌵", rot: "cacto" }],
  doce: [{ e: "🍋", rot: "limão" }, { e: "🧂", rot: "sal" }, { e: "🥒", rot: "pepino" }, { e: "🧄", rot: "alho" }] };
const RODADAS = [
  () => montarRodada("Toque nas coisas que têm cheiro gostoso.", SIM.cheiro, NAO.cheiro, 3, 3, "Flores, pães e sabonetes têm cheiro: o olfato percebe."),
  () => montarRodada("Toque nas coisas que fazem barulho.", SIM.som, NAO.som, 3, 3, "Tambor, sino e piano fazem som: a audição percebe."),
  () => montarRodada("Toque nas coisas macias.", SIM.macio, NAO.macio, 3, 3, "Ursinho, pena e lã são macios: o tato percebe."),
  () => montarRodada("Toque nas comidas doces.", SIM.doce, NAO.doce, 3, 3, "Mel e frutas maduras são doces: o paladar percebe."),
];

export const DADOS: DadosAlfa = {
  slug: "meu-corpo-meus-sentidos", titulo: "Meu Corpo, Meus Sentidos", kick: "Ciências · Alfabetização · Fase 1", materia: "cie",
  formula: "👀 👂 🖐️ 👃 👅 = 5 sentidos", mao: "as partes do corpo e os cinco sentidos",
  desc: { 2: "a caixa misteriosa", 3: "4 jogos para ver e ouvir", 4: "a feira dos sentidos", 5: "rua, cozinha e parque", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "A feira dos sentidos", curto: "Feira", icone: "🧺" },
  capa: [
    { itens: CINCO, marcados: [], legenda: "Temos cinco sentidos: visão, audição, tato, olfato e paladar." },
    { itens: [SENT.olho, { e: "🌈", rot: "cores" }, { e: "📖", rot: "livro" }], marcados: [0], legenda: "Com os olhos vemos cores, formas e letras." },
    { itens: [SENT.orelha, { e: "🎵", rot: "música" }, { e: "🐶", rot: "latido" }], marcados: [0], legenda: "Com as orelhas ouvimos música, vozes e latidos." },
    { itens: [SENT.mao, { e: "🧊", rot: "gelo" }, { e: "🧸", rot: "ursinho" }], marcados: [0], legenda: "A pele sente frio, calor, macio e duro." },
    { itens: [SENT.nariz, { e: "🌹", rot: "flor" }, SENT.lingua, { e: "🍯", rot: "mel" }], marcados: [0, 2], legenda: "O nariz sente cheiros e a língua sente gostos." },
  ],
  oficina: { titulo: "Oficina: a caixa misteriosa", sub: "Cada missão é uma pequena experiência. Descubra qual sentido você usou. Os sentidos que trabalham brilham na mesa 3D.", missoes: MISSOES, aoVivo: "Mesa em 3D · os sentidos" },
  jogos: [
    { id: "sentido", titulo: "Qual sentido?", sub: "O que você usa para perceber.", icone: "🧠", hab: "sentido", banco: [
      ["🌈", "Para ver as cores do arco-íris, usamos a…", "visão", ["audição", "olfato"], "Vemos as cores com os olhos: visão."],
      ["🎶", "Para ouvir uma música, usamos a…", "audição", ["visão", "tato"], "Ouvimos com as orelhas: audição."],
      ["🧊", "Para sentir que o gelo é frio, usamos o…", "tato", ["paladar", "olfato"], "A pele sente frio e calor: tato."],
      ["🌹", "Para sentir o cheiro da flor, usamos o…", "olfato", ["paladar", "tato"], "Cheiro é com o nariz: olfato."],
      ["🍋", "Para sentir que o limão é azedo, usamos o…", "paladar", ["olfato", "visão"], "Gosto é com a língua: paladar."],
      ["🔔", "Para ouvir o sino da escola, usamos a…", "audição", ["tato", "paladar"], "O som entra pelas orelhas: audição."],
      ["🔥", "Para sentir o cheiro de fumaça, usamos o…", "olfato", ["visão", "audição"], "O olfato avisa de perigos como fumaça."],
    ] },
    { id: "orgao", titulo: "Que parte do corpo?", sub: "Cada sentido tem um órgão.", icone: "🫵", hab: "orgao", banco: [
      ["👀", "Com que parte do corpo vemos?", "os olhos", ["as orelhas", "o nariz"], "Vemos com os olhos."],
      ["👂", "Com que parte do corpo ouvimos?", "as orelhas", ["os olhos", "a língua"], "Ouvimos com as orelhas."],
      ["👃", "Com que parte do corpo sentimos cheiro?", "o nariz", ["a mão", "os olhos"], "Cheiramos com o nariz."],
      ["👅", "Com que parte do corpo sentimos gosto?", "a língua", ["o nariz", "a orelha"], "Sentimos gosto com a língua."],
      ["🖐️", "O tato está em que parte do corpo?", "na pele do corpo todo", ["só nos olhos", "só no nariz"], "O tato está na pele de todo o corpo, principalmente nas mãos."],
    ] },
    { id: "parte", titulo: "Para que serve?", sub: "As partes do corpo e o que fazem.", icone: "🦵", hab: "parte", banco: [
      ["🦵", "Para que servem as pernas?", "andar e pular", ["ouvir", "comer"], "As pernas ajudam a andar, correr e pular."],
      ["✋", "Para que servem as mãos?", "pegar e segurar", ["cheirar", "ver"], "Com as mãos pegamos, seguramos, escrevemos."],
      ["🦷", "Para que servem os dentes?", "mastigar", ["ouvir", "andar"], "Os dentes cortam e mastigam a comida."],
      ["🧠", "O que a cabeça guarda dentro dela?", "o cérebro", ["o estômago", "o joelho"], "O cérebro fica dentro da cabeça e recebe tudo o que os sentidos percebem."],
      ["🫁", "Para que servem os pulmões?", "respirar", ["mastigar", "ver"], "Os pulmões ficam no peito e nos ajudam a respirar."],
    ] },
    { id: "contar", titulo: "Quantos?", sub: "Conte as partes do corpo.", icone: "🔢", hab: "contar", banco: [
      ["🖐️", "Quantos dedos tem uma mão?", "5", ["4", "10"], "Cada mão tem 5 dedos."],
      ["🙌", "Quantos dedos têm as duas mãos juntas?", "10", ["5", "8"], "5 + 5 = 10 dedos."],
      ["👀", "Quantos olhos nós temos?", "2", ["1", "3"], "Temos 2 olhos."],
      ["👃", "Quantos narizes nós temos?", "1", ["2", "0"], "Temos 1 nariz, com 2 buraquinhos."],
      ["🧠", "Quantos sentidos nós temos?", "5", ["3", "10"], "Visão, audição, tato, olfato e paladar: 5 sentidos."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: a feira dos sentidos", sub: "Na feira tem de tudo. Ouça o pedido e toque nas coisas certas na mesa 3D.", icone: "🧺", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Feira em 3D · toque nos objetos" },
  mundo: { titulo: "No mundo: a rua, a cozinha, o parque e a escola", sub: "Os sentidos nos ajudam e nos protegem o dia inteiro. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Faça a caixa misteriosa: coloque objetos numa caixa com um furo e peça para a família adivinhar só pelo tato. Depois tente adivinhar frutas de olhos fechados, só pelo cheiro.",
    situs: [
      { id: "rua", e: "🚦", titulo: "Atravessar a rua", lido: "Para atravessar a rua, olhamos o semáforo e escutamos se vem carro.", texto: <p>Olhar o sinal e escutar os carros.</p>, p: "Que dois sentidos ajudam a atravessar a rua?", op: ["visão e audição", "olfato e paladar", "só o tato"], certa: "visão e audição", explica: "Olhamos o sinal e ouvimos os carros: visão e audição." },
      { id: "cozinha", e: "🍲", titulo: "A panela", lido: "A panela está no fogo. Não pode encostar a mão!", texto: <p>A panela quente pode queimar a pele.</p>, p: "Como sabemos que algo está quente sem encostar?", op: ["vendo a fumaça e sentindo o calor de longe", "lambendo", "colocando a mão dentro"], certa: "vendo a fumaça e sentindo o calor de longe", explica: "Olhamos e sentimos o calor de longe, sem encostar. Sempre com um adulto." },
      { id: "parque", e: "🌳", titulo: "O parque", lido: "No parque, a criança ouve os passarinhos, sente o vento e vê as árvores.", texto: <p>Passarinho, vento e árvores.</p>, p: "O vento no rosto, sentimos com o…", op: ["tato", "paladar", "olfato"], certa: "tato", explica: "A pele do rosto sente o vento: tato." },
      { id: "diferentes", e: "🧑‍🦯", titulo: "Jeitos diferentes", lido: "Algumas pessoas não enxergam e leem com os dedos, em braile. Outras não ouvem e conversam com as mãos, em Libras.", texto: <p>Braile e Libras.</p>, p: "Quem não enxerga pode ler usando o…", op: ["tato, com o braile", "olfato", "paladar"], certa: "tato, com o braile", explica: "O braile tem pontinhos em relevo que se leem com os dedos. Cada pessoa tem seu jeito, e todos merecem respeito." },
    ] },
  desafio: { chefe: "o Nariz Entupido", emoji: "🤧", sub: "Ele quer confundir os seus sentidos! Mostre que você sabe qual sentido usa para cada coisa.", questoes: [
    { cena: "🎺", texto: "Para ouvir a corneta, usamos qual sentido?", op: ["visão", "audição", "paladar"], certa: 1, hab: "sentido", passos: ["Corneta faz som.", "Som entra pelas orelhas.", "É a audição!"] },
    { cena: "🍓", texto: "Qual parte do corpo sente o gosto do morango?", op: ["a língua", "a orelha", "o joelho"], certa: 0, hab: "orgao", passos: ["Gosto é na boca.", "Quem sente o gosto é a língua.", "Paladar, pela língua!"] },
    { cena: "🌵", texto: "Que sentido avisa que o cacto espeta?", op: ["tato", "audição", "olfato"], certa: 0, hab: "sentido", passos: ["Espetar a gente sente na pele.", "A pele é do tato.", "Tato!"] },
    { cena: "🖐️🖐️", texto: "Quantos dedos tem nas duas mãos?", op: ["5", "8", "10"], certa: 2, hab: "contar", passos: ["Uma mão tem 5 dedos.", "Duas mãos: 5 + 5.", "10 dedos!"] },
    { cena: "🍕", texto: "Comendo pizza, usamos quantos sentidos?", op: ["só um", "vários juntos", "nenhum"], certa: 1, hab: "sentido", passos: ["Vemos a pizza e sentimos o cheiro.", "Sentimos o gosto e se está quente.", "Vários sentidos juntos!"] },
  ] },
  resumo: {
    itens: [
      { t: "Visão", f: "olhos", ex: "Vemos cores, formas, tamanhos e letras." },
      { t: "Audição", f: "orelhas", ex: "Ouvimos vozes, músicas e barulhos." },
      { t: "Tato", f: "pele", ex: "Sentimos frio, calor, macio, duro, liso e áspero." },
      { t: "Olfato", f: "nariz", ex: "Sentimos cheiros bons e cheiros de perigo." },
      { t: "Paladar", f: "língua", ex: "Sentimos doce, salgado, azedo e amargo." },
      { t: "Juntos", f: "em equipe", ex: "Quase tudo o que fazemos usa vários sentidos ao mesmo tempo." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "O tato não fica só nas mãos: a pele do corpo inteiro sente." },
      { cor: "#f4a6c0", d: "Nariz entupido atrapalha o gosto da comida: olfato e paladar trabalham juntos." },
      { cor: "#a9d3f5", d: "Nunca prove nem cheire de perto algo que você não conhece. Pergunte a um adulto." },
    ],
    habs: { sentido: "Qual sentido", orgao: "Órgão dos sentidos", parte: "Partes do corpo", contar: "Contar partes", estacao: "Feira dos sentidos", mundo: "Sentidos no mundo", lab: "Oficina" },
    links: [["/apostilas/meu-corpo-meus-sentidos", "📘 Apostila Meu Corpo, Meus Sentidos, com o treino diário"], ["/trilhas/ciencias/1-ano#tema-1", "🗺️ A fase 1 na trilha de Ciências da Alfabetização"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function CorpoViva() { return <VivaAlfa d={DADOS} />; }
