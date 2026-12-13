import PerguntasFrequentes from "@/components/PerguntasFrequentes";
import type { Metadata } from "next";
import Link from "next/link";
import { KITS, type Kit } from "@/lib/apostilas";
import Comprar from "@/components/Comprar";
import { jsonLd, url } from "@/lib/seo";

/** As cinco apostilas de férias, do catálogo (lib/apostilas.ts), em ordem de ano. */
const FERIAS = KITS.filter((k): k is Kit & { ferias: NonNullable<Kit["ferias"]> } => !!k.ferias)
  .sort((a, b) => Number(a.ferias.prepara) - Number(b.ferias.prepara));

const TITULO = "Apostilas de Férias do 2º ao 6º Ano – Revisão e Preparação em PDF";
const DESC = "Apostilas de férias de Português e Matemática para revisar o ano que terminou e preparar a criança para o próximo: do 1º ao 5º ano, 30 dias de 15 minutos, PDF para imprimir.";

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESC,
  alternates: { canonical: "/apostilas-de-ferias" },
  openGraph: { title: TITULO, description: DESC, images: FERIAS[0] ? [{ url: `/apostilas/${FERIAS[0].slug}/capa.webp`, alt: FERIAS[0].seo?.altCapa }] : undefined },
};

const precoNum = (p: string) => p.replace(/[^0-9,]/g, "").replace(",", ".");

