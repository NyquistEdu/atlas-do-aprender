"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const PAPEL: ItemVitrine[] = [{ e: "📰", rot: "jornal" }, { e: "📦", rot: "caixa de papelão" }, { e: "📄", rot: "folha de caderno" }];
const PLASTICO: ItemVitrine[] = [{ e: "🍶", rot: "garrafa PET" }, { e: "🧴", rot: "frasco de xampu" }, { e: "🥤", rot: "copo plástico" }];
const METAL: ItemVitrine[] = [{ e: "🥫", rot: "lata de alumínio" }, { e: "🔩", rot: "parafuso" }, { e: "🍾", rot: "tampinha de metal" }];
const ORGANICO: ItemVitrine[] = [{ e: "🍌", rot: "casca de banana" }, { e: "🥚", rot: "casca de ovo" }, { e: "🍂", rot: "folhas secas" }, { e: "🍎", rot: "resto de maçã" }];
const ESPECIAL: ItemVitrine[] = [{ e: "🔋", rot: "pilha" }, { e: "💊", rot: "remédio vencido" }, { e: "🛢️", rot: "óleo de cozinha" }, { e: "📱", rot: "celular velho" }];

const MISSOES: MissaoAlfa[] = [
  { id: "lt-origem", hist: "Uma camiseta, um caderno e uma lata. De onde vem tudo isso?", dica: "Tudo vem de recursos naturais.",
    itens: [{ e: "👕", rot: "camiseta: algodão" }, { e: "📓", rot: "caderno: árvore" }, { e: "🥫", rot: "lata: minério" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "A camiseta de algodão vem de…", op: ["uma planta", "uma pedra", "do ar"], certa: "uma planta", diz: "O algodão é uma planta." },
      { p: "O papel do caderno vem de…", op: ["árvores", "petróleo", "areia"], certa: "árvores", diz: "Papel vem da madeira das árvores." },
      { p: "A lata de alumínio vem de…", op: ["minério tirado do solo", "plantas", "animais"], certa: "minério tirado do solo", diz: "O alumínio vem de um minério." }], fim: "Tudo o que usamos vem da natureza: por isso consumir com consciência." },
  { id: "lt-destino", hist: "O caminhão do lixo passou. Para onde vai o que jogamos fora?", dica: "Lixão polui; aterro sanitário é preparado; reciclagem reaproveita.",
    itens: [{ e: "🗑️", rot: "lixão" }, { e: "🏗️", rot: "aterro sanitário" }, { e: "♻️", rot: "reciclagem" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "Lixo jogado a céu aberto, sem cuidado, é…", op: ["lixão: polui solo, água e ar", "reciclagem"], certa: "lixão: polui solo, água e ar", diz: "O lixão contamina o ambiente." },
      { p: "O aterro sanitário…", op: ["tem o solo protegido e trata o líquido do lixo", "é igual ao lixão"], certa: "tem o solo protegido e trata o líquido do lixo", diz: "O aterro é preparado para proteger o ambiente." },
      { p: "O melhor destino para latas e garrafas limpas é…", op: ["a reciclagem", "o rio"], certa: "a reciclagem", diz: "Reciclar transforma em produtos novos." }], fim: "Menos lixo e mais reciclagem." },
  { id: "lt-erres", hist: "Os erres ajudam a gerar menos lixo: reduzir, reutilizar e reciclar.", dica: "Reduzir vem primeiro: o melhor lixo é o que não existe.",
    itens: [{ e: "🛍️", rot: "sacola retornável" }, { e: "🫙", rot: "pote reutilizado" }, { e: "♻️", rot: "reciclar" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "Levar sacola de pano ao mercado é…", op: ["reduzir", "reciclar"], certa: "reduzir", diz: "Reduz o uso de sacolas plásticas." },
      { p: "Usar o pote de vidro vazio para guardar lápis é…", op: ["reutilizar", "reduzir"], certa: "reutilizar", diz: "Reutilizar é dar outro uso." },
      { p: "Mandar a garrafa PET virar fibra para roupa é…", op: ["reciclar", "reutilizar"], certa: "reciclar", diz: "Reciclar transforma o material em produto novo." }], fim: "Reduzir, reutilizar, reciclar: nessa ordem." },
  { id: "lt-especial", hist: "Na gaveta tem pilhas usadas e remédios vencidos. E na cozinha, óleo usado.", dica: "Alguns resíduos precisam de descarte especial.",
    itens: [{ e: "🔋", rot: "pilhas" }, { e: "💊", rot: "remédios" }, { e: "🛢️", rot: "óleo" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "Pilhas usadas vão para…", op: ["pontos de coleta de pilhas", "o lixo comum", "o quintal"], certa: "pontos de coleta de pilhas", diz: "Pilhas têm substâncias tóxicas." },
      { p: "Remédios vencidos vão para…", op: ["farmácias ou postos que recolhem", "o vaso sanitário", "a pia"], certa: "farmácias ou postos que recolhem", diz: "Descartados errado, contaminam a água." },
      { p: "Óleo de cozinha usado vai…", op: ["numa garrafa fechada para pontos de coleta", "na pia"], certa: "numa garrafa fechada para pontos de coleta", diz: "Um pouco de óleo polui muita água; reciclado, vira sabão." }], fim: "Cada resíduo no seu lugar." },
];

