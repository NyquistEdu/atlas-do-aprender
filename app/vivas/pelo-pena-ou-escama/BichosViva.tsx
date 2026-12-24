"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const PELO: ItemVitrine[] = [{ e: "🐕", rot: "cachorro" }, { e: "🐈", rot: "gato" }, { e: "🐒", rot: "macaco" }, { e: "🐻", rot: "urso" }];
const PENA: ItemVitrine[] = [{ e: "🐔", rot: "galinha" }, { e: "🦜", rot: "papagaio" }, { e: "🐧", rot: "pinguim" }, { e: "🦉", rot: "coruja" }];
const ESCAMA: ItemVitrine[] = [{ e: "🐟", rot: "peixe" }, { e: "🐍", rot: "cobra" }, { e: "🦎", rot: "lagarto" }, { e: "🐊", rot: "jacaré" }];
const MAMIF: ItemVitrine[] = [{ e: "🐋", rot: "baleia" }, { e: "🦇", rot: "morcego" }, { e: "🐄", rot: "vaca" }, { e: "🐬", rot: "golfinho" }];
const NAO_MAMIF: ItemVitrine[] = [{ e: "🐧", rot: "pinguim" }, { e: "🐟", rot: "peixe" }, { e: "🐸", rot: "sapo" }, { e: "🐢", rot: "tartaruga" }];
const DOMEST: ItemVitrine[] = [{ e: "🐕", rot: "cachorro" }, { e: "🐈", rot: "gato" }, { e: "🐄", rot: "vaca" }, { e: "🐔", rot: "galinha" }];
const SILVESTRE: ItemVitrine[] = [{ e: "🐆", rot: "onça" }, { e: "🦜", rot: "arara" }, { e: "🐊", rot: "jacaré" }, { e: "🐒", rot: "macaco" }];

const MISSOES: MissaoAlfa[] = [
  { id: "pp-cobre", hist: "No zoológico, Lucas olhou o que cobre o corpo de cada bicho.", dica: "Pelo, pena, escama, casco ou pele lisa.",
    itens: [{ e: "🐻", rot: "urso" }, { e: "🦜", rot: "arara" }, { e: "🐟", rot: "peixe" }, { e: "🐸", rot: "sapo" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "O urso tem o corpo coberto de…", op: ["pelos", "penas", "escamas"], certa: "pelos", diz: "Pelos." },
      { p: "A arara tem…", op: ["penas", "pelos", "casco"], certa: "penas", diz: "Penas." },
      { p: "O peixe tem…", op: ["escamas", "penas", "pelos"], certa: "escamas", diz: "Escamas." },
      { p: "O sapo tem…", op: ["pele lisa e úmida", "penas", "casco"], certa: "pele lisa e úmida", diz: "Pele lisa e úmida." }], fim: "A cobertura do corpo ajuda a classificar os animais." },
  { id: "pp-grupos", hist: "Vamos montar os grandes grupos de animais com esqueleto.", dica: "Mamíferos mamam; aves têm penas; peixes têm brânquias.",
    itens: [{ e: "🐄", rot: "mamífero" }, { e: "🐔", rot: "ave" }, { e: "🐟", rot: "peixe" }, { e: "🐢", rot: "réptil" }, { e: "🐸", rot: "anfíbio" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3, 4]],
    passos: [{ p: "Animais que têm pelos e mamam quando filhotes são…", op: ["mamíferos", "aves"], certa: "mamíferos", diz: "Mamíferos." },
      { p: "Animais com penas e bico são…", op: ["aves", "peixes"], certa: "aves", diz: "Aves." },
      { p: "Vivem na água, têm nadadeiras e respiram por brânquias:", op: ["peixes", "aves"], certa: "peixes", diz: "Peixes." },
      { p: "Sapos começam a vida na água e depois vão para a terra. São…", op: ["anfíbios", "mamíferos"], certa: "anfíbios", diz: "Anfíbios. E cobras, jacarés e tartarugas são répteis." }], fim: "Mamíferos, aves, peixes, répteis e anfíbios." },
  { id: "pp-pegadinha", hist: "Três animais que confundem todo mundo: a baleia, o morcego e o pinguim.", dica: "Olhe como o filhote se alimenta e o que cobre o corpo.",
    itens: [{ e: "🐋", rot: "baleia" }, { e: "🦇", rot: "morcego" }, { e: "🐧", rot: "pinguim" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "A baleia vive no mar, mas mama quando filhote. Ela é…", op: ["mamífero", "peixe"], certa: "mamífero", diz: "Mamífero!" },
      { p: "O morcego voa, mas tem pelos e mama. Ele é…", op: ["mamífero", "ave"], certa: "mamífero", diz: "Mamífero!" },
      { p: "O pinguim não voa, mas tem penas e bico. Ele é…", op: ["ave", "peixe"], certa: "ave", diz: "Ave!" }], fim: "Não é onde vive nem se voa: é como o corpo é." },
  { id: "pp-insetos", hist: "No jardim, Lara viu uma formiga e uma aranha.", dica: "Conte as pernas.",
    itens: [{ e: "🐜", rot: "formiga: 6 pernas" }, { e: "🕷️", rot: "aranha: 8 pernas" }], marca: [[0], [0, 1]],
    passos: [{ p: "A formiga tem 6 pernas. Ela é um…", op: ["inseto", "aracnídeo"], certa: "inseto", diz: "Inseto: 6 pernas." },
      { p: "A aranha tem 8 pernas. Ela é inseto?", op: ["não, é aracnídeo", "sim"], certa: "não, é aracnídeo", diz: "Aranha não é inseto!" }], fim: "Insetos têm 6 pernas; aranhas têm 8." },
];

