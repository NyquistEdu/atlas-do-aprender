"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoMontar from "@/components/viva/EstacaoMontar";
import { erradas, ri, um } from "@/components/viva/mesa";
import type { CenaMalha } from "@/components/viva/Malha3D";

const Malha3D = dynamic(() => import("@/components/viva/Malha3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando a grade 3D…</div> });
/** Grade de 100 quadradinhos com os n primeiros pintados, coluna por coluna. */
const C = (n: number, rotulo?: string, legenda?: string, cor = "amarelo", rapido = false): CenaMalha => ({ w: 10, h: 10, rotulo, legenda, rapido, casas: Array.from({ length: n }, (_, i) => ({ x: Math.floor(i / 10), y: 9 - (i % 10), c: cor })) });
const nada = { itens: [], marca: [] };
const CENAS: CenaMalha[][] = [
  [C(50), C(50), C(50), C(50, "1/2 = 0,5 = 50%")],
  [C(30), C(30), C(34), C(34, "0,34")],
  [C(80, "0,8", undefined, "azul"), C(35, "0,35"), C(80, "0,8 > 0,35", undefined, "azul")],
  [C(25), C(25), C(75), C(75, "3/4 = 0,75 = 75%")],
  [C(10, "10%"), C(10, "10%"), C(20, "20%"), C(20, "20% de 60 = 12")],
];
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "tj-metade", hist: "Esta grade tem 100 quadradinhos. Metade está pintada.", dica: "Metade de 100 é 50.",
    passos: [{ p: "Quantos dos 100 estão pintados?", op: ["50", "5", "100"], certa: "50", diz: "50 de 100: 50/100, que é 1/2." }, { p: "50 centésimos, com vírgula, é…", op: ["0,50", "0,05", "50,0"], certa: "0,50", diz: "0,50, o mesmo que 0,5." }, { p: "Por cento quer dizer “de cada 100”. Então metade é…", op: ["50%", "5%", "0,5%"], certa: "50%", diz: "50 de cada 100: 50%." }], fim: "1/2, 0,5 e 50% são três jeitos de dizer metade." },
  { ...nada, id: "tj-decimos", hist: "Cada coluna tem 10 quadradinhos: é 1 décimo da grade. Cada quadradinho é 1 centésimo.", dica: "Conte primeiro as colunas cheias.",
    passos: [{ p: "3 colunas pintadas são…", op: ["0,3", "0,03", "3,0"], certa: "0,3", diz: "3 décimos: 0,3. É o mesmo que 30 centésimos." }, { p: "Pintamos mais 4 quadradinhos. Eles valem…", op: ["0,04", "0,4", "4,0"], certa: "0,04", diz: "4 centésimos: 0,04." }, { p: "Ao todo:", op: ["0,34", "0,7", "3,4"], certa: "0,34", diz: "3 décimos e 4 centésimos: 0,34." }], fim: "Primeira casa: décimos. Segunda casa: centésimos." },
  { ...nada, id: "tj-comparar", hist: "Quem é maior: 0,8 ou 0,35? Veja um de cada vez.", dica: "Compare primeiro os décimos.",
    passos: [{ p: "0,8 é o mesmo que quantos centésimos?", op: ["80", "8", "800"], certa: "80", diz: "8 colunas: 80 centésimos, ou 0,80." }, { p: "0,35 tem 35 centésimos. O maior é…", op: ["0,8", "0,35"], certa: "0,8", diz: "80 centésimos é mais que 35." }], fim: "Mais algarismos não quer dizer número maior: 0,8 > 0,35." },
  { ...nada, id: "tj-quartos", hist: "Agora a grade está dividida em quatro partes iguais, e uma parte está pintada.", dica: "100 dividido por 4 é 25.",
    passos: [{ p: "1/4 da grade são quantos quadradinhos?", op: ["25", "4", "14"], certa: "25", diz: "100 ÷ 4 = 25." }, { p: "Então 1/4 é o mesmo que…", op: ["25%", "4%", "14%"], certa: "25%", diz: "25 de cada 100: 25%, ou 0,25." }, { p: "Agora 3/4 estão pintados. É…", op: ["75%", "34%", "30%"], certa: "75%", diz: "3 × 25 = 75: 75%, ou 0,75." }], fim: "1/4 = 0,25 = 25% e 3/4 = 0,75 = 75%." },
  { ...nada, id: "tj-dez", hist: "Um caderno custa R$ 60 e tem 20% de desconto. Dá para calcular de cabeça!", dica: "Ache 10% primeiro: divida por 10.",
    passos: [{ p: "10% é 1 décimo. 10% de 60 é…", op: ["6", "10", "50"], certa: "6", diz: "60 ÷ 10 = 6." }, { p: "20% é o dobro de 10%. Dá…", op: ["12", "20", "8"], certa: "12", diz: "2 × 6 = 12 reais de desconto." }, { p: "Quanto custa o caderno agora?", op: ["R$ 48", "R$ 40", "R$ 72"], certa: "R$ 48", diz: "60 − 12 = 48." }], fim: "Achando 10%, você chega a 20%, 30%, 5%…" },
];
const EQ: [string, string, number][] = [["1/2", "0,5", 50], ["1/4", "0,25", 25], ["3/4", "0,75", 75], ["1/10", "0,1", 10], ["1/5", "0,2", 20], ["2/5", "0,4", 40], ["3/5", "0,6", 60], ["4/5", "0,8", 80], ["3/10", "0,3", 30], ["7/10", "0,7", 70], ["9/10", "0,9", 90], ["1/100", "0,01", 1]];
const dec = (n: number) => String(n / 100).replace(".", ",");

