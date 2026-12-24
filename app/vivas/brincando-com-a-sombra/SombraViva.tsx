"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, Vitrine3D, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const Quintal3D = dynamic(() => import("@/components/viva/Quintal3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando o quintal 3D…</div> });

const NATURAIS: ItemVitrine[] = [{ e: "☀️", rot: "Sol" }, { e: "⚡", rot: "raio" }, { e: "🔥", rot: "fogueira" }, { e: "🪲", rot: "vaga-lume" }];
const ARTIFICIAIS: ItemVitrine[] = [{ e: "💡", rot: "lâmpada" }, { e: "🔦", rot: "lanterna" }, { e: "📱", rot: "tela do celular" }, { e: "🕯️", rot: "vela" }];
const TRANSP: ItemVitrine[] = [{ e: "🪟", rot: "vidro da janela" }, { e: "🥛", rot: "copo de vidro" }, { e: "💧", rot: "água limpa" }];
const OPACOS: ItemVitrine[] = [{ e: "🪵", rot: "madeira" }, { e: "📕", rot: "livro" }, { e: "🧱", rot: "tijolo" }, { e: "🥄", rot: "colher" }];
const PROTEGE: ItemVitrine[] = [{ e: "🧢", rot: "boné" }, { e: "🧴", rot: "protetor solar" }, { e: "⛱️", rot: "guarda-sol" }, { e: "💧", rot: "beber água" }];
const NAO_PROTEGE: ItemVitrine[] = [{ e: "🍦", rot: "sorvete" }, { e: "🎈", rot: "balão" }, { e: "🧸", rot: "ursinho" }];

const MISSOES: MissaoAlfa[] = [
  { id: "bs-fonte", hist: "Num quarto escuro, Davi acendeu uma lanterna.", dica: "Fonte de luz é o que produz luz.",
    itens: [{ e: "🔦", rot: "lanterna" }, { e: "☀️", rot: "Sol" }, { e: "🌙", rot: "Lua" }], marca: [[0], [0, 1], [0, 1]],
    passos: [{ p: "A lanterna é uma fonte de luz…", op: ["artificial", "natural"], certa: "artificial", diz: "Feita pelas pessoas: artificial." },
      { p: "O Sol é uma fonte de luz…", op: ["natural", "artificial"], certa: "natural", diz: "Natural." },
      { p: "A Lua tem luz própria?", op: ["não, reflete a luz do Sol", "sim"], certa: "não, reflete a luz do Sol", diz: "A Lua só reflete." }], fim: "Fontes naturais e artificiais de luz." },
  { id: "bs-passa", hist: "Com a lanterna, Davi testou: vidro, papel de seda e um livro.", dica: "Transparente deixa passar; opaco não deixa.",
    itens: [{ e: "🪟", rot: "vidro" }, { e: "🧻", rot: "papel de seda" }, { e: "📕", rot: "livro" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "O vidro deixa a luz passar toda. Ele é…", op: ["transparente", "opaco"], certa: "transparente", diz: "Transparente." },
      { p: "O papel de seda deixa passar um pouco. Ele é…", op: ["translúcido", "opaco"], certa: "translúcido", diz: "Translúcido: passa um pouco." },
      { p: "O livro não deixa passar. Ele é…", op: ["opaco", "transparente"], certa: "opaco", diz: "Opaco: forma sombra." }], fim: "Objetos opacos formam sombras." },
  { id: "bs-dia", hist: "No quintal, um cabo de vassoura em pé. Vamos ver a sombra dele de manhã, ao meio-dia e à tarde.", dica: "Sol baixo: sombra comprida. Sol alto: sombra curta.",
    itens: [], marca: [],
    passos: [{ p: "De manhã, com o Sol baixinho, a sombra é…", op: ["comprida", "curtinha"], certa: "comprida", diz: "Sombra comprida." },
      { p: "Perto do meio-dia, com o Sol alto, a sombra é…", op: ["curtinha", "comprida"], certa: "curtinha", diz: "Sombra curtinha." },
      { p: "À tarde, a sombra cresce do…", op: ["outro lado", "mesmo lado da manhã"], certa: "outro lado", diz: "O Sol mudou de lado; a sombra também." }], fim: "A sombra muda porque o Sol muda de lugar no céu." },
  { id: "bs-calor", hist: "Duas camisetas ao Sol: uma branca e uma preta. Depois de um tempo, tocamos nas duas.", dica: "Cores escuras esquentam mais.",
    itens: [{ e: "👕", rot: "camiseta branca" }, { e: "🖤", rot: "camiseta preta" }, { e: "☀️", rot: "Sol" }], marca: [[2], [1, 2], [0, 1, 2]],
    passos: [{ p: "Qual esquentou mais?", op: ["a preta", "a branca"], certa: "a preta", diz: "A escura esquenta mais." },
      { p: "Num dia muito quente, é melhor usar roupa…", op: ["clara", "escura"], certa: "clara", diz: "Roupa clara esquenta menos." },
      { p: "Para se proteger do Sol forte, usamos…", op: ["boné, protetor e sombra", "nada"], certa: "boné, protetor e sombra", diz: "E beber bastante água." }], fim: "O Sol aquece; cores escuras esquentam mais." },
];

