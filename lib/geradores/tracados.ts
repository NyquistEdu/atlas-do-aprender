import type { Segmento } from "./nucleo";

type Letra = [largura: number, percurso: string];
// Coordenadas no eixo Y da folha: 0 é a base, -6 é a altura-x,
// -10 é o topo das ascendentes e 4 é o limite das descendentes.
// Nas minúsculas cursivas a primeira trajetória começa em (0,0)
// e termina em (largura,0), para emendar no início da próxima letra.
const cursiva: Record<string, Letra> = {
  a:[7,"M0 0 C2 -1 2 -6 5 -6 C7 -6 6 -1 3.5 0 C0 1 2 -6 5 -6 L6 -6 C5 -2 4 1 7 0"],
  b:[6,"M0 0 C2 -2 6 -9 4.5 -10 C3 -12 1 -3 2 0 C3 2 6 -2 5 -5 C5 -2 5 -1 6 0"],
  c:[6,"M0 0 C2 -2 2 -6 5 -6 C6 -6 6 -4 5 -4 C5 -6 3 -6 2 -3 C1 0 3 1 6 0"],
  d:[7,"M0 0 C2 -2 2 -6 5 -6 C8 -6 5 0 3 0 C0 0 2 -6 6 -6 L7 -10 C6 -6 3.5 2 7 0"],
  e:[6,"M0 0 C2 -2 6 -3 5 -5 C4 -8 1 -3 2 -1 C2 1 4 1 6 0"],
  f:[6,"M0 0 C2 -2 6 -9 4.5 -10 C3 -11 2 -4 2 -1 C2 1 0 5 1 4 C4 4 4 -1 6 0"],
  g:[7,"M0 0 C2 -2 2 -6 5 -6 C8 -6 5 0 3 0 C0 0 2 -6 6 -6 C5 -3 5 4 2 4 C0 4 1 2 3 1 C5 0 6 0 7 0"],
  h:[7,"M0 0 C3 -3 7 -9 5 -10 C3 -11 2 -4 1 0 C2 -2 3 -6 5 -6 C8 -6 4 1 7 0"],
  i:[4,"M0 0 C1 -1 2 -4 3 -6 C2 -3 1 0 2.5 0 C3 0 3.5 0 4 0 M3.6 -8 L3.7 -8"],
  j:[5,"M0 0 C1 -2 2 -4 3 -6 C3 -2 3 3 1 4 C-1 5 -1 2 1 1 C2 0 4 0 5 0 M3.8 -8 L3.9 -8"],
  k:[7,"M0 0 C3 -4 7 -10 5 -10 C3 -10 2 -5 1 0 C3 -6 6 -7 6 -5 C6 -4 4 -3 3 -3 C5 -3 4 1 7 0"],
  l:[5,"M0 0 C3 -3 7 -9 5 -10 C3 -11 1 -5 1 -2 C1 1 3 1 5 0"],
  m:[10,"M0 0 C2 -2 2 -5 3 -6 L2 0 C3 -3 4 -6 5 -6 C7 -6 5 -2 5 0 C6 -2 7 -6 9 -6 C10 -6 7 1 10 0"],
  n:[7,"M0 0 C2 -2 2 -5 3 -6 L2 0 C3 -3 4 -6 6 -6 C8 -6 4 1 7 0"],
  o:[7,"M0 0 C2 -2 2 -6 5 -6 C8 -6 6 0 3 0 C0 0 2 -6 5 -6 C7 -6 6 -3 5 -3 C5 -1 6 0 7 0"],
  p:[7,"M0 0 C1 -2 2 -5 3 -6 L1 4 C2 0 3 -6 5 -6 C9 -6 5 1 3 0 C4 -1 6 0 7 0"],
  q:[7,"M0 0 C2 -2 2 -6 5 -6 C8 -6 5 0 3 0 C0 0 2 -6 6 -6 C5 -1 4 4 5 4 C6 4 5 1 7 0"],
  r:[6,"M0 0 C1 -1 2 -4 2.5 -6 C2 -7 2 -5 3 -5 L5.5 -5 C3 -2 3 1 6 0"],
  s:[6,"M0 0 C1 -1 3 -4 4 -6 C3 -4 7 -2 4 0 C3 1 1 0 2 -1 C3 -1 4 0 6 0"],
  t:[5,"M0 0 C2 -1 3 -6 4 -8 C3 -4 2 -1 2 0 C3 1 4 0 5 0 M1.7 -5 L5.2 -5"],
  u:[7,"M0 0 C2 -2 2 -4 3 -6 C2 -3 0 0 3 0 C4 0 5 -3 6 -6 C5 -2 4 1 7 0"],
  v:[7,"M0 0 C2 -1 2 -5 3 -6 C2 -2 2 0 3 0 C5 -1 7 -5 6 -6 C5 -5 5 0 7 0"],
  w:[10,"M0 0 C2 -1 2 -4 3 -6 C2 -3 1 0 3 0 C5 0 6 -4 6.5 -6 C5 -2 5 0 6.5 0 C8 0 9 -4 9 -6 C8 -4 8 0 10 0"],
  x:[7,"M0 0 C1 -1 2 -6 3 -6 C5 -6 3 0 6 0 L7 0 M6 -6 C5 -3 3 -2 1 0"],
  y:[7,"M0 0 C2 -2 2 -5 3 -6 C2 -3 1 0 3 0 C5 -1 6 -4 6.5 -6 C5 -1 5 4 2 4 C0 4 1 2 3 1 C4 0 6 0 7 0"],
  z:[7,"M0 0 C1 -3 2 -6 4 -6 C6 -6 6 -5 4 -4 L2 -2 C3 -3 6 -2 5 0 C4 3 0 6 1 3 C2 1 5 0 7 0"],
};

