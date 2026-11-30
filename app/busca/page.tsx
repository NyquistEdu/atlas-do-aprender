import type { Metadata } from "next";
import Busca from "./Busca";
import { indice } from "@/lib/busca";

export const metadata: Metadata = { title: "Buscar no Atlas", robots: { index: false }, alternates: { canonical: "/busca" } };

export default function Page() {
  return (
    <div className="wrap" style={{ maxWidth: 860 }}>
      <p className="eyebrow-i">Buscar</p>
      <h1 className="hero-t">O que vamos aprender hoje?</h1>
      <Busca itens={indice()} />
    </div>
  );
}
