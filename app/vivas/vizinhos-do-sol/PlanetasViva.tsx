"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, Vitrine3D, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const Ceu3D = dynamic(() => import("@/components/viva/Ceu3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando a cena 3D…</div> });

const ROCHOSOS: ItemVitrine[] = [{ e: "⚫", rot: "Mercúrio" }, { e: "🟡", rot: "Vênus" }, { e: "🌍", rot: "Terra" }, { e: "🔴", rot: "Marte" }];
const GASOSOS: ItemVitrine[] = [{ e: "🟠", rot: "Júpiter" }, { e: "🪐", rot: "Saturno" }, { e: "🩵", rot: "Urano" }, { e: "🔵", rot: "Netuno" }];
const NAO_PLANETA: ItemVitrine[] = [{ e: "☀️", rot: "Sol (estrela)" }, { e: "🌙", rot: "Lua (satélite)" }, { e: "☄️", rot: "cometa" }, { e: "🪨", rot: "asteroide" }];
const INSTR: ItemVitrine[] = [{ e: "🔭", rot: "telescópio" }, { e: "🔍", rot: "lupa" }, { e: "🛰️", rot: "satélite artificial" }, { e: "🔦", rot: "luneta" }];
const NAO_INSTR: ItemVitrine[] = [{ e: "🍳", rot: "frigideira" }, { e: "🧦", rot: "meia" }, { e: "🎈", rot: "balão" }];

const MISSOES: MissaoAlfa[] = [
  { id: "vs-sol", hist: "No centro do nosso sistema está uma estrela. Ao redor dela giram oito planetas.", dica: "O Sol é uma estrela; planetas não têm luz própria.",
    itens: [{ e: "☀️", rot: "Sol" }, { e: "🌍", rot: "Terra" }, { e: "🌙", rot: "Lua" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "O Sol é…", op: ["uma estrela", "um planeta", "um satélite"], certa: "uma estrela", diz: "O Sol é uma estrela, com luz própria." },
      { p: "A Terra é…", op: ["um planeta que gira ao redor do Sol", "uma estrela", "um cometa"], certa: "um planeta que gira ao redor do Sol", diz: "A Terra é o terceiro planeta." },
      { p: "A Lua é…", op: ["o satélite natural da Terra", "uma estrela", "um planeta"], certa: "o satélite natural da Terra", diz: "A Lua gira ao redor da Terra." }], fim: "Sol (estrela), planetas e luas formam o sistema solar." },
  { id: "vs-ordem", hist: "Vamos colocar os planetas em ordem, do mais perto ao mais longe do Sol.", dica: "Mercúrio, Vênus, Terra, Marte, Júpiter, Saturno, Urano, Netuno.",
    itens: [...ROCHOSOS, ...GASOSOS], marca: [[0, 1, 2, 3], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4, 5, 6, 7]],
    passos: [{ p: "Os quatro planetas mais perto do Sol são…", op: ["Mercúrio, Vênus, Terra e Marte", "Júpiter, Saturno, Urano e Netuno"], certa: "Mercúrio, Vênus, Terra e Marte", diz: "São os planetas rochosos." },
      { p: "O maior planeta do sistema solar é…", op: ["Júpiter", "Terra", "Marte"], certa: "Júpiter", diz: "Júpiter é o gigante." },
      { p: "O planeta mais distante do Sol é…", op: ["Netuno", "Saturno", "Mercúrio"], certa: "Netuno", diz: "Netuno é o oitavo planeta." }], fim: "Quatro rochosos perto do Sol e quatro gigantes gasosos mais longe." },
  { id: "vs-lua", hist: "Observe a Lua em noites diferentes ao longo de um mês.", dica: "As fases se repetem a cada cerca de 29 dias e meio.",
    itens: [], marca: [],
    passos: [{ p: "A Lua toda iluminada é a…", op: ["Lua cheia", "Lua nova", "minguante"], certa: "Lua cheia", diz: "Lua cheia." },
      { p: "A parte iluminada da Lua vem…", op: ["da luz do Sol", "de luz própria"], certa: "da luz do Sol", diz: "A Lua reflete a luz do Sol." },
      { p: "As fases da Lua…", op: ["se repetem de tempos em tempos", "nunca se repetem"], certa: "se repetem de tempos em tempos", diz: "É um ciclo: nova, crescente, cheia, minguante." }], fim: "As fases da Lua são periódicas: por isso viraram calendário." },
  { id: "vs-ceu", hist: "À noite, as estrelas parecem se mover no céu, do leste para o oeste.", dica: "Quem gira é a Terra.",
    itens: [], marca: [],
    passos: [{ p: "As estrelas parecem se mover porque…", op: ["a Terra gira", "as estrelas correm"], certa: "a Terra gira", diz: "A rotação da Terra faz o céu parecer girar." },
      { p: "Constelação é…", op: ["um grupo de estrelas que forma um desenho imaginado", "um planeta", "um cometa"], certa: "um grupo de estrelas que forma um desenho imaginado", diz: "Os povos ligaram estrelas e imaginaram figuras." },
      { p: "Que constelação aparece na bandeira do Brasil?", op: ["Cruzeiro do Sul", "Ursa Maior só", "nenhuma"], certa: "Cruzeiro do Sul", diz: "O Cruzeiro do Sul, que ajuda a achar o sul." }], fim: "O Sol e as estrelas parecem andar no céu por causa da rotação da Terra." },
];

