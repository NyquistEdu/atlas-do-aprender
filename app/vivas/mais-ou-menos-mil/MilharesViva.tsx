"use client";
import { Mesa3D, VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoMontar from "@/components/viva/EstacaoMontar";
import { erradas, ri, um, type CenaMesa } from "@/components/viva/mesa";

/** Número com ponto nos milhares, sempre no jeito brasileiro. */
const f = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const A = (n: number, rotulo?: string, destaque?: number, legenda?: string): CenaMesa => ({ tipo: "abaco", n, rotulo, destaque, legenda });
const nada = { itens: [], marca: [] };
const CENAS: CenaMesa[][] = [
  [A(900, "900"), A(1000), A(1000, "1.000")],
  [A(243516), A(243516, undefined, 0), A(243516, undefined, 2), A(243516, "243.516")],
  [A(304050), A(304050, undefined, 1), A(304050, "304.050")],
  [A(87300, "87.300"), A(125000, "125.000"), A(125000, "125.000 > 87.300")],
  [A(4820, "4.820"), A(4820, "4.820", 3), A(5000, "4.820 ≈ 5.000")],
];
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "mm-milhar", hist: "O ábaco marca 900. Cada argola da haste das centenas vale 100. Vamos colocar mais 100.", dica: "10 de uma ordem viram 1 da próxima.",
    passos: [{ p: "900 + 100 dá 10 centenas. O que acontece?", op: ["viram 1 unidade de milhar", "viram 1 dezena", "ficam 10 na haste"], certa: "viram 1 unidade de milhar", diz: "10 centenas = 1 milhar." }, { p: "O número agora é…", op: ["1.000", "10.000", "100"], certa: "1.000", diz: "Mil: 1 argola na haste do mil." }], fim: "10 centenas formam 1.000. Agrupar de 10 em 10 continua sempre!" },
  { ...nada, id: "mm-ler", hist: "Veja as argolas de cada haste. As três da esquerda são a classe dos milhares.", dica: "Leia a classe dos milhares, diga MIL e leia o resto.",
    passos: [{ p: "A haste da centena de milhar tem 2 argolas. Elas valem…", op: ["200.000", "200", "20.000"], certa: "200.000", diz: "2 centenas de milhar: 200.000." }, { p: "A haste do mil tem 3 argolas. Elas valem…", op: ["3.000", "300", "30.000"], certa: "3.000", diz: "3 unidades de milhar: 3.000." }, { p: "O número todo é…", op: ["243.516", "24.516", "2.435.160"], certa: "243.516", diz: "Duzentos e quarenta e três mil, quinhentos e dezesseis." }], fim: "Leia 243 mil, 516." },
  { ...nada, id: "mm-zeros", hist: "Este ábaco tem hastes vazias. Atenção aos zeros!", dica: "Haste vazia se escreve com 0.",
    passos: [{ p: "O que escrevemos na dezena de milhar?", op: ["0", "3", "nada"], certa: "0", diz: "A haste está vazia: 0." }, { p: "O número é…", op: ["304.050", "34.050", "304.005"], certa: "304.050", diz: "Trezentos e quatro mil e cinquenta." }], fim: "Cada zero segura o lugar de uma ordem." },
  { ...nada, id: "mm-comparar", hist: "Uma cidade tem 87.300 moradores e outra tem 125.000. Veja uma de cada vez.", dica: "Conte as ordens: quem tem mais ordens é maior.",
    passos: [{ p: "87.300 começa na dezena de milhar. E 125.000 começa na…", op: ["centena de milhar", "unidade de milhar", "dezena"], certa: "centena de milhar", diz: "125.000 tem 6 algarismos." }, { p: "Qual é maior?", op: ["125.000", "87.300"], certa: "125.000", diz: "6 algarismos valem mais que 5, mesmo com o 8 na frente." }], fim: "Mais ordens, número maior. Empatou? Compare da esquerda para a direita." },
  { ...nada, id: "mm-arredondar", hist: "O show teve 4.820 pessoas. O jornal quer um número redondo, no milhar mais próximo.", dica: "Olhe o algarismo da centena: 5 ou mais, sobe.",
    passos: [{ p: "4.820 está entre 4.000 e…", op: ["5.000", "4.900", "8.000"], certa: "5.000", diz: "Entre 4.000 e 5.000." }, { p: "A centena é 8. O milhar mais próximo é…", op: ["5.000", "4.000"], certa: "5.000", diz: "Faltam só 180 para 5.000." }], fim: "4.820 é mais ou menos 5.000." },
];
const VAL = [100000, 10000, 1000, 100, 10, 1];
const alg = (n: number) => String(n).padStart(6, "0").split("").map(Number);
function Estacao() {
  const b = (k: number, s: 1 | -1) => ({ rot: `${s > 0 ? "+" : "−"} ${f(VAL[k])}`, f: (e: number) => e + s * VAL[k], pode: (e: number) => (s > 0 ? alg(e)[k] < 9 : alg(e)[k] > 0) });
  return <EstacaoMontar<number> titulo="Jogo de contexto: o painel do estádio" icone="🏟️" aoVivo="Ábaco em 3D · monte o número" colunas={3}
    sub="O locutor fala o público do jogo. Coloque as argolas no ábaco para formar o número."
    nova={(i) => { const n = i < 2 ? ri(1, 9) * 1000 + ri(0, 9) * 100 + ri(1, 9) * 10 : ri(1, 4) * 100000 + ri(0, 5) * 10000 + ri(1, 5) * 1000 + um([0, ri(1, 5) * 100]) + ri(0, 4) * 10; const a = alg(n), N = ["centenas de milhar", "dezenas de milhar", "unidades de milhar", "centenas", "dezenas", "unidades"];
      return { pedido: `Público de hoje: ${f(n)} pessoas.`, inicio: 0, certo: (e) => e === n, ajuda: (e) => { const x = alg(e), k = a.findIndex((v, j) => v !== x[j]); return `Confira a haste das ${N[k]}: o algarismo ali é ${a[k]}.`; }, explica: `${f(n)} = ${a.map((v, k) => v * VAL[k]).filter(Boolean).map(f).join(" + ")}.` }; }}
    botoes={[0, 1, 2, 3, 4, 5].map((k) => b(k, 1)).concat([0, 1, 2, 3, 4, 5].map((k) => b(k, -1)))}
    cena={(e) => <Mesa3D cena={A(e)} altura={380} />} mostra={(e) => { const t = alg(e).reduce((x, y) => x + y, 0); return `${t} ${t === 1 ? "argola" : "argolas"}`; }} />;
}
const EXT: [string, number, number, number][] = [["trezentos e quatro mil e cinquenta", 304050, 34050, 304500], ["doze mil e oito", 12008, 1208, 12800], ["noventa mil e quatrocentos", 90400, 9400, 90040], ["cento e vinte mil e trinta", 120030, 12030, 120300], ["sete mil e sete", 7007, 707, 70007], ["quinhentos mil e duzentos", 500200, 50200, 520000], ["vinte e cinco mil e seis", 25006, 2506, 25600], ["oitocentos e um mil", 801000, 81000, 800100]];
const CAPA: CenaMesa[] = [A(1000, "1.000", undefined, "10 centenas viram 1 milhar."), A(243516, "243.516", undefined, "Duzentos e quarenta e três mil, quinhentos e dezesseis."), A(304050, "304.050", undefined, "As hastes vazias viram zeros."), A(999999, "999.999", undefined, "E se colocar mais 1? Um milhão!")];

