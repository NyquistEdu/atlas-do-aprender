import type { Metadata } from "next";
import Link from "next/link";
import "../viva.css";
import SobreFase from "@/components/viva/SobreFase";
import { metaViva } from "@/lib/vivasSeo";
import SoloViva from "./SoloViva";

export const metadata: Metadata = metaViva("terra-agua-e-ar");

export default function Page() {
  return (
    <div className="viva-pagina">
      <div className="wrap-largo">
        <p className="meta"><Link href="/vivas">Laboratórios</Link> › Terra, Água e Ar <span className="tag cie" style={{ marginLeft: 6 }}>Grátis</span></p>
        <SoloViva />
        <p className="meta" style={{ textAlign: "center" }}>Toque em 🔊 para ouvir. Funciona no celular deitado, no computador e na TV. A capa e a oficina são abertas para todos; do treino em diante, entre na sua conta grátis do Atlas.</p>
        <SobreFase slug="terra-agua-e-ar" />
      </div>
    </div>
  );
}