function cena(mi: number, pi: number, chave: string) {
  if (mi === 2) return <Ceu3D key={chave} hora={21} fase={[0.5, 0.5, 0.25, 0.75][Math.min(pi, 3)]} altura={380} />;
  if (mi === 3) return <Ceu3D key={chave} hora={[20, 23, 2, 2][Math.min(pi, 3)]} fase={0.1} altura={380} />;
  const m = MISSOES[mi];
  return <Vitrine3D key={chave} itens={m.itens} marcados={pi > 0 ? m.marca[Math.min(pi, m.marca.length) - 1] : []} chave={m.id} chao="noite" altura={380} />;
}

const RODADAS = [
  () => montarRodada("Toque nos planetas rochosos (mais perto do Sol).", ROCHOSOS, [...GASOSOS, ...NAO_PLANETA], 3, 3, "Mercúrio, Vênus, Terra e Marte."),
  () => montarRodada("Toque nos planetas gigantes gasosos.", GASOSOS, [...ROCHOSOS, ...NAO_PLANETA], 3, 3, "Júpiter, Saturno, Urano e Netuno."),
  () => montarRodada("Toque no que NÃO é planeta.", NAO_PLANETA, [...ROCHOSOS, ...GASOSOS], 3, 3, "Sol é estrela; Lua é satélite; cometas e asteroides são corpos menores."),
  () => montarRodada("Toque nos instrumentos para observar de longe ou ampliar.", INSTR, NAO_INSTR, 3, 3, "Telescópio, luneta e satélites ajudam a estudar o céu."),
];

