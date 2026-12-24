"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const VIDA_SOLO: ItemVitrine[] = [{ e: "🪱", rot: "minhoca" }, { e: "🐜", rot: "formiga" }, { e: "🍄", rot: "fungos" }, { e: "🐌", rot: "caracol" }, { e: "🪲", rot: "besouro" }];
const NAO_SOLO: ItemVitrine[] = [{ e: "🐟", rot: "peixe" }, { e: "🦅", rot: "gavião" }, { e: "🐬", rot: "golfinho" }, { e: "🦜", rot: "papagaio" }];
const PROTEGE: ItemVitrine[] = [{ e: "🌳", rot: "árvores" }, { e: "🌿", rot: "capim" }, { e: "🍂", rot: "folhas no chão" }, { e: "🌾", rot: "mata ciliar" }];
const ESTRAGA: ItemVitrine[] = [{ e: "🪓", rot: "desmatamento" }, { e: "🔥", rot: "queimada" }, { e: "🗑️", rot: "lixo no chão" }, { e: "🛢️", rot: "óleo derramado" }];
const SOLO_FEITO: ItemVitrine[] = [{ e: "🪨", rot: "pedacinhos de rocha" }, { e: "💧", rot: "água" }, { e: "💨", rot: "ar" }, { e: "🍂", rot: "restos de seres vivos" }];
const NAO_FEITO: ItemVitrine[] = [{ e: "🍬", rot: "açúcar" }, { e: "🧊", rot: "gelo" }, { e: "🧸", rot: "pelúcia" }];

const MISSOES: MissaoAlfa[] = [
  { id: "ta-feito", hist: "Ana pegou um punhado de terra do quintal e espalhou num papel para examinar com a lupa.", dica: "O solo é uma mistura.",
    itens: [{ e: "🪨", rot: "grãos de rocha" }, { e: "🍂", rot: "restos de folhas" }, { e: "🪱", rot: "seres vivos" }, { e: "💧", rot: "água e ar" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "Os grãozinhos duros são…", op: ["pedacinhos de rocha", "açúcar", "plástico"], certa: "pedacinhos de rocha", diz: "O solo tem pedacinhos de rocha." },
      { p: "Os pedacinhos escuros e moles são…", op: ["restos de plantas e animais", "pedras", "areia de praia"], certa: "restos de plantas e animais", diz: "Restos de seres vivos formam o húmus." },
      { p: "Também apareceram…", op: ["seres vivos, como minhocas", "peixes", "só pedras"], certa: "seres vivos, como minhocas", diz: "No solo vivem minhocas, formigas e fungos." },
      { p: "E entre os grãos existe…", op: ["água e ar", "nada", "só luz"], certa: "água e ar", diz: "O solo também guarda água e ar." }], fim: "Solo = rocha em pedacinhos + húmus + água + ar + seres vivos." },
  { id: "ta-tipos", hist: "Experimento: três garrafas com filtro, uma com solo arenoso, uma com argiloso e uma com humoso. Jogamos a mesma água em cada uma.", dica: "Arenoso deixa a água passar rápido; argiloso segura.",
    itens: [{ e: "🏖️", rot: "arenoso" }, { e: "🟫", rot: "argiloso" }, { e: "🌱", rot: "humoso" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "Por qual solo a água passa mais rápido?", op: ["arenoso", "argiloso"], certa: "arenoso", diz: "O arenoso tem grãos grandes e soltos: a água passa rápido." },
      { p: "Qual segura mais a água e gruda nas mãos?", op: ["argiloso", "arenoso"], certa: "argiloso", diz: "O argiloso tem grãos finos e grudentos." },
      { p: "Qual é escuro, cheio de restos de seres vivos e ótimo para plantar?", op: ["humoso", "arenoso", "argiloso"], certa: "humoso", diz: "O humoso é rico em húmus: bom para a horta." }], fim: "Arenoso, argiloso e humoso: cada solo tem seu jeito." },
  { id: "ta-ar", hist: "Experimento: um torrão de terra seca dentro de um copo de água.", dica: "Bolhas na água são ar saindo.",
    itens: [{ e: "🟤", rot: "torrão de terra" }, { e: "🥛", rot: "copo de água" }, { e: "🫧", rot: "bolhas" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "O que sai da terra na água?", op: ["bolhas", "fogo", "nada"], certa: "bolhas", diz: "Saem bolhinhas." },
      { p: "As bolhas são…", op: ["ar que estava na terra", "sabão", "peixinhos"], certa: "ar que estava na terra", diz: "É ar que estava entre os grãos." },
      { p: "O ar no solo é importante para…", op: ["raízes e bichos do solo respirarem", "nada", "deixar o solo azul"], certa: "raízes e bichos do solo respirarem", diz: "Raízes e animais do solo precisam do ar." }], fim: "O ar existe, ocupa espaço e está até dentro do solo." },
  { id: "ta-erosao", hist: "Experimento: duas bandejas inclinadas com terra, uma com plantinhas e outra sem. Regamos as duas igual.", dica: "As raízes seguram a terra.",
    itens: [{ e: "🟫", rot: "terra pelada" }, { e: "🌱", rot: "terra com plantas" }, { e: "🌧️", rot: "chuva" }], marca: [[2], [0, 2], [0, 1, 2]],
    passos: [{ p: "Na bandeja sem plantas, a água levou…", op: ["muita terra", "nada"], certa: "muita terra", diz: "A água arrastou a terra: é a erosão." },
      { p: "Na bandeja com plantas, a terra…", op: ["ficou mais presa", "sumiu toda"], certa: "ficou mais presa", diz: "As raízes seguram o solo." },
      { p: "Para proteger o solo, devemos…", op: ["manter plantas e árvores", "desmatar", "queimar"], certa: "manter plantas e árvores", diz: "A vegetação protege o solo da erosão." }], fim: "Plantas protegem o solo; desmatar causa erosão." },
];

