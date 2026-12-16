import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Editor from "@/components/geradores/Editor";
import { Recurso, VisitaGerador } from "@/components/geradores/Medicao";
import s from "@/components/geradores/geradores.module.css";
import { arteGerador, BNCC_GERADORES, caminhoGerador, geradores, perguntas } from "@/lib/geradores/catalogo";
import { CENTRAL_GERADORES } from "@/lib/geradores/nucleo";
import { jsonLd, url } from "@/lib/seo";

type Props = { params: { slug: string } };
export const dynamicParams = false;
export function generateStaticParams() { return geradores.map(({ slug }) => ({ slug })); }
function selecionar(slug: string) { return geradores.find((g) => g.slug === slug) ?? notFound(); }

export function generateMetadata({ params }: Props): Metadata {
  const g = selecionar(params.slug);
  const href = caminhoGerador(g.slug);
  return { title: g.titulo, description: g.descricao, alternates: { canonical: href },
    openGraph: { type: "website", url: url(href), title: g.titulo, description: g.descricao, images: [arteGerador(g.id)] },
    twitter: { card: "summary_large_image", title: g.titulo, description: g.descricao, images: [arteGerador(g.id)] } };
}
export default function PaginaGerador({ params }: Props) {
  const g = selecionar(params.slug);
  const href = caminhoGerador(g.slug);
  const faq = perguntas(g);
  return <div className={s.central}>
    <VisitaGerador id={g.id} />
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
      "@context": "https://schema.org", "@graph": [
        { "@type": "WebApplication", name: g.titulo, description: g.descricao, url: url(href), applicationCategory: "EducationalApplication", operatingSystem: "Web", inLanguage: "pt-BR", isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "BRL" } },
        { "@type": "BreadcrumbList", itemListElement: [["Início", "/"], ["Geradores", CENTRAL_GERADORES], [g.nome, href]].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: url(p) })) },
        { "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
      ],
    })} />
    <nav className={s.breadcrumb} aria-label="Caminho da página"><Link href="/">Início</Link><span aria-hidden="true">/</span><Link href={CENTRAL_GERADORES}>Geradores</Link><span aria-hidden="true">/</span><span aria-current="page">{g.nome}</span></nav>
    <header className={s.cabecalho} style={{ backgroundColor: g.fundo, color: g.cor }}>
      <div><p className={s.publico}>{g.categoria} <span aria-hidden="true">·</span> {g.publico}</p><h1>{g.titulo}</h1><p>{g.descricao}</p></div>
      <div className={s.capa}><Image src={arteGerador(g.id)} fill alt="" priority unoptimized sizes="(max-width: 800px) 100vw, 35vw" /></div>
    </header>
    <Editor id={g.id} />
    <section className={s.editorial} aria-label="Orientações e referências">
      <div><h2>Como usar com as crianças</h2><p>{g.objetivo}</p><p>{g.aplicacao}</p><h3>Experimente este exemplo</h3><p>{g.exemplo}</p><Link href={"/duvidas/" + g.artigo}>Ler o artigo no Guia dos Pais ↗</Link></div>
      <div><h2>Habilidades relacionadas</h2><ul>{g.habilidades.map(([codigo, descricao]) => <li key={codigo}><strong>{codigo}</strong> {descricao}</li>)}</ul><a href={BNCC_GERADORES}>Consultar a BNCC ↗</a></div>
      <div><h2>Explore no Atlas</h2><ul>{g.links.map(([tipo, href, titulo]) => <li key={href}><Recurso id={g.id} tipo={tipo} href={href}>{titulo} ↗</Recurso></li>)}</ul><Link href="/laboratorios">Central de Laboratórios</Link></div>
      <div><h2>Perguntas frequentes</h2>{faq.map(([p, r]) => <details key={p}><summary>{p}</summary><p>{r}</p></details>)}</div>
    </section>
    <nav aria-label="Outros geradores" className={s.outros}><Link href={CENTRAL_GERADORES}>Todos os geradores</Link>{geradores.filter(({ id }) => id !== g.id).map((outro) => <Link key={outro.id} href={caminhoGerador(outro.slug)}>{outro.nome}</Link>)}</nav>
  </div>;
}
