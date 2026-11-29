import type { Metadata } from "next";
import Link from "next/link";
import "../viva.css";
import SobreFase from "@/components/viva/SobreFase";
import { metaViva } from "@/lib/vivasSeo";
import SepararViva from "./SepararViva";

export const metadata: Metadata = metaViva("separar-e-comparar");

export default function Page() {
  return (
    <div className="viva-pagina">
      <div className="wrap-largo">
        <p className="meta"><Link href="/vivas">Fases Vivas</Link> › Separar e Comparar <span className="tag cie" style={{ marginLeft: 6 }}>Grátis</span></p>
        <SepararViva />
        <p className="meta" style={{ textAlign: "center" }}>A capa e o laboratório são abertos para todos; do treino em diante, entre na sua conta grátis do Atlas. Toque em 🔊 para ouvir as perguntas. Funciona no celular deitado, no computador e na TV.</p>
        <SobreFase slug="separar-e-comparar" />
      </div>
    </div>
  );
}
