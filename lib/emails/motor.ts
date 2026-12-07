/**
 * Motor central dos e-mails de marketing. Esta parte é pura (sem banco nem Brevo): recebe a situação
 * de cada pessoa e devolve, no máximo, UM e-mail por pessoa para hoje. A rota /api/emails/motor
 * carrega os dados, chama planejar() e faz o envio.
 *
 * Regras (valem para todos os fluxos):
 * - no máximo 1 e-mail de marketing em 24 horas e 3 em 7 dias por pessoa (conta e teste de fluência
 *   com o mesmo e-mail são a mesma pessoa);
 * - descadastro em qualquer lugar (conta ou teste) bloqueia todo marketing para aquele e-mail;
 * - nada é enviado duas vezes (histórico novo + registros antigos de preferencias_email e leads_fluencia);
 * - não oferece produto já comprado (nem reembolsado);
 * - campanhas fora da validade nunca saem;
 * - a mensagem de maior prioridade vence; as outras esperam enquanto estiverem dentro da janela;
 * - limite diário global (Brevo).
 */
import { boasVindas, mensal, saudade, type DadosMensal, type Email } from "./modelos";
import { cadContinuidade, cadDemonstracao, cadEvolucao, cadGratis, cadIncentivo, cadProduto, cadRotina, cadTestes, type Fase, type Interesse } from "./sequencia";
import { dlAlem, dlComoUsar, dlOferta } from "./downloads";
import { emailDica, emailOferta, emailPratica, emailRefazer, type PerfilId } from "./fluencia";
import { CAMPANHAS } from "./campanhas";
import { materialDoArquivo, nomeProduto, produtoPorSlug, type MaterialBaixado, type Produto } from "./recomendacoes";

const DIA = 86400000;
export const PRODUTO_DO_PERFIL: Record<PerfilId, string> = { pre: "primeiras-leituras", iniciante: "leitor-30-dias", fluente: "leitor-fluente" };
const NOME_PERFIL: Record<PerfilId, string> = { pre: "Pré-leitor", iniciante: "Leitor iniciante", fluente: "Leitor fluente" };

export type Registro = { chave: string; fluxo: string; categoria: "marketing" | "transacional"; status: "reservado" | "enviado" | "falhou"; quando: string; produto?: string | null };

export type Pessoa = {
  dest: string; // código irreversível do e-mail (igual a vendas.comprador)
  email: string;
  conta?: {
    user_id: string;
    quer: boolean | null; // null = nunca respondeu (entra, a pedido da Stephanie)
    token?: string;
    origem?: string;
    inicio: string; // começo da sequência de cadastro
    criada_em: string;
    ultimo_acesso?: string;
    enviados: Record<string, string>; // registro antigo (data AAAA-MM-DD por e-mail)
    usos: { tipo: string; dia: string }[];
    downloads: { arquivo: string; primeiro_em: string | null; ultimo_em: string | null }[];
    criancas: string[];
    fase?: Fase; // próxima fase do mapa (calculada fora)
    criancaDaFase?: string;
    ultimaAtividade?: string; // diário, progresso ou uso mais recente
  };
  /** marketing: autorizou dicas e recomendações. formulario "antigo": aceitou só resultado, duas dicas e uma oferta. */
  lead?: { id: string; quer: boolean; token: string; perfil: PerfilId; ppm: number; inicio: string; enviados: Record<string, string>; marketing: boolean; formulario: "antigo" | "v2" };
  historico: Registro[];
  compras: { slugs: string[]; cliente: boolean };
};

export type Candidato = { fluxo: string; chave: string; prioridade: number; produto?: string; email: (desc: string) => Email | null };
export type Plano = { pessoa: Pessoa; candidato: Candidato; email: Email; token?: string; via: "conta" | "lead" };
export type Resultado = { planos: Plano[]; bloqueios: Record<string, number> };
export type Contexto = { agora: Date; hoje: string; limite: number; mensal?: DadosMensal };

/** Data AAAA-MM-DD no horário de Fortaleza. */
export function diaFortaleza(d: Date) {
  const f = new Date(d.getTime() - 3 * 3600000);
  return f.toISOString().slice(0, 10);
}
const dias = (desde: string | null | undefined, agora: Date) => (desde ? Math.floor((agora.getTime() - new Date(desde.length === 10 ? desde + "T13:00:00Z" : desde).getTime()) / DIA) : Infinity);
const entre = (d: number, a: number, b: number) => d >= a && d <= b;

/** Chaves antigas da sequência de cadastro que equivalem às novas (para não repetir assunto). */
const LEGADO_CADASTRO: Record<string, string> = { boas_vindas: "cad_d0", d2: "cad_d2", d10: "cad_d4", d5: "cad_d6" };