function Estacao() {
  return <EstacaoMontar<number> titulo="Jogo de contexto: a fábrica de mosaicos" icone="🎨" aoVivo="Grade de 100 em 3D · pinte o pedido" colunas={2}
    sub="Cada pedido chega de um jeito: fração, decimal ou porcentagem. Pinte na grade a parte certa."
    nova={(i) => { const q = um(EQ.filter((x) => x[2] >= 10)); let alvo = q[2], txt = i % 3 === 0 ? q[0] : q[1];
      if (i % 3 === 1) { alvo = ri(11, 98); txt = dec(alvo); } if (i % 3 === 2) { alvo = ri(2, 19) * 5; txt = `${alvo}%`; }
      return { pedido: `Pinte ${txt} da grade.`, inicio: 0, certo: (e) => e === alvo, ajuda: (e) => (e < alvo ? "Ainda falta pintar. " : "Pintou demais. ") + (i % 3 === 0 ? "Divida os 100 quadradinhos em partes iguais, como manda a fração." : i % 3 === 1 ? "Primeira casa: colunas. Segunda casa: quadradinhos." : "Por cento: quantos de cada 100?"), explica: `${txt} são ${alvo} de 100 quadradinhos: ${dec(alvo)} ou ${alvo}%.` }; }}
    botoes={[{ rot: "+ 1 coluna", f: (e) => e + 10, pode: (e) => e <= 90 }, { rot: "+ 1 quadradinho", f: (e) => e + 1, pode: (e) => e < 100 }, { rot: "− 1 coluna", f: (e) => e - 10, pode: (e) => e >= 10 }, { rot: "− 1 quadradinho", f: (e) => e - 1, pode: (e) => e > 0 }]}
    cena={(e) => <Malha3D cena={C(e, undefined, undefined, "amarelo", true)} chave={String(e)} altura={380} />} mostra={(e) => `${Math.floor(e / 10)} colunas e ${e % 10} quadradinhos`} />;
}
const CAPA: CenaMalha[] = [C(50, "1/2 = 0,5 = 50%", "Metade, de três jeitos."), C(25, "1/4 = 0,25 = 25%", "Um quarto, de três jeitos.", "azul"), C(75, "3/4 = 0,75 = 75%", "Três quartos, de três jeitos.", "verde"), C(10, "1/10 = 0,1 = 10%", "Um décimo, de três jeitos.", "vermelho")];

