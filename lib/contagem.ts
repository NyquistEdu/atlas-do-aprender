/**
 * Contagem anônima, sem cookies e sem consentimento necessário.
 *
 * Cada ação importante (visita de entrada, clique em Comprar, download, cadastro...) soma +1
 * numa tabela de totais por dia no Supabase (public.contagens, via a função public.contar).
 * Não há identificador de pessoa: nada de IP, e-mail, ID de usuário ou cookie. Só "evento",
 * um detalhe curto (página, apostila, arquivo) e a origem da visita (ex.: "meta / 04-ideia").
 *
 * Nas estatísticas, a origem pertence à sessão da aba. O checkout usa atribuição comercial separada.
 */
import { supabase } from "@/lib/supabase";

import { origemDaSessao as origem, origemDoCadastro } from "@/lib/atribuicao";
export { origem };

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
export function ehRobo(): boolean {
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

/**
 * Filtro de robôs disfarçados de navegador. Em dez/2026 apareceram ~1.700 sessões num dia que
 * entravam direto em /entrar, /diario ou /mural (páginas fora do robots.txt), sem referência e
 * sem navegar. Quando a sessão começa numa dessas páginas sem vir de outra página do site, os
 * eventos ficam guardados e só são enviados depois de um sinal de pessoa: tocar, clicar, rolar,
 * digitar ou entrar na conta. Se ninguém interagir, nada é contado. As demais páginas contam como antes.
 */
const PAGINAS_SUSPEITAS = ["/entrar", "/diario", "/mural"];
const CHAVE_HUMANO = "atlas-humano";
const SINAIS = ["pointerdown", "keydown", "touchstart", "wheel", "scroll"] as const;
let estado: "" | "humano" | "esperando" = "";
const fila: [string, string, string][] = [];

function liberar() {
  if (estado === "humano") return;
  estado = "humano";
  try { sessionStorage.setItem(CHAVE_HUMANO, "1"); } catch {}
  SINAIS.forEach((t) => window.removeEventListener(t, liberar, true));
  fila.splice(0).forEach(([n, d, o]) => enviar(n, d, o));
}

function decidir() {
  if (estado) return;
  let jaHumano = false;
  try { jaHumano = sessionStorage.getItem(CHAVE_HUMANO) === "1"; } catch {}
  const p = (location.pathname.replace(/\/+$/, "") || "/").toLowerCase();
  let doSite = false;
  try { doSite = !!document.referrer && new URL(document.referrer).host === location.host; } catch {}
  if (jaHumano || doSite || !PAGINAS_SUSPEITAS.some((x) => p === x || p.startsWith(x + "/"))) {
    estado = "humano";
    try { sessionStorage.setItem(CHAVE_HUMANO, "1"); } catch {}
    return;
  }
  estado = "esperando";
  SINAIS.forEach((t) => window.addEventListener(t, liberar, { capture: true, passive: true }));
}

function enviar(nome: string, detalhe: string, orig: string) {
  if (!supabase) return;
  if (USO[nome]) marcarUso(USO[nome]);
  try {
    void supabase.rpc("contar", { p_evento: nome, p_detalhe: detalhe, p_origem: orig }).then(() => {}, () => {});
  } catch {}
}

/** Soma +1 no total do dia. Nunca lança erro e nunca atrasa a página. */
export function contar(evento: string, detalhe = "") {
  if (typeof window === "undefined" || !supabase) return;
  if (ehInterno() || ehRobo()) return;
  const nome = MAPA[evento] || evento;
  const linha: [string, string, string] = [nome, limpar(detalhe, 80), nome === "cadastro" ? origemDoCadastro() : origem()];
  decidir();
  if (estado === "esperando" && nome !== "entrou" && nome !== "pediu_link") { fila.push(linha); return; }
  if (estado === "esperando") { fila.push(linha); liberar(); return; }
  enviar(...linha);
}