/** Tudo o que esta pessoa já recebeu (ou está reservado), em chaves novas. */
function jaRecebeu(p: Pessoa): Set<string> {
  const s = new Set(p.historico.filter((h) => h.status !== "falhou").map((h) => h.chave));
  for (const [k, v] of Object.entries(p.conta?.enviados || {})) {
    if (k === "ultimo") continue;
    s.add(k);
    if (LEGADO_CADASTRO[k]) s.add(LEGADO_CADASTRO[k]);
  }
  if (p.lead) {
    const ciclo = p.lead.inicio.slice(0, 10);
    for (const k of Object.keys(p.lead.enviados || {})) if (k !== "ultimo") s.add(`flu:${ciclo}:${k}`);
  }
  return s;
}

/** Datas dos e-mails de marketing já enviados (histórico novo e registros antigos). */
function datasDeEnvio(p: Pessoa): string[] {
  const d = p.historico.filter((h) => h.categoria === "marketing" && h.status !== "falhou").map((h) => h.quando);
  for (const [k, v] of Object.entries(p.conta?.enviados || {})) if (k !== "ultimo" && /^\d{4}-\d{2}-\d{2}$/.test(v)) d.push(`${v}T13:00:00Z`);
  for (const [k, v] of Object.entries(p.lead?.enviados || {})) if (k !== "ultimo" && k !== "resultado" && /^\d{4}-\d{2}-\d{2}$/.test(v)) d.push(`${v}T13:30:00Z`);
  return d;
}

/** O produto que mais combina com a família, pelo que ela já fez (teste de fluência, depois downloads). */
export function interesseDe(p: Pessoa): Interesse | undefined {
  if (p.lead) {
    const prod = produtoPorSlug(PRODUTO_DO_PERFIL[p.lead.perfil]);
    if (prod && !p.compras.slugs.includes(prod.item.slug)) return { produto: prod, motivo: `Pelo resultado do teste de fluência (perfil <b>${NOME_PERFIL[p.lead.perfil]}</b>)` };
  }
  const recentes = [...(p.conta?.downloads || [])].sort((a, b) => (b.ultimo_em || "").localeCompare(a.ultimo_em || ""));
  for (const d of recentes) {
    const m = materialDoArquivo(d.arquivo);
    if (m?.oferta && !p.compras.slugs.includes(m.oferta.item.slug)) return { produto: m.oferta, motivo: `Como vocês baixaram <b>${m.titulo}</b>` };
  }
  return undefined;
}

/** Sequência de cadastro: dias 0, 2, 4, 6, 8, 11, 14, 21 e 30, adaptada ao que a família já fez. */
function cadastro(p: Pessoa, agora: Date): Candidato[] {
  const c = p.conta;
  if (!c) return [];
  const base = c.enviados.boas_vindas || c.inicio;
  const d = dias(base, agora);
  if (d > 36) return []; // contas antigas não recomeçam a sequência
  // Conta criada há mais de 40 dias (ex.: "conta antiga" que só recebeu as boas-vindas depois) não entra na
  // sequência de cadastro: ela fala de "duas semanas" e "um mês de Atlas", o que não vale para quem já está aqui há mais tempo.
  if (dias(c.criada_em, agora) > 40) return [];
  const fez = new Set(c.usos.map((u) => u.tipo));
  const testou = fez.has("diagnostico") || fez.has("teste_fluencia") || fez.has("teste_cf") || !!p.lead;
  const baixou = c.downloads.length > 0 || fez.has("download");
  const leitor = p.lead ? p.lead.perfil !== "pre" : fez.has("teste_fluencia");
  const interesse = interesseDe(p);
  const out: Candidato[] = [];
  // Entre dois passos da sequência ainda na janela, vence o mais recente (o atrasado perde a vez).
  const add = (chave: string, ok: boolean, prioridade: number, email: Candidato["email"], produto?: string) =>
    ok && out.push({ fluxo: "cadastro", chave, prioridade: prioridade + Number(chave.slice(5)) / 100, email, produto });
  add("cad_d0", !c.enviados.boas_vindas && entre(dias(c.inicio, agora), 0, 3), 85, (x) => boasVindas(x, c.origem === "conta_antiga"));
  add("cad_d2", !testou && entre(d, 2, 6), 40, cadTestes);
  add("cad_d4", !baixou && entre(d, 4, 8), 40, cadGratis);
  add("cad_d6", entre(d, 6, 10), 40, cadRotina);
  add("cad_d8", entre(d, 8, 12), 45, (x) => cadProduto(x, interesse), interesse?.produto.item.slug);
  const d8 = p.historico.find((h) => h.chave === "cad_d8" && h.status === "enviado");
  const prodD8 = d8?.produto ? produtoPorSlug(d8.produto) : undefined;
  if (prodD8) add("cad_d11", entre(d, 11, 15), 45, (x) => cadDemonstracao(x, { produto: prodD8, motivo: "" }), prodD8.item.slug);
  add("cad_d14", entre(d, 14, 19), 40, (x) => cadContinuidade(x, { crianca: c.criancaDaFase, fase: c.fase, interesse }));
  add("cad_d21", entre(d, 21, 26), 40, cadIncentivo);
  add("cad_d30", entre(d, 30, 36), 40, (x) => cadEvolucao(x, leitor));
  return out;
}

