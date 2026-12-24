"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const ECONOMIZA: ItemVitrine[] = [{ e: "🚿", rot: "banho curto" }, { e: "🪥", rot: "torneira fechada ao escovar" }, { e: "🪣", rot: "balde em vez de mangueira" }, { e: "🛢️", rot: "cisterna de chuva" }, { e: "🔧", rot: "consertar vazamento" }];
const DESPERDICA: ItemVitrine[] = [{ e: "🚗", rot: "lavar carro de mangueira" }, { e: "💦", rot: "torneira pingando" }, { e: "🛁", rot: "banho de 30 minutos" }, { e: "🧹", rot: "varrer a calçada com água" }];
const ESTADOS: ItemVitrine[] = [{ e: "🧊", rot: "sólido: gelo" }, { e: "💧", rot: "líquido: água" }, { e: "☁️", rot: "nuvem: gotinhas" }, { e: "♨️", rot: "vapor" }];
const PROTEGE: ItemVitrine[] = [{ e: "🌳", rot: "floresta" }, { e: "🌾", rot: "mata ciliar" }, { e: "♻️", rot: "lixo no lugar certo" }];
const POLUI: ItemVitrine[] = [{ e: "🗑️", rot: "lixo no rio" }, { e: "🛢️", rot: "óleo na pia" }, { e: "🪓", rot: "desmatar margens" }];

const MISSOES: MissaoAlfa[] = [
  { id: "vg-ciclo", hist: "Uma gota de água está no mar, num dia de sol forte. Vamos acompanhar a viagem dela.", dica: "Evapora, condensa, chove e volta.",
    itens: [{ e: "🌊", rot: "mar" }, { e: "♨️", rot: "vapor subindo" }, { e: "☁️", rot: "nuvem" }, { e: "🌧️", rot: "chuva" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "Com o calor do Sol, a gota…", op: ["evapora e vira vapor", "congela", "vira sal"], certa: "evapora e vira vapor", diz: "Evaporação: a água vira vapor." },
      { p: "Lá no alto, o vapor esfria e…", op: ["condensa em gotinhas, formando nuvens", "vira fogo", "some"], certa: "condensa em gotinhas, formando nuvens", diz: "Condensação: as nuvens são gotinhas de água." },
      { p: "Quando as gotinhas ficam pesadas…", op: ["chove", "voltam a ser vapor sempre", "viram pedras"], certa: "chove", diz: "Precipitação: chuva, granizo ou neve." },
      { p: "A água da chuva…", op: ["escoa para rios e mares ou se infiltra no solo", "fica no céu para sempre", "desaparece"], certa: "escoa para rios e mares ou se infiltra no solo", diz: "Escoa ou se infiltra, e o ciclo recomeça." }], fim: "O ciclo da água nunca para." },
  { id: "vg-tigela", hist: "Experimento: água quente numa tigela, coberta com filme plástico e gelo por cima.", dica: "O plástico gelado faz o papel do céu frio.",
    itens: [{ e: "🥣", rot: "água quente" }, { e: "♨️", rot: "vapor" }, { e: "🧊", rot: "gelo no plástico" }, { e: "💧", rot: "gotinhas caindo" }], marca: [[0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "O vapor sobe porque a água…", op: ["está evaporando", "está congelando"], certa: "está evaporando", diz: "Água quente evapora mais rápido." },
      { p: "Embaixo do plástico gelado, aparecem…", op: ["gotinhas", "pedras", "nada"], certa: "gotinhas", diz: "O vapor esfria e condensa." },
      { p: "Quando as gotinhas pesam, elas…", op: ["pingam: é a 'chuva'", "sobem"], certa: "pingam: é a 'chuva'", diz: "Uma chuva em miniatura!" }], fim: "A tigela mostra o ciclo da água em pequeno." },
  { id: "vg-doce", hist: "Imagine toda a água da Terra em 100 garrafas.", dica: "A maior parte é salgada.",
    itens: [{ e: "🌊", rot: "água salgada" }, { e: "🧊", rot: "geleiras" }, { e: "🏞️", rot: "rios e lagos" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "A maior parte da água da Terra é…", op: ["salgada, dos oceanos", "doce, dos rios"], certa: "salgada, dos oceanos", diz: "Quase toda a água é salgada." },
      { p: "Grande parte da água doce está…", op: ["congelada ou debaixo da terra", "toda nos rios"], certa: "congelada ou debaixo da terra", diz: "Geleiras e água subterrânea." },
      { p: "A água doce fácil de usar é…", op: ["pouquinha: precisamos cuidar", "infinita"], certa: "pouquinha: precisamos cuidar", diz: "Por isso economizar e proteger os rios." }], fim: "Água doce é preciosa." },
  { id: "vg-floresta", hist: "Duas encostas de um rio: uma com mata ciliar, outra desmatada.", dica: "As plantas soltam vapor de água e seguram o solo.",
    itens: [{ e: "🌳", rot: "mata ciliar" }, { e: "🏞️", rot: "rio" }, { e: "🟫", rot: "margem desmatada" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "As árvores soltam água pelas folhas, que…", op: ["ajuda a formar nuvens e chuva", "seca o ar"], certa: "ajuda a formar nuvens e chuva", diz: "A transpiração das plantas ajuda o ciclo da água." },
      { p: "A mata ciliar protege o rio porque…", op: ["segura o solo das margens", "bebe toda a água"], certa: "segura o solo das margens", diz: "Sem ela, a terra cai no rio." },
      { p: "Na margem desmatada, a terra pode…", op: ["entupir o rio (assoreamento)", "virar floresta sozinha"], certa: "entupir o rio (assoreamento)", diz: "Terra no rio deixa ele raso: assoreamento." }], fim: "Florestas ajudam a chover e protegem os rios." },
];

