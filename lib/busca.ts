/**
 * Índice da busca do site, montado do catálogo que já existe (sem banco de dados).
 * A busca entende o jeito de falar das famílias por uma lista de sinônimos (SINONIMOS).
 */
import { APOSTILAS, GRATUITOS, KITS, TREINOS_DO_KIT, anoNome } from "./apostilas";
import { ANOS, EXPERIMENTOS, MATERIAS, SLUG, TRILHAS, anoSlug, type Materia } from "./data";
import { ARTIGOS } from "./guia";
import { VIVAS } from "./vivasLista";
import { LINHAS } from "./linhas";
import { CENTRAL, novosPublicados, TITULO_CENTRAL } from "./laboratorios/catalogo";

export type ItemBusca = { t: string; d: string; h: string; tipo: string; x: string };

export const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

/** Jeito de falar das famílias → palavras do catálogo. */
export const SINONIMOS: [RegExp, string][] = [
  [/devagar|lent|silaband|travad|gaguej|velocidade|palavras por minuto/, "fluencia leitora ler devagar"],
  [/troc|confund|espelh|\bt por d\b|\bt e d\b|\bp e b\b|\bf e v\b|inverte/, "troca letras t ou d"],
  [/nao le|nao sabe ler|aprender a ler|comecar a ler|alfabetiz/, "alfabetizacao ler silabas"],
  [/nao entende|interpret|compreen|entender o que le/, "compreensao entende textos"],
  [/junta|juntar|silaba/, "juntar silabas consciencia fonologica"],
  [/rima|fonolog|sons das palavras/, "consciencia fonologica rimas silabas sons"],
  [/letra|alfabeto|\babc\b/, "letras alfabeto sons"],
  [/\bnome\b/, "escrever o nome"],
  [/tabuada|multiplic|vezes/, "multiplicacao tabuada"],
  [/\bconta|somar|\bsoma|adicao|mais\b/, "adicao juntar"],
  [/menos|subtra|tirar/, "subtracao tirar"],
  [/divid|divisao|repartir/, "divisao divide"],
  [/fracao|fracoes|metade|terco|pizza/, "fracoes pedaco"],
  [/medida|medir|regua|metro|litro|quilo/, "medidas medir"],
  [/grafico|tabela|dados|pesquisa/, "graficos dados"],
  [/numero|contar|contagem|ate 100|cem/, "contar numeros"],
  [/matematic|calcul|raciocinio|senso numerico/, "matematica senso numerico"],
  [/natal|advento|duende|presepio|papai noel/, "natal duende presepio advento"],
  [/ferias|janeiro|verao/, "ferias"],
  [/olimpiada|competic|prova/, "olimpiada"],
  [/experi|ciencia|cientific|steam|maker|construir|invencao/, "experimentos mao na massa ciencias"],
  [/ceu|lua|estrela|planeta|sol\b|astronom/, "ceu lua estrelas astronomia"],
  [/atencao|concentra|comportamento|observ/, "olhar atento observacao"],
  [/teste|avaliac|diagnost|nivel|onde (ele|ela|meu filho) esta/, "teste diagnostico"],
  [/jogo|brincar|brincadeira/, "jogos laboratorio brincar"],
  [/livro|leitura em familia|historia/, "livros"],
  [/gratis|gratuito|de graca/, "gratis"],
];

export function expandir(q: string): string[] {
  const n = norm(q);
  const extra = SINONIMOS.filter(([r]) => r.test(n)).map(([, t]) => t).join(" ");
  const pare = new Set(["meu", "minha", "filho", "filha", "crianca", "o", "a", "de", "do", "da", "e", "que", "para", "com", "nao", "um", "uma", "no", "na", "em", "esta", "ta", "ele", "ela", "como", "ano", "anos"]);
  return [...new Set(`${n} ${extra}`.split(" ").filter((w) => w.length > 1 && !pare.has(w)))];
}

