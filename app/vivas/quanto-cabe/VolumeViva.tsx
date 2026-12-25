"use client";
import { Mesa3D, VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoMontar from "@/components/viva/EstacaoMontar";
import { erradas, ri, um, type CenaMesa } from "@/components/viva/mesa";

const Q = (c: number, l: number, a: number, x: { n?: number; caixa?: boolean; rotulo?: string; legenda?: string } = {}): CenaMesa => ({ tipo: "cubinhos", c, l, a, ...x });
const J = (itens: [number, number, string][], rotulo?: string, legenda?: string): CenaMesa => ({ tipo: "jarra", itens: itens.map(([ml, max, rot]) => ({ ml, max, rot })), rotulo, legenda });
const f = (n: number) => String(n).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const nada = { itens: [], marca: [] };
const CENAS: CenaMesa[][] = [
  [Q(4, 3, 1), Q(4, 3, 1), Q(4, 3, 2), Q(4, 3, 2, { rotulo: "24 cubinhos" })],
  [Q(5, 2, 3, { n: 10, caixa: true }), Q(5, 2, 3, { n: 10, caixa: true }), Q(5, 2, 3, { caixa: true }), Q(5, 2, 3, { rotulo: "5 × 2 × 3 = 30" })],
  [J([[1000, 1000, "1 litro"], [0, 1000, "vazia"]]), J([[500, 1000, "?"], [500, 1000, "?"]]), J([[250, 1000, "250 mL"], [250, 1000, "250 mL"], [250, 1000, "250 mL"], [250, 1000, "250 mL"]], "4 × 250 mL = 1 L")],
  [J([[1500, 2000, "1,5 L"], [1050, 2000, "1.050 mL"]]), J([[1500, 2000, "1,5 L"], [1050, 2000, "1.050 mL"]]), J([[1500, 2000, "1.500 mL"], [1050, 2000, "1.050 mL"]], "1,5 L é mais")],
  [Q(1, 1, 1), Q(1, 1, 1, { rotulo: "1 cm³ = 1 mL" }), J([[1000, 1000, "1.000 mL"]], "cubo de 10 cm = 1 L")],
];
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "qc-contar", hist: "Volume é o espaço que um objeto ocupa. Vamos medir com cubinhos iguais. Gire a cena!", dica: "Conte uma camada e veja quantas camadas há.",
    passos: [{ p: "Quantos cubinhos há nesta camada? São 4 em cada fila e 3 filas.", op: ["12", "7", "10"], certa: "12", diz: "4 × 3 = 12." }, { p: "Vamos colocar outra camada igual em cima. Serão quantos?", op: ["24", "14", "16"], certa: "24", diz: "12 + 12 = 24." }, { p: "Os cubinhos de baixo, que ficam escondidos, contam?", op: ["sim, eles ocupam espaço", "não, só os que aparecem"], certa: "sim, eles ocupam espaço", diz: "Todos contam, até os escondidos." }], fim: "Volume: 24 cubinhos." },
  { ...nada, id: "qc-caixa", hist: "A linha branca mostra uma caixa. Só a primeira camada está cheia.", dica: "Comprimento × largura dá uma camada. Vezes a altura dá tudo.",
    passos: [{ p: "A camada tem 5 de comprimento e 2 de largura. São…", op: ["10 cubinhos", "7 cubinhos", "52 cubinhos"], certa: "10 cubinhos", diz: "5 × 2 = 10." }, { p: "Cabem 3 camadas de altura. O volume da caixa é…", op: ["30", "13", "10"], certa: "30", diz: "3 × 10 = 30." }, { p: "A conta inteira é…", op: ["5 × 2 × 3", "5 + 2 + 3", "5 × 2 + 3"], certa: "5 × 2 × 3", diz: "Comprimento × largura × altura." }], fim: "Volume da caixa = comprimento × largura × altura." },
  { ...nada, id: "qc-litro", hist: "Capacidade é quanto cabe dentro. Esta jarra tem 1 litro de água.", dica: "1 litro = 1.000 mililitros.",
    passos: [{ p: "1 litro é o mesmo que…", op: ["1.000 mL", "100 mL", "10 mL"], certa: "1.000 mL", diz: "1 L = 1.000 mL." }, { p: "Dividimos igualmente em duas jarras. Cada uma ficou com…", op: ["500 mL", "200 mL", "50 mL"], certa: "500 mL", diz: "Metade de 1.000: 500 mL." }], fim: "Quatro copos de 250 mL também fazem 1 litro." },
  { ...nada, id: "qc-comparar", hist: "Qual jarra tem mais: a de 1,5 litro ou a de 1.050 mililitros?", dica: "Passe tudo para a mesma unidade.",
    passos: [{ p: "1,5 L é o mesmo que…", op: ["1.500 mL", "15 mL", "1.005 mL"], certa: "1.500 mL", diz: "1 litro (1.000) e meio (500)." }, { p: "Então tem mais a jarra de…", op: ["1,5 L", "1.050 mL"], certa: "1,5 L", diz: "1.500 mL é mais que 1.050 mL." }], fim: "Para comparar, use a mesma unidade." },
  { ...nada, id: "qc-ligar", hist: "Imagine que este cubinho tem 1 centímetro de cada lado e é oco.", dica: "Volume e capacidade se conversam.",
    passos: [{ p: "Dentro dele cabe só…", op: ["1 mL", "1 L", "100 mL"], certa: "1 mL", diz: "1 cm³ cabe 1 mL: umas 20 gotinhas." }, { p: "Num cubo com 10 cm de lado cabem 10 × 10 × 10 cubinhos. Ou seja…", op: ["1.000 mL = 1 litro", "100 mL", "30 mL"], certa: "1.000 mL = 1 litro", diz: "1.000 cm³ = 1.000 mL = 1 L." }], fim: "Um cubo de 10 cm de lado guarda exatamente 1 litro." },
];
type E = { c: number; l: number; a: number };
function Estacao() {
  const k = (q: keyof E, max: number) => ({ mais: (e: E) => ({ ...e, [q]: e[q] + 1 }), menos: (e: E) => ({ ...e, [q]: e[q] - 1 }), pm: (e: E) => e[q] < max, pn: (e: E) => e[q] > 1 });
  const c = k("c", 6), l = k("l", 5), a = k("a", 5);
  return <EstacaoMontar<E> titulo="Jogo de contexto: a fábrica de caixas" icone="📦" aoVivo="Cubinhos em 3D · monte a caixa" colunas={3}
    sub="O cliente diz quantos cubinhos cabem e uma medida. Monte a caixa! Às vezes há mais de um jeito."
    nova={(i) => { const alt = ri(2, 4), C = ri(2, 5), L = ri(2, 4), v = C * L * alt; return i % 2 === 0
      ? { pedido: `Monte uma caixa de volume ${v} com ${alt} ${alt === 1 ? "camada" : "camadas"} de altura.`, inicio: { c: 1, l: 1, a: 1 }, certo: (e) => e.a === alt && e.c * e.l * e.a === v, ajuda: (e) => (e.a !== alt ? `A altura precisa ser ${alt}.` : `Cada camada precisa ter ${v / alt} cubinhos. A sua tem ${e.c * e.l}.`), explica: `${v / alt} em cada camada × ${alt} camadas = ${v}.` }
      : { pedido: `Monte uma caixa com ${C} de comprimento, ${L} de largura e volume ${v}.`, inicio: { c: 1, l: 1, a: 1 }, certo: (e) => e.c === C && e.l === L && e.a === alt, ajuda: (e) => (e.c !== C ? `O comprimento é ${C}.` : e.l !== L ? `A largura é ${L}.` : `Cada camada tem ${C * L}. Quantas camadas fazem ${v}?`), explica: `${C} × ${L} × ${alt} = ${v}.` }; }}
    botoes={[{ rot: "+ comprimento", f: c.mais, pode: c.pm }, { rot: "+ largura", f: l.mais, pode: l.pm }, { rot: "+ altura", f: a.mais, pode: a.pm }, { rot: "− comprimento", f: c.menos, pode: c.pn }, { rot: "− largura", f: l.menos, pode: l.pn }, { rot: "− altura", f: a.menos, pode: a.pn }]}
    cena={(e) => <Mesa3D cena={Q(e.c, e.l, e.a)} altura={380} />} mostra={(e) => `${e.c} de comprimento, ${e.l} de largura, ${e.a} de altura`} />;
}
const CAPA: CenaMesa[] = [Q(4, 3, 1, { legenda: "Uma camada: 4 × 3 = 12 cubinhos." }), Q(4, 3, 3, { legenda: "Três camadas: 12 × 3 = 36." }), Q(5, 2, 3, { n: 10, caixa: true, legenda: "Quantos ainda cabem na caixa?" }), Q(3, 3, 3, { legenda: "3 × 3 × 3 = 27: um cubo grande." })];

