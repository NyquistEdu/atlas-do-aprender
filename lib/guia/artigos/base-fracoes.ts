import { ARTIGOS_FRACOES, BNCC_FRACOES } from "@/lib/fracoes";
import { REF } from "../tipos";

export function guiaFracoes(indice: number) {
  const [slug] = ARTIGOS_FRACOES[indice];
  return {
    slug, caminho: "/duvidas/" + slug, tema: "matematica" as const, emoji: "🍕",
    publicado: "2026-12-13", atualizado: "2026-12-13",
    referencias: [BNCC_FRACOES, REF.sieglerFracoes],
    relacionados: ARTIGOS_FRACOES.filter((_, i) => i !== indice).map(([outro]) => "/duvidas/" + outro),
    ilustracao: { src: "/fracoes/capa.png", width: 1200, height: 630, alt: "Um círculo dividido em duas partes e outro dividido em quatro mostram que uma metade ocupa o mesmo espaço que dois quartos" },
  };
}
