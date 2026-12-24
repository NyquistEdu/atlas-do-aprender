"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoMontar from "@/components/viva/EstacaoMontar";
import { erradas, ri, um } from "@/components/viva/mesa";
import type { CenaMalha } from "@/components/viva/Malha3D";

const Malha3D = dynamic(() => import("@/components/viva/Malha3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando a malha 3D…</div> });
const CORES = ["amarelo", "azul", "verde", "vermelho", "roxo"];
/** l fileiras de c: cada fileira de uma cor; com `por`, a cor muda depois da coluna `por`. */
const G = (l: number, c: number, rotulo?: string, por?: number, legenda?: string): CenaMalha => ({
  w: Math.max(c, 1), h: Math.max(l, 1), rotulo, legenda, cortes: por ? [por] : undefined,
  casas: Array.from({ length: l * c }, (_, i) => { const x = i % c, y = Math.floor(i / c); return { x, y, c: por ? (x < por ? CORES[1] : CORES[0]) : CORES[y % CORES.length] }; }),
});
const nada = { itens: [], marca: [] };
const CENAS: CenaMalha[][] = [
  [G(3, 4), G(3, 4), G(3, 4), G(3, 4, "3 × 4 = 12")],
  [G(2, 6), G(2, 6), G(6, 2), G(6, 2, "6 × 2 = 2 × 6")],
  [G(4, 5), G(4, 5), G(4, 10), G(4, 10, "4 × 10 = 40")],
  [G(3, 7), G(3, 7), G(4, 7), G(4, 7, "4 × 7 = 28")],
  [G(6, 7, undefined, 5), G(6, 7, undefined, 5), G(6, 7, undefined, 5), G(6, 7, "6 × 7 = 42", 5)],
];
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "ts-grupos", hist: "Na horta há fileiras iguais. Cada cor é uma fileira de mudas.", dica: "Conte quantas fileiras e quantas mudas em cada uma.",
    passos: [{ p: "Quantas fileiras há?", op: ["3", "4", "12"], certa: "3", diz: "3 fileiras." }, { p: "Quantas mudas em cada fileira?", op: ["4", "3", "7"], certa: "4", diz: "4 em cada uma: 4 + 4 + 4." }, { p: "3 fileiras de 4 se escreve…", op: ["3 × 4", "3 + 4", "4 − 3"], certa: "3 × 4", diz: "3 × 4 = 4 + 4 + 4 = 12." }], fim: "Multiplicar é somar grupos iguais: 3 × 4 = 12." },
  { ...nada, id: "ts-ordem", hist: "2 fileiras de 6 mudas. E se a gente girar a horta?", dica: "Nenhuma muda foi colocada nem tirada.",
    passos: [{ p: "2 × 6 =", op: ["12", "8", "26"], certa: "12", diz: "6 + 6 = 12." }, { p: "Giramos: agora são 6 fileiras de 2. Quantas mudas?", op: ["12, as mesmas", "mais que 12", "menos que 12"], certa: "12, as mesmas", diz: "É a mesma horta, girada." }, { p: "Então 6 × 2 é igual a…", op: ["2 × 6", "6 + 2", "2 × 2"], certa: "2 × 6", diz: "A ordem não muda o resultado." }], fim: "Sabendo 2 × 6, você já sabe 6 × 2." },
  { ...nada, id: "ts-5e10", hist: "4 fileiras de 5. As tabuadas do 5 e do 10 são amigas.", dica: "10 é o dobro de 5.",
    passos: [{ p: "4 × 5 =", op: ["20", "9", "25"], certa: "20", diz: "5, 10, 15, 20." }, { p: "Se cada fileira passar de 5 para 10, o total…", op: ["dobra", "fica igual", "soma 1"], certa: "dobra", diz: "O dobro de mudas em cada fileira." }, { p: "4 × 10 =", op: ["40", "14", "410"], certa: "40", diz: "O dobro de 20: 40." }], fim: "Vezes 5 é a metade de vezes 10." },
  { ...nada, id: "ts-3e4", hist: "Veja 3 fileiras de 7. Dá para chegar sem decorar!", dica: "3 vezes é o dobro e mais uma vez. 4 vezes é o dobro do dobro.",
    passos: [{ p: "O dobro de 7 é 14. Com mais 7, 3 × 7 =", op: ["21", "14", "24"], certa: "21", diz: "14 + 7 = 21." }, { p: "4 × 7 é o dobro de 14, que é…", op: ["28", "24", "18"], certa: "28", diz: "14 + 14 = 28." }, { p: "Outro caminho: 21 e mais uma fileira de 7 dá…", op: ["28", "22", "31"], certa: "28", diz: "21 + 7 = 28. Os dois caminhos chegam ao mesmo lugar!" }], fim: "Use uma conta que você sabe para chegar na que esqueceu." },
  { ...nada, id: "ts-quebra", hist: "6 × 7 parece difícil. Vamos cortar a horta em duas partes: 5 e 2.", dica: "7 é 5 + 2. Faça as duas contas fáceis e junte.",
    passos: [{ p: "A parte azul é 6 × 5 =", op: ["30", "11", "35"], certa: "30", diz: "6 × 5 = 30." }, { p: "A parte amarela é 6 × 2 =", op: ["12", "8", "62"], certa: "12", diz: "6 × 2 = 12." }, { p: "Juntando: 30 + 12 =", op: ["42", "32", "302"], certa: "42", diz: "6 × 7 = 42." }], fim: "Quebre a conta difícil em duas fáceis." },
];