const DADOS: DadosAlfa = {
  slug: "mais-ou-menos-mil", titulo: "Mais ou Menos Mil", kick: "Matemática · 5º ano · Fase 2", materia: "mat", serie: "5º ano",
  formula: "4.820 ≈ 5.000", mao: "números até a centena de milhar: ler, montar, comparar, arredondar e estimar",
  desc: { 2: "ábaco em 3D", 3: "4 jogos relâmpago", 4: "monte o público do estádio", 5: "cidade, estádio, viagem e rifa", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Painel do estádio", curto: "Estádio", icone: "🏟️" }, capa: [],
  capaCena: (leg) => <Mesa3D cena={CAPA[0]} altura={420} onCaso={(c) => leg(c.legenda || "")} casos={CAPA} />,
  oficina: { titulo: "Oficina: o ábaco dos milhares", sub: "Cada haste vale 10 vezes a da direita. Monte, leia e arredonde.", missoes: MISSOES, aoVivo: "Ábaco em 3D", cena: (mi, pi) => <Mesa3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} altura={380} /> },
  jogos: [
    { id: "valor", titulo: "Quanto vale?", sub: "O lugar do algarismo.", icone: "🔢", hab: "valor", banco: () => {
      const a = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5).slice(0, 6), n = Number(a.join("")), k = ri(0, 4), v = a[k] * VAL[k]; return ["🔢", `Em ${f(n)}, quanto vale o ${a[k]}?`, f(v), erradas(f(v), VAL.map((x) => f(a[k] * x))), `O ${a[k]} está na ordem que vale ${f(VAL[k])}: ${f(v)}.`]; } },
    { id: "ler", titulo: "Leia e escreva", sub: "Atenção aos zeros.", icone: "🗣️", hab: "ler", banco: () => { const q = um(EXT); return ["🗣️", `Como se escreve ${q[0]}?`, f(q[1]), [f(q[2]), f(q[3])], `${q[0]}: ${f(q[1])}.`]; } },
    { id: "arredondar", titulo: "Mais ou menos", sub: "Arredonde.", icone: "🎯", hab: "arredondar", banco: () => {
      const [p, nome] = um([[100, "centena"], [1000, "milhar"]] as [number, string][]); let n = ri(12, 98) * p / 10 * 10 + ri(1, p - 1); if (n % p === p / 2) n++; const r = Math.round(n / p) * p, o = r > n ? r - p : r + p;
      return ["🎯", `Arredonde ${f(n)} para a ${nome} mais próxima.`.replace("a milhar mais próxima", "o milhar mais próximo"), f(r), erradas(f(r), [f(o), f(r + 2 * p)]), `${f(n)} fica entre ${f(Math.min(r, o))} e ${f(Math.max(r, o))}, mais perto de ${f(r)}.`]; } },
    { id: "estimar", titulo: "Estime a conta", sub: "A resposta faz sentido?", icone: "🔭", hab: "estimar", banco: () => {
      const a = ri(2, 9) * 1000, b = ri(2, 9) * 1000, x = a + um([-1, 1]) * ri(20, 190), y = b + um([-1, 1]) * ri(20, 190), r = a + b; return ["🔭", `Sem armar a conta: ${f(x)} + ${f(y)} dá mais ou menos…`, f(r), erradas(f(r), [f(r * 10), f(r + 3000), f(r / 10)]), `${f(a)} + ${f(b)} = ${f(r)}.`]; } },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: cidade, estádio, viagem e rifa", sub: "Números grandes contam histórias. Acertar de primeira vale 3 estrelas.", mao: "Procure em notícias, embalagens ou placas 5 números maiores que 1.000. Escreva cada um por extenso e arredonde para o milhar mais próximo.", selo: "matemática de verdade",
    situs: [
      { id: "cidade", e: "🏙️", titulo: "Duas cidades", lido: "A cidade A tem 98.700 moradores. A cidade B tem 102.300.", texto: <p className="g4-conta">98.700 e 102.300</p>, p: "Qual tem mais moradores?", op: ["B", "A", "iguais"], certa: "B", explica: "102.300 tem centena de milhar; 98.700, não." },
      { id: "estadio", e: "🏟️", titulo: "O estádio", lido: "Cabem 40.000 pessoas no estádio. Foram vendidos 31.950 ingressos.", texto: <p className="g4-conta">40.000 − 31.950</p>, p: "Mais ou menos quantos lugares sobraram?", op: ["8.000", "800", "18.000"], certa: "8.000", explica: "31.950 ≈ 32.000. 40.000 − 32.000 = 8.000." },
      { id: "viagem", e: "🚚", titulo: "O caminhão", lido: "O caminhão andou 2.980 quilômetros em uma semana e 4.050 na outra.", texto: <p className="g4-conta">2.980 + 4.050</p>, p: "Estime o total.", op: ["7.000 km", "700 km", "6.000 km"], certa: "7.000 km", explica: "3.000 + 4.000 = 7.000." },
      { id: "rifa", e: "🎟️", titulo: "A rifa", lido: "Na calculadora, Pedro somou 1.990 mais 3.020 e apareceu 50.100.", texto: <p className="g4-conta">1.990 + 3.020 = 50.100?</p>, p: "Esse resultado faz sentido?", op: ["não, deve ser perto de 5.000", "sim", "não, deve ser perto de 500"], certa: "não, deve ser perto de 5.000", explica: "2.000 + 3.000 = 5.000. Ele digitou algo errado; o certo é 5.010." },
    ] },
  desafio: { chefe: "o Exagerado", emoji: "📣", sub: "Ele aumenta todos os números! Estime e descubra o valor certo.", questoes: [
    { cena: "🔢", texto: "Em 582.147, o 8 vale…", op: ["8.000", "80.000", "800"], certa: 1, hab: "valor", passos: ["O 8 está na dezena de milhar.", "8 × 10.000.", "80.000!"] },
    { cena: "🗣️", texto: "Seiscentos mil e quarenta se escreve…", op: ["600.040", "60.040", "600.400"], certa: 0, hab: "ler", passos: ["600 na classe dos milhares.", "040 na das unidades.", "600.040!"] },
    { cena: "🎯", texto: "37.461 no milhar mais próximo é…", op: ["38.000", "40.000", "37.000"], certa: 2, hab: "arredondar", passos: ["Entre 37.000 e 38.000.", "A centena é 4, menor que 5.", "37.000!"] },
    { cena: "🔭", texto: "6.120 + 2.890 é perto de…", op: ["9.000", "90.000", "7.000"], certa: 0, hab: "estimar", passos: ["6.120 ≈ 6.000.", "2.890 ≈ 3.000.", "9.000!"] },
    { cena: "➕", texto: "99.999 + 1 =", op: ["100.000", "99.991", "999.991"], certa: 0, hab: "valor", passos: ["10 unidades viram 1 dezena…", "…e a troca segue até o fim.", "100.000!"] },
  ] },
  resumo: { itens: [
    { t: "Milhar", f: "10 centenas = 1.000", ex: "Cada ordem vale 10 vezes a da direita." }, { t: "Classes", f: "leia de 3 em 3", ex: "243 mil, 516." }, { t: "Zeros", f: "guardam o lugar", ex: "304.050." },
    { t: "Comparar", f: "mais ordens, maior", ex: "125.000 > 87.300." }, { t: "Arredondar", f: "5 ou mais, sobe", ex: "4.820 ≈ 5.000." }, { t: "Estimar", f: "arredonde antes", ex: "3.912 + 5.078 ≈ 9.000." }],
    pegadinhas: [{ cor: "#f7d65a", d: "87.300 começa com 8, mas é menor que 125.000." }, { cor: "#f4a6c0", d: "Trezentos e quatro mil e cinquenta tem 6 algarismos: 304.050." }, { cor: "#a9d3f5", d: "Estimativa não é chute: é uma conta com números redondos." }],
    habs: { valor: "Valor do algarismo", ler: "Ler e escrever", arredondar: "Arredondar", estimar: "Estimar", estacao: "Painel do estádio", mundo: "Números grandes no mundo", lab: "Oficina" },
    links: [["/apostilas/mais-ou-menos-mil", "📘 Apostila Mais ou Menos Mil, com o treino diário"], ["/trilhas/matematica/5-ano#tema-2", "🗺️ A fase 2 na trilha de Matemática do 5º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function MilharesViva() { return <VivaAlfa d={DADOS} />; }
