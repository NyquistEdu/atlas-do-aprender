/**
 * Contagem anônima, sem cookies e sem consentimento necessário.
 *
 * Cada ação importante (visita de entrada, clique em Comprar, download, cadastro...) soma +1
 * numa tabela de totais por dia no Supabase (public.contagens, via a função public.contar).
 * Não há identificador de pessoa: nada de IP, e-mail, ID de usuário ou cookie. Só "evento",
 * um detalhe curto (página, apostila, arquivo) e a origem da visita (ex.: "meta / 04-ideia").
 *
 * A origem fica guardada no próprio navegador (localStorage, 30 dias) apenas como um rótulo de
 * campanha, para que o cadastro feito depois, ao voltar pelo link do e-mail, ainda saiba de onde veio.
 */
import { supabase } from "@/lib/supabase";

const CHAVE_ORIGEM = "atlas-origem";
const VALIDADE = 30 * 24 * 60 * 60 * 1000;

/** Nomes usados no código (rastrear) → nome curto na tabela. Eventos fora daqui não são contados. */
const MAPA: Record<string, string> = {
  CompleteRegistration: "cadastro",
  Lead: "pedido_planejamento",
  PedidoApostila: "pedido_apostila",
  ViewContent: "viu_apostila",
  InitiateCheckout: "comprar",
  CliqueAfiliado: "afiliado",
  CliqueLoja: "loja",
  DiagnosticoIniciado: "diag_inicio",
  DiagnosticoConcluido: "diag_fim",
  BaixouMaterial: "baixou",
  ConviteVisto: "convite_visto",
  AcessoAberto: "abriu_entrar",
  LinkSolicitado: "pediu_link",
  Entrou: "entrou",
  AtividadeRegistrada: "registrou_atividade",
  PrimeiraAtividade: "primeira_atividade",
  PlanoPedido: "plano_pedido",
  PlanoCriado: "plano_criado",
  Pagina: "pagina",
  FluenciaIniciada: "fluencia_inicio",
  FluenciaConcluida: "fluencia_fim",
  OlharIniciado: "olhar_inicio",
  OlharFicha: "olhar_ficha",
  OlharRelatorio: "olhar_relatorio",
  VivaJogou: "viva_jogou",
  VivaTreino: "viva_treino",
  VivaChefao: "viva_chefao",
  busca: "busca",
  recomendacao: "recomendacao",
  CFIniciado: "cf_inicio",
  CFConcluido: "cf_fim",
};

function limpar(s: string | null | undefined, max = 40) {
  return (s || "").toLowerCase().replace(/[^a-z0-9._\-/ ]/g, "").trim().slice(0, max);
}

/** Lê a origem desta visita a partir da URL (utm_*, fbclid, gclid) ou do site que mandou a pessoa. */
function origemDaUrl(): string | null {
  try {
    const u = new URL(location.href);
    const src = limpar(u.searchParams.get("utm_source"));
    const camp = limpar(u.searchParams.get("utm_content") || u.searchParams.get("utm_campaign"));
    if (src) return camp ? `${src} / ${camp}` : src;
    if (u.searchParams.has("fbclid")) return "meta";
    if (u.searchParams.has("gclid")) return "google-ads";
    const ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
    if (ref && !ref.endsWith("atlasdoaprender.com.br")) {
      if (/(facebook|instagram|fb)\./.test(ref) || ref === "l.facebook.com" || ref === "l.instagram.com") return "meta-organico";
      if (/whatsapp|wa\.me/.test(ref)) return "whatsapp";
      if (/google\./.test(ref)) return "google";
      return limpar(ref);
    }
  } catch {}
  return null;
}

/** Origem atual: a da URL, se houver; senão a última guardada (até 30 dias); senão "direto". */
export function origem(): string {
  if (typeof window === "undefined") return "";
  const daUrl = origemDaUrl();
  try {
    if (daUrl) {
      localStorage.setItem(CHAVE_ORIGEM, JSON.stringify({ o: daUrl, t: Date.now() }));
      return daUrl;
    }
    const salvo = JSON.parse(localStorage.getItem(CHAVE_ORIGEM) || "null") as { o: string; t: number } | null;
    if (salvo && Date.now() - salvo.t < VALIDADE) return salvo.o;
  } catch {}
  return daUrl || "direto";
}

const CHAVE_INTERNO = "atlas-interno";
const ROBO = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|facebookexternalhit|embedly|python|curl|wget|httpclient|scrapy/i;

/** Aparelho marcado como interno (da administradora): não entra nas estatísticas. */
export function ehInterno(): boolean {
  try { return localStorage.getItem(CHAVE_INTERNO) === "1"; } catch { return false; }
}
export function marcarInterno(sim: boolean) {
  try { if (sim) localStorage.setItem(CHAVE_INTERNO, "1"); else localStorage.removeItem(CHAVE_INTERNO); } catch {}
}
/** Robôs e navegadores automatizados também não contam. */
function ehRobo(): boolean {
  try { return ROBO.test(navigator.userAgent) || (navigator as Navigator & { webdriver?: boolean }).webdriver === true; } catch { return false; }
}

/**
 * Uso por família (só para quem está logado): guarda o TIPO de uso do dia na conta, para o painel
 * saber quantas famílias usam o Atlas, e não só quem registra no diário. Não guarda o arquivo, a
 * página nem o resultado. Fica em public.uso_familia, via a função public.marcar_uso.
 */
const USO: Record<string, string> = {
  baixou: "download", diag_fim: "diagnostico", fluencia_fim: "teste_fluencia", cf_fim: "teste_cf",
  olhar_inicio: "olhar_atento", olhar_ficha: "olhar_atento", olhar_relatorio: "olhar_atento",
  viva_jogou: "laboratorio", viva_treino: "laboratorio", viva_chefao: "laboratorio",
  registrou_atividade: "diario", plano_pedido: "plano", plano_criado: "plano", pagina: "visita",
};
const jaMarcado = new Set<string>();

/** Marca um tipo de uso na conta da família logada (sem conta, não faz nada). */
export function marcarUso(tipo: string) {
  if (typeof window === "undefined" || !supabase || ehInterno() || ehRobo()) return;
  if (tipo === "visita") { if (jaMarcado.has(tipo)) return; jaMarcado.add(tipo); }
  const sb = supabase;
  try {
    void sb.auth.getSession().then(({ data }) => {
      if (data.session) void sb.rpc("marcar_uso", { p_tipo: tipo }).then(() => {}, () => {});
    }, () => {});
  } catch {}
}

/** Soma +1 no total do dia. Nunca lança erro e nunca atrasa a página. */
export function contar(evento: string, detalhe = "") {
  if (typeof window === "undefined" || !supabase) return;
  if (ehInterno() || ehRobo()) return;
  const nome = MAPA[evento] || evento;
  if (USO[nome]) marcarUso(USO[nome]);
  try {
    void supabase
      .rpc("contar", { p_evento: nome, p_detalhe: limpar(detalhe, 80), p_origem: origem() })
      .then(() => {}, () => {});
  } catch {}
}
