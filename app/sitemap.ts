import { PREOCUPACOES } from "@/lib/preocupacoes";
import type { MetadataRoute } from "next";
import { ANOS, SLUG, anoSlug, type Materia } from "@/lib/data";
import { APOSTILAS, GRATUITOS, KITS, TREINOS_DO_KIT } from "@/lib/apostilas";
import { TEMATICAS } from "@/lib/tematicas";
import { url } from "@/lib/seo";
import { DUVIDAS } from "@/lib/duvidas";
import { ATIVIDADES } from "@/lib/maoNaMassa";
import { LOJA } from "@/lib/loja";
import { VIVAS } from "@/lib/vivasLista";
import { PEDIR_CONSENTIMENTO } from "@/lib/consentimento";

export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date();
  const fixo: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"], ["/livros", 0.9, "monthly"], ["/jogos", 0.8, "monthly"], ["/mao-na-massa", 0.8, "monthly"],
    ["/apostilas", 0.9, "weekly"], ["/essencial", 0.9, "weekly"], ["/habilidades", 0.9, "weekly"], ["/guia-dos-pais", 0.9, "weekly"], ...PREOCUPACOES.filter((p) => !p.href).map((p) => [`/habilidades/${p.slug}`, 0.9, "monthly"] as [string, number, "monthly"]), ["/especial", 0.9, "weekly"], ["/vivas", 0.8, "monthly"], ...VIVAS.filter((v) => v.slug).map((v) => [`/vivas/${v.slug}`, 0.8, "monthly"] as [string, number, "monthly"]), ["/loja", 0.8, "monthly"], ["/duende-tico", 0.9, "weekly"], ["/olimpiadas", 0.8, "monthly"], ["/tematicas", 0.8, "monthly"], ["/duvidas", 0.8, "monthly"], ["/planejamento", 0.9, "monthly"], ["/diagnostico", 0.9, "monthly"], ["/fluencia", 0.9, "monthly"], ["/consciencia-fonologica", 0.9, "monthly"], ["/olhar-atento", 0.8, "monthly"], ["/guia", 0.5, "yearly"], ["/sobre-a-autora", 0.5, "yearly"], ...(PEDIR_CONSENTIMENTO ? [["/privacidade", 0.2, "yearly"] as [string, number, "yearly"]] : []),
  ];
  const trilhas = (Object.keys(SLUG) as Materia[]).flatMap((s) => ANOS.map(([y]) => `/trilhas/${SLUG[s]}/${anoSlug(y)}`));
  return [
    ...fixo.map(([p, priority, changeFrequency]) => ({ url: url(p), lastModified: agora, changeFrequency, priority })),
    ...trilhas.map((p) => ({ url: url(p), lastModified: agora, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...[...KITS, ...GRATUITOS, ...TREINOS_DO_KIT, ...APOSTILAS].map((a) => ({ url: url(`/apostilas/${a.slug}`), lastModified: agora, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...LOJA.map((p) => ({ url: url(`/loja/${p.slug}`), lastModified: agora, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...ATIVIDADES.map((x) => ({ url: url(`/mao-na-massa/${x.slug}`), lastModified: agora, changeFrequency: "monthly" as const, priority: 0.7 })),
    // Artigos do Guia dos Pais: a data real de atualização, e não a do build.
    ...DUVIDAS.map((d) => ({ url: url(`/duvidas/${d.slug}`), lastModified: new Date(d.atualizado + "T12:00:00-03:00"), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...TEMATICAS.map((t) => ({ url: url(`/tematicas/${t.slug}`), lastModified: agora, changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
