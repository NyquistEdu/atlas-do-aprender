"use client";
import { Mesa3D, VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoMontar from "@/components/viva/EstacaoMontar";
import { erradas, ri, um, type CenaMesa } from "@/components/viva/mesa";

const R = (notas: number[], moedas: number[] = [], rotulo?: string): CenaMesa => ({ tipo: "dinheiro", notas, moedas, rotulo });
const nada = { itens: [], marca: [] };
const CENAS: CenaMesa[][] = [
  [R([20, 5, 2, 2]), R([20, 5, 2, 2]), R([20, 5, 2, 2]), R([20, 5, 2, 2], [], "R$ 29")],
  [R([10]), R([5, 5]), R([5, 5]), R([2, 2, 2, 2, 2], [], "também R$ 10")],
  [R([], [50, 50]), R([], [50, 50]), R([], [25, 25, 25, 25]), R([], [100], "100 centavos = R$ 1")],
  [R([10, 5]), R([10, 5]), R([10, 5, 2], [100], "R$ 18")],
  [R([20]), R([20]), R([5, 2], [], "troco: R$ 7")],
];
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "co-contar", hist: "Téo abriu o cofrinho e achou estas notas. Quanto ele tem?", dica: "Comece pela nota de maior valor e vá somando.",
    passos: [{ p: "Por qual nota é mais fácil começar?", op: ["a de 20", "a de 2", "tanto faz, sem contar"], certa: "a de 20", diz: "Pela maior: 20." }, { p: "20 + 5 =", op: ["25", "205", "15"], certa: "25", diz: "20 + 5 = 25." }, { p: "Agora as duas de 2: 25 + 2 + 2 =", op: ["29", "27", "31"], certa: "29", diz: "25, 27, 29 reais." }], fim: "Do maior para o menor: 20, 25, 27, 29. Téo tem R$ 29." },
  { ...nada, id: "co-trocar", hist: "Uma nota de 10 reais pode virar outras notas com o mesmo valor.", dica: "O valor total não pode mudar.",
    passos: [{ p: "10 reais são quantas notas de 5?", op: ["2", "5", "10"], certa: "2", diz: "5 + 5 = 10." }, { p: "Duas notas de 5 valem mais que uma de 10?", op: ["valem igual", "valem mais", "valem menos"], certa: "valem igual", diz: "Mais notas, mesmo valor." }, { p: "E quantas notas de 2 fazem 10 reais?", op: ["5", "2", "4"], certa: "5", diz: "2 + 2 + 2 + 2 + 2 = 10." }], fim: "Notas diferentes podem formar o mesmo valor." },
  { ...nada, id: "co-centavos", hist: "Agora as moedas de centavos.", dica: "1 real tem 100 centavos.",
    passos: [{ p: "Duas moedas de 50 centavos valem…", op: ["1 real", "50 centavos", "2 reais"], certa: "1 real", diz: "50 + 50 = 100 centavos = 1 real." }, { p: "Quantas moedas de 25 centavos fazem 1 real?", op: ["4", "2", "10"], certa: "4", diz: "25 + 25 + 25 + 25 = 100." }, { p: "R$ 3,50 se lê…", op: ["três reais e cinquenta centavos", "trinta e cinco reais", "trezentos e cinquenta reais"], certa: "três reais e cinquenta centavos", diz: "Antes da vírgula, reais; depois, centavos." }], fim: "100 centavos = 1 real." },
  { ...nada, id: "co-falta", hist: "Bia quer um livro de R$ 18. Ela tem estas notas.", dica: "Conte quanto ela tem e compare com o preço.",
    passos: [{ p: "Quanto Bia tem?", op: ["R$ 15", "R$ 18", "R$ 105"], certa: "R$ 15", diz: "10 + 5 = 15 reais." }, { p: "Dá para comprar? Quanto falta?", op: ["não, faltam R$ 3", "sim, sobra R$ 3", "não, faltam R$ 13"], certa: "não, faltam R$ 3", diz: "15 + 3 = 18." }], fim: "Com mais 3 reais, ela chega a R$ 18." },
  { ...nada, id: "co-troco", hist: "O lanche custa R$ 13. Lucas pagou com uma nota de 20.", dica: "Conte do preço até o valor que foi pago.",
    passos: [{ p: "Ele pagou mais que o preço. Vai receber…", op: ["troco", "outra conta", "nada"], certa: "troco", diz: "Pagou a mais, recebe troco." }, { p: "De 13 até 20, quanto é?", op: ["7", "13", "8"], certa: "7", diz: "13 + 7 = 20. O troco é R$ 7." }], fim: "Preço + troco = valor pago: 13 + 7 = 20." },
];