type E = { l: number; c: number };
function Estacao() {
  return <EstacaoMontar<E> titulo="Jogo de contexto: a horta do seu Dito" icone="🥬" aoVivo="Horta em 3D · plante em fileiras" colunas={2}
    sub="Monte a horta com fileiras iguais. O número de mudas é fileiras vezes mudas em cada fileira."
    nova={(i) => {
      const l = ri(2, i < 2 ? 4 : 6), c = um(i < 2 ? [2, 5] : [2, 3, 4, 5, 10]), p = l * c;
      if (i % 2 === 0) return { pedido: `Plante ${l} fileiras com ${c} mudas em cada uma.`, inicio: { l: 1, c: 1 }, certo: (e) => e.l === l && e.c === c, ajuda: (e) => (e.l !== l ? `São ${l} fileiras. Conte as cores.` : `Cada fileira precisa de ${c} mudas.`), explica: `${l} × ${c} = ${p} mudas.` };
      return { pedido: `Seu Dito tem ${p} mudas e quer ${l} fileiras iguais. Quantas em cada uma?`, inicio: { l: 1, c: 1 }, certo: (e) => e.l === l && e.c === c, ajuda: (e) => (e.l !== l ? `Primeiro, faça ${l} fileiras.` : `Assim dá ${e.l * e.c} mudas. ${e.l * e.c < p ? "Ainda faltam mudas." : "Passou!"}`), explica: `${l} × ${c} = ${p}: ${c} mudas em cada fileira.` };
    }}
    botoes={[{ rot: "+ fileira", f: (e) => ({ ...e, l: e.l + 1 }), pode: (e) => e.l < 10 }, { rot: "+ 1 em cada fileira", f: (e) => ({ ...e, c: e.c + 1 }), pode: (e) => e.c < 10 }, { rot: "− fileira", f: (e) => ({ ...e, l: e.l - 1 }), pode: (e) => e.l > 1 }, { rot: "− 1 em cada fileira", f: (e) => ({ ...e, c: e.c - 1 }), pode: (e) => e.c > 1 }]}
    cena={(e) => <Malha3D cena={G(e.l, e.c)} chave={`${e.l}x${e.c}`} altura={380} />} mostra={(e) => `${e.l} ${e.l === 1 ? "fileira" : "fileiras"} de ${e.c}`} />;
}
const CAPA: CenaMalha[] = [G(3, 4, undefined, undefined, "3 fileiras de 4: 3 × 4 = 12."), G(4, 3, undefined, undefined, "Girou! 4 × 3 também é 12."), G(4, 5, undefined, undefined, "4 × 5 = 20: conte de 5 em 5."), G(6, 7, undefined, 5, "6 × 7 = 6 × 5 + 6 × 2 = 42.")];

