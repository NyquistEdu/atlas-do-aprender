import fonteCursiva from "./cursiva.json";
import type { Segmento } from "./nucleo";

/**
 * Cursiva: Playwrite Brasil (TypeTogether, licença SIL OFL 1.1), o modelo da cursiva escolar brasileira.
 * cursiva.json guarda o caminho da caneta de cada letra e as regras de ligação; sai de ferramentas/caligrafia/extrair-cursiva.py.
 */
type Cursiva = { viz: string; tracos: string[]; seqs: number[][][]; letras: Record<string, [string, string, number[][]]> };
const cursiva = fonteCursiva as unknown as Cursiva;
/** Unidades da fonte por unidade da folha (a maiúscula mede 10). */
const U = 113.1;
/** Linhas da pauta, medidas na própria letra: topo das altas, topo das minúsculas, base e fim das que descem. */
export const alturasPauta = { cursiva: [-10, -4.7, 0, 5.7], forma: [-10, -6, 0, 4] } as const;

function partesCursiva(palavra: string) {
  const letras = [...palavra];
  return letras.map((char, i) => {
    const regra = cursiva.letras[char];
    if (!regra) throw new Error("O caractere “" + char + "” não está disponível na letra cursiva. Use letras, números ou pontuação simples.");
    const classe = (tabela: string, vizinho = " ") => tabela.charCodeAt(Math.max(0, cursiva.viz.indexOf(vizinho))) - 65;
    return cursiva.seqs[regra[2][classe(regra[0], letras[i - 1])][classe(regra[1], letras[i + 1])]];
  });
}
/** Só há espaço extra entre letras que não se ligam: maiúsculas seguidas e números. */
const soltas = (a: string, b = "") => /[\p{Lu}\d]/u.test(a) && /[\p{Lu}\d]/u.test(b);
const larguraCursiva = (palavra: string, espaco: number) => partesCursiva(palavra).reduce((soma, seq, i) =>
  soma + seq.reduce((t, g) => t + g[3], 0) / U + (soltas(palavra[i], palavra[i + 1]) ? (espaco - 1) * .8 : 0), 0);