/** Grupos de downloads recentes (mesma matéria e série = um funil só). */
export function gruposDeDownload(p: Pessoa, agora: Date): { grupo: string; ancora: string; materiais: MaterialBaixado[] }[] {
  const grupos = new Map<string, { ancora: string; materiais: MaterialBaixado[] }>();
  for (const d of p.conta?.downloads || []) {
    if (!d.ultimo_em || dias(d.ultimo_em, agora) > 30) continue;
    const m = materialDoArquivo(d.arquivo);
    if (!m) continue;
    const inicio = d.primeiro_em && dias(d.primeiro_em, agora) <= 30 ? d.primeiro_em : d.ultimo_em;
    const g = grupos.get(m.grupo);
    if (!g) grupos.set(m.grupo, { ancora: inicio, materiais: [m] });
    else { if (inicio < g.ancora) g.ancora = inicio; if (!g.materiais.some((x) => x.arquivo === m.arquivo)) g.materiais.push(m); }
  }
  return [...grupos.entries()].map(([grupo, g]) => ({ grupo, ancora: g.ancora, materiais: g.materiais }));
}

/** Funil depois de download gratuito: dias 1, 3 e 5. */
function downloads(p: Pessoa, agora: Date): Candidato[] {
  const out: Candidato[] = [];
  for (const g of gruposDeDownload(p, agora)) {
    const ciclo = g.ancora.slice(0, 10);
    // um ciclo do mesmo grupo há menos de 30 dias? não recomeça
    const anterior = p.historico.some((h) => h.chave.startsWith(`dl:${g.grupo}:`) && !h.chave.startsWith(`dl:${g.grupo}:${ciclo}:`) && h.status !== "falhou" && dias(h.quando, agora) < 30);
    if (anterior) continue;
    const d = dias(g.ancora, agora);
    const k = (n: string) => `dl:${g.grupo}:${ciclo}:${n}`;
    if (entre(d, 1, 4)) out.push({ fluxo: "downloads", chave: k("d1"), prioridade: 70, email: (x) => dlComoUsar(x, g.materiais) });
    if (entre(d, 3, 7)) out.push({ fluxo: "downloads", chave: k("d3"), prioridade: 65, email: (x) => dlAlem(x, g.materiais) });
    const oferta = g.materiais.find((m) => m.oferta)?.oferta;
    if (oferta && entre(d, 5, 10)) out.push({ fluxo: "downloads", chave: k("d5"), prioridade: 66, produto: oferta.item.slug, email: (x) => dlOferta(x, g.materiais) });
  }
  return out;
}

/** Fluência: dicas nos dias 2 e 4, oferta no 6, atividade no 12, refazer o teste no 30. */
function fluencia(p: Pessoa, agora: Date, recebeu: Set<string>): Candidato[] {
  const l = p.lead;
  if (!l || !l.marketing) return []; // sem autorização de marketing, só recebeu o relatório que pediu
  const d = dias(l.inicio, agora);
  const ciclo = l.inicio.slice(0, 10);
  const k = (n: string) => `flu:${ciclo}:${n}`;
  const out: Candidato[] = [];
  const add = (n: string, ok: boolean, prioridade: number, email: Candidato["email"], produto?: string) => ok && out.push({ fluxo: "fluencia", chave: k(n), prioridade, email, produto });
  add("dica1", entre(d, 2, 14), 75, (x) => emailDica(l.perfil, 1, x));
  add("dica2", recebeu.has(k("dica1")) && entre(d, 4, 18), 75, (x) => emailDica(l.perfil, 2, x));
  add("oferta", recebeu.has(k("dica2")) && entre(d, 6, 25), 75, (x) => emailOferta(l.perfil, x), PRODUTO_DO_PERFIL[l.perfil]);
  // dias 12 e 30: só para quem autorizou pelo formulário novo (o antigo prometia no máximo três e-mails depois do resultado)
  add("pratica", l.formulario === "v2" && entre(d, 12, 20), 55, (x) => emailPratica(l.perfil, x));
  add("refazer", l.formulario === "v2" && entre(d, 30, 40), 55, (x) => emailRefazer(l.perfil, l.ppm, x));
  return out;
}

