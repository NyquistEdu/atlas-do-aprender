import type { Metadata } from "next";
import Link from "next/link";
import "../viva.css";
import SobreFase from "@/components/viva/SobreFase";
import { metaViva } from "@/lib/vivasSeo";
import HigieneViva from "./HigieneViva";

export const metadata: Metadata = metaViva("maos-limpas-dentes-fortes");

export default function Page() {
  return (
    <div className="viva-pagina">
      <div className="wrap-largo">
        <p className="meta"><Link href="/vivas">Laboratórios</Link> › Mãos Limpas, Dentes Fortes <span className="tag cie" style={{ marginLeft: 6 }}>Grátis</span></p>
        <HigieneViva />
        <p className="meta" style={{ textAlign: "center" }}>Ligue o som: um adulto pode ler junto, e quase tudo tem voz. A capa e a oficina são abertas para todos; do treino em diante, entre na sua conta grátis do Atlas.</p>
        <SobreFase slug="maos-limpas-dentes-fortes" />
      </div>
    </div>
  );
}
