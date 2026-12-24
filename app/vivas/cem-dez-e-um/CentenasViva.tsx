"use client";
import { Mesa3D, VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoMontar from "@/components/viva/EstacaoMontar";
import { erradas, ri, type CenaMesa } from "@/components/viva/mesa";

const D = (c: number, d: number, u: number, rotulo?: string): CenaMesa => ({ tipo: "dourado", c, d, u, rotulo });
const nada = { itens: [], marca: [] };
/** A mesa em cada passo da missão (a última é a de missão cumprida). */
const CENAS: CenaMesa[][] = [
  [D(0, 0, 13), D(0, 0, 13), D(0, 1, 3), D(0, 1, 3, "13")],
  [D(0, 10, 0), D(0, 10, 0), D(1, 0, 0, "100")],
  [D(2, 3, 5), D(2, 3, 5), D(2, 3, 5), D(2, 3, 5), D(2, 3, 5, "235")],
  [D(4, 0, 7), D(4, 0, 7), D(4, 0, 7, "407")],
  [D(3, 1, 2), D(2, 9, 8), D(3, 1, 2, "312 > 298")],
];
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "cd-dez", hist: "A turma juntou 13 tampinhas. Vamos agrupar de 10 em 10.", dica: "10 unidades formam 1 dezena.",
    passos: [{ p: "Quantas tampinhas cabem em cada grupo?", op: ["10", "5", "13"], certa: "10", diz: "Cada grupo tem 10." },
      { p: "Com 13 tampinhas, quantos grupos de 10 dá para fazer?", op: ["1", "3", "13"], certa: "1", diz: "1 grupo de 10: 1 dezena." },
      { p: "Quantas ficaram soltas?", op: ["3", "1", "10"], certa: "3", diz: "Sobraram 3 unidades: 13 é 1 dezena e 3 unidades." }], fim: "13 = 1 dezena e 3 unidades." },
  { ...nada, id: "cd-cem", hist: "Agora há 10 barras na mesa. Cada barra vale 10.", dica: "Conte de 10 em 10: 10, 20, 30…",
    passos: [{ p: "Quanto valem as 10 barras juntas?", op: ["100", "10", "20"], certa: "100", diz: "10 vezes 10 é 100." },
      { p: "Podemos trocar as 10 barras por…", op: ["1 placa de 100", "1 cubinho", "2 barras"], certa: "1 placa de 100", diz: "10 dezenas formam 1 centena." }], fim: "10 dezenas = 1 centena = 100 unidades." },
  { ...nada, id: "cd-valor", hist: "Na mesa há placas, barras e cubinhos. Que número é esse?", dica: "Placa vale 100, barra vale 10, cubinho vale 1.",
    passos: [{ p: "Quanto valem as placas?", op: ["200", "2", "20"], certa: "200", diz: "2 placas: 200." },
      { p: "Quanto valem as barras?", op: ["30", "3", "300"], certa: "30", diz: "3 barras: 30." },
      { p: "Quanto valem os cubinhos?", op: ["5", "50", "500"], certa: "5", diz: "5 cubinhos: 5." },
      { p: "Qual é o número?", op: ["235", "253", "532"], certa: "235", diz: "200 + 30 + 5 = 235." }], fim: "Em 235, o 2 vale 200, o 3 vale 30 e o 5 vale 5." },
  { ...nada, id: "cd-zero", hist: "Nesta mesa só há placas e cubinhos. Não há nenhuma barra.", dica: "Quando uma ordem está vazia, escrevemos zero no lugar dela.",
    passos: [{ p: "O que escrevemos no lugar das dezenas?", op: ["0", "4", "nada"], certa: "0", diz: "O zero guarda o lugar das dezenas." },
      { p: "Qual é o número?", op: ["407", "47", "470"], certa: "407", diz: "4 centenas, 0 dezenas e 7 unidades: 407." }], fim: "Sem o zero, 407 viraria 47!" },
  { ...nada, id: "cd-comparar", hist: "Quem é maior: 312 ou 298? Veja um de cada vez na mesa.", dica: "Comece comparando as centenas.",
    passos: [{ p: "312 tem 3 centenas. E 298, quantas tem?", op: ["2", "9", "8"], certa: "2", diz: "298 tem 2 centenas." },
      { p: "Então o maior é…", op: ["312", "298"], certa: "312", diz: "3 centenas é mais que 2 centenas." }], fim: "Para comparar, olhe primeiro as centenas, depois as dezenas, depois as unidades." },
];

