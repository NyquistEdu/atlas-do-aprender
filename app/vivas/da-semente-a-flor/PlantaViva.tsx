"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const RAIZES: ItemVitrine[] = [{ e: "🥕", rot: "cenoura" }, { e: "🍠", rot: "batata-doce" }, { e: "🫚", rot: "mandioca" }];
const FOLHAS: ItemVitrine[] = [{ e: "🥬", rot: "alface" }, { e: "🥗", rot: "couve" }, { e: "🌿", rot: "cheiro-verde" }];
const FRUTOS: ItemVitrine[] = [{ e: "🍅", rot: "tomate" }, { e: "🍎", rot: "maçã" }, { e: "🍌", rot: "banana" }, { e: "🥭", rot: "manga" }];
const SEMENTES: ItemVitrine[] = [{ e: "🫘", rot: "feijão" }, { e: "🌽", rot: "milho" }, { e: "🥜", rot: "amendoim" }];
const CAULES: ItemVitrine[] = [{ e: "🥔", rot: "batata-inglesa" }, { e: "🎋", rot: "cana-de-açúcar" }];
const FLORES: ItemVitrine[] = [{ e: "🥦", rot: "brócolis" }, { e: "🥦", rot: "couve-flor" }];

const MISSOES: MissaoAlfa[] = [
  { id: "sf-partes", hist: "Lia arrancou com cuidado um pé de feijão da terra para conhecer suas partes.", dica: "De baixo para cima: raiz, caule, folhas, flor, fruto.",
    itens: [{ e: "🟫", rot: "raiz" }, { e: "🎋", rot: "caule" }, { e: "🍃", rot: "folha" }, { e: "🌸", rot: "flor" }, { e: "🫛", rot: "fruto (vagem)" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3, 4]],
    passos: [{ p: "A parte que fica debaixo da terra é a…", op: ["raiz", "flor", "folha"], certa: "raiz", diz: "A raiz segura a planta e absorve água." },
      { p: "O 'tronquinho' que sustenta a planta é o…", op: ["caule", "fruto", "raiz"], certa: "caule", diz: "O caule sustenta e leva a água." },
      { p: "A parte verde que fabrica o alimento com a luz é a…", op: ["folha", "raiz", "semente"], certa: "folha", diz: "A folha faz o alimento da planta." },
      { p: "A flor vira…", op: ["fruto, que guarda a semente", "raiz", "folha"], certa: "fruto, que guarda a semente", diz: "A flor forma o fruto; dentro dele estão as sementes." }], fim: "Raiz, caule, folha, flor, fruto e semente: cada parte tem uma função." },
  { id: "sf-germina", hist: "Experimento: grãos de feijão num algodão molhado, perto da janela.", dica: "A semente guarda uma plantinha e alimento para ela.",
    itens: [{ e: "🫘", rot: "semente" }, { e: "☁️", rot: "algodão molhado" }, { e: "🌱", rot: "brotinho" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "O que precisamos manter no algodão?", op: ["água", "sal", "nada"], certa: "água", diz: "Algodão sempre úmido." },
      { p: "Depois de alguns dias, sai da semente…", op: ["uma raizinha", "uma flor", "um fruto"], certa: "uma raizinha", diz: "Primeiro aparece a raiz." },
      { p: "Esse nascimento da planta se chama…", op: ["germinação", "derretimento", "chuva"], certa: "germinação", diz: "Germinação: a semente brota." }], fim: "A semente germina e vira uma nova planta." },
  { id: "sf-luz", hist: "Duas plantinhas iguais: uma perto da janela e outra dentro do armário escuro, as duas regadas.", dica: "A folha usa a luz para fazer alimento.",
    itens: [{ e: "🪴", rot: "planta na luz" }, { e: "🗄️", rot: "planta no escuro" }], marca: [[0], [0, 1]],
    passos: [{ p: "A planta da janela ficou…", op: ["verde e forte", "amarela e fraca"], certa: "verde e forte", diz: "Com luz, ela faz seu alimento." },
      { p: "A planta do armário ficou…", op: ["amarelada e fraca", "mais verde"], certa: "amarelada e fraca", diz: "Sem luz, ela não consegue se alimentar bem." }], fim: "Plantas precisam de água e luz." },
  { id: "sf-prato", hist: "No almoço tem cenoura, alface, arroz, feijão e tomate. Que partes de plantas são essas?", dica: "Pense em onde cada alimento cresce.",
    itens: [{ e: "🥕", rot: "cenoura" }, { e: "🥬", rot: "alface" }, { e: "🍅", rot: "tomate" }, { e: "🫘", rot: "feijão" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "A cenoura é…", op: ["raiz", "fruto", "folha"], certa: "raiz", diz: "Cresce debaixo da terra: raiz." },
      { p: "A alface é…", op: ["folha", "raiz", "semente"], certa: "folha", diz: "Comemos as folhas." },
      { p: "O tomate é…", op: ["fruto", "caule", "raiz"], certa: "fruto", diz: "Tem sementes dentro: fruto." },
      { p: "O feijão é…", op: ["semente", "folha", "flor"], certa: "semente", diz: "O grão é a semente." }], fim: "Comemos raízes, caules, folhas, flores, frutos e sementes." },
];

