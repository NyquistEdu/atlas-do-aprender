"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const VOLTA: ItemVitrine[] = [{ e: "🧊", rot: "gelo derretendo" }, { e: "🍫", rot: "chocolate derretido" }, { e: "💧", rot: "água congelando" }, { e: "🕯️", rot: "vela derretendo" }, { e: "🧂", rot: "sal na água" }];
const NAO_VOLTA: ItemVitrine[] = [{ e: "🎂", rot: "bolo assado" }, { e: "🍳", rot: "ovo frito" }, { e: "🔥", rot: "papel queimado" }, { e: "🔩", rot: "prego enferrujado" }, { e: "🍌", rot: "banana apodrecendo" }];
const DISSOLVE: ItemVitrine[] = [{ e: "🧂", rot: "sal" }, { e: "🍬", rot: "açúcar" }, { e: "🧃", rot: "suco em pó" }, { e: "☕", rot: "café solúvel" }];
const NAO_DISSOLVE: ItemVitrine[] = [{ e: "🪨", rot: "areia" }, { e: "🫒", rot: "óleo" }, { e: "🪵", rot: "serragem" }, { e: "📎", rot: "clipe" }];

const MISSOES: MissaoAlfa[] = [
  { id: "mt-tipos", hist: "Na bancada: um copo de água com açúcar e um copo de água com areia.", dica: "Homogênea: parece uma coisa só. Heterogênea: dá para ver as partes.",
    itens: [{ e: "🥤", rot: "água com açúcar" }, { e: "🫙", rot: "água com areia" }], marca: [[0], [1]],
    passos: [{ p: "Água com açúcar mexida parece…", op: ["uma coisa só: homogênea", "duas partes: heterogênea"], certa: "uma coisa só: homogênea", diz: "O açúcar dissolveu: mistura homogênea." },
      { p: "Água com areia é…", op: ["heterogênea: dá para ver a areia", "homogênea"], certa: "heterogênea: dá para ver a areia", diz: "A areia fica no fundo: mistura heterogênea." }], fim: "Homogênea parece uma coisa só; heterogênea mostra as partes." },
  { id: "mt-separar", hist: "Como separar cada mistura? Cada uma tem seu jeito.", dica: "Pense no tamanho das partes, no peso e no ímã.",
    itens: [{ e: "🫘", rot: "feijão com pedrinhas" }, { e: "☕", rot: "pó de café" }, { e: "🧲", rot: "areia com clipes" }, { e: "🧂", rot: "água salgada" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "Feijão com pedrinhas: separamos por…", op: ["catação", "evaporação", "ímã"], certa: "catação", diz: "Catação: pegamos as pedrinhas com a mão." },
      { p: "Café coado no pano ou papel é…", op: ["filtração", "catação", "ímã"], certa: "filtração", diz: "O filtro segura o pó e deixa o líquido passar." },
      { p: "Areia com clipes de ferro:", op: ["ímã", "peneira só de água", "evaporação"], certa: "ímã", diz: "O ímã puxa o ferro e deixa a areia." },
      { p: "Para tirar o sal da água salgada:", op: ["evaporação", "peneira", "ímã"], certa: "evaporação", diz: "A água evapora e o sal fica: é assim nas salinas." }], fim: "Catação, peneira, filtração, decantação, evaporação e ímã." },
  { id: "mt-estado", hist: "Um cubo de gelo saiu do congelador e foi para a panela no fogo.", dica: "O calor muda o estado: sólido, líquido, gasoso.",
    itens: [{ e: "🧊", rot: "sólido" }, { e: "💧", rot: "líquido" }, { e: "♨️", rot: "vapor" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "O gelo é água no estado…", op: ["sólido", "gasoso", "líquido"], certa: "sólido", diz: "Gelo: água sólida." },
      { p: "Com calor, o gelo derrete e vira…", op: ["água líquida", "pedra", "vapor direto"], certa: "água líquida", diz: "Fusão: sólido → líquido." },
      { p: "Fervendo, a água vira…", op: ["vapor", "gelo", "sal"], certa: "vapor", diz: "Evaporação: líquido → gasoso." }], fim: "O calor e o frio mudam o estado físico dos materiais." },
  { id: "mt-volta", hist: "Na cozinha: chocolate derretido, ovo frito e bolo no forno.", dica: "Pergunte: dá para voltar a ser o que era antes?",
    itens: [{ e: "🍫", rot: "chocolate derretido" }, { e: "🍳", rot: "ovo frito" }, { e: "🎂", rot: "bolo assado" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "O chocolate derretido esfriou e endureceu de novo. A mudança é…", op: ["reversível", "irreversível"], certa: "reversível", diz: "Voltou ao que era: reversível." },
      { p: "O ovo frito pode voltar a ser ovo cru?", op: ["não: irreversível", "sim: reversível"], certa: "não: irreversível", diz: "Não volta: irreversível." },
      { p: "E o bolo assado?", op: ["irreversível: virou outro material", "reversível: vira massa crua de novo"], certa: "irreversível: virou outro material", diz: "O bolo é um material novo: irreversível." }], fim: "Reversível volta; irreversível forma um material novo." },
];

