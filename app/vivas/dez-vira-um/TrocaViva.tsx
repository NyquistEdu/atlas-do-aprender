"use client";
import { Mesa3D, VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoMontar from "@/components/viva/EstacaoMontar";
import { erradas, ri, type CenaMesa } from "@/components/viva/mesa";

const D = (c: number, d: number, u: number, rotulo?: string): CenaMesa => ({ tipo: "dourado", c, d, u, rotulo });
const nada = { itens: [], marca: [] };
const CENAS: CenaMesa[][] = [
  [D(0, 3, 6, "24 + 12"), D(0, 3, 6, "24 + 12"), D(0, 3, 6, "24 + 12 = 36")],
  [D(0, 3, 15, "27 + 18"), D(0, 3, 15, "27 + 18"), D(0, 4, 5, "27 + 18"), D(0, 4, 5, "27 + 18 = 45")],
  [D(0, 4, 2, "42 − 17"), D(0, 4, 2, "42 − 17"), D(0, 3, 12, "42 − 17"), D(0, 3, 5, "42 − 17"), D(0, 2, 5, "42 − 17 = 25")],
  [D(2, 9, 12, "156 + 146"), D(2, 10, 2, "156 + 146"), D(3, 0, 2, "156 + 146"), D(3, 0, 2, "156 + 146 = 302")],
  [D(0, 2, 5, "42 − 17 = 25"), D(0, 3, 12, "25 + 17"), D(0, 4, 2, "25 + 17 = 42")],
];
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "dv-sem", hist: "Lia tem 24 figurinhas e ganhou 12. As peças das duas quantias já estão juntas na mesa.", dica: "Junte unidades com unidades e dezenas com dezenas.",
    passos: [{ p: "Quantas unidades há? 4 + 2 =", op: ["6", "8", "2"], certa: "6", diz: "4 + 2 = 6 unidades." }, { p: "E quantas dezenas? 2 + 1 =", op: ["3", "1", "4"], certa: "3", diz: "2 + 1 = 3 dezenas." }], fim: "24 + 12 = 36. Não precisou trocar!" },
  { ...nada, id: "dv-vaium", hist: "Rui tem 27 bolinhas e ganhou 18. Olhe quantos cubinhos soltos há agora!", dica: "Quando há 10 ou mais unidades, troque 10 delas por 1 barra.",
    passos: [{ p: "7 + 8 unidades são…", op: ["15", "14", "16"], certa: "15", diz: "7 + 8 = 15 unidades." },
      { p: "Com 15 cubinhos, dá para trocar 10 por…", op: ["1 dezena", "1 centena", "5 dezenas"], certa: "1 dezena", diz: "10 unidades viram 1 dezena. É o vai um!" },
      { p: "Agora há 4 barras e 5 cubinhos. 27 + 18 =", op: ["45", "35", "315"], certa: "45", diz: "2 + 1 + 1 = 4 dezenas, e 5 unidades: 45." }], fim: "O 'um' que vai é 1 dezena: vale 10." },
  { ...nada, id: "dv-troca", hist: "Sofia tem 42 adesivos e vai dar 17. Só há 2 cubinhos soltos.", dica: "Falta unidade? Desmanche 1 barra em 10 cubinhos.",
    passos: [{ p: "Dá para tirar 7 de 2 unidades?", op: ["não, falta unidade", "sim"], certa: "não, falta unidade", diz: "2 é menos que 7." },
      { p: "Trocamos 1 dezena por 10 unidades. Quantos cubinhos ficam?", op: ["12", "10", "2"], certa: "12", diz: "10 + 2 = 12 unidades, e ficam 3 dezenas." },
      { p: "12 − 7 unidades =", op: ["5", "6", "19"], certa: "5", diz: "Ficam 5 unidades." },
      { p: "Agora as dezenas: 3 − 1 =", op: ["2", "3", "4"], certa: "2", diz: "Ficam 2 dezenas." }], fim: "42 − 17 = 25." },
  { ...nada, id: "dv-cem", hist: "Uma escola tem 156 alunos de manhã e 146 à tarde. As peças já estão juntas.", dica: "Troque primeiro as unidades, depois as dezenas.",
    passos: [{ p: "Há 12 unidades. Troque 10 por 1 dezena. Quantas unidades sobram?", op: ["2", "12", "10"], certa: "2", diz: "Sobram 2 unidades e entra 1 dezena." },
      { p: "Agora há 10 dezenas. Elas viram…", op: ["1 centena", "1 dezena", "10 centenas"], certa: "1 centena", diz: "10 dezenas viram 1 centena." },
      { p: "Quantos alunos ao todo?", op: ["302", "292", "312"], certa: "302", diz: "3 centenas, 0 dezenas e 2 unidades." }], fim: "156 + 146 = 302, com duas trocas." },
  { ...nada, id: "dv-prova", hist: "Será que 42 − 17 é mesmo 25? Vamos conferir com a operação contrária.", dica: "Junte de volta o que foi tirado.",
    passos: [{ p: "Que conta confere?", op: ["25 + 17", "42 + 17", "25 − 17"], certa: "25 + 17", diz: "O que ficou mais o que saiu." }, { p: "25 + 17 =", op: ["42", "32", "312"], certa: "42", diz: "Deu 42: a conta está certa!" }], fim: "A adição confere a subtração, e a subtração confere a adição." },
];

