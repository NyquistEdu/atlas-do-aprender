/** Tipos e sorteios da Mesa3D (sem three.js, para poder importar em qualquer lugar). */
export type Solido = "cubo" | "bloco" | "piramide" | "esfera" | "cilindro" | "cone";
export type CenaMesa =
  | { tipo: "dourado"; c?: number; d: number; u: number; rotulo?: string; legenda?: string }
  | { tipo: "dinheiro"; notas: number[]; moedas?: number[]; rotulo?: string; legenda?: string }
  | { tipo: "relogio"; h: number; m: number; rotulo?: string; legenda?: string }
  | { tipo: "solidos"; lista: { s: Solido; rot?: string }[]; rampa?: boolean; destaque?: number[]; rotulo?: string; legenda?: string };

/** Inteiro sorteado entre a e b, incluindo os dois. */
export const ri = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
export const um = <T,>(l: readonly T[]): T => l[ri(0, l.length - 1)];
/** Duas respostas erradas, diferentes entre si e da certa. */
export function erradas(certa: string | number, cands: (string | number)[], n = 2): string[] {
  const l = [...new Set(cands.map(String))].filter((x) => x !== String(certa) && !x.startsWith("-"));
  for (let k = l.length - 1; k > 0; k--) { const j = ri(0, k); [l[k], l[j]] = [l[j], l[k]]; }
  return l.slice(0, n);
}
