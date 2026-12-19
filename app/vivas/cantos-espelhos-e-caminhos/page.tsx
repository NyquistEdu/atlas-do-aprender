import type { Metadata } from "next";
import Link from "next/link";
import "../viva.css";
import SobreFase from "@/components/viva/SobreFase";
import { metaViva } from "@/lib/vivasSeo";
import CantosViva from "./CantosViva";

export const metadata: Metadata = metaViva("cantos-espelhos-e-caminhos");

export default function Page() {
  return (
    <div className="viva-pagina">
      <div className="wrap-largo">
        <p className="meta"><Link href="/vivas">Laboratórios</Link> › Cantos, Espelhos e Caminhos <span className="tag cie" style={{ marginLeft: 6 }}>Grátis</span></p>
        <CantosViva />
        <p className="meta" style={{ textAlign: "center" }}>A capa e a oficina são abertas para todos; do treino em diante, entre na sua conta grátis do Atlas. Toque em 🔊 para ouvir as perguntas. Funciona no celular deitado, no computador e na TV.</p>
        <SobreFase slug="cantos-espelhos-e-caminhos" />
      </div>
    </div>
  );
}