function cena(mi: number, pi: number, chave: string) {
  if (mi === 2) { const h = [8, 12, 16, 16][Math.min(pi, 3)]; return <Quintal3D key={chave} hora={h} alvo={h} altura={380} />; }
  const m = MISSOES[mi];
  return <Vitrine3D key={chave} itens={m.itens} marcados={pi > 0 ? m.marca[Math.min(pi, m.marca.length) - 1] : []} chave={m.id} chao={mi === 0 ? "noite" : "mesa"} altura={380} />;
}

const RODADAS = [
  () => montarRodada("Toque nas fontes de luz naturais.", NATURAIS, ARTIFICIAIS, 3, 3, "Sol, raio, fogo e vaga-lume."),
  () => montarRodada("Toque nas fontes de luz artificiais.", ARTIFICIAIS, NATURAIS, 3, 3, "Lâmpada, lanterna, tela e vela."),
  () => montarRodada("Toque nos objetos opacos (que formam sombra escura).", OPACOS, TRANSP, 3, 2, "Madeira, livro, tijolo e colher são opacos."),
  () => montarRodada("Toque no que protege do Sol forte.", PROTEGE, NAO_PROTEGE, 3, 3, "Boné, protetor solar, guarda-sol e água."),
];

export const DADOS: DadosAlfa = {
  slug: "brincando-com-a-sombra", titulo: "Brincando com a Sombra", kick: "Ciências · 2º ano · Fase 3", materia: "cie", serie: "2º ano",
  formula: "luz + objeto opaco = sombra", mao: "fontes de luz, transparente e opaco, sombras ao longo do dia e cuidados com o Sol", chao: "mesa",
  desc: { 2: "lanterna e quintal em 3D", 3: "4 jogos relâmpago", 4: "luz e sombra", 5: "teatro, praia, quintal e escola", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Luz e sombra", curto: "Luz", icone: "🔦" },
  capa: [
    { itens: [{ e: "☀️", rot: "natural" }, { e: "🔦", rot: "artificial" }], marcados: [], legenda: "Fontes de luz naturais e artificiais." },
    { itens: [{ e: "🪟", rot: "transparente" }, { e: "🧻", rot: "translúcido" }, { e: "📕", rot: "opaco" }], marcados: [2], legenda: "Objetos opacos formam sombra." },
    { itens: [{ e: "🌅", rot: "sombra comprida" }, { e: "🕛", rot: "sombra curta" }, { e: "🌇", rot: "sombra comprida" }], marcados: [1], legenda: "A sombra muda ao longo do dia." },
    { itens: [{ e: "🧢", rot: "boné" }, { e: "🧴", rot: "protetor" }, { e: "💧", rot: "água" }], marcados: [], legenda: "Cuidados com o Sol." },
  ],
  oficina: { titulo: "Oficina: lanterna e quintal", sub: "Acenda a lanterna, teste materiais e siga a sombra ao longo do dia. A cena 3D muda a cada resposta.", missoes: MISSOES, aoVivo: "Cena em 3D · ao vivo", cena },
  jogos: [
    { id: "fonte", titulo: "Fontes de luz", sub: "Natural ou artificial.", icone: "💡", hab: "fonte", banco: [
      ["☀️", "O Sol é fonte de luz…", "natural", ["artificial"], "Natural."],
      ["💡", "A lâmpada é fonte de luz…", "artificial", ["natural"], "Artificial."],
      ["🪲", "O vaga-lume produz luz…", "natural", ["artificial"], "Ele brilha sozinho."],
      ["🌙", "A Lua…", "reflete a luz do Sol", ["tem luz própria"], "Não tem luz própria."],
    ] },
    { id: "passa", titulo: "A luz passa?", sub: "Transparente, translúcido, opaco.", icone: "🪟", hab: "passa", banco: [
      ["🪟", "O vidro da janela é…", "transparente", ["opaco"], "A luz passa."],
      ["🧱", "A parede é…", "opaca", ["transparente"], "A luz não passa."],
      ["🧻", "O papel de seda é…", "translúcido", ["transparente", "opaco"], "Passa um pouco de luz."],
      ["🌑", "Para ter sombra precisamos de luz e de um objeto…", "opaco", ["transparente"], "O opaco bloqueia a luz."],
    ] },
    { id: "sombra", titulo: "A sombra", sub: "Grande ou pequena.", icone: "🌗", hab: "sombra", banco: [
      ["🌅", "De manhã cedo, a sombra é…", "comprida", ["curtinha"], "Sol baixo."],
      ["🕛", "Perto do meio-dia, a sombra é…", "curtinha", ["comprida"], "Sol alto."],
      ["🔦", "Aproximando a lanterna do boneco, a sombra na parede fica…", "maior", ["menor"], "Mais perto da luz, sombra maior."],
      ["🧍", "A sombra fica sempre do lado…", "contrário da luz", ["da luz"], "Oposta à luz."],
    ] },
    { id: "sol", titulo: "O Sol aquece", sub: "Cuidados com o Sol.", icone: "🌞", hab: "sol", banco: [
      ["🖤", "Ao Sol, a camiseta preta…", "esquenta mais", ["esquenta menos"], "Escuro esquenta mais."],
      ["🏖️", "A areia da praia ao meio-dia fica…", "muito quente", ["gelada"], "O Sol aquece a areia."],
      ["🧴", "Protetor solar serve para…", "proteger a pele", ["esquentar mais"], "Protege a pele."],
      ["😎", "Olhar direto para o Sol…", "faz mal aos olhos", ["é seguro"], "Nunca olhe direto."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: luz e sombra", sub: "Ouça o pedido e toque nos certos na cena 3D.", icone: "🔦", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Mesa em 3D · toque nos itens" },
  mundo: { titulo: "No mundo: teatro, praia, quintal e escola", sub: "Luz e sombra estão em toda parte. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Num dia de sol, com um adulto, coloque um brinquedo no chão e contorne a sombra dele com giz às 9h, ao meio-dia e às 15h. Compare o tamanho e a direção das sombras.",
    situs: [
      { id: "teatro", e: "🎭", titulo: "Teatro de sombras", lido: "No teatro de sombras, Maya quer que o boneco apareça bem grande na parede.", texto: <p>Boneco grande na parede</p>, p: "O que ela deve fazer?", op: ["aproximar o boneco da lanterna", "afastar da lanterna", "apagar a lanterna"], certa: "aproximar o boneco da lanterna", explica: "Mais perto da luz, a sombra fica maior." },
      { id: "praia", e: "🏖️", titulo: "Na praia", lido: "Ao meio-dia, a areia queimou o pé de Rui.", texto: <p>Areia quente ao meio-dia</p>, p: "Por quê?", op: ["o Sol aquece a areia", "a areia é feita de fogo", "a água esquentou"], certa: "o Sol aquece a areia", explica: "O Sol aquece as superfícies." },
      { id: "quintal", e: "🏡", titulo: "No quintal", lido: "Às 4 da tarde, a sombra da árvore estava bem comprida.", texto: <p>Sombra comprida à tarde</p>, p: "Por que comprida?", op: ["o Sol estava baixo", "o Sol estava bem no alto", "não tinha Sol"], certa: "o Sol estava baixo", explica: "Sol baixo, sombra comprida." },
      { id: "escola", e: "🏫", titulo: "Na escola", lido: "Na educação física ao ar livre, a professora pediu boné e garrafinha de água.", texto: <p>Boné e água</p>, p: "Por quê?", op: ["para se proteger do Sol", "para enfeitar", "não precisa"], certa: "para se proteger do Sol", explica: "Proteção e hidratação." },
    ] },
  desafio: { chefe: "o Ladrão de Sombras", emoji: "🦹", sub: "Ele roubou as sombras da cidade! Descubra como as sombras se formam.", questoes: [
    { cena: "🔦", texto: "A lanterna é uma fonte de luz…", op: ["artificial", "natural", "que não ilumina"], certa: 0, hab: "fonte", passos: ["Foi feita pelas pessoas.", "Usa pilhas.", "Artificial!"] },
    { cena: "📕", texto: "O livro na frente da lanterna forma…", op: ["sombra, porque é opaco", "nada", "arco-íris"], certa: 0, hab: "passa", passos: ["O livro não deixa a luz passar.", "Ele é opaco.", "Forma sombra!"] },
    { cena: "🕛", texto: "Quando a sombra é mais curta?", op: ["perto do meio-dia", "de manhã cedo", "no fim da tarde"], certa: 0, hab: "sombra", passos: ["Depende da altura do Sol.", "Ao meio-dia o Sol está alto.", "Sombra curtinha!"] },
    { cena: "🖤👕", texto: "No Sol, qual camiseta esquenta mais?", op: ["a preta", "a branca", "as duas igual"], certa: 0, hab: "sol", passos: ["Cores escuras absorvem mais calor.", "A preta é escura.", "A preta!"] },
    { cena: "🧴", texto: "Como se proteger do Sol forte?", op: ["boné, protetor solar e sombra", "olhar para o Sol", "ficar ao Sol o dia todo"], certa: 0, hab: "sol", passos: ["O Sol forte faz mal à pele.", "Precisamos de proteção.", "Boné, protetor e sombra!"] },
  ] },
  resumo: {
    itens: [
      { t: "Fontes de luz", f: "natural ou artificial", ex: "Sol e vaga-lume; lâmpada e lanterna." },
      { t: "Transparente", f: "a luz passa", ex: "Vidro, água limpa." },
      { t: "Translúcido", f: "passa um pouco", ex: "Papel de seda, vidro fosco." },
      { t: "Opaco", f: "não passa: faz sombra", ex: "Madeira, livro, parede." },
      { t: "Sombra no dia", f: "muda com o Sol", ex: "Comprida de manhã e à tarde, curta ao meio-dia." },
      { t: "O Sol aquece", f: "cuidado!", ex: "Escuro esquenta mais. Boné, protetor e água." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "A Lua não é fonte de luz: ela reflete a luz do Sol." },
      { cor: "#f4a6c0", d: "Sombra não é um objeto: é o lugar onde a luz não chega." },
      { cor: "#a9d3f5", d: "Perto da lanterna a sombra fica maior, não menor." },
    ],
    habs: { fonte: "Fontes de luz", passa: "A luz passa?", sombra: "Sombras", sol: "O Sol aquece", estacao: "Luz e sombra", mundo: "Luz no mundo", lab: "Oficina" },
    links: [["/apostilas/brincando-com-a-sombra", "📘 Apostila Brincando com a Sombra, com o treino diário"], ["/trilhas/ciencias/2-ano#tema-3", "🗺️ A fase 3 na trilha de Ciências do 2º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function SombraViva() { return <VivaAlfa d={DADOS} />; }
