/**
 * Canais de aquisição: transforma o rótulo de origem guardado nas contagens e nas vendas
 * ("v2|s:google|m:organic", "src chatgpt.com", "meta-organico"...) num canal legível.
 *
 * Só classifica o que a origem informa. Sem origem, o canal é "Sem origem informada";
 * visitas sem referência são "Direto". Nada é deduzido a mais (por exemplo, quem chega do
 * Gemini sem referência aparece como Direto, porque não há como saber).
 */

export type GrupoCanal = "ia" | "busca" | "social" | "email" | "direto" | "outros" | "sem-dado";
export type Canal = { id: string; nome: string; grupo: GrupoCanal };

export const GRUPOS: Record<GrupoCanal, string> = {
  ia: "Assistentes de IA", busca: "Buscadores", social: "Redes e mensagens", email: "E-mail",
  direto: "Direto", outros: "Outros sites", "sem-dado": "Sem origem informada",
};

/** Fonte e meio de um rótulo de origem, em minúsculas. */
export function fonteEMeio(rotulo: string | null | undefined): { s: string; m: string } {
  const r = (rotulo || "").trim().toLowerCase();
  if (!r) return { s: "", m: "" };
  if (r.startsWith("v2|") || r.startsWith("c1|")) {
    const parte = (k: string) => r.slice(3).split("|").find((p) => p.startsWith(k + ":"))?.slice(2) || "";
    return { s: parte("s"), m: parte("m") };
  }
  if (r.startsWith("src ")) return { s: r.slice(4).trim(), m: "" };
  return { s: r, m: "" };
}

const PAGO = /^(cpc|ppc|paid|pago|ads?|paid[-_]social|anuncio)$/;

export function canalDe(rotulo: string | null | undefined): Canal {
  const { s, m } = fonteEMeio(rotulo);
  if (!s) return { id: "sem-dado", nome: GRUPOS["sem-dado"], grupo: "sem-dado" };
  if (s === "direto") return { id: "direto", nome: "Direto ou sem referência", grupo: "direto" };
  // Rótulo antigo de campanha ("meta / 01-gancho", "google / busca"): veio de link com utm_campaign, ou seja, anúncio.
  const campanha = / \/ /.test(s);

  if (/(^|\.)?(chatgpt|chat\.openai|openai)/.test(s)) return { id: "chatgpt", nome: "ChatGPT", grupo: "ia" };
  if (/(gemini|bard)/.test(s)) return { id: "gemini", nome: "Gemini", grupo: "ia" };
  if (/perplexity/.test(s)) return { id: "perplexity", nome: "Perplexity", grupo: "ia" };
  if (/copilot/.test(s)) return { id: "copilot", nome: "Copilot", grupo: "ia" };
  if (/^(claude(\.ai)?|anthropic)/.test(s)) return { id: "claude", nome: "Claude", grupo: "ia" };

  if (s === "google-ads" || (/^google/.test(s) && (PAGO.test(m) || campanha))) return { id: "google-ads", nome: "Google Ads", grupo: "outros" };
  if (/^google(\.|$)/.test(s)) return { id: "google", nome: "Google (busca orgânica)", grupo: "busca" };
  if (/^bing(\.|$)/.test(s)) return { id: "bing", nome: "Bing (busca)", grupo: "busca" };
  if (/^(duckduckgo|yahoo|ecosia|search\.brave|yandex)/.test(s)) return { id: "outras-buscas", nome: "Outros buscadores", grupo: "busca" };

  if (/^(meta|instagram|facebook|fb|ig|l\.instagram|m\.facebook|lm\.facebook)/.test(s)) {
    return PAGO.test(m) || campanha || s === "meta-nao-classificado"
      ? { id: "meta-ads", nome: "Instagram/Facebook (anúncio ou não classificado)", grupo: "social" }
      : { id: "meta", nome: "Instagram/Facebook", grupo: "social" };
  }
  if (/pinterest|pin\.it/.test(s)) return { id: "pinterest", nome: "Pinterest", grupo: "social" };
  if (/whatsapp|wa\.me/.test(s)) return { id: "whatsapp", nome: "WhatsApp", grupo: "social" };
  if (m === "email" || /^(brevo|email|e-mail|newsletter)/.test(s) || /(^|\.)(mail\.google\.com|outlook\.live\.com|outlook\.office\.com|mail\.yahoo\.com)$/.test(s)) return { id: "email", nome: "E-mail", grupo: "email" };

  return { id: "outro:" + s, nome: s, grupo: "outros" };
}

/** Vendas aprovadas, pelo status que a Kiwify envia. */
export const vendaAprovada = (status: string | null | undefined) => /^(paid|approved|order_approved|aprovado)$/i.test((status || "").trim());