const RODADAS = [
  () => montarRodada("Toque nos seres vivos que vivem no solo.", VIDA_SOLO, NAO_SOLO, 3, 3, "Minhocas, formigas, fungos e besouros vivem no solo."),
  () => montarRodada("Toque no que protege o solo.", PROTEGE, ESTRAGA, 3, 3, "Árvores, capim e folhas seguram e protegem o solo."),
  () => montarRodada("Toque no que estraga o solo.", ESTRAGA, PROTEGE, 3, 3, "Desmatamento, queimadas e lixo prejudicam o solo."),
  () => montarRodada("Toque no que forma o solo.", SOLO_FEITO, NAO_FEITO, 3, 3, "Solo: rocha em pedacinhos, água, ar e restos de seres vivos."),
];

export const DADOS: DadosAlfa = {
  slug: "terra-agua-e-ar", titulo: "Terra, Água e Ar", kick: "Ciências · 3º ano · Fase 3", materia: "cie", serie: "3º ano",
  formula: "rocha + húmus + água + ar + vida = solo", mao: "solo, água e ar: tipos de solo, permeabilidade, erosão e vida no solo", chao: "grama",
  desc: { 2: "experimentos com solo em 3D", 3: "4 jogos relâmpago", 4: "a horta do explorador", 5: "horta, morro, praia e plantação", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "A horta do explorador", curto: "Horta", icone: "🪱" },
  capa: [
    { itens: [{ e: "🪨", rot: "rocha" }, { e: "🍂", rot: "húmus" }, { e: "💧", rot: "água" }, { e: "💨", rot: "ar" }], marcados: [], legenda: "O solo é uma mistura." },
    { itens: [{ e: "🏖️", rot: "arenoso" }, { e: "🟫", rot: "argiloso" }, { e: "🌱", rot: "humoso" }], marcados: [2], legenda: "Três tipos de solo." },
    { itens: [{ e: "🟤", rot: "terra" }, { e: "🫧", rot: "bolhas de ar" }], marcados: [1], legenda: "Até dentro da terra tem ar." },
    { itens: [{ e: "🌳", rot: "árvores" }, { e: "🪱", rot: "minhoca" }, { e: "🌧️", rot: "chuva" }], marcados: [0], legenda: "As plantas seguram o solo." },
  ],
  oficina: { titulo: "Oficina: a bancada do solo", sub: "Examine, molhe e compare amostras de solo. A cena 3D acende a cada resposta.", missoes: MISSOES, aoVivo: "Bancada em 3D · ao vivo" },
  jogos: [
    { id: "feito", titulo: "Do que é feito?", sub: "A mistura do solo.", icone: "🪨", hab: "feito", banco: [
      ["🪨", "Os grãos do solo vêm de…", "rochas que se desgastaram", ["açúcar", "nuvens"], "Rochas se quebram aos pouquinhos e formam grãos."],
      ["🍂", "Húmus é formado por…", "restos de seres vivos decompostos", ["areia pura", "plástico"], "Restos de plantas e animais."],
      ["💨", "O solo tem ar?", "sim, entre os grãos", ["não"], "As bolhas no copo mostram isso."],
      ["🪱", "As minhocas ajudam o solo porque…", "abrem túneis para ar e água", ["comem as raízes", "secam a terra"], "Os túneis arejam o solo."],
    ] },
    { id: "tipos", titulo: "Tipos de solo", sub: "Arenoso, argiloso e humoso.", icone: "🟫", hab: "tipos", banco: [
      ["🏖️", "Solo com grãos grandes e soltos, de cor clara:", "arenoso", ["argiloso", "humoso"], "Arenoso."],
      ["🏺", "Solo que gruda e é usado para fazer tijolo e cerâmica:", "argiloso", ["arenoso", "humoso"], "O barro é argiloso."],
      ["🌱", "Solo escuro e fofo, ótimo para horta:", "humoso", ["arenoso", "argiloso"], "Humoso, rico em húmus."],
      ["💧", "Por qual solo a água passa mais devagar?", "argiloso", ["arenoso"], "O argiloso segura a água."],
    ] },
    { id: "agua", titulo: "Água e solo", sub: "Infiltração e erosão.", icone: "🌧️", hab: "agua", banco: [
      ["🌧️", "A água da chuva que entra no solo está…", "se infiltrando", ["evaporando", "congelando"], "Infiltração."],
      ["⛰️", "Morro sem plantas, com chuva forte, pode ter…", "erosão e deslizamento", ["mais flores", "nada"], "Sem raízes, a terra é levada."],
      ["🌳", "Raízes das árvores…", "seguram o solo", ["soltam o solo", "secam o rio"], "As raízes prendem a terra."],
      ["🏞️", "As plantas na beira do rio protegem…", "as margens do rio", ["só os peixes", "nada"], "A mata ciliar evita que a terra caia no rio."],
    ] },
    { id: "cuida", titulo: "Cuidar do solo", sub: "Solo é vida.", icone: "🌍", hab: "cuida", banco: [
      ["🔥", "Queimadas deixam o solo…", "pobre e desprotegido", ["mais forte", "mais rico para sempre"], "O fogo mata a vida do solo."],
      ["🗑️", "Lixo jogado no chão…", "polui o solo", ["aduba a terra", "não faz nada"], "Plástico e pilhas poluem."],
      ["🥕", "O solo é importante porque…", "dele vêm os alimentos das plantações", ["só serve para sujar", "não serve para nada"], "Plantas crescem no solo."],
      ["🪴", "Composteira faz…", "adubo para o solo", ["plástico", "areia"], "Restos viram húmus."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: a horta do explorador", sub: "Ouça o pedido e toque nos certos na cena 3D.", icone: "🪱", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Horta em 3D · toque nos itens", chao: "grama" },
  mundo: { titulo: "No mundo: horta, morro, praia e olaria", sub: "O solo está em todo lugar. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Monte um terrário com um adulto: num pote transparente, coloque pedrinhas, terra humosa e mudinhas pequenas. Regue um pouco, tampe e observe a água 'chovendo' por dentro.",
    situs: [
      { id: "horta", e: "🥬", titulo: "Na horta", lido: "Seu Dito vai plantar alface e quer o solo mais adequado.", texto: <p>Qual solo para a horta?</p>, p: "Qual solo ele deve escolher?", op: ["humoso", "arenoso puro", "argiloso puro"], certa: "humoso", explica: "O humoso é fofo e rico em nutrientes." },
      { id: "morro", e: "⛰️", titulo: "No morro", lido: "Num morro sem árvores, depois de uma chuva forte, a terra desceu para a rua.", texto: <p>Terra descendo o morro</p>, p: "Que nome tem isso?", op: ["erosão", "evaporação", "infiltração"], certa: "erosão", explica: "A água levou o solo desprotegido: erosão." },
      { id: "praia", e: "🏖️", titulo: "Na praia", lido: "Na praia, a água de um balde some rapidinho na areia.", texto: <p>Água sumindo na areia</p>, p: "Por quê?", op: ["a areia deixa a água passar fácil", "a areia bebe a água para sempre", "o sol evaporou em 1 segundo"], certa: "a areia deixa a água passar fácil", explica: "Solo arenoso é muito permeável." },
      { id: "olaria", e: "🏺", titulo: "Na olaria", lido: "Na olaria, os artesãos fazem panelas e tijolos com barro.", texto: <p>Panelas de barro</p>, p: "Que tipo de solo é o barro?", op: ["argiloso", "arenoso", "humoso"], certa: "argiloso", explica: "Argila gruda e pode ser moldada." },
    ] },
  desafio: { chefe: "a Enxurrada", emoji: "🌊", sub: "Ela quer levar o solo todo embora! Mostre que você sabe proteger a terra.", questoes: [
    { cena: "🪨🍂", texto: "O solo é formado por…", op: ["rocha em pedacinhos, húmus, água, ar e seres vivos", "só areia", "só água"], certa: 0, hab: "feito", passos: ["Tem grãos de rocha.", "Tem restos de seres vivos.", "Tem água, ar e vida!"] },
    { cena: "🏖️", texto: "Em qual solo a água passa mais rápido?", op: ["arenoso", "argiloso", "nenhum"], certa: 0, hab: "tipos", passos: ["Grãos grandes deixam espaços.", "A água passa pelos espaços.", "Arenoso!"] },
    { cena: "🫧", texto: "As bolhas que saem da terra na água mostram que…", op: ["há ar no solo", "a terra ferve", "a água é sabão"], certa: 0, hab: "feito", passos: ["O ar estava entre os grãos.", "A água ocupa o lugar dele.", "O ar sai em bolhas!"] },
    { cena: "⛰️🌧️", texto: "O que evita a erosão?", op: ["plantas e árvores", "desmatar", "queimar"], certa: 0, hab: "agua", passos: ["A chuva arrasta a terra solta.", "As raízes seguram a terra.", "Plantas e árvores!"] },
    { cena: "🔥", texto: "As queimadas deixam o solo…", op: ["pobre e desprotegido", "mais fértil para sempre", "igual"], certa: 0, hab: "cuida", passos: ["O fogo mata a vida do solo.", "Some a cobertura de plantas.", "Pobre e desprotegido!"] },
  ] },
  resumo: {
    itens: [
      { t: "O solo", f: "uma mistura", ex: "Rocha em pedacinhos, húmus, água, ar e seres vivos." },
      { t: "Arenoso", f: "grãos grandes e soltos", ex: "A água passa rápido." },
      { t: "Argiloso", f: "grãos finos e grudentos", ex: "Segura a água; vira tijolo e cerâmica." },
      { t: "Humoso", f: "escuro e rico em húmus", ex: "Ótimo para plantar." },
      { t: "Ar no solo", f: "entre os grãos", ex: "Raízes e bichos do solo respiram." },
      { t: "Erosão", f: "a água leva a terra", ex: "Plantas e árvores protegem o solo." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Solo não é sujeira: é um recurso que dá alimento para todos." },
      { cor: "#f4a6c0", d: "Terra 'seca' ainda tem ar dentro: por isso saem bolhas na água." },
      { cor: "#a9d3f5", d: "O solo argiloso segura água demais para muitas plantas; o melhor para a horta é o humoso." },
    ],
    habs: { feito: "Do que é feito", tipos: "Tipos de solo", agua: "Água e solo", cuida: "Cuidar do solo", estacao: "Horta do explorador", mundo: "Solo no mundo", lab: "Oficina" },
    links: [["/apostilas/terra-agua-e-ar", "📘 Apostila Terra, Água e Ar, com o treino diário"], ["/trilhas/ciencias/3-ano#tema-3", "🗺️ A fase 3 na trilha de Ciências do 3º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function SoloViva() { return <VivaAlfa d={DADOS} />; }
