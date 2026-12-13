import type { Metadata } from "next";
import Link from "next/link";
import "../viva.css";
import SobreFase from "@/components/viva/SobreFase";
import { metaViva } from "@/lib/vivasSeo";
import PedacoViva from "./PedacoViva";
import { LAB_FRACOES } from "@/lib/fracoes";

export const metadata: Metadata = metaViva("pedaco-por-pedaco");

export default function Page() {
  return (
    <div className="viva-pagina">
      <div className="wrap-largo">
        <p className="meta"><Link href="/vivas">Laboratórios</Link> › Pedaço por Pedaço <span className="tag cie" style={{ marginLeft: 6 }}>Grátis</span></p>
        <PedacoViva />
        <p className="meta" style={{ textAlign: "center" }}>A capa e a oficina são abertas para todos; do treino em diante, entre na sua conta grátis do Atlas. Funciona no celular deitado, no computador e na TV.</p>
        <SobreFase slug="pedaco-por-pedaco" />
        <p className="row"><Link href={LAB_FRACOES} className="btn ghost">Compare frações e explore a reta no laboratório livre</Link></p>
      </div>
    </div>
  );
}
