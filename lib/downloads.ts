import { ehInterno, ehRobo, marcarUso, origem } from "@/lib/contagem";
import { rastrearTerceiros } from "@/lib/rastreio";
import { supabase } from "@/lib/supabase";

/** Registra o acionamento do download. O navegador não informa se o arquivo foi salvo. */
export function registrarDownload(link: HTMLAnchorElement, porConta = false) {
  const arquivo = link.pathname;
  rastrearTerceiros("BaixouMaterial", { arquivo });
  if (!supabase || ehRobo()) return;

  if (porConta && link.origin === location.origin && /[.]pdf$/i.test(arquivo)) {
    void supabase.rpc("registrar_pdf_da_conta", { p_arquivo: arquivo }).then(() => {}, () => {});
  }

  // A marca de aparelho interno só afeta as estatísticas gerais.
  if (ehInterno()) return;
  marcarUso("download");
  const detalhe = arquivo.toLowerCase().replace(/[^a-z0-9._\-/ ]/g, "").slice(0, 80);
  void supabase.rpc("contar_download_iniciado", { p_detalhe: detalhe, p_origem: origem() })
    .then(() => {}, () => {});
}
