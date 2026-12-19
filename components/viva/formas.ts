/** Tipos, cores e desenho 2D (SVG) das formas planas, sem three.js, para usar nas telas 2D. */
import type { Cor } from "./pecas";
export type { Cor } from "./pecas";

export type NomeForma = "circulo" | "quadrado" | "triangulo" | "retangulo";
export type PecaForma = { f: NomeForma | "poli"; c: Cor; rot?: number; g?: boolean; vazio?: boolean; pts?: [number, number][] };
export type CenaFormas =
  | { modo: "fila"; pecas: PecaForma[]; fio?: boolean; rotulos?: string[]; legenda?: string; grupos?: never; marcado?: never }
  | { modo: "grupos"; grupos: PecaForma[][]; rotulos?: string[]; legenda?: string; marcado?: number | null; pecas?: never; fio?: never };

export const HEX_FORMA: Record<Cor, number> = { vermelho: 0xe2574c, azul: 0x3a6fd8, amarelo: 0xf2b33d, verde: 0x3fa860 };
export const CSS_FORMA: Record<Cor, string> = { vermelho: "#e2574c", azul: "#3a6fd8", amarelo: "#f2b33d", verde: "#3fa860" };

export const NOME: Record<NomeForma, string> = { circulo: "círculo", quadrado: "quadrado", triangulo: "triângulo", retangulo: "retângulo" };
export const LADOS: Record<NomeForma, number> = { circulo: 0, quadrado: 4, triangulo: 3, retangulo: 4 };