const RODADAS = [
  () => montarRodada("Toque nos animais com penas.", PENA, [...PELO, ...ESCAMA], 3, 3, "Galinha, papagaio, pinguim e coruja têm penas."),
  () => montarRodada("Toque nos animais com escamas.", ESCAMA, [...PELO, ...PENA], 3, 3, "Peixe, cobra, lagarto e jacaré."),
  () => montarRodada("Toque nos mamíferos.", MAMIF, NAO_MAMIF, 3, 3, "Baleia, morcego, vaca e golfinho mamam quando filhotes."),
  () => montarRodada("Toque nos animais domésticos.", DOMEST, SILVESTRE, 3, 3, "Vivem com as pessoas: cachorro, gato, vaca, galinha."),
];

export const DADOS: DadosAlfa = {
  slug: "pelo-pena-ou-escama", titulo: "Pelo, Pena ou Escama", kick: "Ciências · 2º ano · Fase 4", materia: "cie", serie: "2º ano",
  formula: "pelo · pena · escama · casco · pele lisa", mao: "classificação dos animais: cobertura, grupos, pegadinhas, insetos e domésticos e silvestres", chao: "grama",
  desc: { 2: "o zoológico em 3D", 3: "4 jogos relâmpago", 4: "trunfo dos bichos", 5: "zoológico, sítio, mar e jardim", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Trunfo dos bichos", curto: "Bichos", icone: "🐾" },
  capa: [
    { itens: [{ e: "🐻", rot: "pelo" }, { e: "🦜", rot: "pena" }, { e: "🐟", rot: "escama" }], marcados: [], legenda: "O que cobre o corpo?" },
    { itens: [{ e: "🐄", rot: "mamífero" }, { e: "🐔", rot: "ave" }, { e: "🐢", rot: "réptil" }, { e: "🐸", rot: "anfíbio" }], marcados: [], legenda: "Os grandes grupos." },
    { itens: [{ e: "🐋", rot: "baleia" }, { e: "🦇", rot: "morcego" }, { e: "🐧", rot: "pinguim" }], marcados: [0, 1], legenda: "As pegadinhas: baleia e morcego são mamíferos." },
    { itens: [{ e: "🐜", rot: "6 pernas" }, { e: "🕷️", rot: "8 pernas" }], marcados: [0], legenda: "Inseto tem 6 pernas." },
  ],
  oficina: { titulo: "Oficina: um dia no zoológico", sub: "Observe os bichos e descubra a que grupo cada um pertence. A cena 3D acende a cada resposta.", missoes: MISSOES, aoVivo: "Zoológico em 3D · ao vivo" },
  jogos: [
    { id: "cobre", titulo: "O que cobre o corpo?", sub: "Pelo, pena, escama…", icone: "🪶", hab: "cobre", banco: [
      ["🐈", "O gato tem…", "pelos", ["penas", "escamas"], "Pelos."],
      ["🦉", "A coruja tem…", "penas", ["pelos", "escamas"], "Penas."],
      ["🐢", "A tartaruga tem…", "casco", ["penas", "pelos"], "Casco."],
      ["🐍", "A cobra tem…", "escamas", ["penas", "pelos"], "Escamas."],
    ] },
    { id: "grupos", titulo: "Que grupo é?", sub: "Mamífero, ave, peixe…", icone: "🐾", hab: "grupos", banco: [
      ["🐄", "A vaca é…", "mamífero", ["ave", "peixe"], "Mamífero."],
      ["🐔", "A galinha é…", "ave", ["mamífero", "réptil"], "Ave."],
      ["🐊", "O jacaré é…", "réptil", ["anfíbio", "mamífero"], "Réptil."],
      ["🐸", "O sapo é…", "anfíbio", ["réptil", "peixe"], "Anfíbio."],
    ] },
    { id: "pegadinha", titulo: "Pegadinhas", sub: "Não se engane!", icone: "🤔", hab: "pegadinha", banco: [
      ["🐋", "A baleia é…", "mamífero", ["peixe"], "Mama quando filhote."],
      ["🦇", "O morcego é…", "mamífero", ["ave"], "Tem pelos e mama."],
      ["🐧", "O pinguim é…", "ave", ["peixe", "mamífero"], "Tem penas e bico."],
      ["🕷️", "A aranha é…", "aracnídeo, não inseto", ["inseto"], "Tem 8 pernas."],
      ["🐬", "O golfinho é…", "mamífero", ["peixe"], "Mama quando filhote."],
    ] },
    { id: "come", titulo: "Como vive?", sub: "Comer, mover, nascer.", icone: "🍽️", hab: "come", banco: [
      ["🐄", "A vaca come capim. Ela é…", "herbívora", ["carnívora"], "Come plantas."],
      ["🐆", "A onça come outros animais. Ela é…", "carnívora", ["herbívora"], "Come carne."],
      ["🐔", "A galinha nasce de…", "ovo", ["barriga da mãe"], "Ovípara."],
      ["🐍", "A cobra se move…", "rastejando", ["voando", "saltando"], "Rasteja."],
      ["🐆", "A onça é um animal…", "silvestre", ["doméstico"], "Vive na natureza."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: trunfo dos bichos", sub: "Ouça o pedido e toque nos certos na cena 3D.", icone: "🐾", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Zoológico em 3D · toque nos bichos", chao: "grama" },
  mundo: { titulo: "No mundo: zoológico, sítio, mar e jardim", sub: "Os animais estão por toda parte. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Faça um álbum de bichos: recorte ou desenhe 10 animais e separe em mamíferos, aves, peixes, répteis e anfíbios. Escreva o que cobre o corpo de cada um.",
    situs: [
      { id: "zoo", e: "🦒", titulo: "No zoológico", lido: "A placa do zoológico diz: o filhote de girafa mama no leite da mãe.", texto: <p>Filhote mama</p>, p: "A girafa é…", op: ["mamífero", "ave", "réptil"], certa: "mamífero", explica: "Quem mama é mamífero." },
      { id: "sitio", e: "🐓", titulo: "No sítio", lido: "No sítio do avô tem galinha, vaca, cachorro e pato.", texto: <p>galinha, vaca, cachorro, pato</p>, p: "Esses animais são…", op: ["domésticos", "silvestres"], certa: "domésticos", explica: "Vivem e são cuidados pelas pessoas." },
      { id: "mar", e: "🐋", titulo: "No mar", lido: "Um barco viu baleias-jubarte no mar da Bahia.", texto: <p>Baleias-jubarte</p>, p: "A baleia é peixe?", op: ["não, é mamífero", "sim, é peixe"], certa: "não, é mamífero", explica: "Respira com pulmões e mama quando filhote." },
      { id: "jardim", e: "🌼", titulo: "No jardim", lido: "Pedro contou 6 pernas numa joaninha.", texto: <p>Joaninha: 6 pernas</p>, p: "A joaninha é…", op: ["inseto", "aracnídeo", "mamífero"], certa: "inseto", explica: "6 pernas: inseto." },
    ] },
  desafio: { chefe: "o Bagunceiro do Zoológico", emoji: "🙈", sub: "Ele trocou as placas de todos os bichos! Coloque cada um no grupo certo.", questoes: [
    { cena: "🦜", texto: "A arara tem o corpo coberto de…", op: ["penas", "pelos", "escamas"], certa: 0, hab: "cobre", passos: ["Ela tem bico.", "Ela voa com asas.", "Penas!"] },
    { cena: "🐋", texto: "A baleia é…", op: ["mamífero", "peixe", "réptil"], certa: 0, hab: "pegadinha", passos: ["Vive no mar…", "…mas mama quando filhote.", "Mamífero!"] },
    { cena: "🐊", texto: "O jacaré é…", op: ["réptil", "anfíbio", "ave"], certa: 0, hab: "grupos", passos: ["Tem escamas duras.", "Bota ovos.", "Réptil!"] },
    { cena: "🕷️", texto: "Quantas pernas tem a aranha?", op: ["8", "6", "4"], certa: 0, hab: "pegadinha", passos: ["Inseto tem 6.", "Aranha não é inseto.", "8 pernas!"] },
    { cena: "🐆", texto: "A onça é um animal…", op: ["silvestre e carnívoro", "doméstico e herbívoro", "doméstico e carnívoro"], certa: 0, hab: "come", passos: ["Vive na natureza.", "Caça outros animais.", "Silvestre e carnívora!"] },
  ] },
  resumo: {
    itens: [
      { t: "Cobertura", f: "pelo, pena, escama, casco, pele lisa", ex: "Urso, arara, peixe, tartaruga, sapo." },
      { t: "Mamíferos", f: "pelos e mamam", ex: "Vaca, cachorro, baleia, morcego." },
      { t: "Aves", f: "penas e bico", ex: "Galinha, arara, pinguim." },
      { t: "Peixes", f: "nadadeiras e brânquias", ex: "Vivem na água." },
      { t: "Répteis e anfíbios", f: "escamas / pele úmida", ex: "Jacaré, cobra; sapo, rã." },
      { t: "Sem esqueleto", f: "insetos 6 pernas; aranhas 8", ex: "Formiga, joaninha; aranha." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Baleia e golfinho moram no mar, mas são mamíferos." },
      { cor: "#f4a6c0", d: "Morcego voa, mas não é ave: é mamífero." },
      { cor: "#a9d3f5", d: "Aranha não é inseto: tem 8 pernas." },
    ],
    habs: { cobre: "Cobertura do corpo", grupos: "Grupos", pegadinha: "Pegadinhas", come: "Como vive", estacao: "Trunfo dos bichos", mundo: "Bichos no mundo", lab: "Oficina" },
    links: [["/apostilas/pelo-pena-ou-escama", "📘 Apostila Pelo, Pena ou Escama, com o treino diário"], ["/trilhas/ciencias/2-ano#tema-4", "🗺️ A fase 4 na trilha de Ciências do 2º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function BichosViva() { return <VivaAlfa d={DADOS} />; }