type E = { c: number; d: number; u: number };
const frase = ({ c, d, u }: E) => `${c} ${c === 1 ? "centena" : "centenas"}, ${d} ${d === 1 ? "dezena" : "dezenas"} e ${u} ${u === 1 ? "unidade" : "unidades"}`;
function Estacao() {
  return <EstacaoMontar<E> titulo="Jogo de contexto: a fábrica de números" icone="📦" aoVivo="Material dourado em 3D · monte o pedido"
    sub="Chegou um pedido! Coloque placas, barras e cubinhos até formar o número." colunas={3}
    nova={(i) => {
      const c = i < 1 ? 0 : ri(1, 4), d = i % 3 === 2 ? 0 : ri(1, 9), u = i % 4 === 3 ? 0 : ri(1, 9), n = c * 100 + d * 10 + u;
      return { pedido: `Monte o número ${n}.`, inicio: { c: 0, d: 0, u: 0 }, certo: (e) => e.c === c && e.d === d && e.u === u,
        ajuda: (e) => e.c !== c ? "Confira as placas: olhe o algarismo das centenas." : e.d !== d ? "Confira as barras: olhe o algarismo das dezenas." : "Confira os cubinhos: olhe o algarismo das unidades.",
        explica: `${n} tem ${frase({ c, d, u })}.` };
    }}
    botoes={[
      { rot: "+ placa (100)", f: (e) => ({ ...e, c: e.c + 1 }), pode: (e) => e.c < 9 }, { rot: "+ barra (10)", f: (e) => ({ ...e, d: e.d + 1 }), pode: (e) => e.d < 9 }, { rot: "+ cubinho (1)", f: (e) => ({ ...e, u: e.u + 1 }), pode: (e) => e.u < 9 },
      { rot: "− placa", f: (e) => ({ ...e, c: e.c - 1 }), pode: (e) => e.c > 0 }, { rot: "− barra", f: (e) => ({ ...e, d: e.d - 1 }), pode: (e) => e.d > 0 }, { rot: "− cubinho", f: (e) => ({ ...e, u: e.u - 1 }), pode: (e) => e.u > 0 },
    ]}
    cena={(e) => <Mesa3D cena={D(e.c, e.d, e.u)} altura={380} />} mostra={frase} />;
}

