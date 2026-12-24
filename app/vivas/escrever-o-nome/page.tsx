import type { Metadata } from "next";
import Link from "next/link";
import "../viva.css";
import SobreFase from "@/components/viva/SobreFase";
import { metaViva } from "@/lib/vivasSeo";
import NomeViva from "./NomeViva";

export const metadata: Metadata = metaViva("escrever-o-nome");

export default function Page() {
  return (
    <div className="viva-pagina">
      <div className="wrap-largo">
        <p className="meta"><Link href="/vivas">Laboratórios</Link> › Escrever o Nome <span className="tag cie" style={{ marginLeft: 6 }}>Grátis</span></p>
        <NomeViva />
        <p className="meta" style={{ textAlign: "center" }}>Ligue o som: quase tudo aqui tem voz. A capa e a oficina são abertas para todos; do treino em diante, entre na sua conta grátis do Atlas.</p>
        <SobreFase slug="escrever-o-nome" />
      </div>
    </div>
  );
}
