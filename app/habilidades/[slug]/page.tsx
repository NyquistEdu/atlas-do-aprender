import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArtigoGuia from "@/components/ArtigoGuia";
import { artigoDoGuia } from "@/lib/guia";
import { PREOCUPACOES, preocupacao } from "@/lib/preocupacoes";

type P = { params: { slug: string } };
export function generateStaticParams() { return PREOCUPACOES.filter((p) => !p.href).map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }: P): Metadata {
  const p = preocupacao(params.slug);
  if (!p || p.href) return {};
  return { title: p.titulo, description: p.descricao, alternates: { canonical: `/habilidades/${p.slug}` }, openGraph: { title: p.titulo, description: p.descricao, type: "article" } };
}

export default function Pagina({ params }: P) {
  const p = preocupacao(params.slug);
  if (!p || p.href) notFound();
  return <ArtigoGuia a={artigoDoGuia(p)} migalha={["/habilidades", "Atlas Habilidades"]} />;
}