const RODADAS = [
  () => montarRodada("Toque nas raízes que comemos.", RAIZES, [...FRUTOS, ...FOLHAS], 3, 3, "Cenoura, batata-doce e mandioca são raízes."),
  () => montarRodada("Toque nas folhas que comemos.", FOLHAS, [...RAIZES, ...FRUTOS], 3, 3, "Alface, couve e cheiro-verde são folhas."),
  () => montarRodada("Toque nos frutos.", FRUTOS, [...RAIZES, ...FOLHAS], 3, 3, "Tomate, maçã, banana e manga são frutos."),
  () => montarRodada("Toque nas sementes.", SEMENTES, [...FOLHAS, ...CAULES, ...FLORES], 3, 3, "Feijão, milho e amendoim são sementes."),
];

export const DADOS: DadosAlfa = {
  slug: "da-semente-a-flor", titulo: "Da Semente à Flor", kick: "Ciências · 2º ano · Fase 2", materia: "cie", serie: "2º ano",
  formula: "raiz · caule · folha · flor · fruto · semente", mao: "partes da planta e suas funções, germinação, água e luz e plantas no prato", chao: "grama",
  desc: { 2: "o pé de feijão em 3D", 3: "4 jogos relâmpago", 4: "que parte eu como?", 5: "horta, feira, jardim e cozinha", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Que parte eu como?", curto: "Que parte", icone: "🥕" },
  capa: [
    { itens: [{ e: "🟫", rot: "raiz" }, { e: "🎋", rot: "caule" }, { e: "🍃", rot: "folha" }], marcados: [2], legenda: "Cada parte tem uma função." },
    { itens: [{ e: "🌸", rot: "flor" }, { e: "🍅", rot: "fruto" }, { e: "🫘", rot: "semente" }], marcados: [], legenda: "A flor vira fruto, que guarda a semente." },
    { itens: [{ e: "🫘", rot: "semente" }, { e: "🌱", rot: "brotinho" }], marcados: [1], legenda: "A semente germina." },
    { itens: [{ e: "🥕", rot: "raiz" }, { e: "🥬", rot: "folha" }, { e: "🍅", rot: "fruto" }], marcados: [], legenda: "Plantas no nosso prato." },
  ],
  oficina: { titulo: "Oficina: o pé de feijão", sub: "Conheça as partes da planta e faça os experimentos. A cena 3D acende a cada resposta.", missoes: MISSOES, aoVivo: "Horta em 3D · ao vivo" },
  jogos: [
    { id: "partes", titulo: "Partes da planta", sub: "Nome e lugar.", icone: "🌿", hab: "partes", banco: [
      ["🟫", "A parte que fica embaixo da terra é a…", "raiz", ["flor", "folha"], "Raiz."],
      ["🌳", "O tronco da árvore é um…", "caule", ["fruto", "raiz"], "Caule."],
      ["🍃", "A parte verde e achatada é a…", "folha", ["semente", "raiz"], "Folha."],
      ["🌸", "A parte colorida que vira fruto é a…", "flor", ["raiz", "caule"], "Flor."],
    ] },
    { id: "funcao", titulo: "Para que serve?", sub: "Cada parte, um trabalho.", icone: "🛠️", hab: "funcao", banco: [
      ["🟫", "A raiz serve para…", "segurar a planta e absorver água", ["fazer flores", "voar"], "Segura e absorve."],
      ["🎋", "O caule serve para…", "sustentar e levar a água", ["fazer sementes", "nada"], "Sustenta e transporta."],
      ["🍃", "A folha serve para…", "fabricar o alimento com a luz", ["segurar na terra", "guardar sementes"], "Faz o alimento."],
      ["🍎", "O fruto serve para…", "proteger as sementes", ["absorver água", "respirar"], "Guarda as sementes."],
    ] },
    { id: "precisa", titulo: "Do que precisa?", sub: "Água, luz e ar.", icone: "💧", hab: "precisa", banco: [
      ["☀️", "Planta no escuro por muitos dias fica…", "amarelada e fraca", ["mais forte", "igual"], "Precisa de luz."],
      ["💧", "Planta sem água…", "murcha", ["cresce mais", "floresce"], "Precisa de água."],
      ["🫘", "Para germinar, a semente precisa de…", "água", ["sal", "gelo"], "Umidade."],
      ["🌱", "O que sai primeiro da semente?", "a raiz", ["a flor", "o fruto"], "A raizinha."],
    ] },
    { id: "prato", titulo: "No prato", sub: "Que parte eu como?", icone: "🍽️", hab: "prato", banco: [
      ["🥕", "Cenoura é…", "raiz", ["fruto", "folha"], "Raiz."],
      ["🥦", "Brócolis é…", "flor", ["raiz", "semente"], "Comemos as flores."],
      ["🥔", "Batata-inglesa é…", "caule", ["fruto", "folha"], "Um caule que cresce debaixo da terra."],
      ["🌽", "O grão de milho é…", "semente", ["raiz", "caule"], "Semente."],
      ["🍅", "Tomate é…", "fruto", ["raiz", "legume de folha"], "Tem sementes: fruto."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: que parte eu como?", sub: "Ouça o pedido e toque nos certos na cena 3D.", icone: "🥕", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Feira em 3D · toque nos itens", chao: "mesa" },
  mundo: { titulo: "No mundo: horta, feira, jardim e cozinha", sub: "As plantas estão em toda parte. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Faça o feijão no algodão com um adulto: coloque algodão num copo, molhe, ponha 3 grãos de feijão e deixe perto da janela. Molhe todo dia e desenhe o que muda.",
    situs: [
      { id: "horta", e: "🥬", titulo: "Na horta", lido: "A vó de Caio rega a horta todo fim de tarde.", texto: <p>Regar a horta</p>, p: "Por que regar?", op: ["as plantas precisam de água", "para lavar as folhas só", "não precisa"], certa: "as plantas precisam de água", explica: "A raiz absorve a água." },
      { id: "feira", e: "🧺", titulo: "Na feira", lido: "Na feira, Ana comprou mandioca, couve e manga.", texto: <p>mandioca, couve, manga</p>, p: "A manga é…", op: ["fruto", "raiz", "folha"], certa: "fruto", explica: "Tem semente dentro: fruto." },
      { id: "jardim", e: "🌺", titulo: "No jardim", lido: "No jardim, uma abelha pousou numa flor amarela.", texto: <p>Abelha na flor</p>, p: "Depois, a flor pode virar…", op: ["fruto", "raiz", "pedra"], certa: "fruto", explica: "Com a ajuda das abelhas, flores viram frutos." },
      { id: "cozinha", e: "🍳", titulo: "Na cozinha", lido: "A pipoca é feita com grãos de milho.", texto: <p>Grãos de milho</p>, p: "O grão de milho é…", op: ["semente", "folha", "caule"], certa: "semente", explica: "O grão é a semente do milho." },
    ] },
  desafio: { chefe: "a Praga Comilona", emoji: "🐛", sub: "Ela quer acabar com a horta! Mostre que você conhece as plantas.", questoes: [
    { cena: "🟫", texto: "A raiz serve para…", op: ["segurar a planta e absorver água", "fazer flores", "fazer sombra"], certa: 0, hab: "funcao", passos: ["Fica debaixo da terra.", "Segura a planta.", "Absorve água!"] },
    { cena: "🍃", texto: "Quem fabrica o alimento da planta?", op: ["a folha", "a raiz", "o fruto"], certa: 0, hab: "funcao", passos: ["Precisa de luz.", "A parte verde recebe a luz.", "A folha!"] },
    { cena: "🌸", texto: "A flor vira…", op: ["fruto", "raiz", "caule"], certa: 0, hab: "partes", passos: ["A abelha visita a flor.", "A flor se transforma.", "Vira fruto!"] },
    { cena: "🫘", texto: "A semente brotando se chama…", op: ["germinação", "chuva", "colheita"], certa: 0, hab: "precisa", passos: ["A semente recebe água.", "Sai a raizinha.", "Germinação!"] },
    { cena: "🥕", texto: "A cenoura é qual parte da planta?", op: ["raiz", "fruto", "flor"], certa: 0, hab: "prato", passos: ["Cresce debaixo da terra.", "É a parte que absorve água.", "Raiz!"] },
  ] },
  resumo: {
    itens: [
      { t: "Raiz", f: "segura e absorve água", ex: "Cenoura, mandioca." },
      { t: "Caule", f: "sustenta e leva a água", ex: "Tronco, cana, batata-inglesa." },
      { t: "Folha", f: "fabrica o alimento", ex: "Usa a luz do Sol. Alface, couve." },
      { t: "Flor", f: "vira fruto", ex: "Brócolis e couve-flor são flores." },
      { t: "Fruto e semente", f: "a semente vira planta", ex: "Tomate, manga; feijão, milho." },
      { t: "Necessidades", f: "água, luz e ar", ex: "Sem luz, a planta fica fraca." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Tomate é fruto, mesmo sendo usado em salada." },
      { cor: "#f4a6c0", d: "A batata-inglesa cresce debaixo da terra, mas é um caule." },
      { cor: "#a9d3f5", d: "Brócolis e couve-flor são flores que comemos." },
    ],
    habs: { partes: "Partes da planta", funcao: "Funções", precisa: "Necessidades", prato: "Plantas no prato", estacao: "Que parte eu como", mundo: "Plantas no mundo", lab: "Oficina" },
    links: [["/apostilas/da-semente-a-flor", "📘 Apostila Da Semente à Flor, com o treino diário"], ["/trilhas/ciencias/2-ano#tema-2", "🗺️ A fase 2 na trilha de Ciências do 2º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function PlantaViva() { return <VivaAlfa d={DADOS} />; }