const RODADAS = [
  () => montarRodada("Toque nas transformações que VOLTAM (reversíveis).", VOLTA, NAO_VOLTA, 3, 3, "Derreter e congelar são reversíveis."),
  () => montarRodada("Toque nas transformações que NÃO VOLTAM (irreversíveis).", NAO_VOLTA, VOLTA, 3, 3, "Assar, fritar, queimar, enferrujar e apodrecer formam materiais novos."),
  () => montarRodada("Toque no que dissolve na água.", DISSOLVE, NAO_DISSOLVE, 3, 3, "Sal, açúcar, suco em pó e café solúvel são solúveis."),
  () => montarRodada("Toque no que NÃO dissolve na água.", NAO_DISSOLVE, DISSOLVE, 3, 3, "Areia, óleo, serragem e clipe são insolúveis."),
];

export const DADOS: DadosAlfa = {
  slug: "mistura-e-transforma", titulo: "Mistura e Transforma", kick: "Ciências · 4º ano · Fase 3", materia: "cie", serie: "4º ano",
  formula: "misturar · separar · volta ou não volta?", mao: "misturas, separação, solúvel e insolúvel, mudanças de estado e transformações",
  desc: { 2: "a bancada em 3D", 3: "4 jogos relâmpago", 4: "volta ou não volta?", 5: "cozinha, salina, garagem e rio", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Volta ou não volta?", curto: "Volta?", icone: "🔄" },
  capa: [
    { itens: [{ e: "🥤", rot: "homogênea" }, { e: "🫙", rot: "heterogênea" }], marcados: [], legenda: "Misturas: uma coisa só ou partes que aparecem." },
    { itens: [{ e: "☕", rot: "filtrar" }, { e: "🧲", rot: "ímã" }, { e: "🧂", rot: "evaporar" }], marcados: [1], legenda: "Cada mistura tem seu jeito de separar." },
    { itens: [{ e: "🧊", rot: "sólido" }, { e: "💧", rot: "líquido" }, { e: "♨️", rot: "gasoso" }], marcados: [], legenda: "O calor e o frio mudam o estado." },
    { itens: [{ e: "🍫", rot: "volta" }, { e: "🎂", rot: "não volta" }], marcados: [1], legenda: "Reversível ou irreversível?" },
  ],
  oficina: { titulo: "Oficina: a bancada do cientista", sub: "Misture, separe, aqueça e descubra o que volta e o que não volta. A cena 3D acende a cada resposta.", missoes: MISSOES, aoVivo: "Bancada em 3D · ao vivo" },
  jogos: [
    { id: "mistura", titulo: "Que mistura é?", sub: "Homogênea ou heterogênea.", icone: "🥤", hab: "mistura", banco: [
      ["🧃", "Suco em pó bem mexido na água é…", "homogênea", ["heterogênea"], "Parece uma coisa só."],
      ["🥗", "Salada de frutas é…", "heterogênea", ["homogênea"], "Dá para ver cada fruta."],
      ["🫒", "Água com óleo é…", "heterogênea", ["homogênea"], "O óleo fica por cima: duas partes."],
      ["🧂", "Água com sal dissolvido é…", "homogênea", ["heterogênea"], "O sal dissolveu: parece uma coisa só."],
    ] },
    { id: "separar", titulo: "Como separar?", sub: "O jeito certo para cada uma.", icone: "🧲", hab: "separar", banco: [
      ["🫘", "Pedrinhas no feijão:", "catação", ["evaporação", "filtração"], "Catamos com a mão."],
      ["🏖️", "Areia grossa e fina:", "peneira", ["ímã", "evaporação"], "A peneira separa pelo tamanho."],
      ["🧂", "Sal da água do mar:", "evaporação", ["peneira", "catação"], "A água evapora e o sal fica."],
      ["🟤", "Água com terra parada no balde: a terra desce. Isso é…", "decantação", ["ímã", "catação"], "A parte mais pesada vai para o fundo."],
      ["📎", "Clipes misturados com areia:", "ímã", ["filtração", "evaporação"], "O ímã puxa o ferro."],
    ] },
    { id: "estado", titulo: "Calor e frio", sub: "Sólido, líquido e gasoso.", icone: "🌡️", hab: "estado", banco: [
      ["🧊", "Gelo derretendo é passar de…", "sólido para líquido", ["líquido para sólido", "gasoso para sólido"], "Derreter: sólido → líquido."],
      ["♨️", "A água da panela some fervendo porque…", "vira vapor", ["desaparece de verdade", "vira gelo"], "A água evapora: líquido → gasoso."],
      ["🥶", "Água no congelador vira…", "gelo", ["vapor", "sal"], "Congelar: líquido → sólido."],
      ["🪟", "O espelho embaça no banho porque o vapor…", "esfria e vira gotinhas", ["vira gelo", "vira sabão"], "Condensação: gasoso → líquido."],
    ] },
    { id: "volta", titulo: "Volta ou não volta?", sub: "Reversível ou irreversível.", icone: "🔄", hab: "volta", banco: [
      ["🕯️", "Vela derretida que endurece de novo:", "reversível", ["irreversível"], "Voltou a ser sólida."],
      ["🔥", "Papel queimado:", "irreversível", ["reversível"], "Virou cinza e fumaça: não volta."],
      ["🔩", "Prego enferrujado:", "irreversível", ["reversível"], "A ferrugem é um material novo."],
      ["🍿", "Milho que virou pipoca:", "irreversível", ["reversível"], "A pipoca não volta a ser grão."],
      ["💧", "Água que congelou:", "reversível", ["irreversível"], "O gelo derrete e volta a ser água."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: volta ou não volta?", sub: "Ouça o pedido e toque nos itens certos na bancada 3D.", icone: "🔄", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Bancada em 3D · toque nos itens" },
  mundo: { titulo: "No mundo: cozinha, salina, garagem e rio", sub: "Misturas e transformações acontecem o tempo todo. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Com um adulto, faça um filtro de garrafa: corte uma garrafa PET, coloque algodão, areia fina e pedrinhas em camadas e passe água barrenta. Compare a água antes e depois. Atenção: essa água não fica boa para beber.",
    situs: [
      { id: "cozinha", e: "☕", titulo: "Na cozinha", lido: "O avô passa o café no coador de pano todo dia de manhã.", texto: <p>pó + água quente → coador</p>, p: "Que separação é essa?", op: ["filtração", "evaporação", "ímã"], certa: "filtração", explica: "O pano segura o pó e deixa o café passar." },
      { id: "salina", e: "🧂", titulo: "Na salina", lido: "Nas salinas do Nordeste, a água do mar fica em tanques rasos debaixo do sol.", texto: <p>água do mar + sol forte</p>, p: "Como se obtém o sal?", op: ["a água evapora e o sal fica", "o sal é pescado", "o vento traz o sal"], certa: "a água evapora e o sal fica", explica: "Evaporação: o sol leva a água embora." },
      { id: "garagem", e: "🚲", titulo: "Na garagem", lido: "A bicicleta ficou na chuva por meses e apareceram manchas alaranjadas.", texto: <p>manchas alaranjadas no ferro</p>, p: "O que aconteceu?", op: ["ferrugem, uma transformação irreversível", "a tinta derreteu", "a bicicleta congelou"], certa: "ferrugem, uma transformação irreversível", explica: "Ferro + água + ar formam ferrugem, um material novo." },
      { id: "rio", e: "🏞️", titulo: "No balde", lido: "Rui encheu um balde com água barrenta do rio e deixou parado. No dia seguinte, a terra estava no fundo.", texto: <p>terra no fundo do balde</p>, p: "Que separação aconteceu?", op: ["decantação", "catação", "evaporação"], certa: "decantação", explica: "A parte mais pesada desceu: decantação." },
    ] },
  desafio: { chefe: "o Misturador Maluco", emoji: "🌀", sub: "Ele misturou tudo no laboratório! Separe e explique cada transformação.", questoes: [
    { cena: "🫒💧", texto: "Água com óleo é uma mistura…", op: ["heterogênea", "homogênea", "que dissolve"], certa: 0, hab: "mistura", passos: ["O óleo não se mistura com a água.", "Ele fica por cima.", "Dá para ver duas partes: heterogênea!"] },
    { cena: "📎🏖️", texto: "Como separar clipes de ferro da areia?", op: ["com um ímã", "com evaporação", "com filtração"], certa: 0, hab: "separar", passos: ["Os clipes são de ferro.", "O ímã puxa o ferro.", "Com um ímã!"] },
    { cena: "🧊", texto: "Gelo derretendo passa de…", op: ["sólido para líquido", "líquido para gasoso", "gasoso para sólido"], certa: 0, hab: "estado", passos: ["O gelo é sólido.", "Com calor, ele derrete.", "Vira líquido!"] },
    { cena: "🎂", texto: "Assar um bolo é uma transformação…", op: ["irreversível", "reversível", "que não muda nada"], certa: 0, hab: "volta", passos: ["A massa vira bolo.", "O bolo não volta a ser massa.", "Irreversível!"] },
    { cena: "🧂", texto: "Sal na água: o sal…", op: ["dissolve e dá para recuperar evaporando", "some para sempre", "vira areia"], certa: 0, hab: "separar", passos: ["O sal dissolve.", "Não some: está na água.", "Evaporando a água, o sal volta!"] },
  ] },
  resumo: {
    itens: [
      { t: "Misturas", f: "homogênea ou heterogênea", ex: "Água com açúcar parece uma só; água com areia mostra as partes." },
      { t: "Separar", f: "o jeito certo para cada uma", ex: "Catação, peneira, filtração, decantação, evaporação, ímã." },
      { t: "Solúvel e insolúvel", f: "dissolve ou não", ex: "Sal dissolve; areia e óleo não." },
      { t: "Estados físicos", f: "sólido, líquido, gasoso", ex: "Gelo, água e vapor." },
      { t: "Reversível", f: "volta ao que era", ex: "Derreter e congelar." },
      { t: "Irreversível", f: "forma um material novo", ex: "Assar, queimar, enferrujar, apodrecer." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Sal dissolvido não some: ele continua na água, só não dá para ver." },
      { cor: "#f4a6c0", d: "Derreter não é o mesmo que dissolver: o gelo derrete; o açúcar dissolve." },
      { cor: "#a9d3f5", d: "Água filtrada no filtro de garrafa fica mais clara, mas não fica boa para beber." },
    ],
    habs: { mistura: "Tipos de mistura", separar: "Separar misturas", estado: "Calor e frio", volta: "Volta ou não volta", estacao: "Volta ou não volta (cena)", mundo: "Transformações no mundo", lab: "Oficina" },
    links: [["/apostilas/mistura-e-transforma", "📘 Apostila Mistura e Transforma, com o treino diário"], ["/trilhas/ciencias/4-ano#tema-3", "🗺️ A fase 3 na trilha de Ciências do 4º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function MisturaViva() { return <VivaAlfa d={DADOS} />; }
