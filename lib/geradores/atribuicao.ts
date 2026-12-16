import { geradores, type IdGerador } from "./catalogo";

export const PARAM_GERADOR = "atlas_gerador";
export function idGerador(valor: unknown): IdGerador | undefined {
  return geradores.find(({ id }) => id === valor)?.id;
}
export function origemGerador(rotulo: string, src: string | undefined) {
  const id = src?.startsWith("atlas-gerador-") ? idGerador(src.slice("atlas-gerador-".length)) : undefined;
  if (id) return (rotulo || "v2|s:direto") + "|g:" + id;
  return rotulo || (src ? "src " + src : null);
}
export function geradorDaVenda(origem: string | null) {
  const parte = origem?.split("|").find((item) => item.startsWith("g:"));
  return idGerador(parte?.slice(2));
}