const DADOS: DadosAlfa = {
  slug: "tres-jeitos-de-dizer-metade", titulo: "Três Jeitos de Dizer Metade", kick: "Matemática · 5º ano · Fase 1", materia: "mat", serie: "5º ano",
  formula: "1/2 = 0,5 = 50%", mao: "fração, decimal e porcentagem: o mesmo pedaço escrito de três jeitos",
  desc: { 2: "grade de 100 em 3D", 3: "4 jogos relâmpago", 4: "pinte a parte pedida", 5: "promoção, bateria, prova e receita", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Fábrica de mosaicos", curto: "Mosaicos", icone: "🎨" }, capa: [],
  capaCena: (leg) => <Malha3D cena={CAPA[0]} altura={420} onCaso={(c) => leg(c.legenda || "")} casos={CAPA} />,
  oficina: { titulo: "Oficina: a grade de 100", sub: "A mesma parte pintada, lida como fração, decimal e porcentagem.", missoes: MISSOES, aoVivo: "Grade de 100 em 3D",
    cena: (mi, pi) => <Malha3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} chave={`${mi}-${pi}`} altura={380} /> },
  jogos: [
    { id: "trinca", titulo: "Trinca dos iguais", sub: "Fração, decimal e %.", icone: "🃏", hab: "trinca", banco: () => {
      const q = um(EQ), f = [q[0], q[1], `${q[2]}%`], a = ri(0, 2), b = (a + ri(1, 2)) % 3; return ["🃏", `${f[a]} é o mesmo que…`, f[b], erradas(f[b], EQ.map((x) => [x[0], x[1], `${x[2]}%`][b])), `${f[0]} = ${f[1]} = ${f[2]}.`]; } },
    { id: "comparar", titulo: "Qual é o maior?", sub: "Décimos primeiro.", icone: "⚖️", hab: "comparar", banco: () => {
      const a = ri(2, 9) * 10; let b = ri(11, 98); if (b === a) b--; const g = Math.max(a, b), p = Math.min(a, b); return ["⚖️", `Qual é maior: ${dec(a)} ou ${dec(b)}?`, dec(g), [dec(p)], `São ${g} e ${p} centésimos: ${dec(g)} é maior.`]; } },
    { id: "calcular", titulo: "Porcentagem de cabeça", sub: "10%, 25%, 50% e 75%.", icone: "🧠", hab: "calcular", banco: () => {
      const p = um([10, 25, 50, 75, 100]), t = p === 10 ? ri(2, 20) * 10 : ri(2, 25) * 4, r = (t * p) / 100, como: Record<number, string> = { 10: "Divida por 10", 25: "Metade da metade", 50: "É a metade", 75: "Um quarto, três vezes", 100: "É tudo" }; return ["🧠", `${p}% de ${t} = ?`, String(r), erradas(r, [r + 2, r * 2, Math.abs(t - r), r + 10, r + 5].filter(Number.isInteger)), `${como[p]}: ${r}.`]; } },
    { id: "parte", titulo: "Fração de uma quantidade", sub: "Divida e pegue as partes.", icone: "🍕", hab: "parte", banco: () => {
      const d = ri(2, 6), n = ri(1, d - 1), k = ri(2, 9), t = d * k, r = n * k; return ["🍕", `${n}/${d} de ${t} = ?`, String(r), erradas(r, [k, t - r, r + k, r + 1, r + 2]), `${t} ÷ ${d} = ${k}. ${n} × ${k} = ${r}.`]; } },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: promoção, bateria, prova e receita", sub: "Porcentagem está em toda vitrine. Acertar de primeira vale 3 estrelas.", mao: "Recorte 3 anúncios de encartes. Descubra quanto é 10% de cada preço e depois o preço com 10% de desconto. Confira com a calculadora.", selo: "matemática de verdade",
    situs: [
      { id: "loja", e: "🏷️", titulo: "A promoção", lido: "Um tênis de 80 reais está com 25% de desconto em uma loja. Em outra, o mesmo tênis de 80 reais tem 15 reais de desconto.", texto: <p className="g4-conta">25% de R$ 80 ou R$ 15?</p>, p: "Qual desconto é maior?", op: ["25%", "R$ 15", "iguais"], certa: "25%", explica: "25% de 80 é 20 reais, mais que 15." },
      { id: "bateria", e: "🔋", titulo: "A bateria", lido: "A bateria do tablet mostra 75%.", texto: <p className="g4-conta">75%</p>, p: "Que fração da bateria já foi gasta?", op: ["1/4", "3/4", "1/2"], certa: "1/4", explica: "Restam 75%; foram 25%, que é 1/4." },
      { id: "prova", e: "📝", titulo: "O quiz", lido: "Sofia acertou 9 das 10 perguntas do quiz.", texto: <p className="g4-conta">9 de 10</p>, p: "Quantos por cento ela acertou?", op: ["90%", "9%", "19%"], certa: "90%", explica: "9/10 = 90/100 = 90%." },
      { id: "receita", e: "🥣", titulo: "A receita", lido: "A receita pede 0,5 quilo de farinha. O pacote tem 1 quilo.", texto: <p className="g4-conta">0,5 kg de 1 kg</p>, p: "Quanto do pacote vai na receita?", op: ["metade", "a quinta parte", "tudo"], certa: "metade", explica: "0,5 = 5/10 = 1/2: metade." },
    ] },
  desafio: { chefe: "o Vendedor Enrolão", emoji: "🕶️", sub: "Ele mistura fração, vírgula e porcentagem para confundir! Compare tudo do mesmo jeito.", questoes: [
    { cena: "🏷️", texto: "Qual vale mais?", op: ["0,4", "35%", "1/4"], certa: 0, hab: "trinca", passos: ["Passe tudo para centésimos.", "0,4 = 40; 35% = 35; 1/4 = 25.", "0,4 é o maior!"] },
    { cena: "⚖️", texto: "0,7 e 0,70 são…", op: ["0,7 é menor", "iguais", "0,70 é maior"], certa: 1, hab: "comparar", passos: ["7 décimos.", "70 centésimos são 7 colunas.", "Iguais!"] },
    { cena: "🧠", texto: "10% de 250 é…", op: ["10", "240", "25"], certa: 2, hab: "calcular", passos: ["10% é 1 décimo.", "250 ÷ 10.", "25!"] },
    { cena: "🍕", texto: "3/5 de 40 é…", op: ["24", "8", "15"], certa: 0, hab: "parte", passos: ["40 ÷ 5 = 8.", "3 × 8.", "24!"] },
    { cena: "💸", texto: "Jogo de R$ 120 com 50% de desconto custa…", op: ["R$ 70", "R$ 60", "R$ 115"], certa: 1, hab: "calcular", passos: ["50% é metade.", "Metade de 120 é 60.", "120 − 60 = 60!"] },
  ] },
  resumo: { itens: [
    { t: "Três jeitos", f: "1/2 = 0,5 = 50%", ex: "O mesmo pedaço." }, { t: "Décimos", f: "primeira casa", ex: "0,3 = 3 colunas de 10." }, { t: "Centésimos", f: "segunda casa", ex: "0,04 = 4 quadradinhos de 100." },
    { t: "Por cento", f: "de cada 100", ex: "25% = 25/100 = 1/4." }, { t: "10% de cabeça", f: "divida por 10", ex: "10% de 60 = 6; 20% = 12." }, { t: "Fração de quantidade", f: "divide e multiplica", ex: "3/5 de 40 = 8 × 3 = 24." }],
    pegadinhas: [{ cor: "#f7d65a", d: "0,35 não é maior que 0,8. Compare 35 e 80 centésimos." }, { cor: "#f4a6c0", d: "1/4 não é 4% nem 14%: é 25%." }, { cor: "#a9d3f5", d: "50% de desconto não são 50 reais: depende do preço." }],
    habs: { trinca: "Três representações", comparar: "Comparar decimais", calcular: "Calcular porcentagem", parte: "Fração de quantidade", estacao: "Fábrica de mosaicos", mundo: "Porcentagem no mundo", lab: "Oficina" },
    links: [["/apostilas/tres-jeitos-de-dizer-metade", "📘 Apostila Três Jeitos de Dizer Metade, com o treino diário"], ["/vivas/fracoes", "🍕 Laboratório de Frações"], ["/trilhas/matematica/5-ano#tema-1", "🗺️ A fase 1 na trilha de Matemática do 5º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function PorcentagemViva() { return <VivaAlfa d={DADOS} />; }