export default function ApostilasDeFerias() {
  const precos = [...new Set(FERIAS.map((k) => k.preco))];
  const faq: [string, string][] = [
    ["Qual apostila de férias escolher?", "Escolha pelo ano que a criança vai começar. Quem terminou o 2º ano e vai para o 3º usa a Preparação para o 3º Ano, que revisa o 2º. Se ela teve muita dificuldade no ano que terminou, vale começar pela apostila do ano anterior."],
    ["O que tem em cada apostila?", "30 páginas, uma por dia, com Português e Matemática, um problema do dia a dia e um desafio de férias para fazer fora do papel, além de textos inéditos com perguntas de compreensão, gabarito completo, calendário de férias e certificado."],
    ["Quanto tempo por dia?", "Cerca de 15 minutos. As 30 páginas cabem em 6 semanas de férias, sem precisar fazer todos os dias."],
    ["Como recebo?", "É um PDF para imprimir em casa. Depois que o pagamento é confirmado, a plataforma envia o link para o seu e-mail."],
  ];
  return (
    <div className="wrap largo">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd([
        {
          "@context": "https://schema.org", "@type": "CollectionPage", name: TITULO, description: DESC, url: url("/apostilas-de-ferias"), inLanguage: "pt-BR",
          mainEntity: {
            "@type": "ItemList", numberOfItems: FERIAS.length,
            itemListElement: FERIAS.map((k, i) => ({
              "@type": "ListItem", position: i + 1, url: url(`/apostilas/${k.slug}`),
              item: {
                "@type": "Product", name: k.titulo, description: k.seo?.descricao || k.resumo, sku: k.slug, url: url(`/apostilas/${k.slug}`),
                image: url(`/apostilas/${k.slug}/capa.webp`), brand: { "@type": "Brand", name: "Atlas do Aprender" },
                ...(k.checkout ? { offers: { "@type": "Offer", price: precoNum(k.preco), priceCurrency: "BRL", availability: "https://schema.org/InStock", url: url(`/apostilas/${k.slug}`) } } : {}),
              },
            })),
          },
        },
        { "@context": "https://schema.org", "@type": "FAQPage", url: url("/apostilas-de-ferias"), mainEntity: faq.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: url("/") },
          { "@type": "ListItem", position: 2, name: "Apostilas", item: url("/apostilas") },
          { "@type": "ListItem", position: 3, name: "Apostilas de férias", item: url("/apostilas-de-ferias") },
        ] },
      ])} />
      <p className="meta"><Link href="/apostilas">Apostilas</Link> › Apostilas de férias</p>

      <section className="ini-hero af-hero">
        <div>
        <h1 className="hero-t">Apostilas de Férias: revisão do ano e preparação para o próximo</h1>
        <p className="lead">Uma apostila para cada passagem, do 1º para o 2º ano até o 5º para o 6º. Cada uma revisa os conteúdos de <b>Português e Matemática</b> do ano que terminou, em <b>30 dias de 15 minutos</b>, para a criança voltar às aulas com a base firme.</p>
        <ul className="fv-destaques">
          <li><b>Revisão + preparação:</b> o que o próximo ano vai usar, sem adiantar conteúdo</li>
          <li><b>Português e Matemática</b> em todas as páginas, com textos inéditos</li>
          <li><b>15 minutos por dia</b>, com calendário de férias e certificado no fim</li>
          <li><b>Gabarito completo</b> e PDF para imprimir em casa{precos.length === 1 ? <>, por <b>{precos[0]}</b> cada</> : null}</li>
        </ul>
        </div>
        <div className="af-capas" aria-hidden="true">
          {FERIAS.map((k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={k.slug} src={`/apostilas/${k.slug}/capa.webp`} alt="" width={566} height={800} />
          ))}
        </div>
      </section>

      <h2 className="ini-h">Escolha pelo ano que a criança vai começar</h2>
      <div className="vitrine">
        {FERIAS.map((k) => (
          <article className="produto" key={k.slug} style={{ ["--sc" as string]: "var(--por)" }}>
            <Link href={`/apostilas/${k.slug}`} className="produto-capa" aria-label={`Ver a ${k.titulo}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/apostilas/${k.slug}/capa.webp`} alt={k.seo?.altCapa || `Capa da ${k.titulo}`} width={566} height={800} loading="lazy" />
            </Link>
            <div className="produto-info">
              <div className="tags"><span className="tag por">Terminou o {k.ferias.revisa}º ano</span><span className="tag">{k.paginas} páginas</span></div>
              <h3><Link href={`/apostilas/${k.slug}`}>{k.titulo}</Link></h3>
              <p className="meta">Revisa: {[...k.ferias.por.slice(0, 3), ...k.ferias.mat.slice(0, 3)].join(" · ").toLowerCase()}…</p>
              <p className="fv-preco" style={{ fontSize: "1.4rem", margin: "4px 0" }}>{k.preco}</p>
              <div className="row">
                <Comprar slug={k.slug} titulo={k.titulo} checkout={k.checkout} preco={k.preco} />
                <Link className="btn small ghost" href={`/apostilas/${k.slug}`}>Ver páginas e conteúdos</Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="card fv-porque" style={{ marginTop: 24 }}>
        <h2 style={{ marginTop: 0 }}>Por que revisar nas férias?</h2>
        <p>Depois de semanas sem ler, escrever e fazer contas, muita criança volta às aulas precisando relembrar o básico, justamente quando o ano novo começa a cobrar conteúdos que dependem dele. Uma revisão curta e diária durante as férias ajuda a chegar ao próximo ano com a base firme.</p>
        <p style={{ marginBottom: 0 }}>Para saber o que revisar em cada passagem, veja no Guia dos Pais: <Link href="/duvidas/o-que-revisar-nas-ferias-antes-do-2-ano">antes do 2º ano</Link>, <Link href="/duvidas/o-que-revisar-nas-ferias-antes-do-3-ano">antes do 3º</Link>, <Link href="/duvidas/o-que-revisar-nas-ferias-antes-do-4-ano">antes do 4º</Link>, <Link href="/duvidas/o-que-revisar-nas-ferias-antes-do-5-ano">antes do 5º</Link> e <Link href="/duvidas/preparar-para-o-proximo-ano">como preparar para o próximo ano</Link>. Antes de comprar, o <Link href="/diagnostico">diagnóstico gratuito</Link> mostra em que ponto a criança está.</p>
      </section>

      <section className="card">
        <h2 style={{ marginTop: 0 }}>Perguntas frequentes</h2>
        <PerguntasFrequentes perguntas={faq} />
      </section>
    </div>
  );
}
