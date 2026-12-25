"use client";
import { Mesa3D, VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoMontar from "@/components/viva/EstacaoMontar";
import { erradas, ri, um, type CenaMesa, type CorMesa } from "@/components/viva/mesa";

const P = (potes: [number, number, string?][], rotulo?: string, legenda?: string): CenaMesa => ({ tipo: "pote", potes: potes.map(([azul, vermelha, rot]) => ({ azul, vermelha, rot })), rotulo, legenda });
const R = (partes: CorMesa[], rotulo?: string, legenda?: string): CenaMesa => ({ tipo: "roleta", partes, rotulo, legenda });
const nada = { itens: [], marca: [] };
const CENAS: CenaMesa[][] = [
  [P([[6, 0]]), P([[6, 0]]), P([[3, 3]]), P([[3, 3]], "possível")],
  [P([[2, 4, "pote A"], [5, 1, "pote B"]]), P([[2, 4, "pote A"], [5, 1, "pote B"]]), P([[2, 4, "2 de 6"], [5, 1, "5 de 6"]])],
  [R(["azul", "amarelo", "vermelho", "verde"]), R(["azul", "amarelo", "vermelho", "verde"]), R(["azul", "azul", "azul", "vermelho"]), R(["azul", "azul", "azul", "vermelho"], "não é justo")],
  [P([[3, 5]]), P([[3, 5]]), P([[3, 5]]), P([[3, 5]], "azul: 3/8")],
  [R(["azul", "vermelho"]), R(["azul", "vermelho"]), R(["azul", "vermelho"], "1/2 para cada")],
];
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "ch-certo", hist: "Vamos tirar uma bolinha do pote de olhos fechados. Neste pote, todas são azuis.", dica: "Certo: acontece sempre. Impossível: não acontece nunca.",
    passos: [{ p: "Tirar uma bolinha azul é…", op: ["certo", "impossível", "possível, mas não certo"], certa: "certo", diz: "Só há azuis: é certo." }, { p: "E tirar uma vermelha?", op: ["impossível", "certo", "muito provável"], certa: "impossível", diz: "Não há nenhuma vermelha." }, { p: "Agora há 3 azuis e 3 vermelhas. Tirar azul é…", op: ["possível, mas não certo", "certo", "impossível"], certa: "possível, mas não certo", diz: "Pode sair azul ou vermelha." }], fim: "Certo, possível e impossível." },
  { ...nada, id: "ch-potes", hist: "Você ganha se tirar uma azul. Pode escolher o pote A ou o pote B.", dica: "Os dois potes têm 6 bolinhas. Compare as azuis.",
    passos: [{ p: "Qual pote dá mais chance de azul?", op: ["o pote B", "o pote A", "tanto faz"], certa: "o pote B", diz: "5 azuis em 6 é mais que 2 em 6." }, { p: "No pote B, é garantido sair azul?", op: ["não, há 1 vermelha", "sim"], certa: "não, há 1 vermelha", diz: "Muito provável não é certo." }], fim: "Mais provável não quer dizer garantido." },
  { ...nada, id: "ch-justo", hist: "Num jogo de roleta, cada criança escolhe uma cor. Ganha quem tiver a cor que parar na seta.", dica: "Justo: todos com a mesma chance.",
    passos: [{ p: "Quantos resultados são possíveis?", op: ["4", "1", "2"], certa: "4", diz: "Azul, amarelo, vermelho e verde." }, { p: "As 4 partes são do mesmo tamanho. O jogo é…", op: ["justo", "injusto"], certa: "justo", diz: "Cada cor tem a mesma chance: 1 em 4." }, { p: "Agora 3 partes são azuis e 1 é vermelha. Azul contra vermelho é…", op: ["injusto: azul tem mais chance", "justo: são 2 cores"], certa: "injusto: azul tem mais chance", diz: "Azul tem 3 chances; vermelho, só 1." }], fim: "Olhe o tamanho das partes, e não só quantas cores há." },
  { ...nada, id: "ch-fracao", hist: "A chance também se escreve com fração. Veja este pote.", dica: "Em cima, os resultados que você quer. Embaixo, todos.",
    passos: [{ p: "Quantas bolinhas há ao todo?", op: ["8", "5", "3"], certa: "8", diz: "3 + 5 = 8." }, { p: "Quantas são azuis?", op: ["3", "5", "8"], certa: "3", diz: "3 azuis." }, { p: "A chance de tirar azul é…", op: ["3/8", "3/5", "8/3"], certa: "3/8", diz: "3 em 8. Cuidado: não é 3/5!" }], fim: "Chance = resultados que quero / todos os resultados." },
  { ...nada, id: "ch-teste", hist: "Nesta roleta, a chance de azul é 1/2. Vamos imaginar que ela girou 10 vezes.", dica: "A roleta não tem memória.",
    passos: [{ p: "É obrigatório sair azul exatamente 5 vezes?", op: ["não, 5 é só o esperado", "sim, sempre"], certa: "não, 5 é só o esperado", diz: "Pode dar 4, 6, 7… O esperado é perto de 5." }, { p: "Saiu azul 3 vezes seguidas. Na próxima, a chance de azul é…", op: ["1/2, a mesma", "menor", "maior"], certa: "1/2, a mesma", diz: "A roleta não lembra do que já saiu." }], fim: "Quanto mais vezes se repete, mais o resultado costuma chegar perto do esperado." },
];
type E = { a: number; v: number };
function Estacao() {
  return <EstacaoMontar<E> titulo="Jogo de contexto: a barraca dos potes" icone="🎪" aoVivo="Pote em 3D · monte a chance pedida" colunas={2}
    sub="A festa precisa de potes com a chance certa. Coloque bolinhas azuis e vermelhas. Há mais de um jeito de acertar!"
    nova={(i) => { const d = ri(2, i < 2 ? 4 : 8), n = ri(1, d - 1); if (i % 4 === 3) { const c = um(["certo", "impossível"]); return { pedido: `Monte um pote com 5 ou mais bolinhas em que tirar azul seja ${c}.`, inicio: { a: 1, v: 1 }, certo: (e) => e.a + e.v >= 5 && (c === "certo" ? e.v === 0 : e.a === 0), ajuda: (e) => (e.a + e.v < 5 ? "Coloque pelo menos 5 bolinhas." : c === "certo" ? "Para ser certo, não pode haver vermelhas." : "Para ser impossível, não pode haver azuis."), explica: c === "certo" ? "Só azuis: é certo tirar azul." : "Nenhuma azul: é impossível tirar azul." }; }
      return { pedido: `Monte um pote em que a chance de tirar azul seja ${n}/${d}.`, inicio: { a: 1, v: 0 }, certo: (e) => e.a + e.v > 0 && e.a * d === n * (e.a + e.v), ajuda: (e) => `No seu pote, a chance é ${e.a}/${e.a + e.v}. Pense em ${d} bolinhas ao todo, com ${n} ${n === 1 ? "azul" : "azuis"}.`, explica: `Azul: ${n} em cada ${d} bolinhas. A chance é ${n}/${d}.` }; }}
    botoes={[{ rot: "+ azul", f: (e) => ({ ...e, a: e.a + 1 }), pode: (e) => e.a + e.v < 16 }, { rot: "+ vermelha", f: (e) => ({ ...e, v: e.v + 1 }), pode: (e) => e.a + e.v < 16 }, { rot: "− azul", f: (e) => ({ ...e, a: e.a - 1 }), pode: (e) => e.a > 0 && e.a + e.v > 1 }, { rot: "− vermelha", f: (e) => ({ ...e, v: e.v - 1 }), pode: (e) => e.v > 0 && e.a + e.v > 1 }]}
    cena={(e) => <Mesa3D cena={P([[e.a, e.v]])} altura={380} />} mostra={(e) => `${e.a} ${e.a === 1 ? "azul" : "azuis"} e ${e.v} ${e.v === 1 ? "vermelha" : "vermelhas"}`} />;
}
const CAPA: CenaMesa[] = [P([[2, 4, "2 de 6"], [5, 1, "5 de 6"]], undefined, "Em qual pote é mais fácil tirar azul?"), P([[6, 0]], undefined, "Só azuis: tirar azul é certo."), P([[3, 5]], "3/8", "3 azuis em 8 bolinhas: chance de 3/8.")];