/** Newsletter do mês (dias 1 a 5), saudade por inatividade e campanhas pontuais. */
function recorrentes(p: Pessoa, ctx: Contexto, recebeu: Set<string>): Candidato[] {
  const out: Candidato[] = [];
  const c = p.conta;
  if (!c) return out; // campanhas, newsletter e saudade são para quem tem conta
  for (const cp of CAMPANHAS) {
    if (cp.ligada && ctx.hoje >= cp.inicio && ctx.hoje <= cp.validade) out.push({ fluxo: "campanha", chave: cp.chave, prioridade: cp.prioridade, produto: cp.produto, email: cp.montar });
  }
  const desdeBV = dias(c.enviados.boas_vindas || c.inicio, ctx.agora);
  const mes = ctx.hoje.slice(0, 7);
  if (ctx.mensal && Number(ctx.hoje.slice(8, 10)) <= 5 && desdeBV >= 3) {
    const dados = ctx.mensal;
    out.push({ fluxo: "mensal", chave: `mensal_${mes}`, prioridade: 60, email: (x) => mensal(dados, x) });
  }
  const ultSaudade = [c.enviados.saudade, ...p.historico.filter((h) => h.fluxo === "saudade" && h.status !== "falhou").map((h) => h.quando)].filter(Boolean).sort().pop();
  const inativo = Math.min(dias(c.ultimo_acesso, ctx.agora), dias(c.ultimaAtividade, ctx.agora));
  if (desdeBV >= 14 && dias(c.criada_em, ctx.agora) >= 14 && dias(ultSaudade, ctx.agora) >= 30 && inativo >= 21) {
    out.push({ fluxo: "saudade", chave: `saudade:${ctx.hoje}`, prioridade: 10, email: (x) => saudade({ crianca: c.criancaDaFase, fase: c.fase }, x) });
  }
  return out;
}

/** Decide o e-mail de hoje de cada pessoa. */
export function planejar(pessoas: Pessoa[], ctx: Contexto): Resultado {
  const bloqueios: Record<string, number> = {};
  const conta = (motivo: string) => (bloqueios[motivo] = (bloqueios[motivo] || 0) + 1);
  const planos: Plano[] = [];
  for (const p of pessoas) {
    if (p.conta?.quer === false || p.lead?.quer === false) { conta("descadastrado"); continue; }
    const datas = datasDeEnvio(p);
    if (datas.some((d) => ctx.agora.getTime() - new Date(d).getTime() < DIA - 2 * 3600000)) { conta("limite de 24 horas"); continue; }
    if (datas.filter((d) => ctx.agora.getTime() - new Date(d).getTime() < 7 * DIA).length >= 3) { conta("limite de 3 por semana"); continue; }
    const recebeu = jaRecebeu(p);
    const falhas = new Map<string, number>();
    p.historico.filter((h) => h.status === "falhou").forEach((h) => falhas.set(h.chave, (falhas.get(h.chave) || 0) + 1));
    const candidatos = [...cadastro(p, ctx.agora), ...downloads(p, ctx.agora), ...fluencia(p, ctx.agora, recebeu), ...recorrentes(p, ctx, recebeu)]
      .filter((c) => !recebeu.has(c.chave) && (falhas.get(c.chave) || 0) < 3)
      .sort((a, b) => b.prioridade - a.prioridade);
    let escolhido: Plano | undefined;
    for (const c of candidatos) {
      if (c.produto && p.compras.slugs.includes(c.produto)) { conta("produto já comprado"); continue; }
      const via = p.conta && (c.fluxo !== "fluencia" || !p.lead) ? "conta" : p.lead ? "lead" : "conta";
      const token = via === "lead" ? p.lead?.token : p.conta?.token;
      const email = c.email("{{DESCADASTRO}}");
      if (!email) continue;
      escolhido = { pessoa: p, candidato: c, email, token, via };
      break;
    }
    if (escolhido) planos.push(escolhido);
  }
  planos.sort((a, b) => b.candidato.prioridade - a.candidato.prioridade);
  if (planos.length > ctx.limite) { bloqueios["limite diário do Brevo (fica para amanhã)"] = planos.length - ctx.limite; planos.length = Math.max(0, ctx.limite); }
  return { planos, bloqueios };
}

/** Troca o marcador pelo link real de descadastro. */
export const comDescadastro = (e: Email, link: string): Email => ({ ...e, html: e.html.split("{{DESCADASTRO}}").join(link) });

export const resumoProduto = (p?: Produto) => (p ? `${nomeProduto(p)} (${p.item.preco})` : "—");
