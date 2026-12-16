import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Central from "@/components/laboratorios/Central";
import Icone from "@/components/laboratorios/Icone";
import { VisitaLab } from "@/components/laboratorios/Experiencia";
import s from "@/components/laboratorios/laboratorios.module.css";
import { CENTRAL, DESCRICAO_CENTRAL, LABORATORIOS, NOTA_MEDICAO, TITULO_CENTRAL } from "@/lib/laboratorios/catalogo";
import { jsonLd, url } from "@/lib/seo";

export const metadata: Metadata = {
  title: TITULO_CENTRAL,
  description: DESCRICAO_CENTRAL,
  alternates: { canonical: CENTRAL },
  openGraph: { title: TITULO_CENTRAL, description: DESCRICAO_CENTRAL, type: "website", url: url(CENTRAL), images: ["/laboratorios/central.webp"] },
  twitter: { card: "summary_large_image", title: TITULO_CENTRAL, description: DESCRICAO_CENTRAL, images: ["/laboratorios/central.webp"] },
};

export default function PaginaCentral() {
  return <div className={s.shell}>
    <VisitaLab slug="central" />
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
      "@context": "https://schema.org", "@type": "CollectionPage", name: TITULO_CENTRAL, description: DESCRICAO_CENTRAL,
      url: url(CENTRAL), inLanguage: "pt-BR",
      mainEntity: { "@type": "ItemList", itemListElement: LABORATORIOS.map((lab, i) => ({
        "@type": "ListItem", position: i + 1, name: lab.nome, url: url(lab.href),
      })) },
    })} />
    <nav className={s.breadcrumb} aria-label="Caminho da página"><Link href="/">Início</Link><span aria-hidden="true">/</span><span aria-current="page">Laboratórios</span></nav>
    <section className={s.hero} aria-labelledby="titulo-laboratorios">
      <div className={s.heroCopy}>
        <p className={s.heroLabel}><Icone nome="ciencias" /> Central de Laboratórios</p>
        <h1 id="titulo-laboratorios">Laboratórios Virtuais e <em>Simuladores Educativos</em> Gratuitos</h1>
        <p>{DESCRICAO_CENTRAL}</p>
        <a className={s.heroAction} href="#areas">Explorar laboratórios <Icone nome="seta" /></a>
      </div>
      <div className={s.heroArt}>
        <Image src="/laboratorios/central.webp" alt="Duas crianças e um pequeno robô exploram relógios, frutas e frações numa oficina" fill priority unoptimized sizes="(max-width: 800px) 94vw, 50vw" />
      </div>
    </section>
    <Central labs={LABORATORIOS} />
    <section className={s.trailBanner}>
      <div><h2>Continue pela trilha</h2><p>Encontre as Fases Vivas, os desafios e os materiais de cada ano escolar.</p></div>
      <div className={s.actions}><Link className={s.secondary} href="/vivas">Ver Fases Vivas</Link><Link className={s.secondary} href="/trilhas">Ver trilhas</Link><Link className={s.secondary} href="/geradores">Gerar atividades para imprimir</Link></div>
    </section>
    <details className={s.integrated}><summary>Contagem anônima de uso dos laboratórios</summary><p>{NOTA_MEDICAO}</p></details>
  </div>;
}
