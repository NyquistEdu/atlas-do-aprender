import type { Metadata } from "next";
import Link from "next/link";
import "../viva.css";
import SobreFase from "@/components/viva/SobreFase";
import { metaViva } from "@/lib/vivasSeo";
import VerbosViva from "./VerbosViva";

export const metadata: Metadata = metaViva("ontem-hoje-e-amanha");

export default function Page() {
  return (
    <div className="viva-pagina">
      <div className="wrap-largo">
        <p className="meta"><Link href="/vivas">Laboratórios</Link> › Ontem, Hoje e Amanhã <span className="tag cie" style={{ marginLeft: 6 }}>Grátis</span></p>
        <VerbosViva />
        <p className="meta" style={{ textAlign: "center" }}>Toque em 🔊 para ouvir. Funciona no celular deitado, no computador e na TV. A capa e a oficina são abertas para todos; do treino em diante, entre na sua conta grátis do Atlas.</p>
        <SobreFase slug="ontem-hoje-e-amanha" />
      </div>
    </div>
  );
}