type E = { d: number; u: number };
function Estacao() {
  return <EstacaoMontar<E> titulo="Jogo de contexto: o banco de trocas" icone="🏦" aoVivo="Material dourado em 3D · faça as trocas" colunas={2}
    sub="As duas quantias estão juntas na mesa. Troque 10 cubinhos por 1 barra até não sobrar nenhum grupo de 10 solto. Na subtração, tire as peças pedidas."
    nova={(i) => {
      if (i % 2 === 0) {
        const a = ri(1, 4) * 10 + ri(4, 9), b = ri(1, 4) * 10 + ri(10 - (a % 10), 9), s = a + b;
        return { pedido: `${a} + ${b}: as peças já estão juntas. Faça a troca!`, inicio: { d: Math.floor(a / 10) + Math.floor(b / 10), u: (a % 10) + (b % 10) }, certo: (e) => e.d * 10 + e.u === s && e.u < 10,
          ajuda: (e) => e.d * 10 + e.u !== s ? "Alguma peça saiu da conta. Junte de novo as duas quantias." : "Ainda há 10 cubinhos ou mais. Troque 10 por 1 barra.", explica: `${a} + ${b} = ${s}.` };
      }
      const a = ri(3, 9) * 10 + ri(1, 6), b = ri(1, Math.floor(a / 10) - 1) * 10 + ri((a % 10) + 1, 9), s = a - b;
      return { pedido: `${a} − ${b}: tire ${b} da mesa. Se faltar cubinho, desmanche uma barra.`, inicio: { d: Math.floor(a / 10), u: a % 10 }, certo: (e) => e.d * 10 + e.u === s && e.u < 10,
        ajuda: (e) => { const x = e.d * 10 + e.u; return x > s ? `Você tirou ${a - x}. Ainda falta tirar ${x - s}.` : x < s ? `Você tirou ${a - x}, mais que ${b}. Coloque um pouco de volta.` : "Ainda há 10 cubinhos ou mais. Troque por uma barra."; }, explica: `${a} − ${b} = ${s}.` };
    }}
    botoes={[
      { rot: "10 cubinhos → 1 barra", f: (e) => ({ d: e.d + 1, u: e.u - 10 }), pode: (e) => e.u >= 10 }, { rot: "1 barra → 10 cubinhos", f: (e) => ({ d: e.d - 1, u: e.u + 10 }), pode: (e) => e.d > 0 && e.u < 10 },
      { rot: "tirar 1 barra", f: (e) => ({ ...e, d: e.d - 1 }), pode: (e) => e.d > 0 }, { rot: "tirar 1 cubinho", f: (e) => ({ ...e, u: e.u - 1 }), pode: (e) => e.u > 0 },
      { rot: "colocar 1 barra", f: (e) => ({ ...e, d: e.d + 1 }), pode: (e) => e.d < 10 }, { rot: "colocar 1 cubinho", f: (e) => ({ ...e, u: e.u + 1 }), pode: (e) => e.u < 19 },
    ]}
    cena={(e) => <Mesa3D cena={D(0, e.d, e.u)} altura={380} />} mostra={(e) => `${e.d} barras e ${e.u} cubinhos`} />;
}