const DADOS: DadosAlfa = {
  slug: "qual-a-chance", titulo: "Qual a Chance?", kick: "Matemática · 5º ano · Fase 4", materia: "mat", serie: "5º ano",
  formula: "chance = o que quero / tudo o que pode sair", mao: "probabilidade: certo, possível, impossível, jogo justo e chance em fração",
  desc: { 2: "potes e roletas em 3D", 3: "4 jogos relâmpago", 4: "monte a chance pedida", 5: "chuva, sorteio, dado e moeda", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Barraca dos potes", curto: "Potes", icone: "🎪" }, capa: [],
  capaCena: (leg) => <Mesa3D cena={CAPA[0]} altura={420} onCaso={(c) => leg(c.legenda || "")} casos={CAPA} />,
  oficina: { titulo: "Oficina: potes e roletas", sub: "Antes de tirar a bolinha, pense: qual é a chance?", missoes: MISSOES, aoVivo: "Experimentos em 3D", cena: (mi, pi) => <Mesa3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} altura={380} /> },
  jogos: [
    { id: "tipo", titulo: "Certo ou impossível?", sub: "Classifique.", icone: "🔮", hab: "tipo", banco: [
      ["🎲", "Tirar 7 num dado comum é…", "impossível", ["certo", "possível"], "O dado vai de 1 a 6."], ["🎲", "Tirar um número menor que 7 no dado é…", "certo", ["impossível", "pouco provável"], "Todos são menores que 7."], ["🪙", "Sair cara na moeda é…", "possível", ["certo", "impossível"], "Pode sair cara ou coroa."], ["📅", "Depois da segunda-feira vir a terça é…", "certo", ["possível", "impossível"], "É sempre assim."], ["🎲", "Tirar 6 no dado é…", "possível", ["certo", "impossível"], "É 1 dos 6 resultados."], ["🔵", "Tirar bolinha verde de um pote só com azuis é…", "impossível", ["possível", "certo"], "Não há verdes."]] },
    { id: "comparar", titulo: "Qual pote?", sub: "Mais chance de azul.", icone: "🫙", hab: "comparar", banco: () => { const t = ri(5, 10), a = ri(1, t - 1); let b = ri(1, t - 1); if (b === a) b = a === 1 ? 2 : a - 1; return ["🫙", `Os dois potes têm ${t} bolinhas. Azuis no pote A: ${a}. Azuis no pote B: ${b}. Onde é mais fácil tirar azul?`, a > b ? "pote A" : "pote B", [a > b ? "pote B" : "pote A", "tanto faz"], `Os dois têm ${t} bolinhas; ${Math.max(a, b)} azuis é mais.`]; } },
    { id: "resultados", titulo: "Tudo o que pode sair", sub: "Liste os resultados.", icone: "📋", hab: "resultados", banco: [
      ["🎲", "Quantos resultados tem o lançamento de um dado?", "6", ["1", "12"], "De 1 a 6."], ["🪙", "Quantos resultados tem uma moeda?", "2", ["1", "4"], "Cara ou coroa."], ["🪙", "Moeda de 1 real e moeda de 50 centavos lançadas juntas: quantos resultados?", "4", ["2", "3"], "Cara e cara, cara e coroa, coroa e cara, coroa e coroa."], ["👕", "2 camisetas e 3 bermudas: quantas combinações?", "6", ["5", "3"], "2 × 3 = 6."], ["🎲", "Quantos números pares há num dado?", "3", ["2", "6"], "2, 4 e 6."], ["🪙", "Uma moeda e um dado lançados juntos: quantos resultados?", "12", ["8", "6"], "2 × 6 = 12."]] },
    { id: "fracao", titulo: "Chance em fração", sub: "O que quero / todos.", icone: "➗", hab: "fracao", banco: () => { const a = ri(1, 6), v = ri(1, 6), t = a + v, c = `${a}/${t}`; return ["➗", `Pote com ${a} ${a === 1 ? "azul" : "azuis"} e ${v} ${v === 1 ? "vermelha" : "vermelhas"}. Chance de azul?`, c, erradas(c, [`${a}/${v}`, ...(a === v ? [] : [`${v}/${t}`]), `${t}/${a}`]), `${a} em ${t}, porque ${a} + ${v} = ${t}.`]; } },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: chuva, sorteio, dado e moeda", sub: "Pensar na chance ajuda a decidir. Acertar de primeira vale 3 estrelas.", mao: "Lance uma moeda 20 vezes e anote cara ou coroa. Antes, escreva seu palpite. Depois junte os resultados de toda a família: o total ficou mais perto da metade?", selo: "matemática de verdade",
    situs: [
      { id: "chuva", e: "🌧️", titulo: "A previsão", lido: "A previsão diz: 90% de chance de chuva hoje.", texto: <p className="g4-conta">90% de chuva</p>, p: "O que isso quer dizer?", op: ["é muito provável chover", "vai chover com certeza", "não vai chover"], certa: "é muito provável chover", explica: "90% é bastante, mas não é 100%." },
      { id: "sorteio", e: "🎟️", titulo: "O sorteio", lido: "Num sorteio com 20 papéis, Lucas tem 1 e Nina tem 4.", texto: <p className="g4-conta">1 em 20 e 4 em 20</p>, p: "A chance de Nina é…", op: ["4 vezes a de Lucas", "igual à de Lucas", "certa"], certa: "4 vezes a de Lucas", explica: "4/20 é 4 vezes 1/20. Mesmo assim, Lucas pode ganhar." },
      { id: "dado", e: "🎲", titulo: "O jogo", lido: "Regra do jogo: Ana ganha se sair 1 ou 2 no dado. Davi ganha se sair 3, 4, 5 ou 6.", texto: <p className="g4-conta">Ana: 1, 2 · Davi: 3, 4, 5, 6</p>, p: "O jogo é justo?", op: ["não, Davi tem mais chance", "sim", "não, Ana tem mais chance"], certa: "não, Davi tem mais chance", explica: "Ana tem 2 em 6; Davi, 4 em 6. Justo seria 3 para cada." },
      { id: "moeda", e: "🪙", titulo: "A moeda", lido: "Caio lançou uma moeda e saiu coroa 5 vezes seguidas.", texto: <p>coroa, coroa, coroa, coroa, coroa</p>, p: "No próximo lançamento, a chance de cara é…", op: ["1/2", "maior que 1/2", "certa"], certa: "1/2", explica: "A moeda não lembra do que já saiu." },
    ] },
  desafio: { chefe: "o Trapaceiro da Roleta", emoji: "🎡", sub: "Ele inventa jogos injustos! Descubra a chance de verdade.", questoes: [
    { cena: "🎲", texto: "Chance de tirar 5 num dado:", op: ["5/6", "1/6", "1/5"], certa: 1, hab: "fracao", passos: ["Só um resultado serve: o 5.", "São 6 ao todo.", "1/6!"] },
    { cena: "🎲", texto: "Chance de sair número par no dado:", op: ["2/6", "6/3", "3/6"], certa: 2, hab: "fracao", passos: ["Pares: 2, 4 e 6.", "3 em 6.", "3/6, que é metade!"] },
    { cena: "🫙", texto: "Onde é mais fácil tirar azul?", op: ["4 azuis em 5", "4 azuis em 10", "4 azuis em 20"], certa: 0, hab: "comparar", passos: ["São 4 azuis em todos.", "Com menos bolinhas, a chance cresce.", "4 em 5!"] },
    { cena: "🎡", texto: "Qual roleta é justa para azul e vermelho?", op: ["3 partes azuis e 1 vermelha", "1 azul e 3 vermelhas", "2 azuis e 2 vermelhas"], certa: 2, hab: "resultados", passos: ["Justo: a mesma chance.", "Partes iguais para cada cor.", "2 e 2!"] },
    { cena: "🔮", texto: "Chance igual a 0 quer dizer…", op: ["impossível", "certo", "pouco provável"], certa: 0, hab: "tipo", passos: ["Nenhum resultado serve.", "0 em qualquer total.", "Impossível!"] },
  ] },
  resumo: { itens: [
    { t: "Certo", f: "acontece sempre", ex: "Tirar azul de um pote só com azuis." }, { t: "Impossível", f: "não acontece", ex: "Tirar 7 no dado." }, { t: "Possível", f: "mais ou menos provável", ex: "90% de chuva: muito provável." },
    { t: "Resultados", f: "liste todos", ex: "Duas moedas: 4 resultados." }, { t: "Jogo justo", f: "mesma chance para todos", ex: "2 partes azuis e 2 vermelhas." }, { t: "Fração", f: "o que quero / todos", ex: "3 azuis em 8: 3/8." }],
    pegadinhas: [{ cor: "#f7d65a", d: "Muito provável não é certo: ainda pode não acontecer." }, { cor: "#f4a6c0", d: "3 azuis e 5 vermelhas: a chance é 3/8, e não 3/5." }, { cor: "#a9d3f5", d: "Moeda e dado não têm memória." }],
    habs: { tipo: "Certo, possível, impossível", comparar: "Comparar chances", resultados: "Listar resultados", fracao: "Chance em fração", estacao: "Barraca dos potes", mundo: "Chance no mundo", lab: "Oficina" },
    links: [["/apostilas/qual-a-chance", "📘 Apostila Qual a Chance?, com o treino diário"], ["/trilhas/matematica/5-ano#tema-4", "🗺️ A fase 4 na trilha de Matemática do 5º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function ChanceViva() { return <VivaAlfa d={DADOS} />; }
