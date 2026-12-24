"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const CONDUZ: ItemVitrine[] = [{ e: "📎", rot: "clipe de metal" }, { e: "🔑", rot: "chave" }, { e: "🪙", rot: "moeda" }, { e: "🥄", rot: "colher de metal" }, { e: "🧷", rot: "alfinete" }];
const ISOLA: ItemVitrine[] = [{ e: "🪵", rot: "madeira" }, { e: "🧽", rot: "borracha" }, { e: "📄", rot: "papel" }, { e: "🧶", rot: "lã" }, { e: "🥤", rot: "copo de plástico" }];
const PERIGO: ItemVitrine[] = [{ e: "🔌", rot: "dedo na tomada" }, { e: "🪁", rot: "pipa perto de fios" }, { e: "💧", rot: "aparelho ligado molhado" }, { e: "⚡", rot: "fio desencapado" }];
const SEGURO: ItemVitrine[] = [{ e: "🔋", rot: "pilha AA" }, { e: "💡", rot: "lâmpada de lanterna" }, { e: "📚", rot: "livro" }, { e: "🧸", rot: "ursinho" }];
const IMA: ItemVitrine[] = [{ e: "📎", rot: "clipe de aço" }, { e: "🔩", rot: "prego de ferro" }, { e: "🧷", rot: "alfinete" }];
const NAO_IMA: ItemVitrine[] = [{ e: "🪵", rot: "madeira" }, { e: "🥤", rot: "plástico" }, { e: "📄", rot: "papel" }, { e: "🥫", rot: "lata de alumínio" }];

const MISSOES: MissaoAlfa[] = [
  { id: "la-energia", hist: "Energia é o que faz as coisas acontecerem. E ela se transforma.", dica: "Pense no que entra e no que sai.",
    itens: [{ e: "🔋", rot: "pilha" }, { e: "🔦", rot: "lanterna" }, { e: "💡", rot: "luz" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "A pilha guarda energia…", op: ["química", "dos ventos"], certa: "química", diz: "A pilha guarda energia química." },
      { p: "Ligando a lanterna, ela vira energia…", op: ["elétrica, que corre nos fios", "sonora só"], certa: "elétrica, que corre nos fios", diz: "Vira energia elétrica." },
      { p: "Na lâmpada, a energia vira…", op: ["luz e um pouco de calor", "água"], certa: "luz e um pouco de calor", diz: "Luz e calor: a energia se transforma." }], fim: "A energia não some: ela se transforma." },
  { id: "la-circuito", hist: "Vamos montar um circuito: duas pilhas AA num suporte, dois fios e uma lampadinha.", dica: "O caminho precisa ser fechado, sem interrupção.",
    itens: [{ e: "🔋", rot: "pilhas" }, { e: "〰️", rot: "fios" }, { e: "💡", rot: "lâmpada" }, { e: "🔘", rot: "interruptor" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "Quem dá a energia ao circuito?", op: ["as pilhas", "a lâmpada", "o fio"], certa: "as pilhas", diz: "As pilhas são a fonte." },
      { p: "Os fios servem para…", op: ["levar a corrente elétrica", "enfeitar", "segurar a pilha"], certa: "levar a corrente elétrica", diz: "Fios de metal conduzem a corrente." },
      { p: "A lâmpada só acende se o circuito estiver…", op: ["fechado", "aberto"], certa: "fechado", diz: "Circuito fechado: a corrente passa." },
      { p: "O interruptor serve para…", op: ["abrir e fechar o circuito", "aumentar a pilha"], certa: "abrir e fechar o circuito", diz: "Desligado = circuito aberto." }], fim: "Fonte + fios + lâmpada + caminho fechado = luz!" },
  { id: "la-conduz", hist: "Colocamos objetos no meio do circuito, no lugar de um pedaço de fio, para ver se a lâmpada acende.", dica: "Metais conduzem; plástico, borracha e madeira isolam.",
    itens: [{ e: "📎", rot: "clipe" }, { e: "🧽", rot: "borracha" }, { e: "🔌", rot: "fio com capa" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "Com o clipe de metal, a lâmpada…", op: ["acende: metal é condutor", "não acende"], certa: "acende: metal é condutor", diz: "O metal conduz eletricidade." },
      { p: "Com a borracha, a lâmpada…", op: ["não acende: borracha é isolante", "acende"], certa: "não acende: borracha é isolante", diz: "Borracha é isolante." },
      { p: "Por que o fio tem capa de plástico?", op: ["para isolar e proteger", "para ficar bonito", "para conduzir mais"], certa: "para isolar e proteger", diz: "O plástico isola e evita choques." }], fim: "Condutores deixam a corrente passar; isolantes não." },
  { id: "la-calor", hist: "Experimento: uma colher de metal e uma de madeira numa caneca de água quente. Depois de um minuto, encostamos de leve no cabo.", dica: "Metais conduzem bem o calor.",
    itens: [{ e: "🥄", rot: "colher de metal" }, { e: "🥢", rot: "colher de pau" }, { e: "☕", rot: "água quente" }], marca: [[2], [0, 2], [0, 1, 2]],
    passos: [{ p: "O cabo da colher de metal ficou…", op: ["quente", "gelado"], certa: "quente", diz: "O metal conduziu o calor." },
      { p: "O cabo da colher de pau ficou…", op: ["quase frio", "muito quente"], certa: "quase frio", diz: "A madeira é isolante térmico." },
      { p: "Por isso cabos de panela costumam ser de…", op: ["plástico ou madeira", "metal puro"], certa: "plástico ou madeira", diz: "Para não queimar a mão." }], fim: "Condutores e isolantes de calor, no dia a dia." },
];