export const DADOS: DadosAlfa = {
  slug: "vizinhos-do-sol", titulo: "Vizinhos do Sol", kick: "Ciências · 5º ano · Fase 3", materia: "cie", serie: "5º ano",
  formula: "☀️ estrela · 8 planetas · luas · constelações", mao: "sistema solar, estrelas, constelações, fases da Lua e telescópios", chao: "noite",
  desc: { 2: "o sistema solar em 3D", 3: "4 jogos relâmpago", 4: "trunfo dos planetas", 5: "quintal, bandeira, museu e calendário", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Trunfo dos planetas", curto: "Planetas", icone: "🪐" },
  capa: [],
  capaCena: (setLeg) => <Ceu3D hora={19} fase={0.5} auto altura={420} onTempo={(h) => setLeg(h >= 6 && h < 18 ? "De dia, o Sol, a nossa estrela, ofusca as outras." : "À noite aparecem as estrelas, a Lua e alguns planetas.")} />,
  oficina: { titulo: "Oficina: a viagem pelo sistema solar", sub: "Conheça o Sol, os planetas, a Lua e as estrelas. A cena 3D muda a cada resposta.", missoes: MISSOES, aoVivo: "Céu em 3D · ao vivo", cena },
  jogos: [
    { id: "sol", titulo: "Estrela, planeta ou lua?", sub: "Quem é quem no céu.", icone: "☀️", hab: "sol", banco: [
      ["☀️", "O Sol é…", "uma estrela", ["um planeta", "uma lua"], "Tem luz própria."],
      ["🌙", "A Lua é…", "um satélite natural", ["uma estrela", "um planeta"], "Gira ao redor da Terra."],
      ["☄️", "Corpo de gelo e poeira que forma cauda perto do Sol:", "cometa", ["planeta", "estrela"], "Cometa."],
      ["⭐", "As estrelas que vemos à noite são…", "sóis muito distantes", ["pedacinhos da Lua", "planetas pequenos"], "Muitas são maiores que o Sol."],
    ] },
    { id: "planetas", titulo: "Os oito planetas", sub: "Ordem e características.", icone: "🪐", hab: "planetas", banco: [
      ["⚫", "O planeta mais perto do Sol é…", "Mercúrio", ["Vênus", "Terra"], "Mercúrio."],
      ["🔴", "O planeta vermelho é…", "Marte", ["Júpiter", "Netuno"], "Marte."],
      ["🪐", "O planeta famoso pelos anéis visíveis é…", "Saturno", ["Mercúrio", "Terra"], "Saturno."],
      ["🌍", "A Terra é o…", "3º planeta a partir do Sol", ["1º", "8º"], "Mercúrio, Vênus, Terra."],
      ["🟠", "O maior planeta é…", "Júpiter", ["Terra", "Marte"], "Júpiter."],
    ] },
    { id: "lua", titulo: "Lua e céu", sub: "Fases e constelações.", icone: "🌓", hab: "lua", banco: [
      ["🌑", "Quando quase não vemos a Lua, ela está…", "nova", ["cheia"], "Lua nova."],
      ["🔁", "As fases da Lua se repetem a cada cerca de…", "29 dias e meio", ["1 dia", "1 ano"], "Ciclo lunar."],
      ["✝️", "O Cruzeiro do Sul ajuda a achar o…", "sul", ["norte", "leste"], "Aponta para o polo sul celeste."],
      ["✨", "As Três Marias fazem parte da constelação de…", "Órion", ["Cruzeiro do Sul", "Escorpião"], "O 'cinturão' de Órion."],
    ] },
    { id: "instr", titulo: "Instrumentos", sub: "Ver mais longe.", icone: "🔭", hab: "instr", banco: [
      ["🔭", "O telescópio serve para…", "ver objetos muito distantes", ["ver bactérias", "medir febre"], "Aproxima o que está longe."],
      ["🔍", "A lupa serve para…", "ampliar coisas pequenas e próximas", ["ver planetas", "ouvir sons"], "Aumenta o que está perto."],
      ["🛰️", "Satélites artificiais servem para…", "comunicação, previsão do tempo e observação", ["fazer chover", "nada"], "Ajudam muito."],
      ["😎", "Observar o Sol com telescópio sem filtro…", "nunca: pode cegar", ["é seguro"], "Muito perigoso para os olhos."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: trunfo dos planetas", sub: "Ouça o pedido e toque nos certos na cena 3D.", icone: "🪐", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Espaço em 3D · toque nos itens", chao: "noite" },
  mundo: { titulo: "No mundo: quintal, bandeira, museu e calendário", sub: "O céu está sobre nós todas as noites. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Monte o corredor do sistema solar: com um adulto, num corredor ou quintal, coloque o Sol numa ponta e use passos para marcar os planetas. Os primeiros ficam bem juntos e os últimos, bem longe.",
    situs: [
      { id: "quintal", e: "🌌", titulo: "No quintal", lido: "Bia olhou o céu ao anoitecer e viu um ponto muito brilhante que não piscava.", texto: <p>Ponto brilhante que não pisca</p>, p: "O que ele pode ser?", op: ["um planeta, como Vênus", "o Sol", "uma nuvem"], certa: "um planeta, como Vênus", explica: "Planetas brilhantes como Vênus quase não piscam." },
      { id: "bandeira", e: "🇧🇷", titulo: "A bandeira", lido: "A bandeira do Brasil tem estrelas que representam o céu do Rio de Janeiro numa data histórica.", texto: <p>Estrelas na bandeira</p>, p: "Que constelação famosa aparece nela?", op: ["Cruzeiro do Sul", "nenhuma", "Ursa Maior"], certa: "Cruzeiro do Sul", explica: "O Cruzeiro do Sul está na bandeira." },
      { id: "museu", e: "🏛️", titulo: "No planetário", lido: "No planetário, Rui viu que Júpiter caberia muitas Terras dentro.", texto: <p>Júpiter x Terra</p>, p: "Isso mostra que Júpiter é…", op: ["muito maior que a Terra", "menor que a Terra", "do mesmo tamanho"], certa: "muito maior que a Terra", explica: "Júpiter é o maior planeta." },
      { id: "calend", e: "📅", titulo: "O calendário", lido: "Muitos povos antigos contavam os meses pelas fases da Lua.", texto: <p>Meses pela Lua</p>, p: "Por que a Lua serve para contar o tempo?", op: ["suas fases se repetem regularmente", "ela nunca muda", "ela aparece só de dia"], certa: "suas fases se repetem regularmente", explica: "O ciclo das fases é periódico." },
    ] },
  desafio: { chefe: "o Buraco Negro Bagunceiro", emoji: "🌀", sub: "Ele embaralhou o sistema solar! Coloque cada coisa no seu lugar.", questoes: [
    { cena: "☀️", texto: "O Sol é…", op: ["uma estrela", "um planeta", "a Lua"], certa: 0, hab: "sol", passos: ["Tem luz própria.", "Está no centro do sistema.", "É uma estrela!"] },
    { cena: "🪐", texto: "Quantos planetas tem o sistema solar?", op: ["8", "9", "12"], certa: 0, hab: "planetas", passos: ["Mercúrio, Vênus, Terra, Marte…", "…Júpiter, Saturno, Urano, Netuno.", "8!"] },
    { cena: "🌕", texto: "A Lua brilha porque…", op: ["reflete a luz do Sol", "tem luz própria", "é uma estrela"], certa: 0, hab: "lua", passos: ["A Lua é uma rocha.", "O Sol a ilumina.", "Ela reflete a luz!"] },
    { cena: "🌍", texto: "Por que as estrelas parecem se mover à noite?", op: ["porque a Terra gira", "porque elas correm", "porque o céu cai"], certa: 0, hab: "lua", passos: ["As estrelas estão muito longe.", "Quem se move somos nós.", "A Terra gira!"] },
    { cena: "🔭", texto: "Para ver as crateras da Lua com detalhe, usamos…", op: ["telescópio ou luneta", "microscópio", "termômetro"], certa: 0, hab: "instr", passos: ["A Lua está longe.", "Precisamos aproximar a imagem.", "Telescópio!"] },
  ] },
  resumo: {
    itens: [
      { t: "O Sol", f: "uma estrela", ex: "Centro do sistema solar, com luz própria." },
      { t: "Planetas rochosos", f: "Mercúrio, Vênus, Terra, Marte", ex: "Mais perto do Sol." },
      { t: "Gigantes gasosos", f: "Júpiter, Saturno, Urano, Netuno", ex: "Mais longe; Júpiter é o maior." },
      { t: "Luas e outros", f: "satélites, cometas, asteroides", ex: "Plutão hoje é um planeta-anão." },
      { t: "Estrelas e constelações", f: "desenhos no céu", ex: "Cruzeiro do Sul, Três Marias (Órion)." },
      { t: "Lua e instrumentos", f: "fases periódicas", ex: "Telescópios e lunetas aproximam o céu." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Estrela cadente não é estrela: é um pedacinho de rocha queimando na atmosfera." },
      { cor: "#f4a6c0", d: "Plutão não é mais contado como planeta: é um planeta-anão." },
      { cor: "#a9d3f5", d: "Nunca olhe o Sol por telescópio, binóculo ou a olho nu." },
    ],
    habs: { sol: "Estrela, planeta ou lua", planetas: "Os oito planetas", lua: "Lua e céu", instr: "Instrumentos", estacao: "Trunfo dos planetas", mundo: "O céu no mundo", lab: "Oficina" },
    links: [["/apostilas/vizinhos-do-sol", "📘 Apostila Vizinhos do Sol, com o treino diário"], ["/trilhas/ciencias/5-ano#tema-3", "🗺️ A fase 3 na trilha de Ciências do 5º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function PlanetasViva() { return <VivaAlfa d={DADOS} />; }