const DADOS: DadosAlfa = {
  slug: "quanto-cabe", titulo: "Quanto Cabe?", kick: "Matemática · 5º ano · Fase 3", materia: "mat", serie: "5º ano",
  formula: "volume = comprimento × largura × altura", mao: "volume com cubinhos e camadas, litro e mililitro, e a ligação entre os dois",
  desc: { 2: "cubinhos e jarras em 3D", 3: "4 jogos relâmpago", 4: "monte caixas por encomenda", 5: "aquário, festa, garrafinha e mudança", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Fábrica de caixas", curto: "Caixas", icone: "📦" }, capa: [],
  capaCena: (leg) => <Mesa3D cena={CAPA[0]} altura={420} onCaso={(c) => leg(c.legenda || "")} casos={CAPA} />,
  oficina: { titulo: "Oficina: camadas e jarras", sub: "Gire a pilha, conte por camadas e descubra quanto cabe em cada recipiente.", missoes: MISSOES, aoVivo: "Volume e capacidade em 3D", cena: (mi, pi) => <Mesa3D key={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)].tipo} cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} altura={380} /> },
  jogos: [
    { id: "volume", titulo: "Volume da caixa", sub: "C × L × A.", icone: "📦", hab: "volume", banco: () => { const c = ri(2, 6), l = ri(2, 5), a = ri(2, 5), v = c * l * a; return ["📦", `Caixa de ${c} por ${l} por ${a} cubinhos. Quantos cabem?`, String(v), erradas(v, [c + l + a, c * l + a, v + c * l, v - c * l, c * l]), `${c} × ${l} = ${c * l} na camada; × ${a} camadas = ${v}.`]; } },
    { id: "camadas", titulo: "Camadas", sub: "Conte sem ver tudo.", icone: "🧱", hab: "camadas", banco: () => { const k = ri(4, 12), a = ri(2, 5), v = k * a; if (Math.random() < 0.5) return ["🧱", `Cada camada tem ${k} cubinhos. São ${a} camadas. Volume?`, String(v), erradas(v, [k + a, v + k, v - k, v + a]), `${k} × ${a} = ${v}.`]; return ["🧱", `Volume ${v}, com ${k} cubinhos em cada camada. Quantas camadas?`, String(a), erradas(a, [a + 1, a - 1, a + 2, k]), `${v} ÷ ${k} = ${a}.`]; } },
    { id: "converter", titulo: "Litro e mililitro", sub: "1 L = 1.000 mL.", icone: "🥛", hab: "converter", banco: () => { const m = um([250, 500, 750, 1500, 2000, 2500, 3000, 4500, 1250]), L = `${f(m / 1000)} L`, M = `${f(m)} mL`; return Math.random() < 0.5 ? ["🥛", `${L} é o mesmo que…`, M, erradas(M, [`${f(m * 10)} mL`, `${f(m / 10)} mL`]), `${L} × 1.000 = ${M}.`] : ["🥛", `${M} é o mesmo que…`, L, erradas(L, [`${f(m / 100)} L`, `${f(m / 10000)} L`]), `${f(m)} ÷ 1.000 = ${L}.`]; } },
    { id: "unidade", titulo: "Qual a medida?", sub: "Volume e capacidade.", icone: "📏", hab: "unidade", banco: [
      ["🥄", "Numa colher de sopa cabem uns…", "15 mL", ["15 L", "1.500 mL"], "A colher de sopa leva cerca de 15 mL."], ["🪣", "Num balde de limpeza cabem uns…", "10 L", ["10 mL", "100 mL"], "Baldes levam vários litros."], ["🥤", "Num copo comum cabem uns…", "200 mL", ["2 L", "20 L"], "Cerca de 200 mL."], ["🧊", "Um cubo de 10 cm de lado guarda…", "1 L", ["10 mL", "100 L"], "10 × 10 × 10 = 1.000 cm³ = 1 L."], ["🎲", "1 cm³ guarda…", "1 mL", ["1 L", "10 mL"], "1 cm³ = 1 mL."], ["🥫", "500 cm³ guardam…", "500 mL", ["5 L", "50 mL"], "Cada cm³ é 1 mL."]] },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: aquário, festa, garrafinha e mudança", sub: "Medir espaço resolve problemas de verdade. Acertar de primeira vale 3 estrelas.", mao: "Com um copo medidor, descubra quantos mililitros cabem em 4 recipientes da cozinha. Antes de medir, dê um palpite e anote. Quem chegou mais perto?", selo: "matemática de verdade",
    situs: [
      { id: "aquario", e: "🐠", titulo: "O aquário", lido: "O aquário de Téo mede 40 centímetros de comprimento, 20 de largura e 25 de altura.", texto: <p className="g4-conta">40 × 20 × 25 cm</p>, p: "Quantos litros cabem nele?", op: ["20 L", "85 L", "200 L"], certa: "20 L", explica: "40 × 20 × 25 = 20.000 cm³ = 20.000 mL = 20 L." },
      { id: "suco", e: "🧃", titulo: "A festa", lido: "Para a festa há 3 litros de suco. Cada copo leva 200 mililitros.", texto: <p className="g4-conta">3 L em copos de 200 mL</p>, p: "Quantos copos dá para encher?", op: ["15", "6", "150"], certa: "15", explica: "3.000 ÷ 200 = 15 copos." },
      { id: "agua", e: "🚰", titulo: "A garrafinha", lido: "A garrafinha de Maya tem 500 mililitros. Ela encheu a garrafinha 3 vezes no dia.", texto: <p className="g4-conta">3 × 500 mL</p>, p: "Quanto ela bebeu, se tomou tudo?", op: ["1,5 L", "15 L", "150 mL"], certa: "1,5 L", explica: "3 × 500 = 1.500 mL = 1,5 L." },
      { id: "mudanca", e: "🚚", titulo: "A mudança", lido: "No baú do caminhão cabem 6 caixas no comprimento, 3 na largura e 4 na altura.", texto: <p className="g4-conta">6 × 3 × 4</p>, p: "Quantas caixas cabem?", op: ["72", "13", "22"], certa: "72", explica: "6 × 3 = 18 por camada; 18 × 4 = 72." },
    ] },
  desafio: { chefe: "o Escondedor de Cubos", emoji: "🧊", sub: "Ele esconde cubinhos atrás da pilha! Conte por camadas.", questoes: [
    { cena: "📦", texto: "Caixa de 4 × 4 × 4 cubinhos. Volume?", op: ["12", "64", "16"], certa: 1, hab: "volume", passos: ["Uma camada: 4 × 4 = 16.", "4 camadas.", "64!"] },
    { cena: "🧱", texto: "Volume 60, base com 20 cubinhos. Altura?", op: ["3", "40", "80"], certa: 0, hab: "camadas", passos: ["Cada camada tem 20.", "60 ÷ 20.", "3!"] },
    { cena: "🥛", texto: "2,5 L =", op: ["25 mL", "250 mL", "2.500 mL"], certa: 2, hab: "converter", passos: ["2 L = 2.000 mL.", "Meio litro = 500 mL.", "2.500 mL!"] },
    { cena: "🥤", texto: "Quantos copos de 250 mL enchem 2 litros?", op: ["8", "4", "500"], certa: 0, hab: "converter", passos: ["4 copos fazem 1 litro.", "2 litros: o dobro.", "8!"] },
    { cena: "🧊", texto: "Uma caixa de 10 × 10 × 20 cm guarda…", op: ["2 L", "40 mL", "20 L"], certa: 0, hab: "unidade", passos: ["10 × 10 × 20 = 2.000 cm³.", "2.000 mL.", "2 L!"] },
  ] },
  resumo: { itens: [
    { t: "Volume", f: "espaço que ocupa", ex: "Conte também os cubinhos escondidos." }, { t: "Caixa", f: "comprimento × largura × altura", ex: "5 × 2 × 3 = 30." }, { t: "Camadas", f: "uma camada × quantas há", ex: "12 por camada, 2 camadas: 24." },
    { t: "Capacidade", f: "quanto cabe dentro", ex: "Litros e mililitros." }, { t: "Converter", f: "1 L = 1.000 mL", ex: "1,5 L = 1.500 mL." }, { t: "A ligação", f: "1 cm³ = 1 mL", ex: "Cubo de 10 cm: 1 litro." }],
    pegadinhas: [{ cor: "#f7d65a", d: "Não some as medidas: 4 × 3 × 2 é 24, e não 9." }, { cor: "#f4a6c0", d: "Copo mais alto nem sempre leva mais: a largura também conta." }, { cor: "#a9d3f5", d: "1,5 L é 1.500 mL, e não 1.005 mL." }],
    habs: { volume: "Volume da caixa", camadas: "Camadas", converter: "Litro e mililitro", unidade: "Volume e capacidade", estacao: "Fábrica de caixas", mundo: "Medidas no mundo", lab: "Oficina" },
    links: [["/apostilas/quanto-cabe", "📘 Apostila Quanto Cabe?, com o treino diário"], ["/trilhas/matematica/5-ano#tema-3", "🗺️ A fase 3 na trilha de Matemática do 5º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function VolumeViva() { return <VivaAlfa d={DADOS} />; }
