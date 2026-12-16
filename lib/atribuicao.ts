export const CAMPOS_UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
type Campo = typeof CAMPOS_UTM[number];
type Origem = Partial<Record<Campo, string>>;
type Atribuicao = { origem: Origem; instante: number };

const CHAVE_SESSAO = "atlas-origem-sessao-v2";
const CHAVE_CADASTRO = "atlas-origem-cadastro";
const CHAVE_COMERCIAL = "atlas-origem-comercial-v2";
const VALIDADE = 30 * 24 * 60 * 60 * 1000;
const DIRETO: Origem = { utm_source: "direto" };
const SIGLAS = ["s", "m", "c", "t"];
const LIMITES_SESSAO = [22, 12, 16, 16];
let sessaoEmMemoria: Origem | null = null;
let comercialEmMemoria: Atribuicao | null = null;

export function lerUtms(buscar: (campo: Campo) => unknown): Origem {
  const origem: Origem = {};
  for (const campo of CAMPOS_UTM) {
    const valor = buscar(campo);
    if (typeof valor !== "string" || /@|%40|\d{11}/i.test(valor)) continue;
    const limpo = valor.trim().toLowerCase().replace(/[^a-z0-9._-]+/g, "-").slice(0, 64);
    if (limpo && /[a-z0-9]/.test(limpo)) origem[campo] = limpo;
  }
  return origem;
}

export function rotuloAtribuicao(origem: Origem, sessao = false): string {
  const campos = CAMPOS_UTM.flatMap((campo, i) => {
    const valor = origem[campo];
    return valor ? [SIGLAS[i] + ":" + valor.slice(0, sessao ? LIMITES_SESSAO[i] : 64)] : [];
  });
  return campos.length ? ["v2", ...campos].join("|") : "";
}

export function nomeAtribuicao(rotulo: string): string {
  if (!rotulo.startsWith("v2|") && !rotulo.startsWith("c1|")) return rotulo;
  const nomes: Record<string, string> = { s: "Fonte", m: "Meio", c: "Campanha", t: "Conteúdo", g: "Gerador" };
  return rotulo.slice(3).split("|").map((parte) => `${nomes[parte[0]] || "UTM"} ${parte.slice(2)}`).join(" / ");
}

function ler<T>(armazenamento: Storage, chave: string): T | null {
  try { return JSON.parse(armazenamento.getItem(chave) || "null") as T | null; }
  catch { return null; }
}

function gravar(armazenamento: Storage, chave: string, valor: unknown) {
  try { armazenamento.setItem(chave, JSON.stringify(valor)); } catch {}
}

function origemExplicita(url: URL): Origem | null {
  const utms = lerUtms((campo) => url.searchParams.get(campo));
  const indicio = url.searchParams.has("fbclid") ? "meta-nao-classificado"
    : url.searchParams.has("gclid") ? "google-ads" : undefined;
  if (indicio && !utms.utm_source) utms.utm_source = indicio;
  return Object.keys(utms).length ? utms : null;
}

function origemReferencia(url: URL): Origem {
  try {
    const ref = new URL(document.referrer).hostname.toLowerCase().replace(/^www\./, "");
    if (ref === url.hostname.replace(/^www\./, "") || /(^|\.)atlasdoaprender\.com\.br$/.test(ref)) return DIRETO;
    // Assistentes de IA vêm antes do Google: gemini.google.com não é busca orgânica.
    const ia = /(^|\.)(gemini|bard)\.google\.com$/.test(ref) ? "gemini.google.com"
      : /(^|\.)(chatgpt\.com|chat\.openai\.com)$/.test(ref) ? "chatgpt.com"
      : /(^|\.)perplexity\.ai$/.test(ref) ? "perplexity.ai"
      : /(^|\.)copilot\.microsoft\.com$/.test(ref) ? "copilot.microsoft.com"
      : /(^|\.)claude\.ai$/.test(ref) ? "claude.ai" : null;
    const fonte = ia ?? (/(^|\.)(facebook\.com|instagram\.com|fb\.com)$/.test(ref) ? "meta-referencia"
      : /(^|\.)(whatsapp\.com|wa\.me)$/.test(ref) ? "whatsapp"
      : /(^|\.)google\.[a-z.]+$/.test(ref) ? "google" : ref);
    return lerUtms((campo) => campo === "utm_source" ? fonte : null);
  } catch { return DIRETO; }
}

function atualizarSessao(): Origem {
  const url = new URL(window.location.href);
  const atual = origemExplicita(url);
  let anterior = sessaoEmMemoria;
  try { anterior = ler<Origem>(window.sessionStorage, CHAVE_SESSAO) ?? anterior; } catch {}
  const sessao = atual ?? anterior ?? origemReferencia(url);
  if (!anterior || rotuloAtribuicao(anterior) !== rotuloAtribuicao(sessao)) {
    sessaoEmMemoria = sessao;
    try { gravar(window.sessionStorage, CHAVE_SESSAO, sessao); } catch {}
    if (sessao.utm_source !== "direto") {
      comercialEmMemoria = { origem: sessao, instante: Date.now() };
      try { gravar(window.localStorage, CHAVE_COMERCIAL, comercialEmMemoria); } catch {}
    }
  }
  return sessao;
}

export function origemDaSessao(): string {
  return typeof window === "undefined" ? "" : rotuloAtribuicao(atualizarSessao(), true);
}

/** Última aquisição identificada em até 30 dias. Sessões diretas não renovam a validade. */
export function origemComercial(): Origem {
  if (typeof window === "undefined") return DIRETO;
  const sessao = atualizarSessao();
  let salvo = comercialEmMemoria;
  try { salvo = ler<Atribuicao>(window.localStorage, CHAVE_COMERCIAL) ?? salvo; } catch {}
  if (salvo && Date.now() - salvo.instante < VALIDADE) return salvo.origem;
  return salvo ? DIRETO : sessao;
}

/** Guarda só os rótulos da aquisição quando o link de acesso é solicitado. */
export function guardarOrigemCadastro(origem: Origem) {
  try { gravar(window.localStorage, CHAVE_CADASTRO, { origem, instante: Date.now() }); } catch {}
}

export function origemDoCadastro(): string {
  let solicitada: Atribuicao | null = null;
  try {
    solicitada = ler<Atribuicao>(window.localStorage, CHAVE_CADASTRO);
    window.localStorage.removeItem(CHAVE_CADASTRO);
  } catch {}
  const origem = solicitada && Date.now() - solicitada.instante < VALIDADE ? solicitada.origem : origemComercial();
  return rotuloAtribuicao(origem, true).replace(/^v2\|/, "c1|");
}
