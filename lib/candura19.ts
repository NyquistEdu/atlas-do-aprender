import { GRATUITOS, KITS } from "@/lib/apostilas";
import { emBreve } from "@/lib/emBreve";

/** Preencha com o slug no catálogo quando o material da Candura 19 for publicado. */
export function materialCandura19() {
  const slug = process.env.OLIMPIADA_CANDURA19_MATERIAL;
  if (!slug) return;
  const kit = KITS.find((item) => item.slug === slug && item.checkout);
  if (kit) return { slug: kit.slug, preco: kit.preco };
  const gratuito = GRATUITOS.find((item) => item.slug === slug && item.arquivo && !emBreve(item.arquivo));
  if (gratuito) return { slug: gratuito.slug, preco: "Grátis" };
}
