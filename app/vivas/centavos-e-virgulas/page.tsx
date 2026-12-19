import type { Metadata } from "next";
import Link from "next/link";
import "../viva.css";
import SobreFase from "@/components/viva/SobreFase";
import { metaViva } from "@/lib/vivasSeo";
import CentavosViva from "./CentavosViva";

export const metadata: Metadata = metaViva("centavos-e-virgulas");

export default function Page() {
  return (
    <div className="viva-pagina">
      <div className="wrap-largo">
        <p className="meta"><Link href="/vivas">Laboratórios</Link> › Centavos e Vírgulas <span className="tag cie" style={{ marginLeft: 6 }}>Grátis</span></p>
        <CentavosViva />
        <p className="meta" style={{ textAlign: "center" }}>A capa e a oficina são abertas para todos; do treino em diante, entre na sua conta grátis do Atlas. Toque em 🔊 para ouvir as perguntas. Funciona no celular deitado, no computador e na TV.</p>
        <SobreFase slug="centavos-e-virgulas" />
      </div>
    </div>
  );
}
