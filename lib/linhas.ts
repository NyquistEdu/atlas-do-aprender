/**
 * As três linhas do Atlas: Essencial (aprender e avançar), Habilidades (fortalecer e desenvolver)
 * e Especial (aprender brincando). Cada material tem uma linha principal, calculada a partir do
 * catálogo que já existe (lib/apostilas.ts); exceções vão em LINHA_FIXA.
 */
import { APOSTILAS, GRATUITOS, KITS, TREINOS_DO_KIT, type Apostila, type Gratuito, type Kit } from "./apostilas";
import { VIVAS } from "./vivasLista";
import { ATIVIDADES } from "./maoNaMassa";

export type LinhaId = "essencial" | "habilidades" | "especial";

export type Linha = {
  id: LinhaId;
  nome: string;
  chamada: string; // a frase do pai
  slogan: string;
  desc: string;
  botao: string;
  href: string;
  cor: string; // variável CSS
  icone: string;
};

export const LINHAS: Linha[] = [
  {
    id: "essencial", nome: "Atlas Essencial", chamada: "Quero aprender e avançar", slogan: "Aprender e avançar",
    desc: "Português, Matemática e Ciências organizados por série e por fase, do mais simples ao mais difícil. Cada fase tem apostila, treino diário e Laboratório.",
    botao: "Explorar as matérias", href: "/essencial", cor: "var(--ess)", icone: "🧭",
  },
  {
    id: "habilidades", nome: "Atlas Habilidades", chamada: "Quero fortalecer uma habilidade", slogan: "Fortalecer e desenvolver",
    desc: "Consciência fonológica, letras e sons, fluência e compreensão leitora. Testes gratuitos mostram em que ponto a criança está e o treino certo para o próximo passo.",
    botao: "Explorar as habilidades", href: "/habilidades", cor: "var(--sup)", icone: "🌱",
  },
  {
    id: "especial", nome: "Atlas Especial", chamada: "Quero aprender brincando", slogan: "Explorar e descobrir",
    desc: "Kits de Natal e de férias, olimpíadas, experimentos, jogos e livros. Para aprender com o que a criança gosta e com as datas do ano.",
    botao: "Explorar as coleções", href: "/especial", cor: "var(--esp)", icone: "✨",
  },
];

export const linhaPorId = (id: LinhaId) => LINHAS.find((l) => l.id === id)!;

/** Exceções: materiais cuja linha não sai da regra geral. */
const LINHA_FIXA: Record<string, LinhaId> = {
  "treino-t-ou-d": "habilidades",
};

/** Linha principal de um material do catálogo (apostila, treino, kit ou gratuito). */
export function linhaDe(slug: string): LinhaId {
  if (LINHA_FIXA[slug]) return LINHA_FIXA[slug];
  const k = KITS.find((x) => x.slug === slug);
  if (k) return k.selo.toLowerCase().includes("fluência") ? "habilidades" : "especial";
  if (APOSTILAS.some((a) => a.slug === slug)) return "essencial";
  const g = [...GRATUITOS, ...TREINOS_DO_KIT].find((x) => x.slug === slug);
  if (g) return g.materia ? "essencial" : "especial";
  return "especial";
}

export const kitsDa = (id: LinhaId): Kit[] => KITS.filter((k) => linhaDe(k.slug) === id);
export const gratuitosDa = (id: LinhaId): Gratuito[] => [...GRATUITOS, ...TREINOS_DO_KIT].filter((g) => linhaDe(g.slug) === id);
export const apostilasDa = (id: LinhaId): Apostila[] => APOSTILAS.filter((a) => linhaDe(a.slug) === id);

const FERRAMENTAS: Record<string, { titulo: string; sub: string; emoji: string }> = {
  "/fluencia": { titulo: "Teste de fluência leitora", sub: "10 minutos: palavras por minuto, precisão e compreensão", emoji: "📖" },
  "/consciencia-fonologica": { titulo: "Teste de consciência fonológica", sub: "10 minutos, só com a voz: rimas, sílabas e sons", emoji: "🗣️" },
  "/olhar-atento": { titulo: "Olhar Atento", sub: "Fichas de observação para acompanhar em casa", emoji: "👀" },
  "/diagnostico": { titulo: "Diagnóstico gratuito", sub: "5 minutos para ver a fase da criança em Português, Matemática e Ciências", emoji: "🧭" },
};

/** Cartão de qualquer item do catálogo: slug de apostila/treino/kit, "viva:slug" ou caminho de ferramenta. */
export function cartaoDe(ref: string): { href: string; titulo: string; sub?: string; capa?: string; emoji?: string; preco?: string; etiqueta?: string } | null {
  if (ref.startsWith("/")) { const f = FERRAMENTAS[ref]; return f ? { href: ref, titulo: f.titulo, sub: f.sub, emoji: f.emoji, etiqueta: "Teste grátis" } : null; }
  if (ref.startsWith("viva:")) {
    const s = ref.slice(5); const v = VIVAS.find((x) => x.slug === s);
    return v ? { href: `/vivas/${s}`, titulo: `Laboratório ${v.titulo}`, sub: v.desc, emoji: v.e, etiqueta: "Jogo interativo" } : null;
  }
  if (ref.startsWith("mao:")) {
    const x = ATIVIDADES.find((y) => y.slug === ref.slice(4));
    return x ? { href: `/mao-na-massa/${x.slug}`, titulo: x.n, sub: x.sub, emoji: "🛠️", etiqueta: "Mão na massa" } : null;
  }
  const a = APOSTILAS.find((x) => x.slug === ref);
  if (a) return { href: `/apostilas/${a.slug}`, titulo: a.titulo, sub: a.subtitulo, capa: `/apostilas/${a.slug}/capa.webp`, preco: a.preco, etiqueta: a.checkout && !a.arquivo ? "Apostila + treino" : "Apostila" };
  const k = KITS.find((x) => x.slug === ref);
  if (k) return { href: `/apostilas/${k.slug}`, titulo: k.titulo, sub: k.subtitulo, capa: `/apostilas/${k.slug}/capa.webp`, preco: k.checkout ? k.preco : "Em breve", etiqueta: "Programa de 30 dias" };
  const g = [...GRATUITOS, ...TREINOS_DO_KIT].find((x) => x.slug === ref);
  if (g) return { href: `/apostilas/${g.slug}`, titulo: g.titulo.replace("Treino Diário · ", "Treino diário: "), sub: g.subtitulo, capa: `/apostilas/${g.slug}/capa.webp`, etiqueta: "Treino diário" };
  return null;
}
