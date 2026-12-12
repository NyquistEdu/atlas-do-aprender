export const PIXEL_OPENAI_ID = "BajBVE2a3FLNNRPhW6GyTL";
export const PIXEL_OPENAI_ATIVO = true;

const ROTAS = new Set([
  "/apostilas-de-ferias",
  "/apostilas/primeiras-leituras",
  "/apostilas/leitor-30-dias",
  "/apostilas/leitor-fluente",
  "/apostilas/ler-bonito",
  "/apostilas/ferias-1-ano",
  "/apostilas/ferias-2-ano",
  "/apostilas/ferias-3-ano",
  "/apostilas/ferias-4-ano",
  "/apostilas/ferias-5-ano",
]);
const ESCOLHA = "atlas-pixel-openai-consentimento-v1";
export type EscolhaPixel = "sim" | "nao" | null;

export function rotaComPixel(path: string) {
  return PIXEL_OPENAI_ATIVO && ROTAS.has(path.replace(/\/$/, ""));
}

type Conteudo = { id: string; content_type: "page" | "product"; quantity?: number };
type Dados = { type: "contents"; contents: Conteudo[]; amount?: number; currency?: "BRL" };
type Evento = "page_viewed" | "contents_viewed" | "checkout_started";
type Comando =
  | ["consent", boolean]
  | ["init", { pixelId: string }]
  | ["measure", Evento, Dados, { opt_out: true }];
type Pixel = ((...args: Comando) => void) & { q?: Comando[] };

function api() {
  return window as Window & { oaiq?: Pixel };
}

function enviar(...args: Comando) {
  try { api().oaiq?.(...args); } catch {
    // Uma falha no SDK não interrompe a navegação, a escolha de privacidade ou a compra.
  }
}

let ativo = false;
let filaPendente: Comando[] | null = null;

export function lerEscolhaPixel(): EscolhaPixel {
  try {
    const valor = localStorage.getItem(ESCOLHA);
    return valor === "sim" || valor === "nao" ? valor : null;
  } catch {
    return null;
  }
}

export function salvarEscolhaPixel(escolha: "sim" | "nao") {
  try { localStorage.setItem(ESCOLHA, escolha); } catch {}
}

export function limitarPixel(permitido: boolean) {
  if (permitido === ativo) return;
  ativo = permitido;
  if (!permitido) {
    if (filaPendente) {
      // O SDK ainda não executou. Descarte eventos da autorização que acabou de terminar.
      filaPendente.splice(0, filaPendente.length, ["consent", false], ["init", { pixelId: PIXEL_OPENAI_ID }]);
    } else {
      enviar("consent", false);
    }
    return;
  }

  const browser = api();
  if (filaPendente) {
    filaPendente.splice(0, filaPendente.length, ["consent", true], ["init", { pixelId: PIXEL_OPENAI_ID }]);
    return;
  }
  if (!browser.oaiq) {
    const fila: Comando[] = [];
    const pixel: Pixel = (...args) => { fila.push(args); };
    pixel.q = fila;
    browser.oaiq = pixel;
    filaPendente = fila;
    pixel("consent", true);
    pixel("init", { pixelId: PIXEL_OPENAI_ID });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://bzrcdn.openai.com/sdk/oaiq.min.js";
    script.onload = () => { filaPendente = null; };
    script.onerror = () => {
      if (browser.oaiq === pixel) delete browser.oaiq;
      filaPendente = null;
      ativo = false;
      script.remove();
    };
    document.head.appendChild(script);
    return;
  }
  enviar("consent", true);
}

function medir(evento: Evento, dados: Dados) {
  if (ativo && rotaComPixel(window.location.pathname)) {
    enviar("measure", evento, dados, { opt_out: true });
  }
}

export function medirPaginaOpenAI(path: string) {
  medir("page_viewed", { type: "contents", contents: [{ id: path, content_type: "page" }] });
  const slug = path.match(/^\/apostilas\/([^/]+)\/?$/)?.[1];
  if (slug) {
    medir("contents_viewed", { type: "contents", contents: [{ id: slug, content_type: "product" }] });
  }
}

export function medirCheckoutOpenAI(slug: string, valor: number) {
  if (!Number.isFinite(valor) || valor <= 0) return;
  medir("checkout_started", {
    type: "contents",
    amount: Math.round(valor * 100),
    currency: "BRL",
    contents: [{ id: slug, content_type: "product", quantity: 1 }],
  });
}
