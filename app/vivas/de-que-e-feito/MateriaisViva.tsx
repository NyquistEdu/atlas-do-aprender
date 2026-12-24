"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const MAD: ItemVitrine[] = [{ e: "🪑", rot: "cadeira" }, { e: "🥢", rot: "palitos" }, { e: "🪵", rot: "tora" }, { e: "✏️", rot: "lápis" }, { e: "🚪", rot: "porta" }];
const MET: ItemVitrine[] = [{ e: "🔑", rot: "chave" }, { e: "🥄", rot: "colher" }, { e: "🔩", rot: "parafuso" }, { e: "🪙", rot: "moeda" }, { e: "📎", rot: "clipe" }];
const PLA: ItemVitrine[] = [{ e: "🪣", rot: "balde" }, { e: "🧴", rot: "frasco" }, { e: "🪥", rot: "escova" }, { e: "🧸", rot: "brinquedo" }];
const VID: ItemVitrine[] = [{ e: "🍷", rot: "taça" }, { e: "🫙", rot: "pote de vidro" }, { e: "🪟", rot: "janela" }, { e: "👓", rot: "óculos" }];
const TEC: ItemVitrine[] = [{ e: "👕", rot: "camiseta" }, { e: "🧦", rot: "meia" }, { e: "🧣", rot: "cachecol" }, { e: "🧢", rot: "boné" }];
const PAP: ItemVitrine[] = [{ e: "📄", rot: "folha" }, { e: "📦", rot: "caixa" }, { e: "📰", rot: "jornal" }, { e: "📖", rot: "livro" }];
const FLUTUA: ItemVitrine[] = [{ e: "🍾", rot: "rolha" }, { e: "🪵", rot: "madeira" }, { e: "🦆", rot: "patinho de plástico" }, { e: "🍃", rot: "folha" }, { e: "🏐", rot: "bola de ar" }];
const AFUNDA: ItemVitrine[] = [{ e: "🪨", rot: "pedra" }, { e: "🔑", rot: "chave" }, { e: "🪙", rot: "moeda" }, { e: "🔩", rot: "parafuso" }];
const ATRAI: ItemVitrine[] = [{ e: "📎", rot: "clipe" }, { e: "🔩", rot: "parafuso" }, { e: "🪡", rot: "alfinete" }, { e: "🗝️", rot: "chave de ferro" }];
const NAO_ATRAI: ItemVitrine[] = [{ e: "🪵", rot: "madeira" }, { e: "📄", rot: "papel" }, { e: "🧸", rot: "pelúcia" }, { e: "🧴", rot: "plástico" }, { e: "🫙", rot: "vidro" }];

const MISSOES: MissaoAlfa[] = [
  { id: "mt-objeto", hist: "A cadeira é um objeto. Ela é feita de algum material.", dica: "O material é aquilo de que o objeto é feito.",
    itens: [{ e: "🪑", rot: "cadeira" }, { e: "🪵", rot: "madeira" }, { e: "🌳", rot: "árvore" }], marca: [[1], [1, 2]],
    passos: [{ p: "De que material é feita esta cadeira?", op: ["madeira", "vidro", "tecido"], certa: "madeira", diz: "A cadeira é de madeira." },
      { p: "De onde vem a madeira?", op: ["das árvores", "das pedras", "do mar"], certa: "das árvores", diz: "A madeira vem das árvores: é um material natural." }], fim: "Objeto é a coisa; material é aquilo de que ela é feita." },
  { id: "mt-separar", hist: "Hora de arrumar: vamos separar uma colher, uma camiseta e uma folha.", dica: "Pense em como cada coisa é ao tocar.",
    itens: [{ e: "🥄", rot: "colher" }, { e: "👕", rot: "camiseta" }, { e: "📄", rot: "folha" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "A colher é de…", op: ["metal", "papel", "tecido"], certa: "metal", diz: "A colher é de metal." },
      { p: "A camiseta é de…", op: ["tecido", "vidro", "metal"], certa: "tecido", diz: "A camiseta é de tecido." },
      { p: "E a folha é de…", op: ["papel", "madeira", "plástico"], certa: "papel", diz: "A folha é de papel." }], fim: "Cada objeto tem o seu material." },
  { id: "mt-agua", hist: "Vamos fazer uma experiência na bacia com água. Antes, um palpite!", dica: "Coisas leves e cheias de ar costumam flutuar.",
    itens: [{ e: "🍾", rot: "rolha" }, { e: "🪨", rot: "pedra" }, { e: "🪵", rot: "madeira" }, { e: "🔑", rot: "chave" }], marca: [[0], [0, 2], [0, 2]],
    passos: [{ p: "A rolha flutua ou afunda?", op: ["flutua", "afunda"], certa: "flutua", diz: "A rolha flutua." },
      { p: "E o pedaço de madeira?", op: ["flutua", "afunda"], certa: "flutua", diz: "A madeira também flutua." },
      { p: "E a pedra e a chave?", op: ["afundam", "flutuam"], certa: "afundam", diz: "A pedra e a chave afundam." }], fim: "Palpite primeiro, teste depois: assim trabalha um cientista." },
  { id: "mt-ima", hist: "Temos um ímã. Será que ele puxa todas as coisas?", dica: "O ímã puxa coisas de ferro, como clipes e pregos.",
    itens: [{ e: "🧲", rot: "ímã" }, { e: "📎", rot: "clipe" }, { e: "🪵", rot: "madeira" }, { e: "📄", rot: "papel" }], marca: [[1], [1]],
    passos: [{ p: "O ímã puxa o clipe?", op: ["sim", "não"], certa: "sim", diz: "Puxa: o clipe é de metal (aço)." },
      { p: "E a madeira e o papel?", op: ["não puxa", "puxa"], certa: "não puxa", diz: "Madeira e papel o ímã não puxa." }], fim: "O ímã atrai ferro e aço, mas não atrai madeira, papel, plástico ou vidro." },
  { id: "mt-uso", hist: "Vamos escolher o material certo para cada coisa.", dica: "Pense: precisa ver através? Precisa ser macio? Precisa ser forte?",
    itens: [{ e: "🪟", rot: "janela" }, { e: "🧦", rot: "meia" }, { e: "🍳", rot: "panela" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "A janela precisa deixar a luz passar. Ela é de…", op: ["vidro", "madeira", "tecido"], certa: "vidro", diz: "Vidro é transparente: dá para ver através." },
      { p: "A meia precisa ser macia. Ela é de…", op: ["tecido", "metal", "vidro"], certa: "tecido", diz: "Tecido é macio." },
      { p: "A panela vai ao fogo. Ela é de…", op: ["metal", "papel", "plástico"], certa: "metal", diz: "Metal aguenta o fogo." }], fim: "Cada material tem o seu jeito e serve para coisas diferentes." },
];