function letrasCursivas(palavra: string, espaco: number, x: number, y: number, escala: number): Segmento[][] {
  const k = escala / U;
  return partesCursiva(palavra).map((seq, i) => {
    const saida: Segmento[] = [];
    for (const [traco, dx, dy, avanco] of seq) {
      for (const [, mx, my, passos] of cursiva.tracos[traco].matchAll(/M(-?\d+) (-?\d+)l([^M]*)/g)) {
        let px = x + (Number(mx) + dx) * k, py = y + (Number(my) - dy) * k;
        saida.push({ op: "m", p: [px, py] });
        const n = passos.trim().split(/\s+/).map(Number);
        for (let j = 0; j + 1 < n.length; j += 2) { px += n[j] * k; py += n[j + 1] * k; saida.push({ op: "l", p: [px, py] }); }
      }
      x += avanco * k;
    }
    if (soltas(palavra[i], palavra[i + 1])) x += (espaco - 1) * .8 * escala;
    return saida;
  });
}
/** Pontos ao longo do traço de cada letra da palavra em cursiva (usado nos testes para conferir as ligações). */
export const partesDaPalavra = (palavra: string) => letrasCursivas(palavra, 1, 0, 0, 1).map((l) => l.flatMap((s, i) => {
  if (s.op !== "l") return s.op === "m" ? [s.p] : [];
  const [x, y] = l[i - 1].p as [number, number];
  return Array.from({ length: 12 }, (_, k): [number, number] => [x + (s.p[0] - x) * (k + 1) / 12, y + (s.p[1] - y) * (k + 1) / 12]);
}));
type Letra = [largura: number, percurso: string];
// Coordenadas no eixo Y da folha: 0 é a base, -6 é a altura-x,
// -10 é o topo das ascendentes e 4 é o limite das descendentes.
const forma: Record<string, Letra> = {
  A:[8,"M0 0 L3.5 -10 L7 0 M1.5 -4 L5.5 -4"], B:[8,"M0 0 L0 -10 L3 -10 C8 -10 8 -5 3 -5 L0 -5 M3 -5 C9 -5 8 0 3 0 L0 0"],
  C:[8,"M7 -8 C4 -12 0 -10 0 -5 C0 0 4 2 7 -2"], D:[8,"M0 0 L0 -10 L2.5 -10 C9 -10 9 0 2.5 0 L0 0"],
  E:[7,"M6 -10 L0 -10 L0 0 L6 0 M0 -5 L5 -5"], F:[7,"M0 0 L0 -10 L6 -10 M0 -5 L5 -5"],
  G:[8,"M7 -8 C4 -12 0 -10 0 -5 C0 0 4 2 7 -2 L7 -5 L4 -5"], H:[8,"M0 -10 L0 0 M7 -10 L7 0 M0 -5 L7 -5"],
  I:[3,"M1 -10 L1 0"], J:[7,"M6 -10 L6 -3 C6 1 1 1 0 -2"], K:[8,"M0 -10 L0 0 M7 -10 L0 -3 M3 -6 L7 0"],
  L:[7,"M0 -10 L0 0 L6 0"], M:[10,"M0 0 L0 -10 L4.5 -4 L9 -10 L9 0"], N:[8,"M0 0 L0 -10 L7 0 L7 -10"],
  O:[8,"M3.5 -10 C8.5 -10 8.5 0 3.5 0 C-1.5 0 -1.5 -10 3.5 -10"], P:[8,"M0 0 L0 -10 L3 -10 C9 -10 8 -5 3 -5 L0 -5"],
  Q:[8,"M3.5 -10 C8.5 -10 8.5 0 3.5 0 C-1.5 0 -1.5 -10 3.5 -10 M4 -4 L7 0"],
  R:[8,"M0 0 L0 -10 L3 -10 C9 -10 8 -5 3 -5 L0 -5 M3 -5 L7 0"], S:[8,"M7 -8 C5 -11 0 -11 0 -7 C0 -4 7 -6 7 -2 C7 1 2 1 0 -2"],
  T:[8,"M0 -10 L7 -10 M3.5 -10 L3.5 0"], U:[8,"M0 -10 L0 -4 C0 1 7 1 7 -4 L7 -10"], V:[8,"M0 -10 L3.5 0 L7 -10"],
  W:[11,"M0 -10 L2.5 0 L5 -8 L7.5 0 L10 -10"], X:[8,"M0 -10 L7 0 M7 -10 L0 0"], Y:[8,"M0 -10 L3.5 -5 L7 -10 M3.5 -5 L3.5 0"],
  Z:[8,"M0 -10 L7 -10 L0 0 L7 0"], a:[6.5,"M5 -6 C-1 -7 -1 1 5 0 M5 -6 L5 0"],
  b:[6.5,"M0 -10 L0 0 M0 -5 C6 -9 7 1 0 0"], c:[6,"M5 -5 C0 -9 -2 -1 2 0 C3 .5 4 0 5 -1"],
  d:[6.5,"M5 -10 L5 0 M5 -5 C-1 -9 -2 1 5 0"], e:[6.5,"M0 -3 L5 -3 C6 -7 -1 -8 0 -2 C1 1 4 1 5 -.7"],
  f:[4.5,"M4 -9 C2 -11 1 -9 1 -7 L1 0 M0 -6 L4 -6"], g:[6.5,"M5 -6 C-1 -7 -2 1 5 0 M5 -6 L5 1 C5 4 2 5 0 3"],
  h:[6.5,"M0 -10 L0 0 M0 -4 C1 -7 5 -7 5 -3 L5 0"], i:[2.5,"M.5 -6 L.5 0 M.5 -8 L.6 -8"],
  j:[3,"M2 -6 L2 1 C2 3 1 4 0 3 M2 -8 L2.1 -8"], k:[6,"M0 -10 L0 0 M5 -6 L0 -2 M2 -3 L5 0"],
  l:[2.5,"M.5 -10 L.5 0"], m:[9,"M0 -6 L0 0 M0 -4 C1 -7 4 -7 4 -4 L4 0 M4 -4 C5 -7 8 -7 8 -4 L8 0"],
  n:[6.5,"M0 -6 L0 0 M0 -4 C1 -7 5 -7 5 -3 L5 0"], o:[6.5,"M2.5 -6 C6.5 -6 6.5 0 2.5 0 C-1.5 0 -1.5 -6 2.5 -6"],
  p:[6.5,"M0 -6 L0 4 M0 -5 C6 -9 7 1 0 0"], q:[6.5,"M5 -6 C-1 -7 -1 1 5 0 M5 -6 L5 4"],
  r:[5,"M0 -6 L0 0 M0 -4 C1 -6 3 -7 4 -6"], s:[6,"M5 -5 C3 -7 0 -7 0 -4 C0 -2 5 -4 5 -1 C5 .5 1 1 0 -1"],
  t:[4.5,"M1 -8 L1 -2 C1 0 2 1 4 0 M0 -6 L4 -6"], u:[6.5,"M0 -6 L0 -3 C0 1 4 1 5 -2 M5 -6 L5 0"],
  v:[6,"M0 -6 L2.5 0 L5 -6"], w:[9,"M0 -6 L2 0 L4 -5 L6 0 L8 -6"], x:[6,"M0 -6 L5 0 M5 -6 L0 0"],
  y:[6,"M0 -6 L2.5 0 M5 -6 L1 4"], z:[6,"M0 -6 L5 -6 L0 0 L5 0"],
};

