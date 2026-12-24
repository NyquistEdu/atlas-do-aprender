"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, Vitrine3D, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const Ceu3D = dynamic(() => import("@/components/viva/Ceu3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando a cena 3D…</div> });
const Quintal3D = dynamic(() => import("@/components/viva/Quintal3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando o quintal 3D…</div> });

const NOTURNOS: ItemVitrine[] = [{ e: "🦉", rot: "coruja" }, { e: "🦇", rot: "morcego" }, { e: "🦗", rot: "grilo" }, { e: "🐸", rot: "sapo" }, { e: "🪲", rot: "vaga-lume" }];
const DIURNOS: ItemVitrine[] = [{ e: "🐓", rot: "galo" }, { e: "🦋", rot: "borboleta" }, { e: "🐝", rot: "abelha" }, { e: "🐿️", rot: "esquilo" }];
const DE_NOITE: ItemVitrine[] = [{ e: "🌙", rot: "Lua" }, { e: "⭐", rot: "estrelas" }, { e: "🛏️", rot: "dormir" }, { e: "🌃", rot: "céu escuro" }, { e: "🕯️", rot: "luz acesa" }];
const DE_DIA: ItemVitrine[] = [{ e: "☀️", rot: "Sol no céu" }, { e: "🌈", rot: "arco-íris" }, { e: "🏖️", rot: "praia com sol" }, { e: "🌻", rot: "girassol aberto" }];

const MISSOES: MissaoAlfa[] = [
  { id: "dn-noite", hist: "A Terra é como uma bola que gira devagar. O Sol fica parado, iluminando um lado.", dica: "O lado virado para o Sol fica claro.",
    itens: [], marca: [],
    passos: [{ p: "O lado da Terra virado para o Sol está de…", op: ["dia", "noite"], certa: "dia", diz: "Do lado do Sol é dia." },
      { p: "E o lado de costas para o Sol?", op: ["noite", "dia"], certa: "noite", diz: "Do outro lado é noite." },
      { p: "Por que o dia e a noite se revezam?", op: ["porque a Terra gira", "porque o Sol apaga", "porque a Lua tampa o Sol"], certa: "porque a Terra gira", diz: "A Terra gira, e cada lugar passa pelo dia e pela noite." }], fim: "Existe noite porque a Terra gira: o Sol não se apaga." },
  { id: "dn-sombra", hist: "No quintal tem um cabo de vassoura em pé. Vamos olhar a sombra dele.", dica: "Com o Sol alto, a sombra fica curtinha.",
    itens: [], marca: [],
    passos: [{ p: "De manhã cedo, a sombra é…", op: ["comprida", "curtinha"], certa: "comprida", diz: "De manhã, com o Sol baixo, a sombra é comprida." },
      { p: "Perto do meio-dia, a sombra fica…", op: ["curtinha", "enorme"], certa: "curtinha", diz: "Ao meio-dia, com o Sol alto, a sombra é curta." },
      { p: "À tarde, a sombra fica…", op: ["comprida de novo", "sumida"], certa: "comprida de novo", diz: "À tarde ela cresce de novo, do outro lado." }], fim: "A sombra muda de tamanho porque o Sol muda de lugar no céu." },
  { id: "dn-lua", hist: "Vamos olhar a Lua em noites diferentes.", dica: "A Lua não tem luz: ela é iluminada pelo Sol.",
    itens: [], marca: [],
    passos: [{ p: "A Lua tem luz própria?", op: ["não, ela é iluminada pelo Sol", "sim, ela é uma lâmpada"], certa: "não, ela é iluminada pelo Sol", diz: "A Lua brilha com a luz do Sol." },
      { p: "Quando vemos a Lua redonda e toda clara, ela está…", op: ["cheia", "nova"], certa: "cheia", diz: "Redonda e clara: Lua cheia." },
      { p: "A forma da Lua no céu…", op: ["muda aos poucos", "é sempre igual"], certa: "muda aos poucos", diz: "A Lua muda de forma ao longo do mês: são as fases." }], fim: "Nova, crescente, cheia e minguante: as fases da Lua." },
  { id: "dn-bichos", hist: "Quando o Sol se põe, alguns bichos vão dormir e outros acordam.", dica: "Bichos noturnos são os que saem à noite.",
    itens: [{ e: "🦉", rot: "coruja" }, { e: "🐓", rot: "galo" }, { e: "🦇", rot: "morcego" }, { e: "🦋", rot: "borboleta" }], marca: [[0], [0, 2]],
    passos: [{ p: "Quem caça de noite?", op: ["a coruja", "o galo", "a borboleta"], certa: "a coruja", diz: "A coruja é noturna." },
      { p: "E quem mais voa de noite?", op: ["o morcego", "a borboleta", "o galo"], certa: "o morcego", diz: "O morcego também é noturno." }], fim: "Bichos noturnos: coruja, morcego, grilo, vaga-lume." },
  { id: "dn-tempo", hist: "O tempo passa: manhã, tarde e noite. Ontem, hoje e amanhã.", dica: "Pense na ordem do seu dia.",
    itens: [{ e: "🌅", rot: "manhã" }, { e: "🌇", rot: "tarde" }, { e: "🌙", rot: "noite" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "Acordamos e tomamos café de…", op: ["manhã", "noite"], certa: "manhã", diz: "Acordamos de manhã." },
      { p: "Depois do almoço vem a…", op: ["tarde", "manhã"], certa: "tarde", diz: "Depois do almoço é tarde." },
      { p: "Se hoje é segunda-feira, amanhã será…", op: ["terça-feira", "domingo", "sábado"], certa: "terça-feira", diz: "Depois de segunda vem terça." }], fim: "Manhã, tarde e noite fazem um dia. Sete dias fazem uma semana." },
];

function cena(mi: number, pi: number, chave: string) {
  if (mi === 0) return <Ceu3D key={chave} hora={[12, 0, 18, 6][Math.min(pi, 3)]} fase={0.3} altura={380} />;
  if (mi === 1) return <Quintal3D key={chave} hora={[7.5, 12, 16.5, 16.5][Math.min(pi, 3)]} alvo={[7.5, 12, 16.5, 16.5][Math.min(pi, 3)]} altura={380} />;
  if (mi === 2) return <Ceu3D key={chave} hora={21} fase={[0.25, 0.5, 0.75, 0.5][Math.min(pi, 3)]} altura={380} />;
  const m = MISSOES[mi];
  return <Vitrine3D key={chave} itens={m.itens} marcados={pi > 0 ? m.marca[Math.min(pi, m.marca.length) - 1] : []} chave={m.id} chao={mi === 3 ? "noite" : "grama"} altura={380} />;
}

const RODADAS = [
  () => montarRodada("Toque nos bichos que saem de noite.", NOTURNOS, DIURNOS, 3, 3, "Coruja, morcego, grilo e vaga-lume são bichos noturnos."),
  () => montarRodada("Toque no que vemos ou fazemos de noite.", DE_NOITE, DE_DIA, 3, 3, "De noite o céu fica escuro, aparecem a Lua e as estrelas, e vamos dormir."),
  () => montarRodada("Toque no que vemos de dia.", DE_DIA, DE_NOITE, 3, 3, "De dia o Sol ilumina tudo."),
];

export const DADOS: DadosAlfa = {
  slug: "de-dia-e-de-noite", titulo: "De Dia e de Noite", kick: "Ciências · Alfabetização · Fase 4", materia: "cie",
  formula: "☀️ dia · 🌙 noite · a Terra gira", mao: "o Sol, as sombras, a Lua, as estrelas e o tempo que passa", chao: "grama",
  desc: { 2: "gire a Terra e olhe a sombra", 3: "4 jogos rápidos", 4: "o quintal à noite", 5: "praia, janela e calendário", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Dia ou noite?", curto: "Dia ou noite", icone: "🌗" },
  capa: [],
  capaCena: (setLeg) => <Ceu3D hora={6} fase={0.2} auto altura={420} onTempo={(h) => setLeg(h >= 6 && h < 18 ? "A casinha está virada para o Sol: é dia." : "A casinha está de costas para o Sol: é noite.")} />,
  oficina: { titulo: "Oficina: o céu de verdade", sub: "Gire a Terra, olhe a sombra e acompanhe a Lua. A cena 3D muda a cada resposta.", missoes: MISSOES, aoVivo: "Céu em 3D · ao vivo", cena },
  jogos: [
    { id: "dianoite", titulo: "Dia ou noite?", sub: "O que acontece em cada um.", icone: "🌗", hab: "dianoite", banco: [
      ["🌙", "Quando vemos a Lua e as estrelas no céu escuro?", "à noite", ["de dia"], "As estrelas aparecem quando o céu escurece, à noite."],
      ["🐓", "O galo canta quando o dia está…", "começando", ["acabando"], "O galo costuma cantar de madrugada, quando o dia começa."],
      ["🦉", "A coruja caça de…", "noite", ["dia"], "A coruja é um bicho noturno."],
      ["☀️", "Quando o Sol está no céu, é…", "dia", ["noite"], "Com o Sol no céu, é dia."],
      ["🛏️", "Normalmente dormimos de…", "noite", ["dia"], "A noite é a hora de descansar."],
    ] },
    { id: "sol", titulo: "O Sol", sub: "A nossa estrela.", icone: "☀️", hab: "sol", banco: [
      ["☀️", "O Sol é uma…", "estrela", ["lâmpada", "nuvem"], "O Sol é uma estrela, a mais perto da Terra."],
      ["🌍", "Por que existe a noite?", "porque a Terra gira", ["porque o Sol apaga", "porque o Sol vai dormir"], "A Terra gira, e o nosso lado fica de costas para o Sol."],
      ["😎", "Podemos olhar direto para o Sol?", "não, faz mal aos olhos", ["sim, sem problema"], "Nunca olhe direto para o Sol: machuca os olhos."],
      ["🌱", "O Sol dá às plantas…", "luz e calor", ["chuva", "terra"], "As plantas precisam da luz do Sol para crescer."],
    ] },
    { id: "sombra", titulo: "A sombra", sub: "Grande ou pequena?", icone: "🕴️", hab: "sombra", banco: [
      ["🌅", "De manhã cedo, a sombra é…", "comprida", ["curtinha"], "Com o Sol baixo, a sombra é comprida."],
      ["🕛", "Perto do meio-dia, a sombra é…", "curtinha", ["comprida"], "Com o Sol alto, a sombra fica curta."],
      ["🔦", "Para ter sombra precisamos de…", "luz", ["escuro total", "água"], "Sem luz não tem sombra."],
      ["🌇", "No fim da tarde, a sombra fica…", "comprida", ["curtinha"], "Com o Sol baixo de novo, a sombra cresce."],
    ] },
    { id: "lua", titulo: "Lua e estrelas", sub: "O céu da noite.", icone: "🌙", hab: "lua", banco: [
      ["🌕", "Lua redonda e toda clara é a Lua…", "cheia", ["nova", "minguante"], "Redonda e clarinha: Lua cheia."],
      ["🌑", "Quando quase não vemos a Lua, ela está…", "nova", ["cheia"], "Na Lua nova quase não a vemos."],
      ["🌙", "A Lua brilha com a luz…", "do Sol", ["dela mesma", "das lâmpadas"], "A Lua não tem luz própria: reflete a luz do Sol."],
      ["✝️", "Que grupo de estrelas parece uma cruz?", "o Cruzeiro do Sul", ["a Lua", "o arco-íris"], "O Cruzeiro do Sul aparece no céu do Brasil e está na bandeira."],
      ["⭐", "As estrelas somem de dia?", "não, a luz do Sol esconde elas", ["sim, elas se apagam"], "As estrelas continuam lá; a luz do Sol não deixa vê-las."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: dia ou noite?", sub: "Ouça o pedido e toque nas coisas certas na cena 3D.", icone: "🌗", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Quintal em 3D · toque nos objetos", chao: "noite" },
  mundo: { titulo: "No mundo: janela, praia, calendário e acampamento", sub: "O céu muda e organiza o nosso dia. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Com um adulto, num dia de sol, marque com giz a sua sombra no chão de manhã, ao meio-dia e à tarde, sempre do mesmo lugar. Compare o tamanho das três.",
    situs: [
      { id: "janela", e: "🪟", titulo: "Na janela", lido: "Nina acordou, abriu a janela e viu o céu clarinho e o Sol nascendo.", texto: <p>Céu claro e Sol nascendo.</p>, p: "Que parte do dia é?", op: ["manhã", "noite", "meia-noite"], certa: "manhã", explica: "O Sol nasce de manhã." },
      { id: "praia", e: "🏖️", titulo: "Na praia", lido: "Ao meio-dia, o Sol está bem alto e forte na praia.", texto: <p>Sol alto e forte.</p>, p: "O que usar para se proteger?", op: ["chapéu, protetor e sombra", "nada", "casaco grosso"], certa: "chapéu, protetor e sombra", explica: "Com o Sol forte, usamos chapéu, protetor solar e ficamos na sombra." },
      { id: "calendario", e: "📅", titulo: "O calendário", lido: "Hoje é sexta-feira. A festa do vovô é amanhã.", texto: <p>Hoje: sexta-feira.</p>, p: "Em que dia é a festa?", op: ["sábado", "quinta-feira", "segunda-feira"], certa: "sábado", explica: "Depois da sexta-feira vem o sábado." },
      { id: "acampamento", e: "⛺", titulo: "No acampamento", lido: "No acampamento, longe das luzes da cidade, a turma viu muitas estrelas.", texto: <p>Longe das luzes da cidade.</p>, p: "Por que viram mais estrelas?", op: ["porque não tinha muita luz por perto", "porque as estrelas nasceram ali", "porque era de dia"], certa: "porque não tinha muita luz por perto", explica: "As luzes da cidade atrapalham ver as estrelas." },
    ] },
  desafio: { chefe: "o Apagão", emoji: "🌚", sub: "Ele diz que apagou o Sol! Mostre que você sabe por que a noite chega.", questoes: [
    { cena: "🌍", texto: "Por que fica de noite?", op: ["o Sol apaga", "a Terra gira", "a Lua cobre o Sol"], certa: 1, hab: "sol", passos: ["O Sol nunca apaga.", "A Terra gira como um pião.", "Nosso lado fica de costas para o Sol: noite!"] },
    { cena: "🕛", texto: "Quando a sombra é mais curta?", op: ["de manhã cedo", "perto do meio-dia", "no fim da tarde"], certa: 1, hab: "sombra", passos: ["A sombra depende do Sol.", "Ao meio-dia o Sol está mais alto.", "A sombra fica curtinha."] },
    { cena: "🌕", texto: "A Lua brilha com…", op: ["luz própria", "a luz do Sol", "a luz dos postes"], certa: 1, hab: "lua", passos: ["A Lua é uma grande rocha.", "O Sol ilumina a Lua.", "Ela reflete a luz do Sol."] },
    { cena: "🦇", texto: "Qual destes bichos é noturno?", op: ["o morcego", "a borboleta", "o galo"], certa: 0, hab: "dianoite", passos: ["Noturno sai à noite.", "O morcego voa no escuro.", "Morcego!"] },
    { cena: "📅", texto: "Quantos dias tem uma semana?", op: ["5", "7", "10"], certa: 1, hab: "dianoite", passos: ["Domingo, segunda, terça, quarta…", "…quinta, sexta e sábado.", "7 dias!"] },
  ] },
  resumo: {
    itens: [
      { t: "Dia e noite", f: "a Terra gira", ex: "O lado virado para o Sol tem dia; o outro lado tem noite." },
      { t: "O Sol", f: "uma estrela", ex: "Dá luz e calor. Nunca olhe direto para ele." },
      { t: "As sombras", f: "mudam com o Sol", ex: "Compridas de manhã e à tarde, curtinhas perto do meio-dia." },
      { t: "A Lua", f: "brilha com a luz do Sol", ex: "Muda de forma: nova, crescente, cheia e minguante." },
      { t: "As estrelas", f: "sóis muito distantes", ex: "Aparecem à noite. O Cruzeiro do Sul parece uma cruz." },
      { t: "O tempo", f: "manhã, tarde e noite", ex: "Um dia, uma semana com 7 dias, ontem, hoje e amanhã." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "O Sol não vai dormir nem apaga: quem gira é a Terra." },
      { cor: "#f4a6c0", d: "Às vezes dá para ver a Lua de dia, no céu claro." },
      { cor: "#a9d3f5", d: "As estrelas não somem de dia: a luz do Sol é forte demais e esconde as estrelas." },
    ],
    habs: { dianoite: "Dia ou noite", sol: "O Sol", sombra: "Sombras", lua: "Lua e estrelas", estacao: "Dia ou noite (cena)", mundo: "O céu no mundo", lab: "Oficina" },
    links: [["/apostilas/de-dia-e-de-noite", "📘 Apostila De Dia e de Noite, com o treino diário"], ["/trilhas/ciencias/1-ano#tema-4", "🗺️ A fase 4 na trilha de Ciências da Alfabetização"], ["/vivas/olhar-o-ceu", "🌙 Laboratório Olhar o Céu (3º ano)"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function DiaNoiteViva() { return <VivaAlfa d={DADOS} />; }