const RODADAS = [
  () => montarRodada("Toque nas coisas feitas de madeira.", MAD, [...MET, ...VID], 3, 3, "Cadeira, lápis e palitos vêm das árvores: são de madeira."),
  () => montarRodada("Toque nas coisas feitas de metal.", MET, [...PAP, ...TEC], 3, 3, "Chave, colher e parafuso são de metal: duros, frios e brilhantes."),
  () => montarRodada("Toque no que flutua na água.", FLUTUA, AFUNDA, 3, 3, "Rolha, madeira e o patinho de plástico ficam boiando."),
  () => montarRodada("Toque no que o ímã atrai.", ATRAI, NAO_ATRAI, 3, 3, "O ímã atrai coisas de ferro e aço, como clipes e parafusos."),
  () => montarRodada("Toque nas coisas feitas de tecido.", TEC, [...PLA, ...VID], 3, 3, "Camiseta, meia e boné são de tecido: macios e dobráveis."),
];

export const DADOS: DadosAlfa = {
  slug: "de-que-e-feito", titulo: "De Que É Feito?", kick: "Ciências · Alfabetização · Fase 3", materia: "cie",
  formula: "🪵 🔩 🧴 🫙 👕 📄 = materiais", mao: "os materiais do dia a dia e o jeito de cada um",
  desc: { 2: "experiências de cientista", 3: "4 jogos rápidos", 4: "o armário bagunçado", 5: "casa, praia e reciclagem", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "O armário bagunçado", curto: "Armário", icone: "🗄️" },
  capa: [
    { itens: [{ e: "🪑", rot: "madeira" }, { e: "🔑", rot: "metal" }, { e: "🧴", rot: "plástico" }, { e: "🫙", rot: "vidro" }, { e: "👕", rot: "tecido" }, { e: "📄", rot: "papel" }], legenda: "Tudo é feito de algum material." },
    { itens: [{ e: "🌳", rot: "árvore" }, { e: "🪵", rot: "madeira" }, { e: "✏️", rot: "lápis" }], marcados: [0], legenda: "A madeira vem das árvores e vira lápis, mesa e porta." },
    { itens: FLUTUA.slice(0, 2).concat(AFUNDA.slice(0, 2)), marcados: [0, 1], legenda: "Na bacia, algumas coisas flutuam e outras afundam." },
    { itens: [{ e: "🧲", rot: "ímã" }, { e: "📎", rot: "clipe" }, { e: "📄", rot: "papel" }], marcados: [1], legenda: "O ímã puxa o clipe de metal, mas não o papel." },
    { itens: [{ e: "♻️", rot: "reciclar" }, { e: "🥫", rot: "lata" }, { e: "📦", rot: "caixa" }, { e: "🍾", rot: "garrafa" }], marcados: [0], legenda: "Separando o lixo, os materiais podem virar coisas novas." },
  ],
  oficina: { titulo: "Oficina: experiências de cientista", sub: "Em cada missão você observa e testa os materiais. Faça o palpite antes de responder. O que você descobre brilha na mesa 3D.", missoes: MISSOES, aoVivo: "Bancada em 3D · os materiais" },
  jogos: [
    { id: "material", titulo: "De que é feito?", sub: "O material de cada objeto.", icone: "🔎", hab: "material", banco: [
      ["🔑", "A chave é feita de…", "metal", ["papel", "tecido"], "A chave é de metal."],
      ["👕", "A camiseta é feita de…", "tecido", ["vidro", "metal"], "A camiseta é de tecido."],
      ["📦", "A caixa de papelão é feita de…", "papel", ["vidro", "metal"], "Papelão é um tipo de papel."],
      ["🫙", "O pote transparente de geleia é de…", "vidro", ["madeira", "tecido"], "O pote de geleia costuma ser de vidro."],
      ["🪑", "A cadeira de madeira vem de…", "árvore", ["pedra", "petróleo"], "A madeira vem das árvores."],
      ["🪣", "O balde colorido e leve é de…", "plástico", ["vidro", "papel"], "Esse balde é de plástico."],
    ] },
    { id: "jeito", titulo: "Como é?", sub: "Duro, macio, transparente…", icone: "✋", hab: "jeito", banco: [
      ["🪨", "A pedra é dura ou macia?", "dura", ["macia"], "A pedra é dura."],
      ["🧸", "A pelúcia é dura ou macia?", "macia", ["dura"], "A pelúcia é macia."],
      ["🪟", "Dá para ver através do vidro da janela?", "sim, é transparente", ["não, é opaco"], "O vidro da janela é transparente."],
      ["🧱", "Dá para ver através do tijolo?", "não, é opaco", ["sim, é transparente"], "O tijolo é opaco: a luz não passa."],
      ["🧽", "A esponja absorve água?", "sim", ["não"], "A esponja chupa a água: absorve."],
      ["🥄", "A colher de metal absorve água?", "não", ["sim"], "A água escorre: o metal não absorve."],
    ] },
    { id: "bacia", titulo: "Flutua ou afunda?", sub: "A experiência da bacia.", icone: "🛁", hab: "bacia", banco: [
      ["🍾", "A rolha flutua ou afunda?", "flutua", ["afunda"], "A rolha é leve e flutua."],
      ["🪨", "A pedra flutua ou afunda?", "afunda", ["flutua"], "A pedra afunda."],
      ["🪙", "A moeda flutua ou afunda?", "afunda", ["flutua"], "A moeda de metal afunda."],
      ["🦆", "O patinho de plástico flutua ou afunda?", "flutua", ["afunda"], "Ele é oco e cheio de ar: flutua."],
      ["🍃", "A folha da árvore flutua ou afunda?", "flutua", ["afunda"], "A folha boia na água."],
      ["🔩", "O parafuso flutua ou afunda?", "afunda", ["flutua"], "O parafuso de metal afunda."],
    ] },
    { id: "ima", titulo: "O ímã puxa?", sub: "Só ferro e aço.", icone: "🧲", hab: "ima", banco: [
      ["📎", "O ímã puxa o clipe?", "sim", ["não"], "O clipe é de aço: o ímã puxa."],
      ["📄", "O ímã puxa o papel?", "não", ["sim"], "Papel não é atraído pelo ímã."],
      ["🪵", "O ímã puxa a madeira?", "não", ["sim"], "Madeira não é atraída pelo ímã."],
      ["🪡", "O ímã puxa o alfinete?", "sim", ["não"], "O alfinete é de aço: o ímã puxa."],
      ["🧴", "O ímã puxa o frasco de plástico?", "não", ["sim"], "Plástico não é atraído pelo ímã."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: o armário bagunçado", sub: "O armário ficou todo misturado. Ouça o pedido e toque nas coisas certas na mesa 3D.", icone: "🗄️", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Armário em 3D · toque nos objetos" },
  mundo: { titulo: "No mundo: casa, praia, cozinha e reciclagem", sub: "Os materiais estão em tudo. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Faça a experiência da bacia em casa: separe 8 objetos, faça um palpite para cada um (flutua ou afunda?) e depois teste. Anote quantos palpites você acertou.",
    situs: [
      { id: "porquinhos", e: "🐷", titulo: "Os três porquinhos", lido: "Um porquinho fez a casa de palha, outro de madeira e outro de tijolos. Veio o lobo e soprou.", texto: <p>Palha, madeira e tijolo.</p>, p: "Qual casa aguentou o sopro do lobo?", op: ["a de tijolos", "a de palha", "nenhuma"], certa: "a de tijolos", explica: "O tijolo é duro e pesado: a casa mais forte." },
      { id: "praia", e: "🏖️", titulo: "Na praia", lido: "Na praia, a criança quer um balde para levar água e areia.", texto: <p>Balde para água e areia.</p>, p: "Qual material é melhor para o balde?", op: ["plástico", "papel", "tecido"], certa: "plástico", explica: "Plástico não molha nem rasga com a água." },
      { id: "cozinha", e: "🍳", titulo: "Na cozinha", lido: "A panela vai ao fogo, mas o cabo precisa ficar sem esquentar a mão.", texto: <p>Panela de metal, cabo de outro material.</p>, p: "De que é melhor fazer o cabo da panela?", op: ["madeira ou plástico duro", "papel", "vidro fino"], certa: "madeira ou plástico duro", explica: "Madeira e plástico duro esquentam pouco: protegem a mão." },
      { id: "lixo", e: "♻️", titulo: "Separar o lixo", lido: "Na cozinha tem uma lata de suco, uma caixa de papelão e uma garrafa de vidro para jogar fora.", texto: <p>Lata, caixa e garrafa.</p>, p: "O que fazer com eles?", op: ["separar para a reciclagem", "jogar na rua", "queimar"], certa: "separar para a reciclagem", explica: "Metal, papel e vidro podem ser reciclados e virar coisas novas." },
    ] },
  desafio: { chefe: "o Monstro da Bagunça", emoji: "👾", sub: "Ele misturou todos os materiais! Mostre que você sabe de que cada coisa é feita.", questoes: [
    { cena: "🥄", texto: "A colher é de que material?", op: ["metal", "tecido", "papel"], certa: 0, hab: "material", passos: ["A colher é dura e brilhante.", "Fica fria ao tocar.", "É de metal!"] },
    { cena: "🪟", texto: "Por que a janela é de vidro?", op: ["porque é macio", "porque deixa a luz passar", "porque flutua"], certa: 1, hab: "jeito", passos: ["Pela janela vemos lá fora.", "O vidro é transparente.", "Deixa a luz passar!"] },
    { cena: "🪨", texto: "Na bacia, a pedra…", op: ["flutua", "afunda"], certa: 1, hab: "bacia", passos: ["A pedra é pesada para o tamanho dela.", "Ela vai para o fundo.", "Afunda!"] },
    { cena: "🧲", texto: "O que o ímã atrai?", op: ["o clipe", "a folha de papel", "a pelúcia"], certa: 0, hab: "ima", passos: ["O ímã atrai ferro e aço.", "O clipe é de aço.", "O clipe!"] },
    { cena: "🌳", texto: "Qual material vem das árvores?", op: ["madeira", "vidro", "metal"], certa: 0, hab: "material", passos: ["As árvores têm tronco.", "O tronco vira tábua.", "Madeira!"] },
  ] },
  resumo: {
    itens: [
      { t: "Objeto e material", f: "a coisa e do que ela é feita", ex: "A cadeira é o objeto; a madeira é o material." },
      { t: "Os materiais", f: "madeira, metal, plástico, vidro, tecido, papel", ex: "Cada um tem um jeito: duro, macio, brilhante, transparente." },
      { t: "Natural ou fabricado", f: "da natureza ou feito pelas pessoas", ex: "Madeira e pedra vêm da natureza; plástico e vidro são fabricados." },
      { t: "Transparente ou opaco", f: "a luz passa ou não passa", ex: "Vidro é transparente; madeira e tijolo são opacos." },
      { t: "Flutua ou afunda", f: "palpite e teste", ex: "Rolha e madeira flutuam; pedra e moeda afundam." },
      { t: "O ímã", f: "atrai ferro e aço", ex: "Puxa clipes e pregos; não puxa papel, madeira, plástico nem vidro." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Coisa grande nem sempre afunda: um tronco enorme de madeira flutua." },
      { cor: "#f4a6c0", d: "O ímã não puxa todo metal: lata de alumínio, por exemplo, ele não puxa." },
      { cor: "#a9d3f5", d: "Vidro pode quebrar e cortar: experiências com vidro, só com um adulto." },
    ],
    habs: { material: "Qual material", jeito: "Como é o material", bacia: "Flutua ou afunda", ima: "O ímã", estacao: "Armário bagunçado", mundo: "Materiais no mundo", lab: "Oficina" },
    links: [["/apostilas/de-que-e-feito", "📘 Apostila De Que É Feito?, com o treino diário"], ["/trilhas/ciencias/1-ano#tema-3", "🗺️ A fase 3 na trilha de Ciências da Alfabetização"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function MateriaisViva() { return <VivaAlfa d={DADOS} />; }
