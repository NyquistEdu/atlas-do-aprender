"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const PRODUTORES: ItemVitrine[] = [{ e: "🌿", rot: "capim" }, { e: "🌳", rot: "árvore" }, { e: "🌽", rot: "milho" }, { e: "🪸", rot: "alga" }, { e: "🍃", rot: "folhas" }];
const HERBIVOROS: ItemVitrine[] = [{ e: "🐛", rot: "lagarta" }, { e: "🐄", rot: "boi" }, { e: "🦗", rot: "gafanhoto" }, { e: "🐇", rot: "coelho" }, { e: "🦌", rot: "veado" }];
const CARNIVOROS: ItemVitrine[] = [{ e: "🐆", rot: "onça" }, { e: "🦅", rot: "gavião" }, { e: "🐍", rot: "cobra" }, { e: "🐊", rot: "jacaré" }];
const DECOMP: ItemVitrine[] = [{ e: "🍄", rot: "cogumelo" }, { e: "🪱", rot: "minhoca" }, { e: "🦠", rot: "bactérias" }];
const ONIVOROS: ItemVitrine[] = [{ e: "🧒", rot: "ser humano" }, { e: "🐒", rot: "macaco-prego" }, { e: "🦝", rot: "quati" }];

const MISSOES: MissaoAlfa[] = [
  { id: "cq-sol", hist: "No cerrado: capim, gafanhoto, sapo e cobra. De onde vem a energia de todos eles?", dica: "Quem faz o próprio alimento usando a luz do Sol?",
    itens: [{ e: "☀️", rot: "Sol" }, { e: "🌿", rot: "capim" }, { e: "🦗", rot: "gafanhoto" }, { e: "🐸", rot: "sapo" }, { e: "🐍", rot: "cobra" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3, 4]],
    passos: [{ p: "Onde começa a energia?", op: ["no Sol", "na cobra", "na terra"], certa: "no Sol", diz: "A energia começa na luz do Sol." },
      { p: "Quem usa a luz do Sol para fazer seu alimento?", op: ["o capim", "o sapo", "o gafanhoto"], certa: "o capim", diz: "O capim é o produtor: faz seu alimento com luz, água e ar." },
      { p: "Quem come o capim?", op: ["o gafanhoto", "a cobra", "o sapo"], certa: "o gafanhoto", diz: "O gafanhoto é consumidor primário: herbívoro." },
      { p: "Qual a ordem certa da cadeia?", op: ["capim → gafanhoto → sapo → cobra", "cobra → sapo → gafanhoto → capim", "sapo → capim → cobra → gafanhoto"], certa: "capim → gafanhoto → sapo → cobra", diz: "A seta aponta para quem come: capim → gafanhoto → sapo → cobra." }], fim: "Toda cadeia alimentar começa num produtor, que usa a luz do Sol." },
  { id: "cq-tipos", hist: "Na mesa estão o boi, a onça e o ser humano. Cada um come de um jeito.", dica: "Herbívoro come planta; carnívoro come outros animais; onívoro come os dois.",
    itens: [{ e: "🐄", rot: "boi" }, { e: "🐆", rot: "onça" }, { e: "🧒", rot: "ser humano" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "O boi come capim. Ele é…", op: ["herbívoro", "carnívoro", "onívoro"], certa: "herbívoro", diz: "O boi é herbívoro." },
      { p: "A onça caça outros animais. Ela é…", op: ["carnívora", "herbívora", "produtora"], certa: "carnívora", diz: "A onça é carnívora." },
      { p: "O ser humano come arroz, feijão, fruta e carne. Ele é…", op: ["onívoro", "herbívoro", "decompositor"], certa: "onívoro", diz: "Quem come plantas e animais é onívoro." }], fim: "Herbívoros, carnívoros e onívoros: todos são consumidores." },
  { id: "cq-decomp", hist: "Uma folha caiu no chão da mata e, depois de semanas, sumiu. Quem fez isso?", dica: "Pense em quem vive no chão e come restos.",
    itens: [{ e: "🍂", rot: "folha caída" }, { e: "🍄", rot: "fungos" }, { e: "🦠", rot: "bactérias" }, { e: "🌱", rot: "terra rica" }], marca: [[0], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "O que a folha virou?", op: ["restos que vão se desmanchando", "uma pedra", "um gafanhoto"], certa: "restos que vão se desmanchando", diz: "A folha foi se desmanchando." },
      { p: "Quem desmancha os restos?", op: ["fungos e bactérias", "a onça", "o Sol"], certa: "fungos e bactérias", diz: "Fungos e bactérias são decompositores." },
      { p: "Para onde vão os nutrientes?", op: ["voltam para a terra e as plantas usam de novo", "somem para sempre", "vão para o céu"], certa: "voltam para a terra e as plantas usam de novo", diz: "Os nutrientes voltam para o solo: é o ciclo da matéria." }], fim: "Decompositores reciclam a natureza: nada se perde." },
  { id: "cq-elo", hist: "No lago: algas, peixinhos, peixes grandes e garças. Uma doença acabou com os peixinhos.", dica: "Pense em quem comia os peixinhos e em quem era comido por eles.",
    itens: [{ e: "🪸", rot: "algas" }, { e: "🐟", rot: "peixinhos" }, { e: "🐠", rot: "peixe grande" }, { e: "🦩", rot: "garça" }], marca: [[1], [1, 2], [0, 1, 2]],
    passos: [{ p: "Qual elo sumiu?", op: ["os peixinhos", "as algas", "a garça"], certa: "os peixinhos", diz: "Os peixinhos sumiram." },
      { p: "O que acontece com o peixe grande?", op: ["fica com menos comida", "fica com mais comida", "nada muda"], certa: "fica com menos comida", diz: "O peixe grande perde o alimento e diminui." },
      { p: "E com as algas?", op: ["aumentam, porque ninguém come", "somem também", "viram peixes"], certa: "aumentam, porque ninguém come", diz: "Sem os peixinhos, as algas crescem demais." }], fim: "Quando um elo some, a cadeia inteira muda." },
];

