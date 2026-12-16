"use client";

import { idGerador, PARAM_GERADOR } from "@/lib/geradores/atribuicao";
import { track } from "@vercel/analytics";
import { contar } from "@/lib/contagem";
import { CAMPOS_UTM, origemComercial } from "@/lib/atribuicao";
import { medirCheckoutOpenAI } from "@/lib/pixelOpenAI";

type Gtag = (...a: unknown[]) => void;

/** Leva a origem da visita para o checkout (utm_*), para a venda chegar no painel com a campanha certa. */
function comOrigem(checkout: string, slug: string) {
  try {
    const u = new URL(checkout);
    const origem = origemComercial();
    const gerador = idGerador(new URLSearchParams(window.location.search).get(PARAM_GERADOR));
    if (gerador && !u.searchParams.has("src")) u.searchParams.set("src", "atlas-gerador-" + gerador);
    for (const campo of CAMPOS_UTM) {
      const valor = origem[campo];
      if (valor && !u.searchParams.has(campo)) u.searchParams.set(campo, valor);
    }
    if (!u.searchParams.has("utm_term")) u.searchParams.set("utm_term", slug);
    return u.toString();
  } catch { return checkout; }
}

/** Botão de compra: leva ao checkout da plataforma e registra o clique nas estatísticas. */
export default function Comprar({ slug, titulo, checkout, preco, grande = false }: { slug: string; titulo: string; checkout: string; preco: string; grande?: boolean }) {
  if (!checkout) {
    return <span className={`btn ${grande ? "" : "small "}ghost em-breve`} aria-disabled="true">Em breve</span>;
  }
  const clicar = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.href = comOrigem(checkout, slug);
    contar("comprar", slug);
    try { track("comprar_apostila", { apostila: slug }); } catch {}
    try { (window as unknown as { gtag?: Gtag }).gtag?.("event", "begin_checkout", { items: [{ item_id: slug, item_name: titulo }] }); } catch {}
    const valor = Number((preco.match(/[\d.,]+/)?.[0] || "0").replace(/\./g, "").replace(",", "."));
    medirCheckoutOpenAI(slug, valor);
    try { (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "InitiateCheckout", { content_ids: [slug], content_type: "product", value: valor, currency: "BRL" }); } catch {}
  };
  return (
    <a className={`btn ${grande ? "" : "small"}`} href={checkout} target="_blank" rel="noopener" onClick={clicar}>
      {preco ? `Comprar · ${preco}` : "Comprar"}
    </a>
  );
}
