"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const OVIPAROS: ItemVitrine[] = [{ e: "🐔", rot: "galinha" }, { e: "🐢", rot: "tartaruga" }, { e: "🐊", rot: "jacaré" }, { e: "🐸", rot: "sapo" }, { e: "🦋", rot: "borboleta" }, { e: "🐍", rot: "cobra" }];
const VIVIPAROS: ItemVitrine[] = [{ e: "🐄", rot: "vaca" }, { e: "🐕", rot: "cachorro" }, { e: "🐈", rot: "gato" }, { e: "🐎", rot: "cavalo" }, { e: "🐬", rot: "golfinho" }];
const METAMORFOSE: ItemVitrine[] = [{ e: "🦋", rot: "borboleta" }, { e: "🐸", rot: "sapo" }, { e: "🦟", rot: "mosquito" }];
const SEM_META: ItemVitrine[] = [{ e: "🐔", rot: "galinha" }, { e: "🐕", rot: "cachorro" }, { e: "🐢", rot: "tartaruga" }, { e: "🐄", rot: "vaca" }];
const AGUA_PARADA: ItemVitrine[] = [{ e: "🛞", rot: "pneu com água" }, { e: "🪴", rot: "pratinho de vaso" }, { e: "🍶", rot: "garrafa destampada" }, { e: "🪣", rot: "balde com água" }];
const SEGURO: ItemVitrine[] = [{ e: "📚", rot: "livros" }, { e: "🧸", rot: "ursinho" }, { e: "🚲", rot: "bicicleta" }, { e: "🪑", rot: "cadeira" }];

const MISSOES: MissaoAlfa[] = [
  { id: "nc-ciclo", hist: "Todo animal passa por fases: nascer, crescer, reproduzir e morrer.", dica: "Pense na ordem da vida de um cachorro.",
    itens: [{ e: "🐶", rot: "filhote" }, { e: "🐕", rot: "adulto" }, { e: "🐾", rot: "filhotes novos" }, { e: "🦮", rot: "idoso" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "Primeira fase:", op: ["nascer", "morrer", "reproduzir"], certa: "nascer", diz: "Primeiro, o filhote nasce." },
      { p: "Depois ele…", op: ["cresce", "nasce de novo", "vira ovo"], certa: "cresce", diz: "Ele cresce e vira adulto." },
      { p: "Adulto, ele pode…", op: ["se reproduzir e ter filhotes", "voltar a ser filhote", "virar planta"], certa: "se reproduzir e ter filhotes", diz: "Adultos se reproduzem." },
      { p: "E no fim da vida…", op: ["envelhece e morre", "vira ovo", "nunca muda"], certa: "envelhece e morre", diz: "Envelhece e morre. Os filhotes continuam o ciclo." }], fim: "Nascer, crescer, reproduzir e morrer: o ciclo de vida." },
  { id: "nc-borboleta", hist: "Na couve do quintal, Clara achou ovinhos minúsculos. O que vai sair deles?", dica: "A borboleta muda totalmente de forma: metamorfose.",
    itens: [{ e: "🥚", rot: "ovo" }, { e: "🐛", rot: "lagarta" }, { e: "🫘", rot: "pupa (casulo)" }, { e: "🦋", rot: "borboleta" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "Do ovo sai uma…", op: ["lagarta", "borboleta", "minhoca"], certa: "lagarta", diz: "Do ovo sai a lagarta." },
      { p: "A lagarta come muito e cresce. Depois ela…", op: ["forma a pupa", "bota ovos", "vira sapo"], certa: "forma a pupa", diz: "Ela forma a pupa, o casulo." },
      { p: "Da pupa sai…", op: ["a borboleta adulta", "um ovo", "outra lagarta"], certa: "a borboleta adulta", diz: "Sai a borboleta adulta." },
      { p: "Essa grande mudança se chama…", op: ["metamorfose", "evaporação", "gestação"], certa: "metamorfose", diz: "Metamorfose: mudança completa de forma." }], fim: "Ovo → lagarta → pupa → borboleta." },
  { id: "nc-sapo", hist: "No lago, a turma viu ovos gelatinosos e depois uns bichinhos com cauda nadando.", dica: "O girino vive na água e respira por brânquias.",
    itens: [{ e: "🫧", rot: "ovos na água" }, { e: "〰️", rot: "girino" }, { e: "🦎", rot: "girino com patas" }, { e: "🐸", rot: "sapo adulto" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "Dos ovos saem…", op: ["girinos", "sapinhos prontos", "peixes"], certa: "girinos", diz: "Saem girinos, com cauda." },
      { p: "Depois o girino ganha…", op: ["patas", "asas", "penas"], certa: "patas", diz: "Crescem as patas." },
      { p: "A cauda some e ele vira…", op: ["sapo adulto", "peixe", "lagarta"], certa: "sapo adulto", diz: "Vira sapo adulto e pode sair da água." }], fim: "O sapo também passa por metamorfose." },
  { id: "nc-ovo", hist: "A galinha choca o ovo. A vaca carrega o bezerro na barriga.", dica: "Ovíparo nasce de ovo; vivíparo se desenvolve na barriga da mãe.",
    itens: [{ e: "🐔", rot: "galinha" }, { e: "🐣", rot: "pintinho" }, { e: "🐄", rot: "vaca" }, { e: "🐮", rot: "bezerro" }], marca: [[0, 1], [0, 1, 2, 3]],
    passos: [{ p: "O pintinho se forma dentro do ovo. A galinha é…", op: ["ovípara", "vivípara"], certa: "ovípara", diz: "Galinha: ovípara." },
      { p: "O bezerro se forma na barriga da vaca. A vaca é…", op: ["vivípara", "ovípara"], certa: "vivípara", diz: "Vaca: vivípara. E mama no leite da mãe." }], fim: "Ovíparos nascem de ovos; vivíparos se desenvolvem no corpo da mãe." },
];