const RODADAS = [
  () => montarRodada("Toque nos produtores: eles fazem o próprio alimento com a luz do Sol.", PRODUTORES, [...HERBIVOROS, ...CARNIVOROS], 3, 3, "Plantas e algas são produtoras."),
  () => montarRodada("Toque nos herbívoros: comem só plantas.", HERBIVOROS, [...CARNIVOROS, ...PRODUTORES], 3, 3, "Lagarta, boi, gafanhoto e coelho comem plantas."),
  () => montarRodada("Toque nos carnívoros: comem outros animais.", CARNIVOROS, [...HERBIVOROS, ...PRODUTORES], 3, 3, "Onça, gavião, cobra e jacaré são carnívoros."),
  () => montarRodada("Toque nos decompositores: reciclam restos.", DECOMP, [...HERBIVOROS, ...ONIVOROS], 2, 3, "Fungos, bactérias e minhocas transformam restos em adubo."),
];

export const DADOS: DadosAlfa = {
  slug: "quem-come-quem", titulo: "Quem Come Quem?", kick: "Ciências · 4º ano · Fase 1", materia: "cie", serie: "4º ano",
  formula: "☀️ → produtor → consumidor → decompositor", mao: "cadeias e teias alimentares: produtores, consumidores e decompositores", chao: "grama",
  desc: { 2: "monte cadeias em 3D", 3: "4 jogos relâmpago", 4: "quem é quem na natureza", 5: "horta, lago, mangue e composteira", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Quem é quem?", curto: "Quem é quem", icone: "🔗" },
  capa: [
    { itens: [{ e: "☀️", rot: "Sol" }, { e: "🌿", rot: "capim" }, { e: "🐇", rot: "coelho" }, { e: "🐍", rot: "cobra" }], marcados: [0], legenda: "A energia começa no Sol e entra pelas plantas." },
    { itens: [{ e: "🌿", rot: "produtor" }, { e: "🐛", rot: "consumidor" }, { e: "🍄", rot: "decompositor" }], marcados: [1], legenda: "Produtores, consumidores e decompositores." },
    { itens: [{ e: "🪸", rot: "alga" }, { e: "🐟", rot: "peixe" }, { e: "🦩", rot: "garça" }], marcados: [], legenda: "No lago também tem cadeia: alga → peixe → garça." },
    { itens: [{ e: "🍂", rot: "folhas" }, { e: "🪱", rot: "minhoca" }, { e: "🌱", rot: "adubo" }], marcados: [2], legenda: "Os decompositores devolvem os nutrientes ao solo." },
  ],
  oficina: { titulo: "Oficina: monte a cadeia", sub: "Siga a energia do Sol até o último consumidor. Os seres da cadeia se acendem na cena 3D a cada resposta.", missoes: MISSOES, aoVivo: "Cadeia em 3D · ao vivo" },
  jogos: [
    { id: "papel", titulo: "Que papel ele tem?", sub: "Produtor, consumidor ou decompositor.", icone: "🔗", hab: "papel", banco: [
      ["🌳", "A árvore faz o próprio alimento com a luz do Sol. Ela é…", "produtora", ["consumidora", "decompositora"], "Plantas são produtoras."],
      ["🍄", "O cogumelo cresce no tronco caído e desmancha a madeira. Ele é…", "decompositor", ["produtor", "carnívoro"], "Fungos são decompositores."],
      ["🐇", "O coelho come cenoura e capim. Ele é…", "consumidor herbívoro", ["produtor", "carnívoro"], "O coelho é consumidor herbívoro."],
      ["🦅", "O gavião come cobras e ratos. Ele é…", "consumidor carnívoro", ["produtor", "herbívoro"], "O gavião é carnívoro."],
      ["🪸", "A alga do lago faz o próprio alimento. Ela é…", "produtora", ["decompositora", "carnívora"], "Algas também são produtoras."],
    ] },
    { id: "seta", titulo: "Para onde vai a seta?", sub: "A seta aponta para quem come.", icone: "➡️", hab: "seta", banco: [
      ["🌿", "Na cadeia capim e boi, a seta fica…", "capim → boi", ["boi → capim"], "A seta vai de quem é comido para quem come."],
      ["🐛", "Lagarta e passarinho:", "lagarta → passarinho", ["passarinho → lagarta"], "O passarinho come a lagarta."],
      ["☀️", "Toda cadeia começa…", "num produtor", ["num carnívoro", "num decompositor"], "O primeiro elo é sempre uma planta ou alga."],
      ["🐍", "Rato e cobra:", "rato → cobra", ["cobra → rato"], "A cobra come o rato."],
    ] },
    { id: "come", titulo: "O que ele come?", sub: "Herbívoro, carnívoro ou onívoro.", icone: "🍽️", hab: "come", banco: [
      ["🐄", "O boi é…", "herbívoro", ["carnívoro", "onívoro"], "Come só plantas."],
      ["🐊", "O jacaré é…", "carnívoro", ["herbívoro", "produtor"], "Come peixes e outros animais."],
      ["🐒", "O macaco-prego come frutas, ovos e insetos. Ele é…", "onívoro", ["herbívoro", "decompositor"], "Come plantas e animais: onívoro."],
      ["🦗", "O gafanhoto é…", "herbívoro", ["carnívoro", "onívoro"], "Come folhas."],
    ] },
    { id: "elo", titulo: "E se um elo some?", sub: "Tudo está ligado.", icone: "⚖️", hab: "elo", banco: [
      ["🐸", "Se os sapos somem, os insetos que eles comiam…", "aumentam", ["diminuem", "viram sapos"], "Sem predador, os insetos aumentam."],
      ["🌿", "Se o capim seca, os coelhos…", "ficam sem comida e diminuem", ["aumentam", "viram carnívoros"], "Sem produtor, os herbívoros sofrem."],
      ["🍄", "Se não houvesse decompositores, os restos…", "se acumulariam", ["sumiriam sozinhos", "virariam pedra"], "Os decompositores reciclam os restos."],
      ["🐆", "Se a onça some, os veados…", "aumentam e podem comer plantas demais", ["somem também", "nada muda"], "O equilíbrio da teia se quebra."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: quem é quem?", sub: "Ouça o pedido e toque nos seres certos na cena 3D.", icone: "🔗", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Mata em 3D · toque nos seres", chao: "grama" },
  mundo: { titulo: "No mundo: horta, lago, mangue e composteira", sub: "As cadeias alimentares estão perto de nós. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Com um adulto, faça uma composteira de garrafa: camadas de terra, cascas de frutas e folhas secas. Observe por algumas semanas o que acontece com os restos.",
    situs: [
      { id: "horta", e: "🥬", titulo: "Na horta", lido: "As lagartas estão comendo as couves da horta de Davi. Um passarinho aparece todo dia.", texto: <p>couve → lagarta → ?</p>, p: "Quem completa a cadeia?", op: ["o passarinho", "a couve", "a terra"], certa: "o passarinho", explica: "O passarinho come a lagarta: couve → lagarta → passarinho." },
      { id: "lago", e: "🏞️", titulo: "No lago", lido: "Num lago, as garças comem peixes, e os peixes comem plantas aquáticas.", texto: <p>plantas → peixes → garças</p>, p: "Quem é o produtor?", op: ["as plantas aquáticas", "os peixes", "as garças"], certa: "as plantas aquáticas", explica: "As plantas fazem o próprio alimento: são produtoras." },
      { id: "mangue", e: "🦀", titulo: "No mangue", lido: "No mangue, o caranguejo come folhas caídas e restos na lama.", texto: <p>caranguejo + folhas caídas</p>, p: "Por que o caranguejo é importante?", op: ["ajuda a reciclar restos", "faz fotossíntese", "não é importante"], certa: "ajuda a reciclar restos", explica: "Comendo restos, ele ajuda a devolver nutrientes ao mangue." },
      { id: "compost", e: "🪴", titulo: "A composteira", lido: "Lara colocou cascas de banana na composteira. Semanas depois, virou terra escura.", texto: <p>cascas → terra escura</p>, p: "Quem transformou as cascas?", op: ["fungos, bactérias e minhocas", "o Sol sozinho", "a garrafa"], certa: "fungos, bactérias e minhocas", explica: "Os decompositores transformaram as cascas em adubo." },
    ] },
  desafio: { chefe: "o Elo Perdido", emoji: "🕳️", sub: "Ele arrancou peças das cadeias! Coloque tudo de volta no lugar.", questoes: [
    { cena: "☀️🌿", texto: "Toda cadeia alimentar começa com…", op: ["um produtor", "um carnívoro", "um decompositor"], certa: 0, hab: "papel", passos: ["A energia vem do Sol.", "Quem usa a luz do Sol é a planta.", "Um produtor!"] },
    { cena: "🌽🐭🐍", texto: "Milho, rato e cobra. Qual a ordem certa?", op: ["milho → rato → cobra", "cobra → rato → milho", "rato → milho → cobra"], certa: 0, hab: "seta", passos: ["O rato come o milho.", "A cobra come o rato.", "milho → rato → cobra."] },
    { cena: "🐻", texto: "Quem come plantas e animais é…", op: ["onívoro", "herbívoro", "produtor"], certa: 0, hab: "come", passos: ["Herbívoro: só plantas.", "Carnívoro: só animais.", "Os dois: onívoro."] },
    { cena: "🍄", texto: "Fungos e bactérias que desmancham restos são…", op: ["decompositores", "produtores", "herbívoros"], certa: 0, hab: "papel", passos: ["Eles comem restos.", "Devolvem nutrientes ao solo.", "Decompositores!"] },
    { cena: "🐸❌", texto: "Se os sapos somem, o que acontece com os insetos?", op: ["aumentam", "diminuem", "somem também"], certa: 0, hab: "elo", passos: ["Os sapos comiam os insetos.", "Ninguém mais come os insetos.", "Eles aumentam!"] },
  ] },
  resumo: {
    itens: [
      { t: "Produtores", f: "fazem o próprio alimento", ex: "Plantas e algas usam luz, água e ar." },
      { t: "Consumidores", f: "comem outros seres", ex: "Herbívoros, carnívoros e onívoros." },
      { t: "Decompositores", f: "reciclam os restos", ex: "Fungos e bactérias devolvem nutrientes ao solo." },
      { t: "Cadeia alimentar", f: "a seta aponta para quem come", ex: "capim → gafanhoto → sapo → cobra." },
      { t: "Teia alimentar", f: "várias cadeias ligadas", ex: "Um animal pode comer e ser comido por vários." },
      { t: "Equilíbrio", f: "um elo some, tudo muda", ex: "Sem sapos, os insetos aumentam." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "A seta não quer dizer 'come', e sim 'é comido por': ela aponta para quem come." },
      { cor: "#f4a6c0", d: "O Sol não é um ser vivo, mas é de onde vem a energia da cadeia." },
      { cor: "#a9d3f5", d: "Decompositores não são vilões: sem eles, a natureza ficaria cheia de restos." },
    ],
    habs: { papel: "Produtor, consumidor, decompositor", seta: "Setas da cadeia", come: "O que cada um come", elo: "Equilíbrio", estacao: "Quem é quem", mundo: "Cadeias no mundo", lab: "Oficina" },
    links: [["/apostilas/quem-come-quem", "📘 Apostila Quem Come Quem?, com o treino diário"], ["/trilhas/ciencias/4-ano#tema-1", "🗺️ A fase 1 na trilha de Ciências do 4º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function CadeiaViva() { return <VivaAlfa d={DADOS} />; }
