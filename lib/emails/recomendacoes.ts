/**
 * Ligações entre o que a família baixou e o que faz sentido sugerir depois, tiradas do catálogo
 * (lib/apostilas.ts) e das trilhas (lib/data.ts). Nada é inventado aqui: cada sugestão é um item
 * que já existe no site, do mesmo tema ou da fase seguinte da mesma matéria e série.
 *
 * Regras (na ordem):
 * 1. Material grátis com "oferta" no catálogo → aquele kit.
 * 2. Treino ou material de um tema cuja apostila é paga → essa apostila.
 * 3. Treino grátis de um tema → a apostila paga do mesmo tema; apostila grátis → a próxima apostila paga
 *    da mesma matéria e série.
 * 4. Sem ligação clara → nenhuma oferta (o funil manda só as orientações).
 */
import { APOSTILAS, KITS, TODOS_MATERIAIS, type Apostila, type Gratuito, type Kit } from "@/lib/apostilas";
import { SLUG, TRILHAS, anoSlug, type Materia } from "@/lib/data";

export type Produto = { tipo: "apostila"; item: Apostila } | { tipo: "kit"; item: Kit };
export type MaterialBaixado = {
  arquivo: string;
  titulo: string;
  href: string; // página do material
  comoUsar: string[];
  materia?: Materia;
  ano?: string;
  tema?: number;
  viva?: string;
  oferta?: Produto;
  grupo: string; // interesses parecidos ficam no mesmo grupo (um funil por grupo)
};

const MATERIA_NOME: Record<Materia, string> = { por: "Português", mat: "Matemática", cie: "Ciências" };
const serie = (ano: string) => (ano === "1" ? "alfabetização" : `${ano}º ano`);

/** Nome curto do produto ("Leitor em 30 Dias"), sem o complemento depois do ponto. */
export const nomeProduto = (p: Produto) => p.item.titulo.split(" · ")[0];
export const hrefProduto = (p: Produto) => `/apostilas/${p.item.slug}`;

const paga = (a: Apostila) => !a.arquivo && !!a.checkout;

/** Apostila paga do mesmo tema (se houver, quando mesmoTema) ou da fase seguinte da mesma matéria e série. */
function proximaPaga(m: Materia, ano: string, tema: number, mesmoTema = false): Apostila | undefined {
  const mesmas = APOSTILAS.filter((a) => a.materia === m && a.ano === ano && paga(a)).sort((a, b) => a.tema - b.tema);
  return (mesmoTema && mesmas.find((a) => a.tema === tema)) || mesmas.find((a) => a.tema > tema) || mesmas.find((a) => a.tema === tema);
}

function porSlug(slug?: string): Produto | undefined {
  if (!slug) return undefined;
  const k = KITS.find((x) => x.slug === slug && x.checkout);
  if (k) return { tipo: "kit", item: k };
  const a = APOSTILAS.find((x) => x.slug === slug && paga(x));
  return a ? { tipo: "apostila", item: a } : undefined;
}

function deApostila(a: Apostila): MaterialBaixado {
  const prox = paga(a) ? a : proximaPaga(a.materia, a.ano, a.tema);
  return {
    arquivo: a.arquivo || "", titulo: a.titulo, href: `/apostilas/${a.slug}`,
    comoUsar: [a.resumo], materia: a.materia, ano: a.ano, tema: a.tema, viva: a.viva,
    oferta: prox && prox.slug !== a.slug ? { tipo: "apostila", item: prox } : undefined,
    grupo: `${a.materia}${a.ano}`,
  };
}

function deGratuito(g: Gratuito): MaterialBaixado {
  const ap = g.apostila ? APOSTILAS.find((a) => a.slug === g.apostila) : undefined;
  let oferta = porSlug(g.oferta);
  if (!oferta && ap && paga(ap)) oferta = { tipo: "apostila", item: ap };
  if (!oferta && g.materia && g.ano && g.tema) {
    const prox = proximaPaga(g.materia, g.ano, g.tema, true);
    if (prox) oferta = { tipo: "apostila", item: prox };
  }
  return {
    arquivo: g.arquivo, titulo: g.titulo, href: `/apostilas/${g.slug}`,
    comoUsar: g.comoUsar?.length ? g.comoUsar : [g.resumo],
    materia: g.materia, ano: g.ano, tema: g.tema, viva: ap?.viva,
    oferta,
    grupo: g.materia && g.ano ? `${g.materia}${g.ano}` : g.oferta ? `kit:${g.oferta}` : `material:${g.slug}`,
  };
}

const MAPA = new Map<string, MaterialBaixado>();
for (const a of APOSTILAS) if (a.arquivo) MAPA.set(a.arquivo, deApostila(a));
for (const g of TODOS_MATERIAIS) if (g.arquivo && !MAPA.has(g.arquivo)) MAPA.set(g.arquivo, deGratuito(g));

/** O material do catálogo correspondente a um PDF baixado (caminho como "/apostilas-pdf/x.pdf"). */
export const materialDoArquivo = (arquivo: string) => MAPA.get(arquivo);
export const todosOsMateriais = () => [...MAPA.values()];

/** Página do tema na trilha (com livros, jogos e atividades), se o material for de um tema. */
export function temaDaTrilha(m: MaterialBaixado): { nome: string; href: string } | undefined {
  if (!m.materia || !m.ano || !m.tema) return undefined;
  const t = TRILHAS[m.materia]?.[m.ano]?.[m.tema - 1];
  return t ? { nome: t.t, href: `/trilhas/${SLUG[m.materia]}/${anoSlug(m.ano)}#tema-${m.tema}` } : undefined;
}

export const rotuloInteresse = (m: MaterialBaixado) =>
  m.materia && m.ano ? `${MATERIA_NOME[m.materia]} · ${serie(m.ano)}` : m.titulo;

/** Produto do catálogo a partir do nome vindo da Kiwify (vendas.produto). */
export function produtoDoNome(nome: string | null | undefined): string | undefined {
  if (!nome) return undefined;
  const n = normalizar(nome);
  const todos: { slug: string; nome: string }[] = [
    ...KITS.map((k) => ({ slug: k.slug, nome: normalizar(k.titulo.split(" · ")[0]) })),
    ...APOSTILAS.filter(paga).map((a) => ({ slug: a.slug, nome: normalizar(a.titulo.split(" · ")[0]) })),
  ].sort((a, b) => b.nome.length - a.nome.length);
  return todos.find((p) => p.nome.length >= 5 && n.includes(p.nome))?.slug;
}
export const normalizar = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

export const produtoPorSlug = porSlug;
