"use client";
import { Mesa3D, Vitrine3D, VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoMontar from "@/components/viva/EstacaoMontar";
import { erradas, ri, um, type CenaMesa } from "@/components/viva/mesa";

type PL = Extract<CenaMesa, { tipo: "plano" }>;
const M = (x: Omit<PL, "tipo" | "ate"> = {}, ate = 8): CenaMesa => ({ tipo: "plano", ate, ...x });
const nada = { itens: [], marca: [] };
const BARCO: [number, number][] = [[1, 1], [2, 1], [2, 2], [1, 2]], GRANDE: [number, number][] = [[4, 1], [6, 1], [6, 3], [4, 3]];
const CENAS: CenaMesa[][] = [
  [M(), M({ caminho: [[0, 0], [3, 0]], pino: [3, 0] }), M({ caminho: [[0, 0], [3, 0], [3, 5]], pino: [3, 5] }), M({ caminho: [[0, 0], [3, 0], [3, 5]], pontos: [{ x: 3, y: 5, rot: "(3, 5)" }] })],
  [M({ pontos: [{ x: 2, y: 6, rot: "A" }, { x: 6, y: 2, rot: "B" }] }), M({ pontos: [{ x: 2, y: 6, rot: "A (2, 6)" }, { x: 6, y: 2, rot: "B" }] }), M({ pontos: [{ x: 2, y: 6, rot: "A (2, 6)" }, { x: 6, y: 2, rot: "B (6, 2)" }] })],
  [M({ pontos: [{ x: 1, y: 1 }, { x: 5, y: 1 }, { x: 5, y: 4 }] }), M({ pontos: [{ x: 1, y: 1 }, { x: 5, y: 1 }, { x: 5, y: 4 }, { x: 1, y: 4, rot: "(1, 4)" }] }), M({ figuras: [{ p: [[1, 1], [5, 1], [5, 4], [1, 4]], c: "azul" }] })],
  [M({ figuras: [{ p: BARCO, c: "azul" }] }), M({ figuras: [{ p: BARCO, c: "azul" }, { p: GRANDE, c: "amarelo" }] }), M({ figuras: [{ p: BARCO, c: "azul" }, { p: GRANDE, c: "amarelo" }] })],
];
const QUEM: [string, string][] = [["🐟", "Ana"], ["🐶", "Davi"], ["🐱", "Bia"]];
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "pm-anda", hist: "O pino sai da origem, o ponto (0, 0). Queremos chegar ao ponto (3, 5).", dica: "Primeiro anda, depois sobe.",
    passos: [{ p: "O primeiro número, 3, diz para…", op: ["andar 3 para a direita", "subir 3", "voltar 3"], certa: "andar 3 para a direita", diz: "O primeiro é o eixo x, deitado: anda 3." }, { p: "O segundo número, 5, diz para…", op: ["subir 5", "andar mais 5 para a direita", "descer 5"], certa: "subir 5", diz: "O segundo é o eixo y, em pé: sobe 5." }, { p: "Chegamos! O ponto (5, 3) seria o mesmo lugar?", op: ["não, a ordem importa", "sim"], certa: "não, a ordem importa", diz: "(5, 3) anda 5 e sobe 3: é outro lugar." }], fim: "Par ordenado: primeiro anda (x), depois sobe (y)." },
  { ...nada, id: "pm-ler", hist: "Há dois pontos no mapa: A e B.", dica: "Desça do ponto até o eixo x para achar o primeiro número.",
    passos: [{ p: "Quais são as coordenadas de A?", op: ["(2, 6)", "(6, 2)", "(2, 2)"], certa: "(2, 6)", diz: "Anda 2, sobe 6." }, { p: "E as de B?", op: ["(6, 2)", "(2, 6)", "(6, 6)"], certa: "(6, 2)", diz: "Anda 6, sobe 2." }], fim: "(2, 6) e (6, 2) são lugares diferentes." },
  { ...nada, id: "pm-figura", hist: "Três cantos de um retângulo já estão marcados: (1, 1), (5, 1) e (5, 4).", dica: "Ele fica em cima de (1, 1) e na mesma altura de (5, 4).",
    passos: [{ p: "Onde fica o quarto canto?", op: ["(1, 4)", "(4, 1)", "(1, 5)"], certa: "(1, 4)", diz: "Mesmo x do primeiro canto e mesmo y do terceiro." }, { p: "Quanto mede o lado de baixo, de (1, 1) até (5, 1)?", op: ["4", "5", "6"], certa: "4", diz: "5 − 1 = 4 quadradinhos." }], fim: "Ligando pontos, desenhamos figuras." },
  { ...nada, id: "pm-ampliar", hist: "Vamos ampliar o quadrado azul sem deformar.", dica: "Todos os lados crescem na mesma proporção.",
    passos: [{ p: "O lado azul mede 1. Para dobrar, o novo lado mede…", op: ["2", "1 e meio", "11"], certa: "2", diz: "O dobro de 1 é 2, em todos os lados." }, { p: "Os cantos do quadrado grande continuam…", op: ["retos, com o mesmo ângulo", "mais abertos", "mais fechados"], certa: "retos, com o mesmo ângulo", diz: "Os ângulos não mudam na ampliação." }], fim: "Na ampliação, os lados mudam juntos e os ângulos ficam iguais." },
  { id: "pm-quem", hist: "Ana, Davi e Bia têm um bicho cada: gato, cachorro ou peixe. Pista 1: o bicho de Ana não tem pelo. Pista 2: Davi é alérgico a gato.", dica: "Comece pela pista que dá certeza e risque o resto.", itens: [], marca: [],
    passos: [{ p: "Quem não tem pelo? Então Ana tem…", op: ["o peixe", "o gato", "o cachorro"], certa: "o peixe", diz: "Só o peixe não tem pelo." }, { p: "Sobraram gato e cachorro. Davi não pode com gato, então tem…", op: ["o cachorro", "o gato", "o peixe"], certa: "o cachorro", diz: "Davi fica com o cachorro." }, { p: "E Bia?", op: ["o gato", "o cachorro", "o peixe"], certa: "o gato", diz: "Só sobrou o gato." }], fim: "Uma pista elimina, a outra confirma." },
];
type E = { x: number; y: number };
function Estacao() {
  const L = 8;
  return <EstacaoMontar<E> titulo="Jogo de contexto: caça ao tesouro" icone="🗺️" aoVivo="Mapa em 3D · leve o pino até o tesouro" colunas={2}
    sub="Leia a pista e leve o pino até o ponto certo do mapa. Lembre: primeiro anda, depois sobe."
    nova={(i) => { const x = ri(1, L), y = ri(1, L) , ax = ri(1, 4), ay = ri(1, 4), dx = ri(1, 4), dy = ri(1, 4);
      if (i % 2 === 0) { const yy = y === x ? (y % L) + 1 : y; return { pedido: `O tesouro está em (${x}, ${yy}).`, inicio: { x: 0, y: 0 }, certo: (e) => e.x === x && e.y === yy, ajuda: (e) => (e.x === yy && e.y === x ? "Você trocou a ordem! O primeiro número anda; o segundo sobe." : e.x !== x ? "Olhe o primeiro número: ele diz quanto andar para a direita." : "Agora o segundo número: ele diz quanto subir."), explica: `(${x}, ${yy}): andou ${x} e subiu ${yy}.` }; }
      return { pedido: `Saia de (${ax}, ${ay}), ande ${dx} para a direita e suba ${dy}. O tesouro está aí!`, inicio: { x: ax, y: ay }, certo: (e) => e.x === ax + dx && e.y === ay + dy, ajuda: (e) => (e.x !== ax + dx ? `Do ${ax}, ande ${dx} para a direita.` : `Do ${ay}, suba ${dy}.`), explica: `Chegou a (${ax + dx}, ${ay + dy}).` }; }}
    botoes={[{ rot: "← esquerda", f: (e) => ({ ...e, x: e.x - 1 }), pode: (e) => e.x > 0 }, { rot: "direita →", f: (e) => ({ ...e, x: e.x + 1 }), pode: (e) => e.x < L }, { rot: "↑ subir", f: (e) => ({ ...e, y: e.y + 1 }), pode: (e) => e.y < L }, { rot: "↓ descer", f: (e) => ({ ...e, y: e.y - 1 }), pode: (e) => e.y > 0 }]}
    cena={(e) => <Mesa3D cena={M({ pino: [e.x, e.y] })} altura={380} />} mostra={() => "o pino roxo. Leia a posição nos eixos!"} />;
}
const DIR = ["norte", "leste", "sul", "oeste"];
const CAPA: CenaMesa[] = [M({ caminho: [[0, 0], [3, 0], [3, 5]], pontos: [{ x: 3, y: 5, rot: "(3, 5)" }], legenda: "Anda 3, sobe 5: ponto (3, 5)." }), M({ pontos: [{ x: 2, y: 6, rot: "(2, 6)" }, { x: 6, y: 2, rot: "(6, 2)" }], legenda: "Trocou a ordem? É outro lugar!" }), M({ figuras: [{ p: [[1, 2], [7, 2], [6, 1], [2, 1]], c: "vermelho" }, { p: [[4, 2], [4, 7], [7, 3]], c: "azul" }], legenda: "Ligando pontos, aparece um barco." }), M({ figuras: [{ p: BARCO, c: "azul" }, { p: GRANDE, c: "amarelo" }], legenda: "O dobro do lado, com os mesmos ângulos." })];