const RODADAS = [
  () => montarRodada("Toque nos objetos que conduzem eletricidade.", CONDUZ, ISOLA, 3, 3, "Metais conduzem: clipe, chave, moeda, colher de metal."),
  () => montarRodada("Toque nos isolantes.", ISOLA, CONDUZ, 3, 3, "Madeira, borracha, papel, lã e plástico isolam."),
  () => montarRodada("Toque nas situações perigosas com eletricidade.", PERIGO, SEGURO, 3, 3, "Tomada, fios, água e pipa perto da rede são perigosos."),
  () => montarRodada("Toque no que o ímã atrai.", IMA, NAO_IMA, 2, 3, "O ímã atrai ferro e aço. Alumínio não!"),
];

export const DADOS: DadosAlfa = {
  slug: "liga-acende", titulo: "Liga, Acende!", kick: "Ciências · 5º ano · Fase 4", materia: "cie", serie: "5º ano",
  formula: "🔋 + fio + 💡 + caminho fechado = luz", mao: "energia, materiais, condutores e isolantes, circuito simples e segurança",
  desc: { 2: "monte o circuito em 3D", 3: "4 jogos relâmpago", 4: "conduz ou isola?", 5: "casa, cozinha, rua e quarto", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Conduz ou isola?", curto: "Conduz?", icone: "⚡" },
  capa: [
    { itens: [{ e: "🔋", rot: "pilhas" }, { e: "〰️", rot: "fios" }, { e: "💡", rot: "acende!" }], marcados: [2], legenda: "O circuito fechado acende a lâmpada." },
    { itens: [{ e: "📎", rot: "conduz" }, { e: "🧽", rot: "isola" }], marcados: [0], legenda: "Metais conduzem; borracha isola." },
    { itens: [{ e: "🥄", rot: "metal esquenta" }, { e: "🥢", rot: "madeira não" }], marcados: [], legenda: "Condutores de calor." },
    { itens: [{ e: "🔌", rot: "tomada" }, { e: "⚠️", rot: "cuidado" }], marcados: [1], legenda: "Eletricidade exige cuidado." },
  ],
  oficina: { titulo: "Oficina: a bancada elétrica", sub: "Monte o circuito, teste materiais e veja a energia se transformar. A cena 3D acende a cada resposta.", missoes: MISSOES, aoVivo: "Bancada em 3D · ao vivo" },
  jogos: [
    { id: "energia", titulo: "Energia", sub: "Ela se transforma.", icone: "⚡", hab: "energia", banco: [
      ["🔋", "A pilha guarda energia…", "química", ["solar", "sonora"], "Energia química."],
      ["💡", "A lâmpada transforma energia elétrica em…", "luz e calor", ["água", "comida"], "Luz e calor."],
      ["☀️", "A placa solar transforma luz do Sol em…", "energia elétrica", ["chuva", "som"], "Energia elétrica."],
      ["🌬️", "Usinas eólicas usam a energia…", "do vento", ["do petróleo", "da Lua"], "Muitas no Nordeste."],
    ] },
    { id: "circuito", titulo: "O circuito", sub: "Caminho fechado.", icone: "💡", hab: "circuito", banco: [
      ["🔌", "Se um fio se solta, a lâmpada…", "apaga", ["acende mais", "nada muda"], "O circuito abriu."],
      ["🔘", "O interruptor desligado deixa o circuito…", "aberto", ["fechado"], "Aberto: não passa corrente."],
      ["🔋", "No circuito, a fonte de energia é…", "a pilha", ["a lâmpada", "o fio"], "A pilha."],
      ["〰️", "Os fios de um circuito são feitos de…", "metal, com capa de plástico", ["papel", "madeira"], "Metal conduz; plástico protege."],
    ] },
    { id: "material", titulo: "Materiais", sub: "Condutor, isolante, ímã.", icone: "🧲", hab: "material", banco: [
      ["🪙", "Moeda de metal é…", "condutora", ["isolante"], "Metal conduz."],
      ["🪵", "Madeira seca é…", "isolante", ["condutora"], "Isola."],
      ["🧲", "O ímã atrai…", "objetos de ferro e aço", ["plástico", "madeira"], "Ferro e aço."],
      ["🍳", "Cabo de panela de plástico ou madeira serve para…", "não queimar a mão", ["esquentar mais", "conduzir eletricidade"], "Isolante térmico."],
      ["🛟", "A boia flutua porque é…", "menos densa que a água", ["mais pesada que a água", "de ferro"], "Densidade."],
    ] },
    { id: "seguro", titulo: "Segurança", sub: "Eletricidade com cuidado.", icone: "⚠️", hab: "seguro", banco: [
      ["🔌", "Colocar objetos na tomada é…", "muito perigoso", ["divertido", "seguro"], "Pode dar choque grave."],
      ["🪁", "Soltar pipa perto da rede elétrica…", "é perigoso", ["é seguro"], "Fios de alta tensão matam."],
      ["💧", "Mexer em aparelho ligado com mão molhada…", "é perigoso", ["não tem problema"], "A água facilita o choque."],
      ["🔋", "Pilhas AA no experimento são…", "seguras para usar com um adulto", ["perigosas como a tomada"], "Baixa tensão; tomada nunca."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: conduz ou isola?", sub: "Ouça o pedido e toque nos certos na cena 3D.", icone: "⚡", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Bancada em 3D · toque nos itens" },
  mundo: { titulo: "No mundo: casa, cozinha, rua e quarto", sub: "A eletricidade está em toda parte. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Com um adulto e apenas pilhas AA (nunca a tomada!), monte um circuito com duas pilhas, fios e uma lampadinha de lanterna. Teste quais objetos da casa acendem a lâmpada quando colocados no caminho.",
    situs: [
      { id: "lanterna", e: "🔦", titulo: "A lanterna", lido: "No acampamento, a lanterna de Lara não acendeu. Ela abriu e viu uma pilha virada ao contrário.", texto: <p>Pilha virada</p>, p: "Como resolver?", op: ["colocar a pilha na posição certa", "bater na lanterna", "molhar a pilha"], certa: "colocar a pilha na posição certa", explica: "A pilha tem polos + e −; na posição errada, o circuito não funciona." },
      { id: "cozinha", e: "🍳", titulo: "Na cozinha", lido: "O avô mexe a panela quente com colher de pau.", texto: <p>Colher de pau na panela</p>, p: "Por quê?", op: ["madeira não esquenta tanto o cabo", "madeira conduz mais calor", "é mais pesada"], certa: "madeira não esquenta tanto o cabo", explica: "A madeira é isolante térmico." },
      { id: "rua", e: "⚡", titulo: "Na rua", lido: "Um fio da rede elétrica caiu na calçada depois da chuva.", texto: <p>Fio caído na calçada</p>, p: "O que fazer?", op: ["ficar longe e avisar um adulto e a companhia de energia", "pegar o fio com a mão", "pular por cima"], certa: "ficar longe e avisar um adulto e a companhia de energia", explica: "Fio caído pode estar energizado." },
      { id: "quarto", e: "💡", titulo: "No quarto", lido: "Téo sempre sai do quarto e deixa a luz e o ventilador ligados.", texto: <p>Luz e ventilador ligados</p>, p: "O que ele pode fazer?", op: ["desligar ao sair para economizar energia", "ligar mais aparelhos", "nada"], certa: "desligar ao sair para economizar energia", explica: "Economizar energia ajuda o bolso e o ambiente." },
    ] },
  desafio: { chefe: "o Curto-Circuito", emoji: "⚡", sub: "Ele desligou todas as luzes! Monte os circuitos e use a eletricidade com segurança.", questoes: [
    { cena: "🔋", texto: "Na pilha, a energia está guardada na forma…", op: ["química", "sonora", "luminosa"], certa: 0, hab: "energia", passos: ["A pilha tem substâncias dentro.", "Elas reagem e geram eletricidade.", "Energia química!"] },
    { cena: "💡", texto: "Para a lâmpada acender, o circuito deve estar…", op: ["fechado", "aberto", "molhado"], certa: 0, hab: "circuito", passos: ["A corrente precisa de um caminho.", "Sem interrupção.", "Fechado!"] },
    { cena: "📎", texto: "Qual destes conduz eletricidade?", op: ["clipe de metal", "borracha", "papel"], certa: 0, hab: "material", passos: ["Metais conduzem.", "Borracha e papel isolam.", "Clipe de metal!"] },
    { cena: "🧲", texto: "O ímã atrai…", op: ["um prego de ferro", "um lápis de madeira", "um copo de plástico"], certa: 0, hab: "material", passos: ["Ímãs atraem ferro e aço.", "Madeira e plástico não.", "Prego de ferro!"] },
    { cena: "🔌", texto: "Qual atitude é segura?", op: ["usar só pilhas no experimento, com um adulto", "mexer na tomada", "soltar pipa perto dos fios"], certa: 0, hab: "seguro", passos: ["A tomada tem tensão alta.", "Pilha AA é baixa tensão.", "Só pilhas, com um adulto!"] },
  ] },
  resumo: {
    itens: [
      { t: "Energia", f: "faz as coisas acontecerem", ex: "Ela se transforma: química → elétrica → luz." },
      { t: "Circuito simples", f: "fonte + fios + lâmpada", ex: "Só funciona fechado." },
      { t: "Condutores", f: "deixam a corrente passar", ex: "Metais: cobre, ferro, alumínio." },
      { t: "Isolantes", f: "não deixam passar", ex: "Plástico, borracha, madeira seca." },
      { t: "Propriedades", f: "dureza, flutuação, magnetismo", ex: "O ímã atrai ferro e aço." },
      { t: "Segurança e economia", f: "nunca na tomada", ex: "Desligue o que não está usando." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Nem todo metal é atraído pelo ímã: o alumínio da lata não é." },
      { cor: "#f4a6c0", d: "A capa de plástico do fio isola; o metal dentro é que conduz." },
      { cor: "#a9d3f5", d: "O experimento é com pilhas AA: nunca use a tomada." },
    ],
    habs: { energia: "Energia", circuito: "O circuito", material: "Materiais", seguro: "Segurança", estacao: "Conduz ou isola", mundo: "Eletricidade no mundo", lab: "Oficina" },
    links: [["/apostilas/liga-acende", "📘 Apostila Liga, Acende!, com o treino diário"], ["/trilhas/ciencias/5-ano#tema-4", "🗺️ A fase 4 na trilha de Ciências do 5º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function CircuitoViva() { return <VivaAlfa d={DADOS} />; }
