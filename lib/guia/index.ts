/**
 * Registro do Guia dos Pais: junta os artigos de /duvidas e os guias de /habilidades num formato só.
 */
import { DUVIDAS } from "../duvidas";
import { PREOCUPACOES, type Preocupacao } from "../preocupacoes";
import { ATIVIDADES } from "../maoNaMassa";
import { cartaoDe } from "../linhas";
import { MATERIAS, SLUG, type Materia } from "../data";
import type { Artigo, TemaGuia } from "./tipos";
import { LABORATORIOS } from "../laboratorios/catalogo";
import { geradores, caminhoGerador } from "../geradores/catalogo";

const TEMA_DO_GUIA: Record<string, TemaGuia> = { "troca-de-letras": "trocas", "le-devagar": "fluencia", "le-mas-nao-entende": "fluencia" };
const TESTE: Record<string, [string, string]> = {
  fluencia: ["/fluencia", "Fazer o teste de fluência leitora"],
  consciencia: ["/consciencia-fonologica", "Fazer o teste de consciência fonológica"],
  olhar: ["/olhar-atento", "Abrir o Olhar Atento"],
};
const RELACIONADOS: Record<string, string[]> = {
  "troca-de-letras": ["/duvidas/meu-filho-confunde-b-e-d", "/habilidades/nao-junta-silabas", "/habilidades/le-devagar", "/duvidas/o-que-a-crianca-aprende-no-2-ano"],
  "le-devagar": ["/duvidas/quantas-palavras-por-minuto", "/habilidades/le-mas-nao-entende", "/habilidades/troca-de-letras", "/duvidas/como-criar-o-habito-de-leitura"],
  "nao-junta-silabas": ["/duvidas/como-alfabetizar-meu-filho-em-casa", "/habilidades/nao-sabe-as-letras", "/duvidas/crianca-no-3-ano-nao-sabe-ler", "/duvidas/o-que-a-crianca-aprende-no-1-ano"],
  "le-mas-nao-entende": ["/duvidas/quantas-palavras-por-minuto", "/habilidades/le-devagar", "/duvidas/como-criar-o-habito-de-leitura", "/duvidas/o-que-a-crianca-aprende-no-4-ano"],
  "nao-sabe-as-letras": ["/duvidas/como-alfabetizar-meu-filho-em-casa", "/duvidas/meu-filho-confunde-b-e-d", "/habilidades/escrever-o-nome", "/habilidades/nao-junta-silabas", "/duvidas/o-que-a-crianca-aprende-no-1-ano"],
  "escrever-o-nome": ["/habilidades/nao-sabe-as-letras", "/habilidades/nao-junta-silabas", "/duvidas/o-que-a-crianca-aprende-no-1-ano"],
};

export function artigoDoGuia(p: Preocupacao): Artigo {
  const [href, botao] = TESTE[p.teste.qual];
  return {
    slug: p.slug, caminho: `/habilidades/${p.slug}`, tema: TEMA_DO_GUIA[p.slug] || "alfabetizacao", emoji: p.emoji,
    pergunta: p.frase, titulo: p.titulo, descricao: p.descricao, resposta: p.resposta,
    explicacao: [{ kick: "entender", h: "O que costuma estar por trás", p: [p.intro], cards: p.porTras }],
    teste: { href, botao, texto: p.teste.texto },
    emCasa: p.emCasa, recomendados: p.material, ajuda: p.ajuda, faq: p.faq, referencias: p.referencias,
    atualizado: "2026-11-30", publicado: "2026-11-30", relacionados: RELACIONADOS[p.slug],
  };
}

/** Todos os artigos do Guia dos Pais (sem os guias fundidos em outra página). */
export const ARTIGOS: Artigo[] = [...DUVIDAS, ...PREOCUPACOES.filter((p) => !p.href).map(artigoDoGuia)];

const FIXOS: Record<string, string> = {
  "/fluencia": "Teste de fluência leitora", "/consciencia-fonologica": "Teste de consciência fonológica", "/diagnostico": "Diagnóstico gratuito",
  "/mao-na-massa": "Experimentos e atividades mão na massa", "/jogos": "Jogos para aprender", "/livros": "Livros para ler com a criança",
  "/olimpiadas": "Olimpíadas para crianças", "/guia": "Como usar o Atlas", "/guia-dos-pais": "Guia dos Pais", "/apostilas": "Apostilas",
  "/tematicas": "Atividades temáticas", "/geradores": "Geradores de atividades", "/laboratorios": "Central de Laboratórios",
};

/** Título de qualquer página do Atlas citada em "Leia também". */
export function tituloDe(h: string): string | undefined {
  const a = ARTIGOS.find((x) => x.caminho === h);
  if (a) return a.pergunta;
  if (FIXOS[h]) return FIXOS[h];
  const lab = LABORATORIOS.find((x) => x.href === h);
  if (lab) return lab.nome;
  const ger = geradores.find((g) => caminhoGerador(g.slug) === h);
  if (ger) return `Gerador de ${ger.nome}`;
  const t = h.match(/^\/trilhas\/([^/]+)\/(\d)-ano$/);
  if (t) { const m = (Object.keys(SLUG) as Materia[]).find((k) => SLUG[k] === t[1]); return m ? `Trilha de ${MATERIAS[m]} · ${t[2]}º ano` : undefined; }
  const mm = h.match(/^\/mao-na-massa\/(.+)$/);
  if (mm) return ATIVIDADES.find((x) => x.slug === mm[1])?.n;
  const ap = h.match(/^\/apostilas\/(.+)$/);
  if (ap) return cartaoDe(ap[1])?.titulo;
  return undefined;
}
