import { ehInterno, ehRobo, marcarUso, origem } from "@/lib/contagem";
import { rastrearTerceiros } from "@/lib/rastreio";
import { supabase } from "@/lib/supabase";

/** Registra o acionamento do download. O navegador não informa se o arquivo foi salvo. */
export function registrarDownload(link: HTMLAnchorElement) {
  const arquivo = link.pathname;
  rastrearTerceiros("BaixouMaterial", { arquivo });
  if (!supabase || ehInterno() || ehRobo()) return;

  marcarUso("download");
  const detalhe = arquivo.toLowerCase().replace(/[^a-z0-9._\-/ ]/g, "").slice(0, 80);
  void supabase.rpc("contar_download_iniciado", { p_detalhe: detalhe, p_origem: origem() })
    .then(() => {}, () => {});
}