const total = (l: number[]) => l.reduce((s, x) => s + x, 0);
const LOJA = [["um boné", 23], ["um livro", 28], ["um quebra-cabeça", 34], ["um suco", 6], ["uma bola", 41], ["um estojo", 17], ["um caderno", 12], ["um pião", 8], ["uma pipa", 9], ["uma mochila", 56]] as const;
function Estacao() {
  const poe = (v: number) => ({ rot: `+ R$ ${v}`, f: (e: number[]) => [...e, v].sort((a, b) => b - a), pode: (e: number[]) => e.length < 14 });
  return <EstacaoMontar<number[]> titulo="Jogo de contexto: a lojinha" icone="🛍️" aoVivo="Balcão em 3D · pague o valor certinho" colunas={3}
    sub="Coloque notas e moedas no balcão até chegar ao preço exato, sem troco. Há mais de um jeito certo!"
    nova={(i) => { const [n, p] = i < 2 ? um(LOJA.filter((x) => x[1] < 15)) : um(LOJA); return { pedido: `Pague ${n} que custa R$ ${p}.`, inicio: [], certo: (e) => total(e) === p,
      ajuda: (e) => { const t = total(e); return t < p ? `Você colocou R$ ${t}. Faltam R$ ${p - t}.` : `Você colocou R$ ${t}. Passou R$ ${t - p}: tire alguma nota.`; }, explica: `R$ ${p} certinho! Será que dá para pagar com outras notas?` }; }}
    botoes={[poe(20), poe(10), poe(5), poe(2), poe(1), { rot: "tirar a menor", f: (e) => e.slice(0, -1), pode: (e) => e.length > 0 }, { rot: "tirar a maior", f: (e) => e.slice(1), pode: (e) => e.length > 0 }]}
    cena={(e) => <Mesa3D cena={R(e.filter((x) => x > 1), e.filter((x) => x === 1).map(() => 100))} altura={380} />}
    mostra={(e) => (e.length ? `${e.length} ${e.length === 1 ? "peça" : "peças"} no balcão. Some para conferir!` : "nada ainda")} />;
}

