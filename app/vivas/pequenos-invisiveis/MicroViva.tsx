"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const AMIGOS: ItemVitrine[] = [{ e: "🍞", rot: "pão" }, { e: "🥛", rot: "iogurte" }, { e: "🧀", rot: "queijo" }, { e: "🌱", rot: "adubo da composteira" }, { e: "💊", rot: "remédio de fungo" }];
const RISCOS: ItemVitrine[] = [{ e: "🤧", rot: "gripe" }, { e: "🍞", rot: "pão mofado" }, { e: "🦷", rot: "cárie" }, { e: "🤢", rot: "comida estragada" }, { e: "🚱", rot: "água suja" }];
const PROTEGE: ItemVitrine[] = [{ e: "🧼", rot: "lavar as mãos" }, { e: "💉", rot: "vacina" }, { e: "🪥", rot: "escovar os dentes" }, { e: "🫗", rot: "água filtrada" }, { e: "🧊", rot: "geladeira" }];
const NAO: ItemVitrine[] = [{ e: "🎮", rot: "videogame" }, { e: "👟", rot: "tênis" }, { e: "🎈", rot: "balão" }, { e: "📺", rot: "televisão" }];

const MISSOES: MissaoAlfa[] = [
  { id: "mi-ver", hist: "Na ponta do dedo de Caio vivem milhares de seres vivos. Ele não vê nenhum!", dica: "Para ver o que é pequeno demais, usamos um instrumento especial.",
    itens: [{ e: "👆", rot: "dedo" }, { e: "🔬", rot: "microscópio" }, { e: "🦠", rot: "bactérias" }], marca: [[1], [1, 2], [0, 1, 2]],
    passos: [{ p: "Como dá para ver os microrganismos?", op: ["com o microscópio", "com os olhos", "com óculos de sol"], certa: "com o microscópio", diz: "O microscópio aumenta muitas vezes o que vemos." },
      { p: "Que seres aparecem no microscópio?", op: ["bactérias e fungos microscópicos", "formigas", "peixinhos"], certa: "bactérias e fungos microscópicos", diz: "Bactérias e alguns fungos só aparecem no microscópio." },
      { p: "Onde vivem os microrganismos?", op: ["em quase todo lugar", "só no lixo", "só no hospital"], certa: "em quase todo lugar", diz: "No ar, na água, no solo, na pele e até dentro da barriga." }], fim: "Microrganismos são seres vivos tão pequenos que só aparecem no microscópio." },
  { id: "mi-bexiga", hist: "Experimento: água morna, açúcar e fermento de pão numa garrafa, com uma bexiga na boca.", dica: "O fermento tem fungos vivos que comem açúcar.",
    itens: [{ e: "🍶", rot: "garrafa" }, { e: "🍬", rot: "açúcar" }, { e: "🧫", rot: "fermento" }, { e: "🎈", rot: "bexiga enchendo" }], marca: [[2], [1, 2], [0, 1, 2, 3]],
    passos: [{ p: "O fermento de pão tem…", op: ["fungos vivos", "pedrinhas", "farinha só"], certa: "fungos vivos", diz: "O fermento biológico é feito de fungos microscópicos (leveduras)." },
      { p: "O que eles comem?", op: ["o açúcar", "a garrafa", "a bexiga"], certa: "o açúcar", diz: "Eles se alimentam do açúcar." },
      { p: "Por que a bexiga enche?", op: ["eles soltam gás", "a água ferve", "o vento sopra"], certa: "eles soltam gás", diz: "Os fungos soltam gás carbônico, que enche a bexiga. É a fermentação." }], fim: "É o mesmo gás que deixa o pão fofinho." },
  { id: "mi-cozinha", hist: "Na cozinha da vó tem pão, iogurte e queijo. Todos têm um ajudante invisível.", dica: "Fermentação: microrganismos transformando alimentos.",
    itens: [{ e: "🍞", rot: "pão" }, { e: "🥛", rot: "iogurte" }, { e: "🧀", rot: "queijo" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "Quem faz a massa do pão crescer?", op: ["fungos do fermento", "o forno sozinho", "o sal"], certa: "fungos do fermento", diz: "Os fungos do fermento soltam gás e a massa cresce." },
      { p: "Quem transforma o leite em iogurte?", op: ["bactérias", "a geladeira", "o açúcar"], certa: "bactérias", diz: "Bactérias do bem transformam o leite em iogurte." },
      { p: "O queijo também usa…", op: ["microrganismos", "nada vivo", "pedras"], certa: "microrganismos", diz: "Muitos queijos são feitos com ajuda de bactérias e fungos." }], fim: "Nem todo microrganismo faz mal: muitos fazem nossa comida." },
  { id: "mi-protege", hist: "Alguns microrganismos causam doenças. Bia vai almoçar depois de brincar na terra.", dica: "Pense no que tira os microrganismos das mãos.",
    itens: [{ e: "🖐️", rot: "mãos sujas" }, { e: "🧼", rot: "sabão" }, { e: "💉", rot: "vacina" }, { e: "🫗", rot: "água filtrada" }], marca: [[0], [0, 1], [0, 1, 2, 3]],
    passos: [{ p: "As mãos de Bia podem ter…", op: ["microrganismos que causam doenças", "só terra limpa", "nada"], certa: "microrganismos que causam doenças", diz: "Mãos sujas podem levar microrganismos para a boca." },
      { p: "O que ela deve fazer antes de comer?", op: ["lavar as mãos com água e sabão", "só assoprar", "limpar na roupa"], certa: "lavar as mãos com água e sabão", diz: "Água e sabão tiram os microrganismos." },
      { p: "O que mais nos protege?", op: ["vacinas e água tratada", "comer sem lavar", "dividir copo"], certa: "vacinas e água tratada", diz: "Vacinas ensinam o corpo a se defender; água tratada evita doenças." }], fim: "Higiene, água limpa, comida bem guardada e vacinas nos protegem." },
];