const DADOS: DadosAlfa = {
  slug: "cem-dez-e-um", titulo: "Cem, Dez e Um", kick: "Matemática · 2º ano · Fase 1", materia: "mat", serie: "2º ano",
  formula: "235 = 200 + 30 + 5", mao: "unidades, dezenas e centenas: o lugar do algarismo muda o valor dele",
  desc: { 2: "material dourado em 3D", 3: "4 jogos relâmpago", 4: "monte o número pedido", 5: "ônibus, livro, álbum e caixa", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Fábrica de números", curto: "Fábrica", icone: "📦" }, capa: [],
  capaCena: (leg) => <Mesa3D cena={D(1, 0, 0)} altura={420} onCaso={(c) => leg(c.legenda || "")} casos={CAPA} />,
  oficina: { titulo: "Oficina: agrupar de 10 em 10", sub: "Cubinhos viram barras, barras viram placas. Olhe a mesa 3D e responda.", missoes: MISSOES, aoVivo: "Material dourado em 3D",
    cena: (mi, pi) => <Mesa3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} altura={380} /> },
  jogos: [
    { id: "valor", titulo: "Quanto vale?", sub: "O lugar do algarismo.", icone: "🔢", hab: "valor", banco: () => {
      const a = ri(1, 9); let b = ri(1, 9), c = ri(1, 9); while (b === a) b = ri(1, 9); while (c === a || c === b) c = ri(1, 9);
      const n = a * 100 + b * 10 + c, k = ri(0, 2), alg = [a, b, c][k], v = alg * [100, 10, 1][k];
      return ["🔢", `Em ${n}, quanto vale o ${alg}?`, String(v), erradas(v, [alg, alg * 10, alg * 100]), `O ${alg} está nas ${["centenas", "dezenas", "unidades"][k]}: vale ${v}.`]; } },
    { id: "compor", titulo: "Que número é?", sub: "Junte as partes.", icone: "🧩", hab: "compor", banco: () => {
      const a = ri(1, 9), b = ri(0, 9), c = ri(1, 9), n = a * 100 + b * 10 + c, conta = [a * 100, b * 10, c].filter(Boolean).join(" + ");
      return ["🧩", `${conta} = ?`, String(n), erradas(n, [a * 100 + c * 10 + b, c * 100 + b * 10 + a, b * 100 + a * 10 + c, n + 10, n + 100]), `${conta} = ${n}.`]; } },
    { id: "comparar", titulo: "Qual é o maior?", sub: "Comece pelas centenas.", icone: "⚖️", hab: "comparar", banco: () => {
      const n = ri(110, 980); let m = Math.random() < 0.5 ? Number(String(n).split("").reverse().join("")) : n + ri(-30, 30); if (m === n || m < 100) m = n - 9;
      const g = Math.max(n, m); return ["⚖️", `Qual é maior: ${n} ou ${m}?`, String(g), [String(Math.min(n, m))], `${g} é maior que ${Math.min(n, m)}. Compare da esquerda para a direita.`]; } },
    { id: "trocas", titulo: "Trocas", sub: "10 de um viram 1 do outro.", icone: "🔁", hab: "trocas", banco: () => {
      if (Math.random() < 0.5) { const d = ri(2, 9); return ["🔁", `${d} dezenas são quantas unidades?`, String(d * 10), erradas(d * 10, [d, d * 100, d + 10]), `Cada dezena tem 10 unidades: ${d * 10}.`]; }
      const c = ri(2, 9); return ["🔁", `${c} centenas são quantas dezenas?`, String(c * 10), erradas(c * 10, [c, c * 100, c + 10]), `Cada centena tem 10 dezenas: ${c * 10} dezenas.`]; } },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: ônibus, livro, álbum e caixa", sub: "Números de três algarismos estão em todo lugar. Acertar de primeira vale 3 estrelas.", mao: "Junte palitos de picolé ou tampinhas. Amarre de 10 em 10 com elástico. Com 10 amarradinhos, faça um amarradão de 100. Quantos você tem ao todo?", selo: "matemática de verdade",
    situs: [
      { id: "onibus", e: "🚌", titulo: "O ônibus", lido: "O ônibus que Caio espera é o 305.", texto: <p className="g4-conta">305</p>, p: "Quantas dezenas soltas o número 305 mostra?", op: ["0", "3", "5"], certa: "0", explica: "O zero está no lugar das dezenas." },
      { id: "livro", e: "📖", titulo: "O livro", lido: "Maya está na página 129. Ela vira a folha e vai para a página seguinte.", texto: <p className="g4-conta">129 → ?</p>, p: "Qual é a próxima página?", op: ["130", "120", "1210"], certa: "130", explica: "129 mais 1 é 130: 10 unidades viram 1 dezena." },
      { id: "album", e: "🏷️", titulo: "O álbum", lido: "O álbum de Téo tem 240 figurinhas. O de Bia tem 204.", texto: <p className="g4-conta">240 e 204</p>, p: "Quem tem mais?", op: ["Téo", "Bia", "iguais"], certa: "Téo", explica: "As centenas são iguais. Nas dezenas, 4 é mais que 0." },
      { id: "caixa", e: "📦", titulo: "Caixas de lápis", lido: "Cada caixa tem 10 lápis. A escola recebeu 15 caixas.", texto: <p className="g4-conta">15 caixas de 10</p>, p: "Quantos lápis chegaram?", op: ["150", "15", "105"], certa: "150", explica: "15 dezenas são 150 unidades." },
    ] },
  desafio: { chefe: "o Engolidor de Zeros", emoji: "👻", sub: "Ele come os zeros e bagunça os números! Coloque cada algarismo no lugar.", questoes: [
    { cena: "🟨", texto: "Quantas unidades formam 1 dezena?", op: ["1", "10", "100"], certa: 1, hab: "trocas", passos: ["Conte os cubinhos de uma barra.", "São 10!"] },
    { cena: "👻", texto: "Cinco centenas e oito unidades é…", op: ["58", "580", "508"], certa: 2, hab: "compor", passos: ["5 centenas: 500.", "Nenhuma dezena: 0 no meio.", "8 unidades: 508!"] },
    { cena: "🔢", texto: "Em 746, quanto vale o 4?", op: ["4", "40", "400"], certa: 1, hab: "valor", passos: ["O 4 está no meio.", "É o lugar das dezenas.", "4 dezenas: 40!"] },
    { cena: "⚖️", texto: "Qual está em ordem, do menor para o maior?", op: ["189, 198, 219", "198, 189, 219", "219, 198, 189"], certa: 0, hab: "comparar", passos: ["Menos centenas vem antes.", "189 e 198 têm 1 centena: compare as dezenas.", "8 é menor que 9: 189, 198, 219!"] },
    { cena: "🧩", texto: "300 + 60 + 2 é…", op: ["362", "326", "3602"], certa: 0, hab: "compor", passos: ["3 centenas.", "6 dezenas.", "2 unidades: 362!"] },
  ] },
  resumo: { itens: [
    { t: "Dezena", f: "10 unidades", ex: "13 = 1 dezena e 3 unidades." }, { t: "Centena", f: "10 dezenas = 100 unidades", ex: "10 barras viram 1 placa." },
    { t: "Valor do lugar", f: "o mesmo algarismo muda de valor", ex: "O 3 vale 3, 30 ou 300." }, { t: "O zero", f: "guarda o lugar vazio", ex: "407 não é 47." },
    { t: "Compor", f: "juntar as partes", ex: "200 + 30 + 5 = 235." }, { t: "Comparar", f: "centenas, dezenas, unidades", ex: "312 é maior que 298." }],
    pegadinhas: [{ cor: "#f7d65a", d: "Algarismo maior não quer dizer número maior: 298 tem um 9, mas 312 é maior." }, { cor: "#f4a6c0", d: "Quinhentos e oito se escreve 508, e não 5008." }, { cor: "#a9d3f5", d: "15 dezenas existem, sim: são 150 unidades." }],
    habs: { valor: "Valor do lugar", compor: "Compor números", comparar: "Comparar", trocas: "Trocas de 10", estacao: "Fábrica de números", mundo: "Números no mundo", lab: "Oficina" },
    links: [["/apostilas/cem-dez-e-um", "📘 Apostila Cem, Dez e Um, com o treino diário"], ["/trilhas/matematica/2-ano#tema-1", "🗺️ A fase 1 na trilha de Matemática do 2º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
const CAPA: CenaMesa[] = [{ ...D(0, 0, 10), legenda: "10 cubinhos: 10 unidades." }, { ...D(0, 1, 0), legenda: "10 unidades viram 1 dezena." }, { ...D(1, 0, 0), legenda: "10 dezenas viram 1 centena." }, { ...D(2, 3, 5, "235"), legenda: "200 + 30 + 5 = 235." }];

export default function CentenasViva() { return <VivaAlfa d={DADOS} />; }