export function indice(): ItemBusca[] {
  const it: ItemBusca[] = [];
  const add = (t: string, d: string, h: string, tipo: string, extra = "") => it.push({ t, d, h, tipo, x: norm(`${t} ${d} ${extra}`) });
  LINHAS.forEach((l) => add(l.nome, l.desc, l.href, "Linha do Atlas", l.slogan));
  [["/consciencia-fonologica", "Teste de consciência fonológica", "Grátis, 10 minutos, só com a voz: rimas, sílabas e sons (4 a 7 anos)."], ["/fluencia", "Teste de fluência leitora", "Grátis, 10 minutos: palavras por minuto, precisão e compreensão."], ["/diagnostico", "Diagnóstico gratuito", "5 minutos para descobrir a fase da criança em Português, Matemática e Ciências."], ["/olhar-atento", "Olhar Atento", "Fichas de observação: leitura, escrita, matemática, atenção e comportamento."], ["/planejamento", "Planejamento gratuito", "Conversa por vídeo e um plano de estudos feito para a sua criança."]]
    .forEach(([h, t, d]) => add(t, d, h, "Teste e ferramenta grátis", "teste avaliacao gratis"));
  ARTIGOS.forEach((a) => add(a.pergunta, a.resposta.slice(0, 160), a.caminho, "Guia dos Pais", `${a.titulo || ""} ${a.descricao}`));
  APOSTILAS.forEach((a) => add(a.titulo, `${MATERIAS[a.materia]} · ${anoNome(a.ano)} · ${a.nomeTema}. ${a.subtitulo}`, `/apostilas/${a.slug}`, a.arquivo ? "Apostila grátis" : `Apostila · ${a.preco}`, `${a.resumo} ${a.arquivo ? "gratis" : ""}`));
  KITS.forEach((k) => add(k.titulo, `${k.subtitulo} · ${k.publico}`, k.slug === "duende-tico" ? "/duende-tico" : `/apostilas/${k.slug}`, `Kit · ${k.preco}`, `${k.selo} ${k.resumo}`));
  [...GRATUITOS, ...TREINOS_DO_KIT].forEach((g) => add(g.titulo, g.subtitulo, `/apostilas/${g.slug}`, GRATUITOS.includes(g) ? "Material grátis" : "Treino (vem no kit)", `${g.resumo} ${GRATUITOS.includes(g) ? "gratis" : ""}`));
  VIVAS.filter((v) => v.slug).forEach((v) => add(`Laboratório ${v.titulo}`, `${v.tema} · ${v.desc}`, `/vivas/${v.slug}`, "Laboratório grátis", "jogo interativo gratis"));
  add(TITULO_CENTRAL, "Encontre simuladores por área, ano, assunto ou habilidade.", CENTRAL, "Laboratório grátis");
  novosPublicados.forEach((lab) => add(lab.nome, lab.resumo, lab.href, "Laboratório grátis", lab.palavras.join(" ")));
  (Object.keys(TRILHAS) as Materia[]).forEach((m) => ANOS.forEach(([y]) => (TRILHAS[m][y] || []).forEach((t, i) => add(`${t.t}`, `Trilha de ${MATERIAS[m]} · ${anoNome(y)}, fase ${i + 1}. ${t.o}`, `/trilhas/${SLUG[m]}/${anoSlug(y)}#tema-${i + 1}`, "Fase da trilha"))));
  EXPERIMENTOS.forEach((e) => add(e.n, e.sub, `/mao-na-massa/${e.slug}`, "Mão na massa", "experimento ciencias"));
  return it;
}

export function buscar(itens: ItemBusca[], q: string): ItemBusca[] {
  const termos = expandir(q);
  if (!termos.length) return [];
  const orig = new Set(norm(q).split(" "));
  return itens
    .map((i) => {
      const tn = norm(i.t);
      let s = 0;
      for (const w of termos) { const peso = orig.has(w) ? 2 : 1; if (tn.includes(w)) s += 3 * peso; else if (i.x.includes(w)) s += peso; }
      if (/Guia para a família|Teste/.test(i.tipo)) s *= 1.3;
      return { i, s };
    })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 30)
    .map((x) => x.i);
}