const sinais: Record<string, Letra> = {
  "0":[7,"M3 -10 C7 -10 7 0 3 0 C-1 0 -1 -10 3 -10"], "1":[7,"M1 -8 L3 -10 L3 0 M1 0 L5 0"],
  "2":[7,"M0 -8 C1 -11 6 -11 6 -8 C6 -6 1 -3 0 0 L6 0"], "3":[7,"M0 -9 C3 -11 6 -11 6 -8 C6 -6 4 -5 2 -5 C5 -5 6 -4 6 -2 C6 1 2 1 0 -1"],
  "4":[7,"M5 -10 L0 -3 L6 -3 M5 -10 L5 0"], "5":[7,"M6 -10 L1 -10 L0 -5 C4 -7 6 -5 6 -3 C6 1 2 1 0 -1"],
  "6":[7,"M5 -10 C1 -10 0 -6 0 -3 C0 1 6 1 6 -3 C6 -6 2 -7 0 -4"], "7":[7,"M0 -10 L6 -10 L2 0"],
  "8":[7,"M3 -10 C7 -10 7 -7 3 -5 C-2 -3 -1 0 3 0 C7 0 8 -3 3 -5 C-1 -7 -1 -10 3 -10"],
  "9":[7,"M6 -6 C3 -2 -1 -4 0 -8 C1 -11 6 -11 6 -7 C6 -3 5 0 1 0"],
  ".":[2,"M.6 0 L.8 0"], ",":[2.5,"M1 -.5 L0 1.5"], "!":[3,"M1 -10 L1 -3 M1 0 L1.2 0"],
  "?":[6,"M0 -8 C1 -11 5 -11 5 -8 C5 -6 2 -6 2 -3 M2 0 L2.2 0"], "-":[5,"M0 -4 L4 -4"],
  ":":[2.5,"M.6 -4 L.8 -4 M.6 0 L.8 0"], ";":[2.5,"M.6 -4 L.8 -4 M1 -.5 L0 1.5"],
  "'":[2.5,"M1 -10 L0 -8"], '"':[4,"M1 -10 L0 -8 M3 -10 L2 -8"],
};
const acentos: Record<string, string> = {
  "\u0301":"M-1 -1 L1 -3", "\u0300":"M-1 -3 L1 -1", "\u0302":"M-2 -1 L0 -3 L2 -1",
  "\u0303":"M-2 -1 C-1 -4 1 0 2 -2", "\u0308":"M-1.3 -2 L-1.2 -2 M1.3 -2 L1.4 -2", "\u0327":"M0 0 L-.5 1.5 C2 1 1 4 -1 3",
};
function segmentos(caminho: string, x: number, y: number, escala: number): Segmento[] {
  return [...caminho.matchAll(/([MLC])([^MLC]+)/g)].map((m) => {
    const valores = m[2].trim().split(/\s+/).map((v, i) => Number(v) * escala + (i % 2 === 0 ? x : y));
    return m[1] === "C" ? { op: "c", p: valores as [number, number, number, number, number, number] } : { op: m[1] === "M" ? "m" : "l", p: valores as [number, number] };
  });
}
function dados(char: string) {
  const [base, ...marcas] = [...char.normalize("NFD")];
  const letra = forma[base] ?? sinais[base];
  if (!letra || marcas.some((mark) => !acentos[mark])) throw new Error("O caractere “" + char + "” não está disponível neste modelo. Use letras, números ou pontuação simples.");
  return { base, marcas, letra };
}

export function larguraPalavra(palavra: string, ligada: boolean, espaco: number) {
  if (ligada) return larguraCursiva(palavra, espaco);
  return Array.from(palavra).reduce((soma, char) => soma + dados(char).letra[0] + espaco, 0);
}
export function percursoPalavra(palavra: string, ligada: boolean, espaco: number, x: number, y: number, escala: number): Segmento[] {
  if (ligada) return letrasCursivas(palavra, espaco, x, y, escala).flat();
  const saida: Segmento[] = [];
  for (const char of palavra) {
    const { base, marcas, letra: [largura, caminho] } = dados(char);
    // Acentos, pingos e barras são gestos separados do corpo da letra.
    saida.push(...segmentos(caminho, x, y, escala));
    for (const marca of marcas) {
      const yy = marca === "\u0327" ? 0 : base === base.toUpperCase() ? -10 : -6;
      saida.push(...segmentos(acentos[marca], x + largura * escala / 2, y + yy * escala, escala));
    }
    x += (largura + espaco) * escala;
  }
  return saida;
}