const DADOS: DadosAlfa = {
  slug: "pistas-no-mapa", titulo: "Pistas no Mapa", kick: "Matemática · 5º ano · Fase 5", materia: "mat", serie: "5º ano",
  formula: "(3, 5): anda 3, sobe 5", mao: "plano cartesiano, caminhos, giros, ampliação, padrões e lógica",
  desc: { 2: "plano cartesiano em 3D", 3: "4 jogos relâmpago", 4: "caça ao tesouro no mapa", 5: "cinema, robô, foto e fila", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Caça ao tesouro", curto: "Tesouro", icone: "🗺️" }, capa: [],
  capaCena: (leg) => <Mesa3D cena={CAPA[0]} altura={420} onCaso={(c) => leg(c.legenda || "")} casos={CAPA} />,
  oficina: { titulo: "Oficina: o mapa e o detetive", sub: "Ande pelos eixos, desenhe com pontos e resolva o mistério das pistas.", missoes: MISSOES, aoVivo: "Mapa em 3D",
    cena: (mi, pi) => (mi === 4 ? <Vitrine3D itens={QUEM.map(([e, n], i) => ({ e, rot: pi > i ? n : "de quem?" }))} marcados={QUEM.map((_, i) => i).filter((i) => pi > i)} chave={`quem-${pi}`} altura={380} /> : <Mesa3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} altura={380} />) },
  jogos: [
    { id: "ponto", titulo: "Que ponto é?", sub: "Anda e sobe.", icone: "📍", hab: "ponto", banco: () => { const x = ri(0, 9); let y = ri(0, 9); if (y === x) y = (y + 1) % 10; const c = `(${x}, ${y})`; return ["📍", `Da origem, ande ${x} para a direita e suba ${y}. Que ponto é?`, c, [`(${y}, ${x})`, `(${x}, ${y + 1})`], `Primeiro anda, depois sobe: ${c}.`]; } },
    { id: "caminho", titulo: "Siga o caminho", sub: "De um ponto a outro.", icone: "👣", hab: "caminho", banco: () => { const x = ri(3, 6), y = ri(3, 6), a = ri(1, 3), b = ri(1, 3), d = um([1, -1]), s = um([1, -1]), c = `(${x + d * a}, ${y + s * b})`; return ["👣", `Saia de (${x}, ${y}): ${a} para a ${d > 0 ? "direita" : "esquerda"} e ${b} para ${s > 0 ? "cima" : "baixo"}. Onde chegou?`, c, erradas(c, [`(${x - d * a}, ${y + s * b})`, `(${x + d * a}, ${y - s * b})`, `(${x + d * b + (a === b ? 1 : 0)}, ${y + s * a})`]), `${x} ${d > 0 ? "+" : "−"} ${a} = ${x + d * a}; ${y} ${s > 0 ? "+" : "−"} ${b} = ${y + s * b}.`]; } },
    { id: "giro", titulo: "Gire!", sub: "Um quarto de volta e meia-volta.", icone: "🧭", hab: "giro", banco: () => { const i = ri(0, 3), [t, n] = um([["90° para a direita", 1], ["90° para a esquerda", 3], ["180° (meia-volta)", 2]] as [string, number][]), c = DIR[(i + n) % 4]; return ["🧭", `Você olha para o ${DIR[i]} e gira ${t}. Agora olha para o…`, c, erradas(c, DIR), `À direita, a ordem é norte, leste, sul, oeste: agora é o ${c}.`]; } },
    { id: "padrao", titulo: "Descubra o padrão", sub: "Qual vem depois?", icone: "🧩", hab: "padrao", banco: () => {
      if (Math.random() < 0.6) { const a = ri(1, 12), d = ri(3, 9), l = [0, 1, 2, 3].map((k) => a + k * d), r = a + 4 * d; return ["🧩", `${l.join(", ")}, …`, String(r), erradas(r, [r + 1, r - 1, r + d, r + 2]), `Soma ${d} a cada vez: ${r}.`]; }
      const a = ri(1, 5), l = [0, 1, 2, 3].map((k) => a * 2 ** k), r = a * 16; return ["🧩", `${l.join(", ")}, …`, String(r), erradas(r, [l[3] + a, l[3] + 2, r + 2, l[3] + l[1]]), `Cada número é o dobro do anterior: ${r}.`]; } },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: cinema, robô, foto e fila", sub: "Mapas e pistas ajudam a achar e a decidir. Acertar de primeira vale 3 estrelas.", mao: "Desenhe a planta do seu quarto em papel quadriculado, com os eixos numerados. Esconda um objeto e escreva o ponto num bilhete para alguém encontrar.", selo: "matemática de verdade",
    situs: [
      { id: "cinema", e: "🎬", titulo: "No cinema", lido: "O ingresso diz: fileira D, poltrona 7. Rui procura a poltrona.", texto: <p className="g4-conta">D7</p>, p: "Por que o ingresso traz uma letra e um número?", op: ["um só dado não acha o lugar", "para enfeitar", "o número já bastava"], certa: "um só dado não acha o lugar", explica: "Há uma poltrona 7 em cada fileira: são precisas duas informações." },
      { id: "robo", e: "🤖", titulo: "O robô", lido: "O robô está em (2, 3) e precisa buscar uma peça em (6, 3).", texto: <p className="g4-conta">(2, 3) → (6, 3)</p>, p: "O que ele deve fazer?", op: ["andar 4 para a direita", "subir 4", "andar 6 para a direita"], certa: "andar 4 para a direita", explica: "O y não muda; o x vai de 2 a 6: anda 4." },
      { id: "foto", e: "🖼️", titulo: "A foto", lido: "Uma foto de 4 por 6 centímetros foi ampliada. O lado de 4 passou a medir 8.", texto: <p className="g4-conta">4 × 6 → 8 × ?</p>, p: "Para não deformar, o outro lado mede…", op: ["12", "10", "6"], certa: "12", explica: "Dobrou um lado, dobra o outro: 2 × 6 = 12." },
      { id: "fila", e: "🧍", titulo: "A fila", lido: "Na fila, Sofia está na frente de Pedro. Lara está atrás de Pedro.", texto: <p>Sofia, Pedro, Lara?</p>, p: "Quem é a última das três pessoas?", op: ["Lara", "Pedro", "Sofia"], certa: "Lara", explica: "Sofia, Pedro, Lara: nessa ordem." },
    ] },
  desafio: { chefe: "o Pirata Troca-Letras", emoji: "🏴‍☠️", sub: "Ele troca a ordem das coordenadas para ninguém achar o tesouro!", questoes: [
    { cena: "📍", texto: "Qual ponto fica em cima do eixo y?", op: ["(4, 0)", "(0, 4)", "(4, 4)"], certa: 1, hab: "ponto", passos: ["No eixo y ninguém andou para o lado.", "O primeiro número é 0.", "(0, 4)!"] },
    { cena: "👣", texto: "De (5, 2), ande 3 para a esquerda e suba 4:", op: ["(2, 6)", "(8, 6)", "(2, 2)"], certa: 0, hab: "caminho", passos: ["5 − 3 = 2.", "2 + 4 = 6.", "(2, 6)!"] },
    { cena: "🧭", texto: "Olhando para o leste, meia-volta leva para o…", op: ["norte", "sul", "oeste"], certa: 2, hab: "giro", passos: ["Meia-volta: 180°.", "Fica de costas para onde estava.", "Oeste!"] },
    { cena: "🧩", texto: "2, 5, 11, 23, … (dobra e soma 1). O próximo é…", op: ["46", "47", "35"], certa: 1, hab: "padrao", passos: ["O dobro de 23 é 46.", "Mais 1.", "47!"] },
    { cena: "🔙", texto: "Pensei num número, dobrei, somei 3 e deu 15. Pensei no…", op: ["6", "9", "12"], certa: 0, hab: "padrao", passos: ["Volte de trás para a frente: 15 − 3 = 12.", "Desfaça o dobro: 12 ÷ 2.", "6!"] },
  ] },
  resumo: { itens: [
    { t: "Eixos", f: "x deitado, y em pé", ex: "Os dois se encontram na origem, (0, 0)." }, { t: "Par ordenado", f: "primeiro anda, depois sobe", ex: "(3, 5) não é (5, 3)." }, { t: "Caminhos", f: "some ou tire de x e de y", ex: "De (2, 3) a (6, 3): 4 para a direita." },
    { t: "Giros", f: "90° e 180°", ex: "Norte, 90° à direita: leste." }, { t: "Ampliar", f: "lados na mesma proporção", ex: "4 × 6 vira 8 × 12." }, { t: "Lógica", f: "elimine e confira", ex: "Comece pela pista que dá certeza." }],
    pegadinhas: [{ cor: "#f7d65a", d: "Trocar a ordem do par leva a outro ponto." }, { cor: "#f4a6c0", d: "Para ampliar, multiplique os lados: somar o mesmo tanto deforma a figura." }, { cor: "#a9d3f5", d: "O ponto (4, 0) fica no eixo x: anda 4 e não sobe." }],
    habs: { ponto: "Pares ordenados", caminho: "Caminhos", giro: "Giros", padrao: "Padrões", estacao: "Caça ao tesouro", mundo: "Pistas no mundo", lab: "Oficina" },
    links: [["/apostilas/pistas-no-mapa", "📘 Apostila Pistas no Mapa, com o treino diário"], ["/vivas/angulos", "📐 Laboratório de Ângulos"], ["/trilhas/matematica/5-ano#tema-5", "🗺️ A fase 5 na trilha de Matemática do 5º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function MapaViva() { return <VivaAlfa d={DADOS} />; }
