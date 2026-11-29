/** Tipos e cores das peças (sem three.js, para usar nas telas 2D). */
export type Forma = "cubo" | "bola" | "cone";
export type Cor = "vermelho" | "azul" | "amarelo" | "verde";
export type Peca = { f: Forma; c: Cor; g?: boolean };
export type ModoPecas = "grupos" | "pares" | "torres";
export type CenaPecas = { modo: ModoPecas; grupos: Peca[][]; rotulos?: string[]; legenda?: string; marcado?: number | null };
export const HEX: Record<Cor, string> = { vermelho: "#e2574c", azul: "#3a6fd8", amarelo: "#f2b33d", verde: "#3fa860" };