const maiuscula: Record<string, Letra> = {
  A:[9,"M0 0 C2 -1 4 -6 7 -10 C5 -6 5 -4 5 -1 C5 2 8 0 9 0 M2 -4 C4 -4 6 -4 7 -5"],
  B:[9,"M0 0 C2 -2 4 -8 4 -10 C0 -9 3 -11 6 -10 C10 -10 9 -6 4 -5 C10 -6 9 0 5 0 C3 0 2 -1 4 -2"],
  C:[9,"M8 -8 C9 -12 3 -11 1 -6 C-1 -1 2 2 6 0 C7 -.5 8 -1 9 0"],
  D:[9,"M0 0 C3 -3 4 -8 4 -10 C0 -10 9 -13 9 -7 C9 -2 5 2 1 0"],
  E:[9,"M8 -8 C9 -12 3 -11 3 -8 C3 -7 4 -6 5 -6 C2 -6 -1 -3 1 -1 C3 2 7 0 9 0"],
  F:[9,"M0 -8 C1 -12 5 -8 9 -10 M6 -10 C4 -7 4 -2 2 0 C1 2 -1 1 0 -1 M2 -5 C4 -5 5 -5 7 -6"],
  G:[9,"M8 -8 C9 -12 3 -11 1 -6 C-2 2 5 2 7 -3 C9 -7 4 -7 4 -4 C4 -2 6 -3 7 -3 C7 -1 8 0 9 0"],
  H:[10,"M0 -8 C1 -12 4 -11 4 -8 C3 -5 2 -2 1 0 M9 -10 C7 -8 7 -5 6 -2 C6 0 7 1 10 0 M2.5 -5 C4 -5 6 -5 7.5 -6"],
  I:[7,"M0 -8 C2 -12 4 -8 7 -10 M5 -9 C4 -6 4 -3 2 -1 C0 1 0 2 4 0"],
  J:[8,"M1 -8 C2 -12 5 -8 8 -10 M6 -9 C5 -6 6 1 2 3 C0 4 -1 1 1 0"],
  K:[9,"M0 -8 C2 -12 5 -11 4 -7 L1 0 M9 -10 C7 -10 6 -7 4 -5 C7 -6 5 1 9 0"],
  L:[8,"M0 0 C3 -1 8 -10 5 -10 C2 -11 2 -4 2 -2 C2 1 5 1 8 0"],
  M:[12,"M0 0 C2 -3 3 -9 5 -10 L4 0 C5 -3 6 -9 8 -10 L7 0 C9 -5 10 -10 12 -10 C11 -6 9 1 12 0"],
  N:[10,"M0 0 C2 -2 3 -8 4 -10 C5 -8 5 0 7 0 C8 -1 8 -9 10 -10"],
  O:[9,"M7 -10 C3 -12 0 -7 0 -3 C0 3 7 1 8 -4 C10 -10 5 -12 4 -7 C3 -3 6 0 9 0"],
  P:[9,"M0 0 C3 -3 4 -8 4 -10 C1 -9 3 -11 6 -11 C11 -11 9 -5 5 -5"],
  Q:[10,"M7 -10 C3 -12 0 -7 0 -3 C0 3 7 1 8 -4 C10 -10 5 -12 4 -7 M4 -2 C5 -3 6 -1 7 0 C8 1 9 0 10 0"],
  R:[9,"M0 0 C2 -3 4 -8 4 -10 C0 -10 9 -13 9 -8 C9 -5 5 -4 4 -5 C6 -5 5 1 9 0"],
  S:[9,"M9 -8 C10 -11 6 -12 4 -9 C1 -6 7 -6 7 -3 C7 0 3 1 1 0 C-2 -2 2 -4 3 -2"],
  T:[9,"M0 -8 C2 -12 6 -8 9 -10 M6 -9 C5 -6 5 -3 3 -1 C2 1 3 1 6 0"],
  U:[10,"M0 -8 C1 -12 5 -11 4 -8 C3 -5 1 0 4 0 C7 0 8 -6 9 -10 C8 -6 6 1 10 0"],
  V:[9,"M0 -8 C1 -12 4 -11 4 -8 C3 -5 3 0 4 0 C6 -2 8 -6 9 -10"],
  W:[12,"M0 -8 C1 -12 4 -11 4 -8 C3 -5 2 0 4 0 C6 0 7 -6 8 -10 C7 -6 6 0 8 0 C10 0 11 -6 12 -10"],
  X:[9,"M0 -8 C1 -12 4 -11 4 -7 C4 -3 5 1 9 0 M9 -10 C8 -7 5 -5 4 -4 C2 -2 2 -1 0 0"],
  Y:[10,"M0 -8 C1 -12 4 -11 3 -7 C2 -4 2 -2 4 -2 C7 -2 8 -7 9 -10 C8 -6 7 2 3 3 C0 4 0 1 3 0 C5 -1 8 0 10 0"],
  Z:[9,"M0 -8 C2 -12 6 -9 9 -10 C7 -7 4 -5 2 -2 C0 1 5 1 9 0"],
};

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
function dados(char: string, ligada: boolean) {
  const [base, ...marcas] = [...char.normalize("NFD")];
  const letra = (ligada ? cursiva[base] ?? maiuscula[base] : forma[base]) ?? sinais[base];
  if (!letra || marcas.some((mark) => !acentos[mark])) throw new Error("O caractere “" + char + "” não está disponível neste modelo. Use letras, números ou pontuação simples.");
  return { base, marcas, letra };
}
function podeEmendar(char: string, proxima: string, ligada: boolean) {
  return ligada && /\p{Ll}/u.test(proxima) && (/\p{Ll}/u.test(char) || "ACEGHKLMOQRUXYZ".includes(char.normalize("NFD")[0]));
}

export function larguraPalavra(palavra: string, ligada: boolean, espaco: number) {
  return Array.from(palavra).reduce((soma, char, i) => {
    const [largura] = dados(char, ligada).letra;
    return soma + largura + (podeEmendar(char, palavra[i + 1] ?? "", ligada) ? 0 : espaco);
  }, 0);
}
export function percursoPalavra(palavra: string, ligada: boolean, espaco: number, x: number, y: number, escala: number): Segmento[] {
  const saida: Segmento[] = [];
  [...palavra].forEach((char, i, chars) => {
    const { base, marcas, letra: [largura, caminho] } = dados(char, ligada);
    const forma = segmentos(caminho, x, y, escala);
    // Acentos, pingos e barras são gestos separados do corpo da letra.
    saida.push(...forma);
    for (const marca of marcas) {
      const yy = marca === "\u0327" ? 0 : base === base.toUpperCase() ? -10 : -6;
      saida.push(...segmentos(acentos[marca], x + largura * escala / 2, y + yy * escala, escala));
    }
    const emenda = podeEmendar(char, chars[i + 1] ?? "", ligada);
    x += (largura + (emenda ? 0 : espaco)) * escala;
  });
  return saida;
}