const DADOS: DadosAlfa = {
  slug: "tabuada-sem-decoreba", titulo: "Tabuada sem Decoreba", kick: "Matemática · 3º ano · Fase 1", materia: "mat", serie: "3º ano",
  formula: "3 × 4 = 4 + 4 + 4 = 12", mao: "multiplicar é juntar grupos iguais: entender primeiro, para depois saber de cor",
  desc: { 2: "fileiras e colunas em 3D", 3: "4 jogos relâmpago", 4: "plante em fileiras iguais", 5: "ovos, feira, cinema e figurinhas", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "A horta do seu Dito", curto: "Horta", icone: "🥬" }, capa: [],
  capaCena: (leg) => <Malha3D cena={CAPA[0]} altura={420} onCaso={(c) => leg(c.legenda || "")} casos={CAPA} />,
  oficina: { titulo: "Oficina: a horta em fileiras", sub: "Veja a multiplicação em fileiras e colunas na malha 3D. Cada cor é uma fileira.", missoes: MISSOES, aoVivo: "Horta em 3D",
    cena: (mi, pi) => <Malha3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} chave={`${mi}-${pi}`} altura={380} /> },
  jogos: [
    { id: "grupos", titulo: "Grupos iguais", sub: "Da soma para o ×.", icone: "🧺", hab: "grupos", banco: () => {
      const n = ri(2, 5), k = ri(2, 9), s = Array(n).fill(k).join(" + "), c = `${n} × ${k}`; return ["🧺", `${s} é o mesmo que…`, c, erradas(c, [`${n} + ${k}`, `${n + 1} × ${k}`, `${k} × ${k}`].filter((x) => x !== `${k} × ${n}`)), `São ${n} grupos de ${k}: ${c} = ${n * k}.`]; } },
    { id: "faceis", titulo: "Do 2, do 5 e do 10", sub: "As amigas.", icone: "⚡", hab: "faceis", banco: () => {
      const t = um([2, 5, 10]), k = ri(2, 10), r = t * k; return ["⚡", `${k} × ${t} = ?`, String(r), erradas(r, [r + t, r - t, k + t, r + 1]), t === 2 ? `Vezes 2 é o dobro: ${k} + ${k} = ${r}.` : t === 5 ? `Conte de 5 em 5: metade de ${k * 10} é ${r}.` : `Vezes 10: ${k} dezenas são ${r}.`]; } },
    { id: "tresquatro", titulo: "Do 3 e do 4", sub: "Dobro e mais um, dobro do dobro.", icone: "🧠", hab: "tresquatro", banco: () => {
      const t = um([3, 4]), k = ri(2, 10), r = t * k; return ["🧠", `${t} × ${k} = ?`, String(r), erradas(r, [r + k, r - k, r + 1, r + 2]), t === 3 ? `Dobro de ${k} é ${2 * k}, mais ${k}: ${r}.` : `Dobro de ${k} é ${2 * k}; o dobro de novo: ${r}.`]; } },
    { id: "estrategia", titulo: "Conta amiga", sub: "Uma ajuda a outra.", icone: "🤝", hab: "estrategia", banco: () => {
      const a = ri(3, 9), b = um([3, 4, 5]); if (Math.random() < 0.4) { let x = a; if (x === b) x = b + 1; const c = `${b} × ${x}`; return ["🤝", `${x} × ${b} dá o mesmo que…`, c, erradas(c, [`${x} + ${b}`, `${b} × ${x + 1}`, `${x} × ${b + 1}`]), `A ordem não muda o resultado: ${x * b}.`]; }
      const r = (a + 1) * b; return ["🤝", `Sei que ${a} × ${b} = ${a * b}. Então ${a + 1} × ${b} = ?`, String(r), erradas(r, [a * b + 1, a * b + a, r + b, a * b]), `Mais um grupo de ${b}: ${a * b} + ${b} = ${r}.`]; } },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: ovos, feira, cinema e figurinhas", sub: "Grupos iguais estão por toda parte. Acertar de primeira vale 3 estrelas.", mao: "Jogo dos retângulos: em papel quadriculado, lance dois dados e pinte um retângulo com esse número de linhas e colunas. Escreva a conta dentro. Quem pintar mais quadradinhos vence.", selo: "matemática de verdade",
    situs: [
      { id: "ovos", e: "🥚", titulo: "A caixa de ovos", lido: "A caixa tem 2 fileiras com 6 ovos em cada uma.", texto: <p className="g4-conta">2 × 6</p>, p: "Quantos ovos cabem?", op: ["12", "8", "26"], certa: "12", explica: "6 + 6 = 12: uma dúzia." },
      { id: "feira", e: "🍎", titulo: "Na feira", lido: "Cada saquinho tem 5 maçãs. Ana comprou 4 saquinhos.", texto: <p className="g4-conta">4 × 5</p>, p: "Quantas maçãs ela levou?", op: ["20", "9", "45"], certa: "20", explica: "5, 10, 15, 20." },
      { id: "cinema", e: "🎬", titulo: "No cinema", lido: "A sala tem 8 fileiras com 10 cadeiras em cada uma.", texto: <p className="g4-conta">8 × 10</p>, p: "Quantas cadeiras há?", op: ["80", "18", "810"], certa: "80", explica: "8 dezenas são 80." },
      { id: "figurinhas", e: "🏷️", titulo: "Figurinhas", lido: "Cada pacote traz 4 figurinhas. Téo abriu 7 pacotes.", texto: <p className="g4-conta">7 × 4</p>, p: "Quantas figurinhas ele tirou?", op: ["28", "11", "24"], certa: "28", explica: "4 × 7 é o dobro de 14: 28." },
    ] },
  desafio: { chefe: "o Papagaio Decoreba", emoji: "🦜", sub: "Ele repete sem entender! Mostre que você sabe de onde vem cada resultado.", questoes: [
    { cena: "🧺", texto: "6 + 6 + 6 + 6 é o mesmo que…", op: ["6 × 6", "4 + 6", "4 × 6"], certa: 2, hab: "grupos", passos: ["Conte quantas vezes o 6 aparece.", "4 vezes.", "4 × 6 = 24!"] },
    { cena: "🔄", texto: "3 × 8 = 24. Então 8 × 3 =", op: ["24", "11", "38"], certa: 0, hab: "estrategia", passos: ["É a mesma horta, girada.", "A ordem não muda.", "24!"] },
    { cena: "🧠", texto: "O dobro de 6 é 12. Então 4 × 6 =", op: ["18", "24", "16"], certa: 1, hab: "tresquatro", passos: ["4 vezes é o dobro do dobro.", "12 + 12.", "24!"] },
    { cena: "⚡", texto: "9 × 5 =", op: ["45", "40", "54"], certa: 0, hab: "faceis", passos: ["9 × 10 = 90.", "Vezes 5 é a metade.", "45!"] },
    { cena: "✂️", texto: "7 × 6 = 7 × 5 + …", op: ["7 × 6", "5", "7 × 1"], certa: 2, hab: "estrategia", passos: ["6 é 5 + 1.", "7 × 5 = 35 e falta 7 × 1.", "35 + 7 = 42!"] },
  ] },
  resumo: { itens: [
    { t: "Multiplicar", f: "juntar grupos iguais", ex: "3 × 4 = 4 + 4 + 4." }, { t: "Fileiras e colunas", f: "conte pelo retângulo", ex: "2 fileiras de 6 = 12." }, { t: "Ordem", f: "não muda o resultado", ex: "6 × 2 = 2 × 6." },
    { t: "2, 5 e 10", f: "dobro, metade de 10, dezenas", ex: "4 × 5 é a metade de 4 × 10." }, { t: "3 e 4", f: "dobro mais um; dobro do dobro", ex: "3 × 7 = 14 + 7. 4 × 7 = 14 + 14." }, { t: "Conta amiga", f: "quebre em duas fáceis", ex: "6 × 7 = 30 + 12." }],
    pegadinhas: [{ cor: "#f7d65a", d: "3 × 4 não é 3 + 4: são 3 grupos de 4." }, { cor: "#f4a6c0", d: "Vezes 0 dá sempre 0: nenhum grupo, nada para contar." }, { cor: "#a9d3f5", d: "Esqueceu? Não chute: parta de uma conta que você sabe." }],
    habs: { grupos: "Grupos iguais", faceis: "Tabuadas do 2, 5 e 10", tresquatro: "Tabuadas do 3 e 4", estrategia: "Estratégias", estacao: "Horta do seu Dito", mundo: "Tabuada no mundo", lab: "Oficina" },
    links: [["/apostilas/tabuada-sem-decoreba", "📘 Apostila Tabuada sem Decoreba, com o treino diário"], ["/laboratorios/multiplicacao", "✖️ Laboratório da Multiplicação"], ["/trilhas/matematica/3-ano#tema-1", "🗺️ A fase 1 na trilha de Matemática do 3º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function TabuadaViva() { return <VivaAlfa d={DADOS} />; }
