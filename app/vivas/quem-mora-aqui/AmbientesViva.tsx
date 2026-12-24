"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const VIVOS: ItemVitrine[] = [{ e: "🐦", rot: "passarinho" }, { e: "🌳", rot: "árvore" }, { e: "🐜", rot: "formiga" }, { e: "🍄", rot: "cogumelo" }, { e: "🐟", rot: "peixe" }, { e: "🌻", rot: "girassol" }];
const NAO_VIVOS: ItemVitrine[] = [{ e: "🪨", rot: "pedra" }, { e: "💧", rot: "água" }, { e: "☀️", rot: "Sol" }, { e: "🧸", rot: "ursinho" }, { e: "🚗", rot: "carro" }];
const AGUA: ItemVitrine[] = [{ e: "🐟", rot: "peixe" }, { e: "🐙", rot: "polvo" }, { e: "🦀", rot: "caranguejo" }, { e: "🐬", rot: "golfinho" }];
const TERRA: ItemVitrine[] = [{ e: "🐆", rot: "onça" }, { e: "🐒", rot: "macaco" }, { e: "🐍", rot: "cobra" }, { e: "🦜", rot: "arara" }];
const CUIDA: ItemVitrine[] = [{ e: "🌱", rot: "plantar árvores" }, { e: "♻️", rot: "lixo no lugar" }, { e: "🚰", rot: "economizar água" }];
const ESTRAGA: ItemVitrine[] = [{ e: "🔥", rot: "queimada" }, { e: "🗑️", rot: "lixo no rio" }, { e: "🪓", rot: "cortar a mata" }];

const MISSOES: MissaoAlfa[] = [
  { id: "qm-vivo", hist: "Nina foi ao quintal com uma lupa. Ela viu uma formiga, uma pedra e uma plantinha.", dica: "Ser vivo nasce, cresce, se alimenta e se reproduz.",
    itens: [{ e: "🐜", rot: "formiga" }, { e: "🪨", rot: "pedra" }, { e: "🌱", rot: "plantinha" }], marca: [[0], [0, 2], [0, 2]],
    passos: [{ p: "A formiga é…", op: ["um ser vivo", "não vivo"], certa: "um ser vivo", diz: "A formiga nasce, cresce e se alimenta: é viva." },
      { p: "A plantinha é…", op: ["um ser vivo", "não vivo"], certa: "um ser vivo", diz: "A planta também nasce e cresce." },
      { p: "E a pedra?", op: ["não é viva", "é viva"], certa: "não é viva", diz: "A pedra não nasce, não cresce e não se alimenta." }], fim: "Seres vivos nascem, crescem, se alimentam e se reproduzem." },
  { id: "qm-precisa", hist: "Do que todo ser vivo precisa para viver?", dica: "Pense no que você precisa todo dia.",
    itens: [{ e: "💧", rot: "água" }, { e: "🍎", rot: "alimento" }, { e: "💨", rot: "ar" }, { e: "🏠", rot: "abrigo" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "Todo ser vivo precisa de…", op: ["água", "televisão"], certa: "água", diz: "Água." },
      { p: "Também precisa de…", op: ["alimento", "brinquedo"], certa: "alimento", diz: "Alimento." },
      { p: "E respira…", op: ["ar", "areia"], certa: "ar", diz: "Ar." },
      { p: "E as plantas precisam também de…", op: ["luz do Sol", "escuro sempre"], certa: "luz do Sol", diz: "As plantas usam a luz para fazer seu alimento." }], fim: "Água, alimento, ar, abrigo e, para as plantas, luz." },
  { id: "qm-ambiente", hist: "Cada bicho mora num lugar que tem o que ele precisa.", dica: "Ambiente aquático é na água; terrestre é na terra.",
    itens: [{ e: "🐟", rot: "peixe" }, { e: "🐒", rot: "macaco" }, { e: "🦀", rot: "caranguejo" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "O peixe vive em ambiente…", op: ["aquático", "terrestre"], certa: "aquático", diz: "Na água." },
      { p: "O macaco vive em ambiente…", op: ["terrestre, nas árvores", "aquático"], certa: "terrestre, nas árvores", diz: "Nas árvores da mata." },
      { p: "O caranguejo vive no…", op: ["mangue", "deserto de gelo"], certa: "mangue", diz: "No mangue, entre a terra e a água." }], fim: "Cada ser vivo mora no ambiente que tem o que ele precisa." },
  { id: "qm-depende", hist: "A abelha visita as flores. O passarinho come frutas e espalha sementes.", dica: "Os seres vivos dependem uns dos outros.",
    itens: [{ e: "🐝", rot: "abelha" }, { e: "🌸", rot: "flor" }, { e: "🐦", rot: "passarinho" }, { e: "🌳", rot: "árvore" }], marca: [[0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "A abelha pega o néctar da flor e…", op: ["ajuda a flor a virar fruto", "estraga a flor"], certa: "ajuda a flor a virar fruto", diz: "Ela leva o pólen de flor em flor." },
      { p: "O passarinho come o fruto e…", op: ["espalha as sementes", "come a árvore inteira"], certa: "espalha as sementes", diz: "As sementes caem longe e nascem novas plantas." },
      { p: "Então os seres vivos…", op: ["dependem uns dos outros", "vivem sozinhos"], certa: "dependem uns dos outros", diz: "Um ajuda o outro." }], fim: "Na natureza, todos estão ligados." },
];

