/** Dados da estante de blocos (sem three.js, para poder importar no servidor). */
export type CorBloco = "azul" | "amarelo" | "verde" | "rosa" | "roxo" | "cinza";
/** t: texto; e: desenho em cima do texto; sobe: degrau da voz (positivo sobe, negativo desce); vazio: lugar a preencher. */
export type Bloco = { t: string; e?: string; c?: CorBloco; sobe?: number; vazio?: boolean };
export type CenaBlocos = { linhas: Bloco[][]; rotulo?: string; legenda?: string };
