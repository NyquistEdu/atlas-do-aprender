import { contar } from "@/lib/contagem";
import type { IdGerador } from "./catalogo";
import { semAcento } from "./nucleo";

export const eventosGeradores = [
  "visualizacao", "sessao", "configuracao", "gerou", "nova", "pdf", "impressao", "compartilhar", "gabarito", "conteudo", "ano",
  "laboratorio", "viva", "apostila", "produto", "trilha",
] as const;
type Evento = typeof eventosGeradores[number];
export function medirGerador(evento: Evento, id: IdGerador | "central", detalhe = "") {
  contar("ger_" + evento, id + (detalhe ? "/" + semAcento(detalhe).toLowerCase().replace(/[^a-z0-9._-]+/g, "-").slice(0, 40) : ""));
}