const RODADAS = [
  () => montarRodada("Toque nos seres vivos.", VIVOS, NAO_VIVOS, 3, 3, "Bichos, plantas e cogumelos são seres vivos."),
  () => montarRodada("Toque no que NÃO é vivo.", NAO_VIVOS, VIVOS, 3, 3, "Pedra, água, Sol e objetos não são seres vivos."),
  () => montarRodada("Toque em quem mora na água.", AGUA, TERRA, 3, 3, "Peixe, polvo, golfinho moram na água."),
  () => montarRodada("Toque no que cuida da natureza.", CUIDA, ESTRAGA, 2, 3, "Plantar, economizar água e lixo no lugar."),
];

export const DADOS: DadosAlfa = {
  slug: "quem-mora-aqui", titulo: "Quem Mora Aqui?", kick: "Ciências · 2º ano · Fase 1", materia: "cie", serie: "2º ano",
  formula: "vivo ou não vivo · cada um no seu ambiente", mao: "seres vivos, o que precisam, ambientes do Brasil e cuidado com a natureza", chao: "grama",
  desc: { 2: "safári no quintal em 3D", 3: "4 jogos relâmpago", 4: "quem mora onde?", 5: "mata, mar, mangue e caatinga", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Quem mora onde?", curto: "Quem mora", icone: "🔍" },
  capa: [
    { itens: [{ e: "🐜", rot: "vivo" }, { e: "🪨", rot: "não vivo" }], marcados: [0], legenda: "Vivo ou não vivo?" },
    { itens: [{ e: "💧", rot: "água" }, { e: "🍎", rot: "alimento" }, { e: "💨", rot: "ar" }], marcados: [], legenda: "Do que todo ser vivo precisa." },
    { itens: [{ e: "🐟", rot: "água" }, { e: "🐒", rot: "mata" }, { e: "🦀", rot: "mangue" }], marcados: [], legenda: "Cada um no seu ambiente." },
    { itens: [{ e: "🐝", rot: "abelha" }, { e: "🌸", rot: "flor" }], marcados: [0], legenda: "Os seres vivos dependem uns dos outros." },
  ],
  oficina: { titulo: "Oficina: safári no quintal", sub: "Observe com a lupa e descubra quem é vivo e onde cada um mora. A cena 3D acende a cada resposta.", missoes: MISSOES, aoVivo: "Quintal em 3D · ao vivo" },
  jogos: [
    { id: "vivo", titulo: "Vivo ou não vivo?", sub: "Nasce, cresce, se alimenta.", icone: "🐜", hab: "vivo", banco: [
      ["🌳", "A árvore é…", "viva", ["não viva"], "Ela nasce e cresce."],
      ["🪨", "A pedra é…", "não viva", ["viva"], "Não nasce nem cresce."],
      ["🍄", "O cogumelo é…", "vivo", ["não vivo"], "É um fungo: ser vivo."],
      ["☀️", "O Sol é…", "não vivo", ["vivo"], "É uma estrela, não um ser vivo."],
    ] },
    { id: "precisa", titulo: "Do que precisa?", sub: "Para viver.", icone: "💧", hab: "precisa", banco: [
      ["🐕", "O cachorro precisa de…", "água, comida e abrigo", ["só brinquedos", "nada"], "Água, alimento e abrigo."],
      ["🌱", "A planta precisa de…", "água, luz e ar", ["escuro e nada de água"], "Água, luz e ar."],
      ["🐟", "O peixe respira o ar que está…", "dissolvido na água", ["fora da água"], "Pelas brânquias."],
      ["🐦", "O ninho é o… do passarinho", "abrigo", ["alimento"], "Abrigo."],
    ] },
    { id: "ambiente", titulo: "Onde mora?", sub: "Terra ou água.", icone: "🌎", hab: "ambiente", banco: [
      ["🐬", "O golfinho mora no…", "mar", ["deserto", "alto da montanha"], "Ambiente aquático."],
      ["🦜", "A arara mora na…", "mata", ["água do mar"], "Ambiente terrestre."],
      ["🌵", "O mandacaru cresce na…", "caatinga", ["geleira", "fundo do mar"], "Caatinga, no Nordeste."],
      ["🐊", "O jacaré vive em…", "rios e lagos", ["deserto de gelo"], "Na água e na margem."],
    ] },
    { id: "cuida", titulo: "Cuidar da natureza", sub: "Todos dependem dela.", icone: "🌱", hab: "cuida", banco: [
      ["🗑️", "Lixo no rio…", "prejudica os peixes", ["ajuda os peixes"], "Polui a água."],
      ["🔥", "Queimadas…", "destroem a casa dos bichos", ["ajudam a mata"], "Destroem ambientes."],
      ["🌳", "Plantar árvores…", "ajuda a natureza", ["atrapalha"], "Dá abrigo e alimento."],
      ["🐝", "Sem abelhas, muitas plantas…", "fariam menos frutos", ["fariam mais frutos"], "Abelhas ajudam a formar frutos."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: quem mora onde?", sub: "Ouça o pedido e toque nos certos na cena 3D.", icone: "🔍", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Quintal em 3D · toque nos itens", chao: "grama" },
  mundo: { titulo: "No mundo: mata, mar, mangue e caatinga", sub: "O Brasil tem muitos ambientes. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Faça um safári no quintal ou na praça com um adulto: com uma lupa, procure 5 seres vivos e 5 coisas não vivas. Desenhe o que encontrou.",
    situs: [
      { id: "mata", e: "🌳", titulo: "Na mata", lido: "Na mata, a arara faz o ninho no buraco de uma árvore alta.", texto: <p>Ninho no buraco da árvore</p>, p: "A árvore é para a arara…", op: ["abrigo", "brinquedo", "nada"], certa: "abrigo", explica: "A árvore dá abrigo e alimento." },
      { id: "mar", e: "🌊", titulo: "No mar", lido: "Bia viu um polvo escondido entre as pedras do mar.", texto: <p>Polvo nas pedras</p>, p: "O polvo vive em ambiente…", op: ["aquático", "terrestre"], certa: "aquático", explica: "Na água do mar." },
      { id: "mangue", e: "🦀", titulo: "No mangue", lido: "No mangue de Sergipe, os caranguejos fazem buracos na lama.", texto: <p>Caranguejos na lama</p>, p: "Por que o caranguejo mora ali?", op: ["o mangue tem o que ele precisa", "por acaso", "porque é seco"], certa: "o mangue tem o que ele precisa", explica: "Alimento, água e abrigo." },
      { id: "caatinga", e: "🌵", titulo: "Na caatinga", lido: "Na caatinga chove pouco, e o mandacaru guarda água no caule.", texto: <p>Mandacaru guarda água</p>, p: "Por que isso ajuda o mandacaru?", op: ["ele aguenta os dias sem chuva", "ele fica mais bonito", "ele vira pedra"], certa: "ele aguenta os dias sem chuva", explica: "Plantas da caatinga são adaptadas à seca." },
    ] },
  desafio: { chefe: "o Desmatador", emoji: "🪓", sub: "Ele quer destruir os ambientes! Mostre que você conhece e protege os seres vivos.", questoes: [
    { cena: "🐜🪨", texto: "Qual destes é um ser vivo?", op: ["a formiga", "a pedra", "o carro"], certa: 0, hab: "vivo", passos: ["Ser vivo nasce e cresce.", "A formiga nasce e cresce.", "A formiga!"] },
    { cena: "🌱", texto: "Do que a planta precisa?", op: ["água, luz e ar", "escuro e sal", "nada"], certa: 0, hab: "precisa", passos: ["Ela bebe água pela raiz.", "Usa a luz do Sol.", "Água, luz e ar!"] },
    { cena: "🐟", texto: "O peixe vive em ambiente…", op: ["aquático", "terrestre", "aéreo"], certa: 0, hab: "ambiente", passos: ["Ele nada.", "Vive na água.", "Aquático!"] },
    { cena: "🐝🌸", texto: "Por que a abelha é importante?", op: ["ajuda as flores a virarem frutos", "estraga as flores", "não é importante"], certa: 0, hab: "cuida", passos: ["Ela visita flores.", "Leva o pólen.", "Ajuda a formar frutos!"] },
    { cena: "🔥", texto: "O que as queimadas fazem?", op: ["destroem a casa e o alimento dos bichos", "ajudam os animais", "nada"], certa: 0, hab: "cuida", passos: ["O fogo queima a mata.", "Os bichos perdem abrigo.", "Destroem ambientes!"] },
  ] },
  resumo: {
    itens: [
      { t: "Ser vivo", f: "nasce, cresce, se alimenta", ex: "Bichos, plantas, cogumelos." },
      { t: "Não vivo", f: "não nasce nem cresce", ex: "Pedra, água, Sol, objetos." },
      { t: "Necessidades", f: "água, alimento, ar, abrigo", ex: "As plantas precisam também de luz." },
      { t: "Ambientes", f: "aquático e terrestre", ex: "Mar, rio, mata, mangue, caatinga." },
      { t: "Dependência", f: "um ajuda o outro", ex: "Abelha e flor; passarinho e semente." },
      { t: "Cuidado", f: "proteger a natureza", ex: "Plantar, não queimar, lixo no lugar." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "A água e o Sol são essenciais para a vida, mas não são seres vivos." },
      { cor: "#f4a6c0", d: "Planta é ser vivo, mesmo sem andar." },
      { cor: "#a9d3f5", d: "O cogumelo não é planta: é um fungo, mas também é vivo." },
    ],
    habs: { vivo: "Vivo ou não vivo", precisa: "Necessidades", ambiente: "Ambientes", cuida: "Cuidar da natureza", estacao: "Quem mora onde", mundo: "Ambientes do Brasil", lab: "Oficina" },
    links: [["/apostilas/quem-mora-aqui", "📘 Apostila Quem Mora Aqui?, com o treino diário"], ["/trilhas/ciencias/2-ano#tema-1", "🗺️ A fase 1 na trilha de Ciências do 2º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function AmbientesViva() { return <VivaAlfa d={DADOS} />; }
