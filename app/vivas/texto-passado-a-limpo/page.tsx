import type { Metadata } from "next";
import Link from "next/link";
import "../viva.css";
import SobreFase from "@/components/viva/SobreFase";
import { metaViva } from "@/lib/vivasSeo";
import RevisaoViva from "./RevisaoViva";

export const metadata: Metadata = metaViva("texto-passado-a-limpo");

export default function Page() {
  return (
    <div className="viva-pagina">
      <div className="wrap-largo">
        <p className="meta"><Link href="/vivas">Laboratórios</Link> › Texto Passado a Limpo <span className="tag cie" style={{ marginLeft: 6 }}>Grátis</span></p>
        <RevisaoViva />
        <p className="meta" style={{ textAlign: "center" }}>Toque em 🔊 para ouvir. Funciona no celular deitado, no computador e na TV. A capa e a oficina são abertas para todos; do treino em diante, entre na sua conta grátis do Atlas.</p>
        <SobreFase slug="texto-passado-a-limpo" />
      </div>
    </div>
  );
}