const RODADAS = [
  () => montarRodada("Toque nas atitudes que economizam água.", ECONOMIZA, DESPERDICA, 3, 3, "Banho curto, torneira fechada e cisterna economizam."),
  () => montarRodada("Toque nos desperdícios de água.", DESPERDICA, ECONOMIZA, 3, 3, "Mangueira, torneira pingando e banho longo desperdiçam."),
  () => montarRodada("Toque no que protege os rios.", PROTEGE, POLUI, 2, 3, "Florestas, mata ciliar e lixo no lugar certo."),
  () => montarRodada("Toque nas formas em que a água aparece no ciclo.", ESTADOS, POLUI, 3, 2, "Gelo, água líquida, vapor e nuvens."),
];

export const DADOS: DadosAlfa = {
  slug: "viagem-da-gota", titulo: "Viagem da Gota", kick: "Ciências · 5º ano · Fase 2", materia: "cie", serie: "5º ano",
  formula: "evapora → condensa → chove → escoa", mao: "ciclo da água, florestas, rios e uso consciente", chao: "grama",
  desc: { 2: "a viagem da gota em 3D", 3: "4 jogos relâmpago", 4: "guardiões da água", 5: "cisterna, banho, rio e torneira", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Guardiões da água", curto: "Guardiões", icone: "💧" },
  capa: [
    { itens: [{ e: "🌊", rot: "mar" }, { e: "☁️", rot: "nuvem" }, { e: "🌧️", rot: "chuva" }], marcados: [1], legenda: "Evapora, condensa e chove." },
    { itens: [{ e: "🧊", rot: "sólido" }, { e: "💧", rot: "líquido" }, { e: "♨️", rot: "gasoso" }], marcados: [], legenda: "Os estados da água." },
    { itens: [{ e: "🌳", rot: "floresta" }, { e: "🏞️", rot: "rio" }], marcados: [0], legenda: "Florestas protegem os rios." },
    { itens: [{ e: "🚿", rot: "banho curto" }, { e: "🛢️", rot: "cisterna" }], marcados: [], legenda: "Usar a água com consciência." },
  ],
  oficina: { titulo: "Oficina: a viagem da gota", sub: "Acompanhe a gota pelo céu, pela terra e pelos rios. A cena 3D acende a cada resposta.", missoes: MISSOES, aoVivo: "Ciclo em 3D · ao vivo" },
  jogos: [
    { id: "estados", titulo: "Estados da água", sub: "Sólido, líquido, gasoso.", icone: "🧊", hab: "estados", banco: [
      ["🧊", "Gelo é água no estado…", "sólido", ["gasoso", "líquido"], "Sólido."],
      ["♨️", "Água virando vapor é…", "evaporação", ["condensação", "solidificação"], "Líquido → gasoso."],
      ["🪟", "Gotinhas no copo gelado vêm da…", "condensação do vapor do ar", ["água vazando do copo", "chuva"], "O vapor do ar esfria no copo."],
      ["☁️", "As nuvens são feitas de…", "gotinhas de água", ["algodão", "fumaça"], "Gotinhas e cristais de gelo."],
    ] },
    { id: "ciclo", titulo: "O ciclo", sub: "A ordem da viagem.", icone: "🔁", hab: "ciclo", banco: [
      ["🌧️", "Chuva, granizo e neve são…", "precipitação", ["evaporação", "infiltração"], "A água cai das nuvens."],
      ["🟫", "Água da chuva entrando no solo é…", "infiltração", ["condensação", "evaporação"], "Ela abastece a água subterrânea."],
      ["☀️", "O que dá energia para o ciclo da água?", "o Sol", ["a Lua", "o vento só"], "O calor do Sol evapora a água."],
      ["🔁", "Depois da condensação vem a…", "precipitação", ["evaporação de novo"], "Evapora, condensa, chove."],
    ] },
    { id: "planeta", titulo: "Água no planeta", sub: "Doce ou salgada.", icone: "🌍", hab: "planeta", banco: [
      ["🌊", "A maior parte da água da Terra é…", "salgada", ["doce"], "Oceanos."],
      ["🧊", "Muita água doce está…", "congelada nas geleiras", ["nas nuvens só", "nos copos"], "Geleiras."],
      ["🌳", "A mata ciliar fica…", "nas margens dos rios", ["no meio do oceano", "no deserto"], "Protege as margens."],
      ["🏭", "Água da torneira passa antes por…", "uma estação de tratamento", ["nenhum cuidado", "uma panela"], "Ela é tratada para ficar própria para beber."],
    ] },
    { id: "uso", titulo: "Uso consciente", sub: "Cada gota conta.", icone: "🚿", hab: "uso", banco: [
      ["🪥", "Ao escovar os dentes…", "fecho a torneira", ["deixo aberta"], "Economiza muita água."],
      ["🛢️", "A cisterna guarda…", "água da chuva", ["lixo", "areia"], "Muito usada no semiárido."],
      ["💦", "Torneira pingando…", "desperdiça água e deve ser consertada", ["não gasta nada"], "Pinga, pinga… e enche baldes."],
      ["🛢️", "Óleo de cozinha usado…", "vai num recipiente fechado para reciclagem", ["vai na pia", "vai no vaso sanitário"], "Na pia, polui a água."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: guardiões da água", sub: "Ouça o pedido e toque nos certos na cena 3D.", icone: "💧", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Quintal em 3D · toque nos itens", chao: "grama" },
  mundo: { titulo: "No mundo: cisterna, banho, rio e torneira", sub: "A água está em toda a nossa vida. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Faça um pluviômetro com um adulto: corte uma garrafa PET, coloque pedrinhas no fundo, marque uma régua na lateral e deixe no quintal. Anote quanto choveu a cada dia.",
    situs: [
      { id: "cisterna", e: "🛢️", titulo: "A cisterna", lido: "No sertão, a escola de Maya tem uma cisterna que guarda a água da chuva do telhado.", texto: <p>Cisterna da escola</p>, p: "Para que serve a cisterna?", op: ["guardar água para os meses secos", "fazer chover", "esquentar a água"], certa: "guardar água para os meses secos", explica: "No semiárido, guardar água da chuva é essencial." },
      { id: "banho", e: "🚿", titulo: "O banho", lido: "Caio reduziu o banho de 15 para 5 minutos.", texto: <p>15 min → 5 min</p>, p: "O que aconteceu?", op: ["ele economizou água", "gastou mais", "nada mudou"], certa: "ele economizou água", explica: "Menos tempo de chuveiro, menos água gasta." },
      { id: "rio", e: "🏞️", titulo: "O rio", lido: "As margens do rio foram desmatadas e o rio ficou raso e barrento.", texto: <p>Rio raso e barrento</p>, p: "O que ajudaria o rio?", op: ["replantar a mata ciliar", "jogar mais terra", "tirar as plantas que restam"], certa: "replantar a mata ciliar", explica: "A mata ciliar segura o solo e protege o rio." },
      { id: "copo", e: "🥤", titulo: "O copo gelado", lido: "Num dia quente, o copo de suco gelado ficou molhado por fora.", texto: <p>Copo molhado por fora</p>, p: "De onde veio essa água?", op: ["do vapor do ar que condensou", "o copo vazou", "do suco atravessando o vidro"], certa: "do vapor do ar que condensou", explica: "Condensação: o mesmo que forma as nuvens." },
    ] },
  desafio: { chefe: "a Seca", emoji: "🏜️", sub: "Ela quer secar todos os rios! Mostre que você conhece a viagem da água e sabe cuidar dela.", questoes: [
    { cena: "♨️", texto: "A água do mar vira vapor pela…", op: ["evaporação", "condensação", "precipitação"], certa: 0, hab: "estados", passos: ["O Sol aquece o mar.", "A água vira vapor.", "Evaporação!"] },
    { cena: "☁️", texto: "As nuvens se formam pela…", op: ["condensação", "evaporação", "infiltração"], certa: 0, hab: "ciclo", passos: ["O vapor sobe.", "Lá em cima esfria.", "Vira gotinhas: condensação!"] },
    { cena: "🌍", texto: "A maior parte da água da Terra é…", op: ["salgada", "doce", "congelada"], certa: 0, hab: "planeta", passos: ["Os oceanos cobrem a maior parte.", "Eles são salgados.", "Salgada!"] },
    { cena: "🌳", texto: "Por que proteger a mata ciliar?", op: ["ela segura o solo e protege o rio", "ela seca o rio", "não tem importância"], certa: 0, hab: "planeta", passos: ["Fica na margem do rio.", "As raízes seguram a terra.", "O rio fica protegido!"] },
    { cena: "🪥", texto: "Qual atitude economiza água?", op: ["fechar a torneira ao escovar", "lavar a calçada de mangueira", "banho longo"], certa: 0, hab: "uso", passos: ["A água doce é pouca.", "Cada gota conta.", "Fechar a torneira!"] },
  ] },
  resumo: {
    itens: [
      { t: "Evaporação", f: "líquido → vapor", ex: "O Sol aquece mares, rios e lagos." },
      { t: "Condensação", f: "vapor → gotinhas", ex: "Formam as nuvens." },
      { t: "Precipitação", f: "a água cai", ex: "Chuva, granizo, neve." },
      { t: "Escoamento e infiltração", f: "a água volta", ex: "Para rios, mares e o subsolo." },
      { t: "Florestas", f: "ajudam a chover", ex: "A mata ciliar protege os rios." },
      { t: "Uso consciente", f: "água doce é pouca", ex: "Banho curto, cisterna, consertar vazamentos." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Nuvem não é vapor: é feita de gotinhas e cristais de gelo." },
      { cor: "#f4a6c0", d: "A água não acaba no planeta, mas a água doce limpa e fácil de usar é pouca." },
      { cor: "#a9d3f5", d: "O copo gelado não 'sua': a água vem do vapor do ar." },
    ],
    habs: { estados: "Estados da água", ciclo: "O ciclo", planeta: "Água no planeta", uso: "Uso consciente", estacao: "Guardiões da água", mundo: "Água no mundo", lab: "Oficina" },
    links: [["/apostilas/viagem-da-gota", "📘 Apostila Viagem da Gota, com o treino diário"], ["/trilhas/ciencias/5-ano#tema-2", "🗺️ A fase 2 na trilha de Ciências do 5º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function GotaViva() { return <VivaAlfa d={DADOS} />; }
