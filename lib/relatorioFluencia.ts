/**
 * Relatório detalhado do teste de fluência: a mesma fonte alimenta a tela (depois do pedido) e o e-mail,
 * para os dois nunca divergirem. Tudo é derivado das medidas do próprio teste (lib/fluencia.ts) e do
 * catálogo; nenhum número ou classificação nova é inventado aqui.
 *
 * Para reaproveitar em outros testes: monte um objeto Relatorio com as mesmas partes
 * (resumo, indicadores, habilidades, atividades, materiais, repetir).
 */
import { APOSTILAS, TODOS_MATERIAIS, TREINOS_DO_KIT } from "@/lib/apostilas";
import { NIVEIS, PROSODIA, TIPOS_ERRO, perfil, porMinuto, precisao, recomendacoes, type Etapa, type Perfil, type Resultado } from "@/lib/fluencia";

export type Indicador = { nome: string; valor: string; leitura: string };
export type Atividade = { t: string; d: string };
export type Material = { titulo: string; href: string; gratis: boolean; preco?: string };
export type Relatorio = {
  perfil: Perfil;
  principal: { valor: number; rotulo: string };
  indicadores: Indicador[];
  erros: string;
  habilidades: string[];
  atividades: Atividade[];
  materiais: Material[];
  repetir: string;
  referencia: string;
  aviso: string;
};

/** Material do catálogo pelo link (/apostilas/<slug>), com a indicação de grátis ou pago. */
export function materialDoLink(href: string, titulo: string): Material {
  const slug = href.startsWith("/apostilas/") ? href.slice("/apostilas/".length) : "";
  const a = slug ? APOSTILAS.find((x) => x.slug === slug) : undefined;
  if (a) return { titulo, href, gratis: !!a.arquivo, preco: a.arquivo ? undefined : a.preco };
  const g = slug ? TODOS_MATERIAIS.find((x) => x.slug === slug) : undefined;
  if (g) return { titulo, href, gratis: !!g.arquivo && !TREINOS_DO_KIT.some((t) => t.slug === g.slug) };
  return { titulo, href, gratis: true }; // páginas do site (trilhas, livros)
}

/** Materiais grátis do catálogo adequados a cada perfil. */
const GRATIS_DO_PERFIL: Record<Perfil["id"], [string, string][]> = {
  pre: [["/apostilas/brincar-com-as-palavras", "Apostila Brincar com as Palavras (rimas, sílabas e sons)"], ["/apostilas/treino-brincar-com-as-palavras", "Treino Diário · Brincar com as Palavras"]],
  iniciante: [["/apostilas/alem-do-ba-be-bi", "Apostila Além do Ba-Be-Bi (sílabas mais difíceis)"], ["/apostilas/treino-t-ou-d", "Treino Diário · T ou D?"]],
  fluente: [["/apostilas/versos-de-bolso", "Apostila Versos de Bolso (poemas para ler em voz alta)"], ["/apostilas/treino-versos-de-bolso", "Treino Diário · Versos de Bolso"]],
};