const CAPA: CenaMesa[] = [{ ...R([20, 5, 2, 2]), legenda: "Conte da maior para a menor: 20, 25, 27, 29." }, { ...R([5, 5]), legenda: "5 + 5 vale o mesmo que uma de 10." }, { ...R([], [50, 25, 25]), legenda: "100 centavos formam 1 real." }, { ...R([5, 2], [], "troco"), legenda: "Pagou 20 por 13: o troco é 7." }];
const DADOS: DadosAlfa = {
  slug: "no-cofrinho", titulo: "No Cofrinho", kick: "Matemática · 2º ano · Fase 3", materia: "mat", serie: "2º ano",
  formula: "preço + troco = valor pago", mao: "notas e moedas do real: contar, trocar, pagar, conferir o troco e guardar",
  desc: { 2: "dinheiro de brinquedo em 3D", 3: "4 jogos relâmpago", 4: "pague o preço certinho", 5: "cantina, padaria, cofrinho e mercado", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "A lojinha", curto: "Lojinha", icone: "🛍️" }, capa: [],
  capaCena: (leg) => <Mesa3D cena={CAPA[0]} altura={420} onCaso={(c) => leg(c.legenda || "")} casos={CAPA} />,
  oficina: { titulo: "Oficina: o dinheiro na mesa", sub: "Conte, troque e calcule o troco com dinheiro de brinquedo em 3D.", missoes: MISSOES, aoVivo: "Dinheiro de brinquedo em 3D",
    cena: (mi, pi) => <Mesa3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} altura={380} /> },
  jogos: [
    { id: "contar", titulo: "Quanto tem?", sub: "Da maior para a menor.", icone: "💵", hab: "contar", banco: () => {
      const l = [um([10, 20, 50]), um([5, 10]), um([2, 5]), 2].sort((a, b) => b - a), t = total(l); return ["💵", `Notas de ${l.slice(0, -1).join(", ")} e ${l[l.length - 1]}. Quanto dá?`, `R$ ${t}`, erradas(`R$ ${t}`, [`R$ ${t + 2}`, `R$ ${t - 2}`, `R$ ${t + 10}`]), `Somando da maior para a menor: ${l.join(" + ")} = ${t} reais.`]; } },
    { id: "trocas", titulo: "Mesmo valor", sub: "Trocar sem perder.", icone: "🔁", hab: "trocas", banco: [
      ["🔁", "Uma nota de 20 vale o mesmo que…", "duas de 10", ["duas de 5", "dez de 5"], "10 + 10 = 20."], ["🔁", "Uma nota de 50 vale o mesmo que…", "cinco de 10", ["duas de 20", "cinco de 5"], "5 vezes 10 é 50."],
      ["🔁", "Uma nota de 10 vale o mesmo que…", "cinco de 2", ["duas de 2", "cinco de 5"], "2 + 2 + 2 + 2 + 2 = 10."], ["🔁", "Uma nota de 20 vale o mesmo que…", "quatro de 5", ["quatro de 10", "duas de 5"], "5 + 5 + 5 + 5 = 20."],
      ["🔁", "Uma nota de 100 vale o mesmo que…", "duas de 50", ["duas de 20", "cinco de 10"], "50 + 50 = 100."], ["🔁", "Quantas notas de 5 formam 10 reais?", "2", ["5", "10"], "5 + 5 = 10."]] },
    { id: "centavos", titulo: "Centavos", sub: "100 fazem 1 real.", icone: "🪙", hab: "centavos", banco: [
      ["🪙", "Quantos centavos tem 1 real?", "100", ["10", "50"], "1 real = 100 centavos."], ["🪙", "Duas moedas de 25 centavos são…", "50 centavos", ["1 real", "27 centavos"], "25 + 25 = 50."], ["🪙", "Dez moedas de 10 centavos são…", "1 real", ["10 reais", "20 centavos"], "10 vezes 10 é 100 centavos."],
      ["🏷️", "R$ 2,50 é…", "2 reais e 50 centavos", ["250 reais", "25 reais"], "Antes da vírgula, reais; depois, centavos."], ["🏷️", "Qual é mais caro?", "R$ 5,00", ["R$ 4,90"], "5 reais é mais que 4 reais e 90 centavos."], ["🪙", "Uma moeda de 50 e duas de 25 são…", "1 real", ["75 centavos", "2 reais"], "50 + 25 + 25 = 100 centavos."]] },
    { id: "troco", titulo: "Qual é o troco?", sub: "Do preço até o valor pago.", icone: "🧾", hab: "troco", banco: () => {
      const pago = um([10, 20, 50]), p = ri(Math.max(2, pago - 18), pago - 1), t = pago - p; return ["🧾", `Custa R$ ${p}. Paguei com R$ ${pago}. O troco é…`, `R$ ${t}`, erradas(`R$ ${t}`, [`R$ ${t + 1}`, `R$ ${t + 10}`, `R$ ${p}`, `R$ ${Math.max(1, t - 1)}`]), `${p} + ${t} = ${pago}.`]; } },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: cantina, padaria, cofrinho e mercado", sub: "Dinheiro é matemática todo dia. Acertar de primeira vale 3 estrelas.", mao: "Monte uma lojinha em casa com etiquetas de preço de R$ 1 a R$ 20 e dinheiro de papel. Um vende e o outro compra. Quem vende confere o troco em voz alta.", selo: "matemática de verdade",
    situs: [
      { id: "cantina", e: "🥪", titulo: "Na cantina", lido: "O sanduíche custa 8 reais e o suco custa 5 reais.", texto: <p className="g4-conta">R$ 8 + R$ 5</p>, p: "Quanto custa o lanche completo?", op: ["R$ 13", "R$ 12", "R$ 85"], certa: "R$ 13", explica: "8 + 5 = 13 reais." },
      { id: "padaria", e: "🥖", titulo: "Na padaria", lido: "Os pães custaram 6 reais. Nina pagou com uma nota de 10.", texto: <p className="g4-conta">R$ 10 − R$ 6</p>, p: "Quanto ela recebe de troco?", op: ["R$ 4", "R$ 6", "R$ 16"], certa: "R$ 4", explica: "6 + 4 = 10." },
      { id: "cofre", e: "🐷", titulo: "O cofrinho", lido: "Pedro guarda 5 reais por semana. Ele quer um jogo de 30 reais.", texto: <p className="g4-conta">5, 10, 15, 20…</p>, p: "Em quantas semanas ele consegue?", op: ["6", "5", "30"], certa: "6", explica: "5, 10, 15, 20, 25, 30: seis semanas." },
      { id: "mercado", e: "🛒", titulo: "Preciso ou quero?", lido: "Com pouco dinheiro, a família precisa escolher entre arroz e um enfeite.", texto: <p>arroz ou enfeite?</p>, p: "O que é preciso comprar primeiro?", op: ["arroz", "o enfeite"], certa: "arroz", explica: "Primeiro o que precisamos; depois, se der, o que queremos." },
    ] },
  desafio: { chefe: "o Trocador Trapalhão", emoji: "🤹", sub: "Ele devolve o troco sempre errado! Confira cada conta.", questoes: [
    { cena: "💵💵", texto: "Duas notas de 20 e uma de 5 são…", op: ["R$ 25", "R$ 45", "R$ 40"], certa: 1, hab: "contar", passos: ["20 + 20 = 40.", "40 + 5 = 45.", "R$ 45!"] },
    { cena: "🔁", texto: "O que vale mais: cinco notas de 2 ou uma nota de 10?", op: ["cinco de 2", "a de 10", "valem igual"], certa: 2, hab: "trocas", passos: ["5 notas de 2: 10 reais.", "1 nota de 10: 10 reais.", "Valem igual!"] },
    { cena: "🪙", texto: "Quantas moedas de 50 centavos fazem 2 reais?", op: ["4", "2", "5"], certa: 0, hab: "centavos", passos: ["2 moedas fazem 1 real.", "Para 2 reais, o dobro.", "4 moedas!"] },
    { cena: "🧾", texto: "Custa R$ 34. Pagou com R$ 50. O troco é…", op: ["R$ 26", "R$ 16", "R$ 84"], certa: 1, hab: "troco", passos: ["De 34 até 40: 6.", "De 40 até 50: 10.", "6 + 10 = 16!"] },
    { cena: "🛍️", texto: "Tenho R$ 20 e o brinquedo custa R$ 27. Faltam…", op: ["R$ 7", "R$ 17", "R$ 47"], certa: 0, hab: "troco", passos: ["De 20 até 27.", "20 + 7 = 27.", "Faltam R$ 7!"] },
  ] },
  resumo: { itens: [
    { t: "Contar dinheiro", f: "da maior para a menor", ex: "20, 25, 27, 29." }, { t: "Trocar", f: "o valor não muda", ex: "10 = 5 + 5 = 2 + 2 + 2 + 2 + 2." }, { t: "Centavos", f: "100 centavos = 1 real", ex: "4 moedas de 25." },
    { t: "Ler preços", f: "reais, vírgula, centavos", ex: "R$ 3,50: três reais e cinquenta." }, { t: "Troco", f: "valor pago − preço", ex: "20 − 13 = 7." }, { t: "Preciso ou quero?", f: "escolher e guardar", ex: "R$ 5 por semana: em 6 semanas, R$ 30." }],
    pegadinhas: [{ cor: "#f7d65a", d: "Mais notas não quer dizer mais dinheiro." }, { cor: "#f4a6c0", d: "Uma moeda de 50 centavos vale menos que uma de 1 real, mesmo com o número maior." }, { cor: "#a9d3f5", d: "O troco não é o preço: é o que sobra do que foi pago." }],
    habs: { contar: "Contar dinheiro", trocas: "Trocas", centavos: "Centavos", troco: "Troco", estacao: "A lojinha", mundo: "Dinheiro no mundo", lab: "Oficina" },
    links: [["/apostilas/no-cofrinho", "📘 Apostila No Cofrinho, com o treino diário"], ["/laboratorios/mercadinho-virtual", "🛒 Mercadinho virtual"], ["/trilhas/matematica/2-ano#tema-3", "🗺️ A fase 3 na trilha de Matemática do 2º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function DinheiroViva() { return <VivaAlfa d={DADOS} />; }
