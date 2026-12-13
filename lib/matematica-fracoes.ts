export type Fracao = readonly [numerador: number, denominador: number];
export const VOLTA = 60;
export const DIVISOES = [1, 2, 3, 4, 5, 6] as const;
export const AMPLIADAS = [8, 10, 12] as const;
export const PECAS = [2, 3, 4, 5, 6] as const;
export type Peca = typeof PECAS[number];

export function comparar([a, b]: Fracao, [c, d]: Fracao) {
  return Math.sign(a * d - c * b);
}

export function somar([a, b]: Fracao, [c, d]: Fracao): Fracao {
  return [a * d + c * b, b * d];
}

export function ocupacao(pecas: readonly Peca[]) {
  return pecas.reduce((total, parte) => total + VOLTA / parte, 0);
}

export function encaixar(pecas: readonly Peca[], peca: Peca) {
  return ocupacao(pecas) + VOLTA / peca <= VOLTA ? [...pecas, peca] : null;
}

export function fatias([n, d]: Fracao) {
  return Array.from({ length: Math.max(1, Math.ceil(n / d)) }, (_, i) =>
    Array.from({ length: d }, (_, j) => i * d + j < n));
}

export const escrita = ([n, d]: Fracao) => n + "/" + d;

export function setorVolta(inicio: number, fim: number, total: number) {
  const ponto = (n: number) => {
    const a = n / total * Math.PI * 2;
    return (100 + 83 * Math.sin(a)) + " " + (100 - 83 * Math.cos(a));
  };
  return `M 100 100 L ${ponto(inicio)} A 83 83 0 ${fim - inicio > total / 2 ? 1 : 0} 1 ${ponto(fim)} Z`;
}
