import type { Metadata } from "next";
import Link from "next/link";
import "../viva.css";
import SobreFase from "@/components/viva/SobreFase";
import { metaViva } from "@/lib/vivasSeo";
import CorpoViva from "./CorpoViva";

export const metadata: Metadata = metaViva("meu-corpo-meus-sentidos");

export default function Page() {
  return (
    <div className="viva-pagina">
      <div className="wrap-largo">
        <p className="meta"><Link href="/vivas">Laboratórios</Link> › Meu Corpo, Meus Sentidos <span className="tag cie" style={{ marginLeft: 6 }}>Grátis</span></p>
        <CorpoViva />
        <p className="meta" style={{ textAlign: "center" }}>Ligue o som: um adulto pode ler junto, e quase tudo tem voz. A capa e a oficina são abertas para todos; do treino em diante, entre na sua conta grátis do Atlas.</p>
        <SobreFase slug="meu-corpo-meus-sentidos" />
      </div>
    </div>
  );
}