const RODADAS = [
  () => montarRodada("Toque nos animais que nascem de ovos (ovíparos).", OVIPAROS, VIVIPAROS, 3, 3, "Galinha, tartaruga, jacaré, sapo e cobra são ovíparos."),
  () => montarRodada("Toque nos animais que se formam na barriga da mãe (vivíparos).", VIVIPAROS, OVIPAROS, 3, 3, "Vaca, cachorro, gato, cavalo e golfinho são vivíparos."),
  () => montarRodada("Toque nos animais que passam por metamorfose.", METAMORFOSE, SEM_META, 2, 3, "Borboleta, sapo e mosquito mudam totalmente de forma."),
  () => montarRodada("Toque nos lugares onde o mosquito da dengue pode botar ovos.", AGUA_PARADA, SEGURO, 3, 3, "O mosquito bota ovos em água parada. Vire, tampe ou esvazie!"),
];

export const DADOS: DadosAlfa = {
  slug: "nascer-e-crescer", titulo: "Nascer e Crescer", kick: "Ciências · 3º ano · Fase 1", materia: "cie", serie: "3º ano",
  formula: "nascer → crescer → reproduzir → morrer", mao: "ciclos de vida: ovíparos, vivíparos, metamorfose e o mosquito da dengue", chao: "grama",
  desc: { 2: "ciclos em 3D", 3: "4 jogos relâmpago", 4: "o quintal dos bichos", 5: "quintal, lago, fazenda e posto", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "O quintal dos bichos", curto: "Quintal", icone: "🐣" },
  capa: [
    { itens: [{ e: "🥚", rot: "ovo" }, { e: "🐛", rot: "lagarta" }, { e: "🫘", rot: "pupa" }, { e: "🦋", rot: "borboleta" }], marcados: [3], legenda: "A borboleta muda totalmente: metamorfose." },
    { itens: [{ e: "🐔", rot: "ovípara" }, { e: "🐄", rot: "vivípara" }], marcados: [], legenda: "Nascer do ovo ou da barriga da mãe." },
    { itens: [{ e: "🫧", rot: "ovos" }, { e: "〰️", rot: "girino" }, { e: "🐸", rot: "sapo" }], marcados: [2], legenda: "O girino vira sapo." },
    { itens: [{ e: "👶", rot: "bebê" }, { e: "🧒", rot: "criança" }, { e: "🧑", rot: "adulto" }, { e: "🧓", rot: "idoso" }], marcados: [1], legenda: "Nós também temos um ciclo de vida." },
  ],
  oficina: { titulo: "Oficina: os ciclos da vida", sub: "Acompanhe cada fase da vida dos animais. As fases se acendem na cena 3D a cada resposta.", missoes: MISSOES, aoVivo: "Ciclo em 3D · ao vivo" },
  jogos: [
    { id: "fases", titulo: "Qual fase vem depois?", sub: "A ordem da vida.", icone: "🔁", hab: "fases", banco: [
      ["🐛", "Depois da lagarta vem…", "a pupa", ["o ovo", "o girino"], "Ovo → lagarta → pupa → borboleta."],
      ["〰️", "O girino vira…", "sapo", ["borboleta", "peixe"], "Girino → sapo."],
      ["🐣", "O pintinho cresce e vira…", "galinha ou galo", ["pato", "ovo de novo"], "Pintinho cresce e vira adulto."],
      ["👶", "Depois de bebê, vem…", "criança", ["idoso", "adulto direto"], "Bebê → criança → adolescente → adulto → idoso."],
    ] },
    { id: "nasce", titulo: "Ovo ou barriga?", sub: "Ovíparo ou vivíparo.", icone: "🥚", hab: "nasce", banco: [
      ["🐢", "A tartaruga é…", "ovípara", ["vivípara"], "Ela bota ovos na areia."],
      ["🐈", "O gato é…", "vivíparo", ["ovíparo"], "O filhote se forma na barriga da mãe."],
      ["🐊", "O jacaré é…", "ovíparo", ["vivíparo"], "Jacarés botam ovos."],
      ["🐬", "O golfinho é…", "vivíparo", ["ovíparo"], "É mamífero: o filhote se forma na barriga."],
      ["🐍", "A maioria das cobras é…", "ovípara", ["vivípara"], "A maioria bota ovos."],
    ] },
    { id: "meta", titulo: "Metamorfose", sub: "Mudanças de forma.", icone: "🦋", hab: "meta", banco: [
      ["🦋", "A borboleta passa por…", "metamorfose", ["nenhuma mudança"], "Ovo, lagarta, pupa, adulto."],
      ["🐸", "O filhote do sapo se chama…", "girino", ["lagarta", "pintinho"], "Girino."],
      ["🐕", "O filhote de cachorro…", "parece um cachorro pequeno", ["é uma lagarta", "vive na água"], "Ele não passa por metamorfose."],
      ["🫘", "O casulo da borboleta se chama…", "pupa", ["girino", "ninho"], "Pupa."],
    ] },
    { id: "dengue", titulo: "Contra a dengue", sub: "O ciclo do mosquito.", icone: "🦟", hab: "dengue", banco: [
      ["🦟", "O mosquito da dengue bota ovos em…", "água parada", ["areia seca", "nuvens"], "Água parada é o berçário dele."],
      ["🛞", "Pneu velho no quintal deve ficar…", "seco e coberto", ["cheio de água", "ao sol com água"], "Sem água parada, sem mosquito."],
      ["🪴", "O pratinho do vaso deve ter…", "areia ou ficar seco", ["água sempre", "folhas e água"], "Areia no pratinho evita água parada."],
      ["🍶", "Garrafas vazias guardamos…", "de boca para baixo", ["destampadas para cima", "cheias de água"], "Assim não junta água."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: o quintal dos bichos", sub: "Ouça o pedido e toque nos certos na cena 3D.", icone: "🐣", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Quintal em 3D · toque nos itens", chao: "grama" },
  mundo: { titulo: "No mundo: quintal, lago, fazenda e posto", sub: "Os ciclos de vida estão perto de nós. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Monte a linha do tempo da sua vida: peça fotos ou desenhe você bebê, com 3 anos e hoje. Escreva o que você conseguia fazer em cada fase.",
    situs: [
      { id: "quintal", e: "🥬", titulo: "No quintal", lido: "Na couve do quintal tem lagartas comendo as folhas.", texto: <p>Lagartas na couve</p>, p: "No que essas lagartas vão se transformar?", op: ["borboletas ou mariposas", "minhocas", "sapos"], certa: "borboletas ou mariposas", explica: "Lagartas viram pupas e depois borboletas ou mariposas." },
      { id: "lago", e: "🏞️", titulo: "No lago", lido: "No lago da praça, Téo viu bichinhos pretos com cauda nadando.", texto: <p>Bichinhos com cauda na água</p>, p: "O que eles devem ser?", op: ["girinos", "lagartas", "pintinhos"], certa: "girinos", explica: "Girinos vivem na água e depois viram sapos." },
      { id: "fazenda", e: "🐄", titulo: "Na fazenda", lido: "Na fazenda nasceu um bezerro, e ele logo foi mamar.", texto: <p>Bezerro mamando</p>, p: "A vaca é…", op: ["vivípara e mamífera", "ovípara", "um inseto"], certa: "vivípara e mamífera", explica: "O bezerro se forma na barriga e mama: mamífero vivíparo." },
      { id: "posto", e: "🏥", titulo: "Cartaz do posto", lido: "Cartaz do posto de saúde: dez minutos por semana contra a dengue. Olhe o quintal!", texto: <p>10 minutos contra a dengue</p>, p: "O que devemos procurar no quintal?", op: ["água parada", "formigas", "folhas secas"], certa: "água parada", explica: "Sem água parada, o mosquito não completa seu ciclo." },
    ] },
  desafio: { chefe: "o Mosquito Teimoso", emoji: "🦟", sub: "Ele quer espalhar seus ovos pelo bairro! Mostre que você conhece os ciclos da vida.", questoes: [
    { cena: "🐕", texto: "Qual é a ordem do ciclo de vida?", op: ["nascer, crescer, reproduzir, morrer", "crescer, nascer, morrer, reproduzir", "morrer, nascer, crescer"], certa: 0, hab: "fases", passos: ["Primeiro nasce.", "Depois cresce e se reproduz.", "No fim, morre."] },
    { cena: "🦋", texto: "Qual a ordem da borboleta?", op: ["ovo, lagarta, pupa, borboleta", "lagarta, ovo, borboleta, pupa", "pupa, ovo, lagarta"], certa: 0, hab: "meta", passos: ["Começa no ovo.", "Sai a lagarta e forma a pupa.", "Sai a borboleta!"] },
    { cena: "🐢", texto: "A tartaruga bota ovos. Ela é…", op: ["ovípara", "vivípara", "mamífera"], certa: 0, hab: "nasce", passos: ["Ovo = ovíparo.", "Barriga da mãe = vivíparo.", "Ovípara!"] },
    { cena: "〰️", texto: "O girino é o filhote do…", op: ["sapo", "peixe", "pato"], certa: 0, hab: "meta", passos: ["Vive na água com cauda.", "Ganha patas.", "Vira sapo!"] },
    { cena: "🛞", texto: "Como combater o mosquito da dengue?", op: ["acabar com a água parada", "deixar baldes cheios", "regar os pratinhos"], certa: 0, hab: "dengue", passos: ["Ele bota ovos na água.", "Sem água parada, os ovos não viram mosquito.", "Acabar com a água parada!"] },
  ] },
  resumo: {
    itens: [
      { t: "Ciclo de vida", f: "nascer, crescer, reproduzir, morrer", ex: "Todos os animais passam por essas fases." },
      { t: "Ovíparos", f: "nascem de ovos", ex: "Galinha, tartaruga, jacaré, sapo." },
      { t: "Vivíparos", f: "se formam na barriga da mãe", ex: "Vaca, cachorro, gato, golfinho, ser humano." },
      { t: "Metamorfose da borboleta", f: "ovo → lagarta → pupa → adulto", ex: "Muda totalmente de forma." },
      { t: "Metamorfose do sapo", f: "ovo → girino → sapo", ex: "Começa na água." },
      { t: "Dengue", f: "sem água parada", ex: "Vire, tampe ou esvazie recipientes." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Nem todo animal que vive na água é peixe: o girino vira sapo." },
      { cor: "#f4a6c0", d: "A lagarta não é um bicho diferente da borboleta: é a mesma, em outra fase." },
      { cor: "#a9d3f5", d: "O golfinho vive no mar, mas é mamífero e vivíparo." },
    ],
    habs: { fases: "Fases da vida", nasce: "Ovíparo ou vivíparo", meta: "Metamorfose", dengue: "Contra a dengue", estacao: "Quintal dos bichos", mundo: "Ciclos no mundo", lab: "Oficina" },
    links: [["/apostilas/nascer-e-crescer", "📘 Apostila Nascer e Crescer, com o treino diário"], ["/trilhas/ciencias/3-ano#tema-1", "🗺️ A fase 1 na trilha de Ciências do 3º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function CicloViva() { return <VivaAlfa d={DADOS} />; }