const RODADAS = [
  () => montarRodada("Toque no que os microrganismos ajudam a fazer.", AMIGOS, NAO, 3, 3, "Pão, iogurte, queijo e adubo dependem de microrganismos."),
  () => montarRodada("Toque no que pode ter microrganismos que fazem mal.", RISCOS, NAO, 3, 3, "Comida estragada, água suja e mofo podem causar doenças."),
  () => montarRodada("Toque no que nos protege das doenças.", PROTEGE, RISCOS.filter((x) => x.rot !== "pão mofado"), 3, 3, "Lavar as mãos, vacinas, escovar os dentes e água filtrada protegem."),
];

export const DADOS: DadosAlfa = {
  slug: "pequenos-invisiveis", titulo: "Pequenos Invisíveis", kick: "Ciências · 4º ano · Fase 2", materia: "cie", serie: "4º ano",
  formula: "🦠 úteis · recicladores · causam doenças", mao: "microrganismos: fermentação, decomposição, doenças e como se proteger",
  desc: { 2: "experimentos em 3D", 3: "4 jogos relâmpago", 4: "amigo ou vilão?", 5: "cozinha, escola, posto e geladeira", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Amigo ou vilão?", curto: "Amigo ou vilão", icone: "🦠" },
  capa: [
    { itens: [{ e: "🔬", rot: "microscópio" }, { e: "🦠", rot: "bactérias" }, { e: "🍄", rot: "fungos" }], marcados: [0], legenda: "Seres vivos tão pequenos que só aparecem no microscópio." },
    { itens: [{ e: "🍞", rot: "pão" }, { e: "🥛", rot: "iogurte" }, { e: "🧀", rot: "queijo" }], marcados: [], legenda: "Microrganismos que ajudam a fazer comida." },
    { itens: [{ e: "🍂", rot: "folhas" }, { e: "🦠", rot: "decompositores" }, { e: "🌱", rot: "adubo" }], marcados: [1], legenda: "Os recicladores transformam restos em adubo." },
    { itens: [{ e: "🧼", rot: "sabão" }, { e: "💉", rot: "vacina" }, { e: "🫗", rot: "água limpa" }], marcados: [], legenda: "Contra os que causam doenças: higiene e vacina." },
  ],
  oficina: { titulo: "Oficina: o laboratório invisível", sub: "Faça os experimentos e descubra o que os microrganismos fazem. A cena 3D acende a cada resposta.", missoes: MISSOES, aoVivo: "Bancada em 3D · ao vivo" },
  jogos: [
    { id: "oque", titulo: "O que são?", sub: "Seres vivos pequeninos.", icone: "🔬", hab: "oque", banco: [
      ["🦠", "Microrganismos são…", "seres vivos muito pequenos", ["pedrinhas", "pedaços de poeira"], "São seres vivos, só que microscópicos."],
      ["🔬", "Para ver bactérias usamos…", "o microscópio", ["a lupa de brinquedo", "o binóculo"], "Só o microscópio aumenta o suficiente."],
      ["🌍", "Onde há microrganismos?", "em quase todo lugar", ["só no lixo", "só na Lua"], "No ar, na água, no solo e no nosso corpo."],
      ["🍄", "O bolor verde no pão é…", "um fungo", ["tinta", "um inseto"], "O mofo é formado por fungos."],
    ] },
    { id: "uteis", titulo: "Os úteis", sub: "Fermentação na cozinha.", icone: "🍞", hab: "uteis", banco: [
      ["🍞", "A massa do pão cresce por causa…", "dos fungos do fermento", ["do sal", "da geladeira"], "Os fungos soltam gás e a massa cresce."],
      ["🥛", "O leite vira iogurte com…", "bactérias", ["gelo", "sal"], "Bactérias do bem fazem o iogurte."],
      ["🎈", "No experimento, a bexiga encheu com…", "gás feito pelos fungos", ["água", "ar do pulmão"], "Os fungos do fermento soltam gás carbônico."],
      ["🌱", "Na composteira, os microrganismos fazem…", "adubo", ["plástico", "pedras"], "Eles decompõem restos e formam adubo."],
    ] },
    { id: "doenca", titulo: "Como passam as doenças", sub: "Ar, água, mãos e comida.", icone: "🤧", hab: "doenca", banco: [
      ["🤧", "Para não passar a gripe, ao espirrar…", "cubro com o braço", ["espirro na mão e pego em tudo", "espirro nos amigos"], "Cobrir com o braço segura as gotinhas."],
      ["🚱", "Beber água suja pode…", "causar doenças", ["deixar mais forte", "não ter problema"], "Água suja pode ter microrganismos perigosos."],
      ["🥗", "Antes de comer frutas e verduras…", "lavo bem", ["como sem lavar", "deixo no sol"], "Lavar tira sujeira e microrganismos."],
      ["🍗", "Comida fora da geladeira por muito tempo pode…", "estragar", ["ficar mais gostosa", "virar remédio"], "O calor ajuda os microrganismos a crescer."],
    ] },
    { id: "protege", titulo: "Como nos proteger", sub: "Higiene e vacinas.", icone: "🛡️", hab: "protege", banco: [
      ["💉", "A vacina ensina o corpo a…", "se defender", ["ficar doente", "crescer mais rápido"], "A vacina prepara as defesas do corpo."],
      ["🧼", "Lavar as mãos com sabão…", "tira os microrganismos", ["não adianta", "só perfuma"], "O sabão ajuda a remover os microrganismos."],
      ["🪥", "Escovar os dentes evita…", "cárie", ["gripe", "frio"], "Bactérias da boca causam cárie."],
      ["🧊", "A geladeira ajuda porque…", "o frio deixa os microrganismos mais lentos", ["mata tudo para sempre", "cozinha a comida"], "No frio eles crescem bem mais devagar."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: amigo ou vilão?", sub: "Ouça o pedido e toque nos itens certos na bancada 3D.", icone: "🦠", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Bancada em 3D · toque nos itens" },
  mundo: { titulo: "No mundo: cozinha, escola, posto e geladeira", sub: "Os microrganismos estão no dia a dia. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Com um adulto, faça o experimento da bexiga: numa garrafa, água morna, 1 colher de açúcar e 1 de fermento biológico. Prenda uma bexiga na boca e observe por 30 minutos.",
    situs: [
      { id: "cozinha", e: "🍞", titulo: "Na cozinha", lido: "A receita de pão diz: deixe a massa descansar uma hora em lugar morno.", texto: <p>Descanse a massa por 1 hora.</p>, p: "Por que esperar?", op: ["para os fungos do fermento soltarem gás", "para a massa esfriar", "para secar a farinha"], certa: "para os fungos do fermento soltarem gás", explica: "Enquanto descansa, os fungos fermentam e a massa cresce." },
      { id: "escola", e: "🏫", titulo: "Na escola", lido: "Cartaz no banheiro da escola: lave as mãos com sabão por 20 segundos.", texto: <p>Lave as mãos por 20 segundos.</p>, p: "Para que serve esse cuidado?", op: ["tirar microrganismos das mãos", "deixar as mãos geladas", "gastar sabão"], certa: "tirar microrganismos das mãos", explica: "Esfregar com sabão remove os microrganismos." },
      { id: "posto", e: "🏥", titulo: "No posto de saúde", lido: "A carteira de vacinação de Lucas mostra uma vacina marcada para este mês.", texto: <p>Carteira de vacinação</p>, p: "Por que tomar a vacina?", op: ["para o corpo aprender a se defender", "para ficar doente", "não serve para nada"], certa: "para o corpo aprender a se defender", explica: "A vacina prepara o corpo contra doenças." },
      { id: "geladeira", e: "🧊", titulo: "Na geladeira", lido: "Depois do almoço, a mãe guardou a sobra de feijão na geladeira.", texto: <p>Sobras na geladeira</p>, p: "Por que guardar na geladeira?", op: ["o frio deixa os microrganismos mais lentos", "para o feijão ficar duro", "para enfeitar"], certa: "o frio deixa os microrganismos mais lentos", explica: "No frio, a comida demora mais para estragar." },
    ] },
  desafio: { chefe: "o Germe Fujão", emoji: "🦠", sub: "Ele quer se espalhar pela escola! Mostre que você sabe se proteger.", questoes: [
    { cena: "🔬", texto: "Microrganismos são…", op: ["seres vivos muito pequenos", "pedras minúsculas", "brinquedos"], certa: 0, hab: "oque", passos: ["Eles se alimentam e se reproduzem.", "São pequenos demais para os olhos.", "Seres vivos microscópicos!"] },
    { cena: "🍞", texto: "O pão fica fofinho por causa…", op: ["dos fungos do fermento", "da água fria", "do sal"], certa: 0, hab: "uteis", passos: ["O fermento tem fungos vivos.", "Eles soltam gás.", "A massa cresce!"] },
    { cena: "🍂", texto: "Quem transforma folhas caídas em adubo?", op: ["fungos e bactérias", "o vento", "as pedras"], certa: 0, hab: "uteis", passos: ["As folhas se desmancham.", "Quem faz isso são os decompositores.", "Fungos e bactérias!"] },
    { cena: "🤧", texto: "Como evitar passar gripe ao espirrar?", op: ["cobrir com o braço", "espirrar na mão e cumprimentar", "espirrar no colega"], certa: 0, hab: "doenca", passos: ["Gotinhas levam microrganismos.", "O braço segura as gotinhas.", "Cubra com o braço!"] },
    { cena: "💉", texto: "Para que serve a vacina?", op: ["preparar o corpo para se defender", "deixar a pessoa doente", "substituir o banho"], certa: 0, hab: "protege", passos: ["A vacina mostra ao corpo o 'inimigo'.", "O corpo aprende a reconhecer.", "Fica preparado para se defender!"] },
  ] },
  resumo: {
    itens: [
      { t: "Microrganismos", f: "só no microscópio", ex: "Bactérias e fungos microscópicos vivem em quase todo lugar." },
      { t: "Fermentação", f: "pão, iogurte e queijo", ex: "Fungos e bactérias transformam alimentos." },
      { t: "Decomposição", f: "os recicladores", ex: "Transformam restos em adubo para o solo." },
      { t: "Doenças", f: "ar, água, mãos e comida", ex: "Gripe, diarreia por água suja, cárie." },
      { t: "Higiene", f: "água e sabão", ex: "Lavar as mãos e os alimentos, escovar os dentes." },
      { t: "Vacinas", f: "treinam as defesas", ex: "O corpo aprende a se defender antes de adoecer." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Nem todo microrganismo faz mal: a maioria não causa doença e muitos ajudam." },
      { cor: "#f4a6c0", d: "A geladeira não mata os microrganismos: ela só deixa eles mais lentos." },
      { cor: "#a9d3f5", d: "Mão que parece limpa pode ter microrganismos: eles são invisíveis." },
    ],
    habs: { oque: "O que são", uteis: "Os úteis", doenca: "Como passam doenças", protege: "Como se proteger", estacao: "Amigo ou vilão", mundo: "Microrganismos no mundo", lab: "Oficina" },
    links: [["/apostilas/pequenos-invisiveis", "📘 Apostila Pequenos Invisíveis, com o treino diário"], ["/trilhas/ciencias/4-ano#tema-2", "🗺️ A fase 2 na trilha de Ciências do 4º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function MicroViva() { return <VivaAlfa d={DADOS} />; }
