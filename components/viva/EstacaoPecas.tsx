"use client";
/** Tela 4 de Português: a criança monta palavra, frase, história ou texto escolhendo as peças na ordem. */
import type { ReactNode } from "react";
import EstacaoMontar from "@/components/viva/EstacaoMontar";

export type RodadaPecas = { pedido: string; certas: string[]; extras?: string[]; explica: string; dica?: string };
type E = { op: string[]; s: string[]; i: number };
const emb = <T,>(l: T[]) => { const a = [...l]; for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };

export default function EstacaoPecas({ rodadas, cena, mostra, colunas = 2, junta = " ", ...r }: {
  titulo: string; sub: string; icone: string; aoVivo: string; rodadas: RodadaPecas[]; cena: (s: string[], total: number, i: number) => ReactNode;
  mostra?: (s: string[]) => string; colunas?: number; junta?: string;
}) {
  return <EstacaoMontar<E> {...r} colunas={colunas}
    nova={(i) => { const q = rodadas[i % rodadas.length]; return {
      pedido: q.pedido, inicio: { op: emb([...q.certas, ...(q.extras ?? [])]), s: [], i }, certo: (e) => e.s.join("|") === q.certas.join("|"), explica: q.explica,
      ajuda: (e) => { const k = e.s.findIndex((x, j) => x !== q.certas[j]); if (k >= 0) return `Tire peças até a ${k + 1}ª e troque. ${q.dica ?? "Leia em voz alta desde o começo."}`; return `Ainda falta peça. ${q.dica ?? "Leia em voz alta o que já montou."}`; } }; }}
    botoes={(e) => [...e.op.map((o) => ({ rot: o, f: (x: E) => ({ ...x, s: [...x.s, o] }), pode: (x: E) => !x.s.includes(o) })), { rot: "↩ tirar a última", f: (x: E) => ({ ...x, s: x.s.slice(0, -1) }), pode: (x: E) => x.s.length > 0 }]}
    cena={(e) => cena(e.s, e.op.length, e.i)} mostra={(e) => (e.s.length ? (mostra ? mostra(e.s) : e.s.join(junta)) : "nada ainda")} />;
}