/** Atividades práticas de reserva, para completar três. */
const EXTRAS: Record<Perfil["id"], Atividade[]> = {
  pre: [
    { t: "Eu vejo uma coisa que começa com…", d: "Diga só o som da letra (“mmm…”) e a criança procura pela casa algo que comece assim: mesa, mão, mamão. Depois vocês trocam de papel. Use o som, não o nome da letra." },
    { t: "Palmas nas sílabas", d: "Batam uma palma para cada sílaba do nome de cada pessoa da casa (“Ma-ri-a”: três palmas). Depois, procurem palavras que terminam igual: pão, mão, avião." },
    { t: "Esticar e juntar", d: "Para ler “mala”, a criança estica os sons sem parar entre eles (“mmmaaa… lllaaa… mala!”), com o dedo embaixo das letras. Comece só com letras que ela já conhece." },
  ],
  iniciante: [
    { t: "Leitura repetida, 10 minutos por dia", d: "Um texto curto lido três vezes: primeiro você lê e ela acompanha com o dedo, depois vocês leem juntos, por fim ela lê sozinha." },
    { t: "Medir de leve, uma vez por semana", d: "Cronometre 1 minuto de leitura de um texto novo e anote as palavras corretas. Ver o número subir motiva mais do que elogio." },
    { t: "Corrigir sem desanimar", d: "Espere 3 segundos antes de corrigir; muitas vezes ela mesma acerta. Aponte a palavra em vez de dizer a resposta e, no fim da frase, leiam juntos o trecho de novo." },
  ],
  fluente: [
    { t: "Leitura em eco", d: "Você lê uma frase com expressão e a criança repete do mesmo jeito. Diálogos, gibis e poemas funcionam muito bem." },
    { t: "Três perguntas depois de ler", d: "Uma pergunta cuja resposta está no texto, uma que pede para pensar (“por que ele fez isso?”) e uma de opinião, sempre com um porquê." },
    { t: "Variar os textos", d: "Alterne contos, notícias, textos de ciências e receitas. Cada tipo de texto ensina um jeito diferente de ler." },
  ],
};

function leituraDoTexto(r: Resultado): string {
  const tx = porMinuto(r.texto), pr = precisao(r.texto);
  if (tx > 65 && pr >= 90) return "Passou da referência de leitor fluente do 2º ano (mais de 65, com pelo menos 90% de precisão).";
  if (pr < 90 && r.texto.lidas > 0) return "A precisão ficou abaixo de 90%: antes de buscar velocidade, vale ler com calma e atenção a cada palavra.";
  return "Ainda abaixo da referência de leitor fluente do 2º ano (mais de 65). O que importa é comparar a criança com ela mesma ao longo do tempo.";
}

export function montarRelatorio(r: Resultado): Relatorio {
  const pf = perfil(r);
  const pal = porMinuto(r.palavras), ps = porMinuto(r.pseudo), tx = porMinuto(r.texto);
  const indicadores: Indicador[] = [
    { nome: "Palavras corretas por minuto no texto", valor: String(tx), leitura: `É a medida principal de fluência: quantas palavras a criança lê certo em 1 minuto de texto. ${leituraDoTexto(r)}` },
    { nome: "Precisão no texto", valor: `${precisao(r.texto)}%`, leitura: "De cada 100 palavras lidas no texto, quantas foram lidas certo." },
    { nome: "Palavras por minuto (lista)", valor: String(pal), leitura: "Palavras soltas, sem a ajuda da história: mostra quantas palavras ela reconhece e lê sozinha." },
    { nome: "Palavras inventadas por minuto", valor: String(ps), leitura: ps < pal * 0.5 && pal > 0
      ? "Como essas palavras não existem, não dá para lê-las de memória. Ela leu bem menos inventadas do que reais: sinal de que reconhece algumas palavras de cor e ainda não decodifica todas."
      : "Como essas palavras não existem, não dá para lê-las de memória: mostram se a criança decodifica, juntando letras e sons." },
  ];
  if (r.prosodia > 0) indicadores.push({ nome: "Ritmo e expressão", valor: `${r.prosodia}/4`, leitura: PROSODIA.find(([n]) => n === r.prosodia)?.[1] || "" });
  if (r.comp.length) indicadores.push({ nome: "Compreensão", valor: `${r.comp.filter(Boolean).length}/${r.comp.length}`, leitura: "Perguntas sobre o texto respondidas sem olhar. Vale a ideia, não as mesmas palavras." });

  const todos = [r.palavras, r.pseudo, r.texto].flatMap((e) => Object.values(e.erros));
  const erros = todos.length
    ? TIPOS_ERRO.map(([t, l]) => [l.split(" (")[0], todos.filter((x) => x === t).length] as [string, number]).filter(([, n]) => n).map(([l, n]) => `${l.toLowerCase()} (${n})`).join(" · ") || `${todos.length} sem tipo marcado`
    : "";

  const recs = recomendacoes(r);
  const atividades: Atividade[] = recs.map(({ t, d }) => ({ t, d }));
  for (const x of EXTRAS[pf.id]) if (atividades.length < 3 && !atividades.some((a) => a.t === x.t)) atividades.push(x);

  const materiais: Material[] = [];
  const add = (href: string, titulo: string) => { if (!materiais.some((m) => m.href === href)) materiais.push(materialDoLink(href, titulo)); };
  GRATIS_DO_PERFIL[pf.id].forEach(([h, t]) => add(h, t));
  recs.forEach((d) => d.link && add(d.link[0], d.link[1]));

  return {
    perfil: pf,
    principal: pf.id === "pre" ? { valor: pal, rotulo: "palavras lidas por minuto na lista" } : { valor: tx, rotulo: "palavras corretas por minuto no texto" },
    indicadores,
    erros,
    habilidades: recs.map((d) => d.t),
    atividades: atividades.slice(0, 3),
    materiais,
    repetir: "Refaça o teste depois de algumas semanas de treino, no mesmo horário e num lugar calmo. Para comparar bem, alterne as versões do texto (A e B) a cada 2 ou 3 meses, e compare a criança com ela mesma.",
    referencia: "Referência: no 2º ano, o leitor fluente lê mais de 65 palavras corretas por minuto, com pelo menos 90% de precisão. Nos anos seguintes, a velocidade continua crescendo.",
    aviso: "Este teste é educativo: mostra onde treinar, não é diagnóstico. Se a leitura não evolui depois de alguns meses de treino, ou se a criança troca letras também ao falar, converse com a escola e procure um fonoaudiólogo.",
  };
}