const RODADAS = [
  () => montarRodada("Lixeira azul: toque nos papéis.", PAPEL, [...PLASTICO, ...METAL, ...ORGANICO], 3, 3, "Azul é para papel."),
  () => montarRodada("Lixeira vermelha: toque nos plásticos.", PLASTICO, [...PAPEL, ...METAL, ...ORGANICO], 3, 3, "Vermelha é para plástico."),
  () => montarRodada("Lixeira amarela: toque nos metais.", METAL, [...PAPEL, ...PLASTICO, ...ORGANICO], 3, 3, "Amarela é para metal."),
  () => montarRodada("Composteira: toque nos restos orgânicos.", ORGANICO, [...PLASTICO, ...METAL], 3, 3, "Cascas e folhas viram adubo."),
  () => montarRodada("Descarte especial: toque nos que NÃO vão no lixo comum.", ESPECIAL, [...PAPEL, ...ORGANICO], 3, 3, "Pilhas, remédios, óleo e eletrônicos têm coleta especial."),
];

export const DADOS: DadosAlfa = {
  slug: "lixo-tem-jeito", titulo: "Lixo Tem Jeito", kick: "Ciências · 5º ano · Fase 5", materia: "cie", serie: "5º ano",
  formula: "reduzir → reutilizar → reciclar", mao: "consumo consciente, os erres, coleta seletiva, compostagem e descarte especial", chao: "grama",
  desc: { 2: "a viagem do lixo em 3D", 3: "4 jogos relâmpago", 4: "cada lixo no seu lugar", 5: "praia, mercado, escola e cozinha", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Cada lixo no seu lugar", curto: "Separar", icone: "♻️" },
  capa: [
    { itens: [{ e: "👕", rot: "algodão" }, { e: "📓", rot: "árvore" }, { e: "🥫", rot: "minério" }], marcados: [], legenda: "Tudo vem da natureza." },
    { itens: [{ e: "🗑️", rot: "lixão" }, { e: "🏗️", rot: "aterro" }, { e: "♻️", rot: "reciclagem" }], marcados: [2], legenda: "Para onde vai o lixo?" },
    { itens: [{ e: "📦", rot: "azul: papel" }, { e: "🍶", rot: "vermelha: plástico" }, { e: "🥫", rot: "amarela: metal" }], marcados: [], legenda: "As cores da coleta seletiva." },
    { itens: [{ e: "🍌", rot: "casca" }, { e: "🪱", rot: "minhoca" }, { e: "🌱", rot: "adubo" }], marcados: [2], legenda: "Compostagem: resto vira adubo." },
  ],
  oficina: { titulo: "Oficina: a viagem do lixo", sub: "Descubra de onde vêm as coisas e para onde vão. A cena 3D acende a cada resposta.", missoes: MISSOES, aoVivo: "Cidade em 3D · ao vivo" },
  jogos: [
    { id: "erres", titulo: "Os erres", sub: "Reduzir, reutilizar, reciclar.", icone: "♻️", hab: "erres", banco: [
      ["🚰", "Usar garrafinha própria em vez de comprar água em garrafa é…", "reduzir", ["reciclar"], "Menos embalagens."],
      ["🧸", "Fazer brinquedo com rolo de papelão é…", "reutilizar", ["reduzir", "reciclar"], "Novo uso."],
      ["🏭", "Lata derretida virando lata nova é…", "reciclar", ["reutilizar"], "Reciclagem."],
      ["🥇", "Qual erre vem primeiro?", "reduzir", ["reciclar", "reutilizar"], "O melhor lixo é o que não existe."],
    ] },
    { id: "cores", titulo: "Cores da coleta", sub: "Cada lixeira, um material.", icone: "🎨", hab: "cores", banco: [
      ["🔵", "Lixeira azul é para…", "papel", ["metal", "vidro"], "Azul: papel."],
      ["🔴", "Lixeira vermelha é para…", "plástico", ["papel", "orgânico"], "Vermelha: plástico."],
      ["🟡", "Lixeira amarela é para…", "metal", ["vidro", "papel"], "Amarela: metal."],
      ["🟢", "Lixeira verde é para…", "vidro", ["papel", "metal"], "Verde: vidro."],
      ["🟤", "Lixeira marrom é para…", "orgânico", ["plástico", "vidro"], "Marrom: orgânico."],
    ] },
    { id: "destino", titulo: "Para onde vai?", sub: "Lixão, aterro, reciclagem.", icone: "🚛", hab: "destino", banco: [
      ["🗑️", "O lixão…", "polui o solo, a água e o ar", ["é o melhor destino", "não polui"], "Lixo a céu aberto."],
      ["🏗️", "O aterro sanitário…", "protege o solo e trata o líquido do lixo", ["é um lixão com outro nome"], "É preparado."],
      ["🧑‍🔧", "Catadores de materiais recicláveis…", "ajudam muito a reciclagem", ["atrapalham", "não fazem diferença"], "Trabalho importante."],
      ["🌊", "Plástico jogado na rua pode chegar…", "ao mar e prejudicar animais", ["só ao lixão", "a lugar nenhum"], "Tartarugas e peixes sofrem."],
    ] },
    { id: "especial", titulo: "Descarte especial", sub: "Cuidado redobrado.", icone: "⚠️", hab: "especial", banco: [
      ["🔋", "Pilhas usadas vão…", "para pontos de coleta", ["no lixo comum", "na terra"], "Têm metais tóxicos."],
      ["💊", "Remédio vencido vai…", "para farmácia ou posto de coleta", ["na pia", "no vaso"], "Não contamine a água."],
      ["🛢️", "Óleo de cozinha usado vai…", "em garrafa fechada para coleta", ["na pia"], "Vira sabão."],
      ["📱", "Celular velho vai…", "para coleta de eletrônicos", ["no lixo comum"], "Tem materiais valiosos e tóxicos."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: cada lixo no seu lugar", sub: "Ouça o pedido e toque nos itens certos na cena 3D.", icone: "♻️", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Ecoponto em 3D · toque nos itens", chao: "grama" },
  mundo: { titulo: "No mundo: praia, mercado, escola e cozinha", sub: "O lixo é responsabilidade de todos. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Faça a investigação do lixo de casa: por um dia, com um adulto, anote tudo o que foi para o lixo e separe em papel, plástico, metal, vidro e orgânico. Qual tipo apareceu mais? Que erre poderia diminuir esse lixo?",
    situs: [
      { id: "praia", e: "🏖️", titulo: "Na praia", lido: "Na praia, Nina achou canudos e tampinhas de plástico na areia.", texto: <p>Canudos e tampinhas na areia</p>, p: "Qual o problema?", op: ["o plástico pode ir para o mar e ferir animais", "nenhum", "o plástico vira areia em um dia"], certa: "o plástico pode ir para o mar e ferir animais", explica: "Plástico demora muito para se decompor." },
      { id: "mercado", e: "🛒", titulo: "No mercado", lido: "A família de Davi leva sacolas de pano para as compras.", texto: <p>Sacolas de pano</p>, p: "Que erre é esse?", op: ["reduzir", "reciclar", "nenhum"], certa: "reduzir", explica: "Menos sacolas plásticas." },
      { id: "escola", e: "🏫", titulo: "Na escola", lido: "A escola colocou lixeiras azul, vermelha, amarela e verde no pátio.", texto: <p>Lixeiras coloridas</p>, p: "Onde vai a lata de suco?", op: ["amarela", "azul", "verde"], certa: "amarela", explica: "Lata de alumínio é metal: amarela." },
      { id: "cozinha", e: "🍳", titulo: "Na cozinha", lido: "Depois de fritar pastéis, sobrou óleo na panela.", texto: <p>Óleo usado</p>, p: "O que fazer com ele?", op: ["guardar numa garrafa e levar à coleta", "jogar na pia", "jogar no quintal"], certa: "guardar numa garrafa e levar à coleta", explica: "Óleo na pia polui a água e entope canos." },
    ] },
  desafio: { chefe: "o Monstro do Lixo", emoji: "👾", sub: "Ele cresce cada vez que alguém joga lixo no lugar errado! Encolha o monstro com as respostas certas.", questoes: [
    { cena: "📓", texto: "O papel do caderno vem de…", op: ["árvores", "petróleo", "pedras"], certa: 0, hab: "erres", passos: ["Papel é feito de fibras.", "As fibras vêm da madeira.", "Das árvores!"] },
    { cena: "🥇", texto: "Qual dos erres é o mais importante?", op: ["reduzir", "reciclar", "reutilizar"], certa: 0, hab: "erres", passos: ["Reciclar gasta energia.", "Reutilizar ajuda.", "Reduzir evita o lixo!"] },
    { cena: "🍶", texto: "A garrafa PET vai na lixeira…", op: ["vermelha", "azul", "marrom"], certa: 0, hab: "cores", passos: ["PET é plástico.", "Plástico vai na vermelha.", "Vermelha!"] },
    { cena: "🏗️", texto: "Qual destino é melhor que o lixão?", op: ["aterro sanitário e reciclagem", "rio", "terreno baldio"], certa: 0, hab: "destino", passos: ["O lixão contamina.", "O aterro protege o solo.", "Reciclar é ainda melhor!"] },
    { cena: "🔋", texto: "Pilhas usadas vão…", op: ["para pontos de coleta", "no lixo comum", "no quintal"], certa: 0, hab: "especial", passos: ["Pilhas têm substâncias tóxicas.", "Não podem ir para o solo.", "Pontos de coleta!"] },
  ] },
  resumo: {
    itens: [
      { t: "Recursos naturais", f: "tudo vem da natureza", ex: "Algodão, madeira, minérios, petróleo." },
      { t: "Os erres", f: "reduzir, reutilizar, reciclar", ex: "Reduzir vem primeiro." },
      { t: "Coleta seletiva", f: "cores das lixeiras", ex: "Azul papel, vermelha plástico, amarela metal, verde vidro, marrom orgânico." },
      { t: "Destino", f: "lixão x aterro x reciclagem", ex: "O lixão polui; o aterro é preparado." },
      { t: "Compostagem", f: "orgânico vira adubo", ex: "Cascas e folhas na composteira." },
      { t: "Descarte especial", f: "pilhas, remédios, óleo, eletrônicos", ex: "Nunca no lixo comum ou na pia." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Reciclar é bom, mas reduzir é melhor: reciclagem também gasta energia e água." },
      { cor: "#f4a6c0", d: "Embalagem suja de comida atrapalha a reciclagem: dê uma enxaguada antes." },
      { cor: "#a9d3f5", d: "Óleo de cozinha não vai na pia nem no vaso sanitário." },
    ],
    habs: { erres: "Os erres", cores: "Cores da coleta", destino: "Destino do lixo", especial: "Descarte especial", estacao: "Cada lixo no seu lugar", mundo: "Lixo no mundo", lab: "Oficina" },
    links: [["/apostilas/lixo-tem-jeito", "📘 Apostila Lixo Tem Jeito, com o treino diário"], ["/trilhas/ciencias/5-ano#tema-5", "🗺️ A fase 5 na trilha de Ciências do 5º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function LixoViva() { return <VivaAlfa d={DADOS} />; }