const CAPA: CenaMesa[] = [{ ...D(0, 3, 15, "27 + 18"), legenda: "15 cubinhos soltos: dá para trocar!" }, { ...D(0, 4, 5, "27 + 18 = 45"), legenda: "10 unidades viram 1 dezena: vai um." }, { ...D(0, 4, 2, "42 − 17"), legenda: "Faltam cubinhos para tirar 7." }, { ...D(0, 3, 12, "42 − 17"), legenda: "1 dezena vira 10 unidades." }];
const DADOS: DadosAlfa = {
  slug: "dez-vira-um", titulo: "Dez Vira Um", kick: "Matemática · 2º ano · Fase 2", materia: "mat", serie: "2º ano",
  formula: "10 unidades ⇄ 1 dezena", mao: "adição e subtração com troca: o vai um e o desmanchar dezenas, vistos na mesa",
  desc: { 2: "trocas no material dourado", 3: "4 jogos relâmpago", 4: "faça as trocas", 5: "feira, ônibus, jogo e festa", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Banco de trocas", curto: "Trocas", icone: "🏦" }, capa: [],
  capaCena: (leg) => <Mesa3D cena={CAPA[0]} altura={420} onCaso={(c) => leg(c.legenda || "")} casos={CAPA} />,
  oficina: { titulo: "Oficina: trocar para somar e tirar", sub: "Veja na mesa 3D por que existe o vai um, antes de fazer a conta armada.", missoes: MISSOES, aoVivo: "Material dourado em 3D",
    cena: (mi, pi) => <Mesa3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} altura={380} /> },
  jogos: [
    { id: "vaium", titulo: "Vai um?", sub: "Precisa trocar?", icone: "🤔", hab: "vaium", banco: () => {
      const a = ri(11, 58), b = ri(11, 39), s = (a % 10) + (b % 10), sim = s >= 10;
      return ["🤔", `Em ${a} + ${b}, precisa trocar unidades por 1 dezena?`, sim ? "sim" : "não", [sim ? "não" : "sim"], `${a % 10} + ${b % 10} = ${s}: ${sim ? "passou de 9, então vai um" : "não chegou a 10, então não precisa"}.`]; } },
    { id: "soma", titulo: "Some com troca", sub: "Unidades primeiro.", icone: "➕", hab: "soma", banco: () => {
      const a = ri(1, 5) * 10 + ri(3, 9), b = ri(1, 3) * 10 + ri(10 - (a % 10), 9), s = a + b;
      return ["➕", `${a} + ${b} = ?`, String(s), erradas(s, [s - 10, s + 10, s - 1, s + 1]), `${a % 10} + ${b % 10} = ${(a % 10) + (b % 10)}: fica ${s % 10} e vai 1 dezena. Total: ${s}.`]; } },
    { id: "tira", titulo: "Tire com troca", sub: "Desmanche uma dezena.", icone: "➖", hab: "tira", banco: () => {
      const a = ri(3, 9) * 10 + ri(0, 6), b = ri(1, Math.floor(a / 10) - 1) * 10 + ri((a % 10) + 1, 9), s = a - b, trocado = Math.floor(a / 10) * 10 - Math.floor(b / 10) * 10 + (b % 10) - (a % 10);
      return ["➖", `${a} − ${b} = ?`, String(s), erradas(s, [trocado, s + 10, s - 1, s + 1]), `Troque 1 dezena: ${(a % 10) + 10} − ${b % 10} = ${(a % 10) + 10 - (b % 10)}. Resultado: ${s}.`]; } },
    { id: "cem", titulo: "Contas com centenas", sub: "Até 999.", icone: "💯", hab: "cem", banco: () => {
      const a = ri(1, 5) * 100 + ri(1, 8) * 10 + ri(3, 9), b = ri(1, 3) * 100 + ri(0, 1) * 10 + ri(10 - (a % 10), 9), s = a + b;
      return ["💯", `${a} + ${b} = ?`, String(s), erradas(s, [s - 10, s + 10, s - 100, s + 100]), `Some unidades, dezenas e centenas, trocando quando chega a 10: ${s}.`]; } },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: feira, ônibus, jogo e festa", sub: "Juntar, tirar e comparar aparecem todo dia. Acertar de primeira vale 3 estrelas.", mao: "Jogo Do zero ao cem: separe palitos soltos e amarradinhos de 10. Na sua vez, lance dois dados e pegue os palitos. Juntou 10 soltos? Troque por um amarradinho. Quem chegar primeiro a 10 amarradinhos vence.", selo: "matemática de verdade",
    situs: [
      { id: "feira", e: "🍊", titulo: "Na feira", lido: "Seu Zé vendeu 38 laranjas de manhã e 25 à tarde.", texto: <p className="g4-conta">38 + 25</p>, p: "Quantas laranjas ele vendeu?", op: ["63", "53", "513"], certa: "63", explica: "8 + 5 = 13: fica 3 e vai 1. 3 + 2 + 1 = 6." },
      { id: "onibus", e: "🚌", titulo: "No ônibus", lido: "Havia 41 pessoas no ônibus. Desceram 16.", texto: <p className="g4-conta">41 − 16</p>, p: "Quantas ficaram?", op: ["25", "35", "57"], certa: "25", explica: "11 − 6 = 5 e 3 − 1 = 2: ficaram 25." },
      { id: "jogo", e: "🎯", titulo: "No jogo", lido: "Davi fez 52 pontos e Ana fez 37.", texto: <p className="g4-conta">52 e 37</p>, p: "Quantos pontos Davi fez a mais?", op: ["15", "25", "89"], certa: "15", explica: "Comparar é ver a diferença: 52 − 37 = 15." },
      { id: "festa", e: "🎉", titulo: "Na festa", lido: "A festa terá 148 pessoas. Já chegaram 125 copos.", texto: <p className="g4-conta">148 − 125</p>, p: "Quantos copos faltam?", op: ["23", "33", "273"], certa: "23", explica: "148 − 125 = 23. Desta vez não precisou trocar!" },
    ] },
  desafio: { chefe: "o Ladrão do Vai Um", emoji: "🦝", sub: "Ele some com a dezena que foi trocada! Confira cada conta.", questoes: [
    { cena: "🟨", texto: "Em 36 + 27, as unidades dão 13. O que fazer?", op: ["escrever 13 nas unidades", "deixar 3 e levar 1 dezena", "apagar o 1"], certa: 1, hab: "vaium", passos: ["6 + 7 = 13.", "13 é 1 dezena e 3 unidades.", "Fica 3 e vai 1 dezena!"] },
    { cena: "➕", texto: "36 + 27 =", op: ["53", "63", "513"], certa: 1, hab: "soma", passos: ["Unidades: 13, fica 3.", "Dezenas: 3 + 2 + 1 = 6.", "63!"] },
    { cena: "➖", texto: "50 − 24 =", op: ["34", "36", "26"], certa: 2, hab: "tira", passos: ["Não dá para tirar 4 de 0.", "Troque: 4 dezenas e 10 unidades.", "10 − 4 = 6 e 4 − 2 = 2: 26!"] },
    { cena: "🔍", texto: "Que conta confere se 81 − 35 = 46?", op: ["46 + 35", "81 + 35", "46 − 35"], certa: 0, hab: "tira", passos: ["Junte o que ficou com o que saiu.", "46 + 35 = 81.", "Está certa!"] },
    { cena: "💯", texto: "275 + 48 =", op: ["313", "323", "223"], certa: 1, hab: "cem", passos: ["5 + 8 = 13: fica 3, vai 1.", "7 + 4 + 1 = 12: fica 2, vai 1.", "2 + 1 = 3: 323!"] },
  ] },
  resumo: { itens: [
    { t: "Vai um", f: "10 unidades → 1 dezena", ex: "27 + 18: 15 unidades viram 1 dezena e 5." }, { t: "Troca na subtração", f: "1 dezena → 10 unidades", ex: "42 vira 3 dezenas e 12 unidades." },
    { t: "Ordem da conta", f: "comece pelas unidades", ex: "Depois dezenas, depois centenas." }, { t: "Centenas", f: "10 dezenas → 1 centena", ex: "156 + 146 = 302." },
    { t: "Conferir", f: "use a operação contrária", ex: "25 + 17 = 42." }, { t: "Problemas", f: "juntar, tirar, comparar", ex: "Quantos a mais? É subtração." }],
    pegadinhas: [{ cor: "#f7d65a", d: "O 'um' que vai não vale 1: vale 10." }, { cor: "#f4a6c0", d: "Em 42 − 17, não faça 7 − 2. Troque uma dezena." }, { cor: "#a9d3f5", d: "Nem toda conta tem troca: olhe as unidades primeiro." }],
    habs: { vaium: "Precisa trocar?", soma: "Adição com troca", tira: "Subtração com troca", cem: "Contas com centenas", estacao: "Banco de trocas", mundo: "Contas no mundo", lab: "Oficina" },
    links: [["/apostilas/dez-vira-um", "📘 Apostila Dez Vira Um, com o treino diário"], ["/trilhas/matematica/2-ano#tema-2", "🗺️ A fase 2 na trilha de Matemática do 2º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function TrocaViva() { return <VivaAlfa d={DADOS} />; }