/** Dados do teste enviados ao servidor para montar o relatório (sem o nome da criança). */
export type DadosTeste = Pick<Resultado, "nivel" | "forma" | "palavras" | "pseudo" | "texto" | "prosodia" | "comp" | "ano">;
export const dadosDoTeste = (r: Resultado): DadosTeste => ({ nivel: r.nivel, forma: r.forma, palavras: r.palavras, pseudo: r.pseudo, texto: r.texto, prosodia: r.prosodia, comp: r.comp, ano: r.ano });

/** Valida os dados vindos do navegador e devolve um Resultado (ou null). */
export function resultadoDosDados(d: unknown): Resultado | null {
  if (!d || typeof d !== "object") return null;
  const x = d as Record<string, unknown>;
  const nivel = NIVEIS.find((n) => n.id === x.nivel)?.id;
  const forma = x.forma === "A" || x.forma === "B" ? x.forma : null;
  const etapa = (e: unknown): Etapa | null => {
    if (!e || typeof e !== "object") return null;
    const v = e as Record<string, unknown>;
    const lidas = Number(v.lidas), seg = Number(v.seg);
    if (!Number.isInteger(lidas) || lidas < 0 || lidas > 400 || !Number.isFinite(seg) || seg < 0 || seg > 120) return null;
    const erros: Record<number, string> = {};
    const tipos = new Set(TIPOS_ERRO.map(([t]) => t).concat([""]));
    const bruto = v.erros && typeof v.erros === "object" ? Object.entries(v.erros as Record<string, unknown>) : [];
    if (bruto.length > 400) return null;
    for (const [k, t] of bruto) if (/^\d{1,4}$/.test(k) && typeof t === "string" && tipos.has(t)) erros[Number(k)] = t;
    return { lidas, seg, erros };
  };
  const palavras = etapa(x.palavras), pseudo = etapa(x.pseudo), texto = etapa(x.texto);
  const prosodia = Number(x.prosodia);
  const comp = Array.isArray(x.comp) && x.comp.length <= 10 ? x.comp.map((c) => c === true) : null;
  if (!nivel || !forma || !palavras || !pseudo || !texto || !comp || !Number.isInteger(prosodia) || prosodia < 0 || prosodia > 4) return null;
  const ano = typeof x.ano === "string" && /^[1-5]$/.test(x.ano) ? x.ano : undefined;
  return { id: "email", crianca: "", data: new Date().toISOString().slice(0, 10), nivel, forma, palavras, pseudo, texto, prosodia, comp, ...(ano ? { ano } : {}) };
}
