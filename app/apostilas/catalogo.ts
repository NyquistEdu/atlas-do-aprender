import { normalizar } from "./busca";
import { APOSTILAS, FERIAS, GRATUITOS, KITS, NOVOS, TREINOS_DO_KIT, anoNome, kitDoTreino } from "@/lib/apostilas";
import { ANOS, MATERIAS, type Materia } from "@/lib/data";
import { emBreve } from "@/lib/emBreve";
import { PREOCUPACOES, hrefGuia } from "@/lib/preocupacoes";

export const PORTAS = [
  { id: "ferias", href: "/apostilas-de-ferias", titulo: "Apostilas de Férias", descricao: "Revise Português e Matemática e prepare seu filho para o próximo ano escolar, com atividades prontas para imprimir.", acao: "Explorar apostilas de férias", alt: "Duas crianças com lápis e atividades debaixo do sol, cercadas de brinquedos de férias" },
  { id: "ano", href: "#por-ano", titulo: "Apostilas por Ano Escolar", descricao: "Encontre atividades de Português, Matemática e Ciências organizadas pelo ano escolar e pelos conteúdos que seu filho precisa aprender.", acao: "Escolher o ano escolar", alt: "Crianças exploram uma biblioteca com planetas, números, livros e um mapa" },
  { id: "reforco", href: "#reforco", titulo: "Alfabetização e Reforço Escolar", descricao: "Ajude seu filho a desenvolver a leitura, a escrita e a matemática, com atividades direcionadas às suas dificuldades.", acao: "Encontrar atividades de reforço", alt: "Duas crianças descobrem letras ao redor de um livro e resolvem um desafio com peças coloridas" },
  { id: "temas", href: "#temas", titulo: "Apostilas Temáticas", descricao: "Aprenda brincando com histórias, aventuras, projetos, datas comemorativas e desafios educativos.", acao: "Explorar os temas", alt: "Uma criança abre um livro do qual surgem castelo, foguete, dinossauro e árvores" },
] as const;

type Porta = typeof PORTAS[number]["id"];
type Acesso = "gratis" | "pago" | "breve";
export type Produto = {
  slug: string;
  titulo: string;
  descricao: string;
  publico: string;
  paginas: number;
  alt: string;
  preco: string;
  acesso: Acesso;
  anos: string[];
  materias: Materia[];
  geral: boolean;
  categorias: Porta[];
  temas: string[];
  busca: string;
  revisa?: string;
  prepara?: string;
};

export const CAMPANHA = {
  meses: [12, 1, 7],
  materiais: FERIAS.map((kit) => kit.slug),
  titulo: "Prepare seu filho para a volta às aulas",
  descricao: "30 dias de atividades de Português e Matemática, com apenas 15 minutos por dia.",
  href: "/apostilas-de-ferias",
  acao: "Ver todas as apostilas de férias",
};

const TEMAS = [
  { id: "historias", titulo: "Literatura e histórias", slugs: ["rapunzel-olimpiada", "e-para-o-meu-bem-olimpiada", "bruxa-matilda", "versos-de-bolso", "treino-versos-de-bolso"] },
  { id: "natal", titulo: "Natal e Advento", slugs: ["duende-tico", "a-caminho-do-presepio"] },
  { id: "ciencias", titulo: "Ciências e descobertas", slugs: ["de-que-e-feito", "ouvir-o-mundo", "olhar-o-ceu", "treino-olhar-o-ceu"] },
  { id: "projetos", titulo: "Projetos educativos", slugs: ["caderno-de-conversa", "detetives-de-dados", "treino-detetives-de-dados"] },
  { id: "olimpiadas", titulo: "Olimpíadas e desafios", slugs: ["rapunzel-olimpiada", "e-para-o-meu-bem-olimpiada"] },
];

const REFORCO = PREOCUPACOES.filter((p) => [
  "nao-sabe-as-letras", "nao-junta-silabas", "le-devagar", "troca-de-letras", "le-mas-nao-entende",
].includes(p.slug));

function temasDe(slug: string) {
  const temas = TEMAS.filter((tema) => tema.slugs.includes(slug)).map((tema) => tema.id);
  return slug.startsWith("olimpiada-") ? [...temas, "historias", "olimpiadas"] : temas;
}

type DadosProduto = Omit<Produto, "categorias" | "temas" | "busca" | "alt"> & { alt?: string; conteudo: string[] };

