import { APOSTILAS } from "@/lib/apostilas";
import { VIVAS } from "@/lib/vivasLista";
import { atividade } from "@/lib/maoNaMassa";
import type { Materia } from "@/lib/data";

/** Roteiro de férias: 4 semanas por ano, montado a partir do catálogo (fase N de cada matéria = semana N). */
export type Lab = { slug: string; titulo: string; desc: string; e: string; materia: string; m: Materia; gratis: string };
export type Semana = { n: number; labs: Lab[]; mao: { slug: string; titulo: string; tempo: string; adulto: string } };
export type Roteiro = { ano: string; terminou: string; semanas: Semana[]; extras: Lab[]; guia: string };

/** Uma atividade mão na massa por semana, ligada a um dos temas da semana. */
const MAO: Record<string, string[]> = {
  "1": ["caixa-de-rimas", "pimenta-e-sabao", "boliche-de-garrafas", "lanterna-e-bola-dia-e-noite"],
  "2": ["fabrica-de-palavras", "feijao-no-algodao", "mercadinho-em-casa", "correio-da-familia"],
  "3": ["caixa-de-ovos-da-tabuada", "telefone-de-lata", "mascaras-de-animais", "sarau-em-casa"],
  "4": ["teia-alimentar-com-barbante", "pao-mofando", "indicador-de-repolho-roxo", "bussola-de-agulha-e-rolha"],
  "5": ["pesquisa-de-precos-com-desconto", "ciclo-da-agua-no-saco", "caixa-de-1-litro", "circuito-com-pilha-e-led"],
};
const NOME: Record<Materia, string> = { por: "Português", mat: "Matemática", cie: "Ciências" };

function lab(m: Materia, ano: string, tema: number): Lab[] {
  const a = APOSTILAS.find((x) => x.materia === m && x.ano === ano && x.tema === tema && x.viva);
  const v = a && VIVAS.find((x) => x.slug && a.viva === `/vivas/${x.slug}`);
  return a && v ? [{ slug: v.slug, titulo: v.titulo, desc: v.desc, e: v.e, materia: NOME[m], m, gratis: a.preco === "Grátis" ? a.slug : "" }] : [];
}

export const ROTEIROS: Roteiro[] = ["1", "2", "3", "4", "5"].map((ano) => ({
  ano, terminou: `${ano}º ano`,
  semanas: [1, 2, 3, 4].map((n) => {
    const x = atividade(MAO[ano][n - 1]);
    if (!x) throw new Error(`Roteiro de férias: atividade não encontrada (${MAO[ano][n - 1]})`);
    return { n, labs: (["por", "mat", "cie"] as Materia[]).flatMap((m) => lab(m, ano, n)), mao: { slug: x.slug, titulo: x.n, tempo: x.tm, adulto: x.adulto } };
  }),
  extras: (["por", "mat", "cie"] as Materia[]).flatMap((m) => lab(m, ano, 5)),
  guia: ano === "5" ? "/duvidas/preparar-para-o-proximo-ano" : `/duvidas/o-que-revisar-nas-ferias-antes-do-${Number(ano) + 1}-ano`,
}));