function produto({ conteudo, ...item }: DadosProduto): Produto {
  const temas = temasDe(item.slug);
  const reforcos = REFORCO.filter((p) => p.material.includes(item.slug));
  const categorias: Porta[] = [];
  if (item.prepara) categorias.push("ferias");
  if (item.anos.length) categorias.push("ano");
  if (reforcos.length || item.materias.includes("mat")) categorias.push("reforco");
  if (temas.length) categorias.push("temas");
  return {
    ...item, categorias, temas, alt: item.alt || "Capa de " + item.titulo,
    busca: normalizar([
      item.slug, item.titulo, item.descricao, item.publico,
      ...item.anos.map((ano) => [anoNome(ano), ano + " ano"].join(" ")),
      ...item.materias.map((materia) => MATERIAS[materia]),
      ...conteudo, ...reforcos.map((p) => p.frase),
      ...TEMAS.filter((t) => temas.includes(t.id)).map((t) => t.titulo),
    ].join(" ")),
  };
}

export const CATALOGO = [
  ...KITS.map((kit) => {
    const ferias = kit.ferias;
    const fluencia = kit.selo === "Fluência leitora";
    const faixa = kit.publico.match(/(\d)º ao (\d)º ano/);
    const anos = ferias ? [ferias.revisa, ferias.prepara]
      : faixa ? ANOS.filter(([ano]) => Number(ano) >= Number(faixa[1]) && Number(ano) <= Number(faixa[2])).map(([ano]) => ano)
      : fluencia ? ["1"] : [];
    return produto({
      slug: kit.slug, titulo: kit.titulo, descricao: kit.subtitulo, publico: kit.publico, paginas: kit.paginas,
      alt: kit.seo?.altCapa, acesso: kit.checkout ? "pago" : "breve", preco: kit.checkout ? kit.preco : "Em breve",
      geral: true, anos, materias: ferias ? ["por", "mat"] : fluencia ? ["por"] : [],
      revisa: ferias?.revisa, prepara: ferias?.prepara,
      conteudo: [kit.selo, kit.resumo, ...kit.dentro, ...kit.amostras, ...(ferias ? [...ferias.por, ...ferias.mat] : [])],
    });
  }),
  ...APOSTILAS.map((a) => produto({
    slug: a.slug, titulo: a.titulo, descricao: a.subtitulo, publico: anoNome(a.ano), paginas: a.paginas,
    geral: false, anos: [a.ano], materias: [a.materia],
    acesso: a.arquivo && !emBreve(a.arquivo) ? "gratis" : a.checkout ? "pago" : "breve",
    preco: a.arquivo && !emBreve(a.arquivo) ? "Gratuito" : a.checkout ? a.preco : "Em breve",
    conteudo: [a.nomeTema, a.resumo, ...a.dentro, ...a.amostras],
  })),
  ...[...GRATUITOS, ...TREINOS_DO_KIT].map((g) => {
    const kit = kitDoTreino(g);
    const pausado = emBreve(g.arquivo);
    return produto({
      slug: g.slug, titulo: g.titulo, descricao: g.subtitulo, publico: g.publico || "Todas as séries", paginas: g.paginas,
      geral: !g.materia, anos: g.ano ? [g.ano] : [], materias: g.materia ? [g.materia] : [],
      acesso: kit ? "pago" : pausado ? "breve" : "gratis",
      preco: kit ? "Incluído no kit · " + kit.preco : pausado ? "Em breve" : "Gratuito",
      conteudo: [g.resumo, ...g.dentro, ...g.amostras],
    });
  }),
];

function selecionar(slugs: string[], acesso?: Acesso) {
  return slugs.flatMap((slug) => CATALOGO.filter((item) => item.slug === slug && (!acesso || item.acesso === acesso)));
}

export const LIVROS_FERIAS = selecionar(FERIAS.map((k) => k.slug));
export const LIVROS_CAMPANHA = selecionar(CAMPANHA.materiais);
/**
 * Novidades: os 4 materiais publicados mais recentemente (pela data em NOVOS, em lib/apostilas.ts).
 * Para um material novo aparecer aqui, basta pôr o slug e a data em NOVOS ao publicá-lo.
 */
export const NOVIDADES = selecionar(Object.entries(NOVOS).sort((a, b) => b[1].localeCompare(a[1])).map(([slug]) => slug)).slice(0, 4);
export const AMOSTRA_GRATUITA = selecionar(["brincar-com-as-palavras", "separar-e-comparar", "meu-corpo-meus-sentidos", "textos-do-dia-a-dia"], "gratis");
export const TEMAS_ATIVOS = TEMAS.map(({ id, titulo }) => ({
  id, titulo, total: CATALOGO.filter((item) => item.temas.includes(id) && item.acesso !== "breve").length,
})).filter(({ total }) => total > 0);

export const NECESSIDADES = REFORCO.map((p) => ({
  slug: p.slug, titulo: p.frase, href: hrefGuia(p),
  teste: p.teste.qual === "consciencia"
    ? { href: "/consciencia-fonologica", titulo: "Teste de consciência fonológica" }
    : { href: "/fluencia", titulo: "Teste de fluência leitora" },
  materiais: selecionar(p.material).filter((item) => item.acesso !== "breve").slice(0, 2),
}));
