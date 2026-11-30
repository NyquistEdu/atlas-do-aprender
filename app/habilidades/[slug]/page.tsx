import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GradeMateriais, type Cartao } from "@/components/Linhas";
import { cartaoDe } from "@/lib/linhas";
import { PREOCUPACOES, preocupacao } from "@/lib/preocupacoes";
import { jsonLd, url } from "@/lib/seo";

type P = { params: { slug: string } };
export function generateStaticParams() { return PREOCUPACOES.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }: P): Metadata {
  const p = preocupacao(params.slug);
  if (!p) return {};
  return { title: p.titulo, description: p.descricao, alternates: { canonical: `/habilidades/${p.slug}` } };
}

const TESTE: Record<string, [string, string]> = {
  fluencia: ["/fluencia", "Fazer o teste de fluência leitora"],
  consciencia: ["/consciencia-fonologica", "Fazer o teste de consciência fonológica"],
  olhar: ["/olhar-atento", "Abrir o Olhar Atento"],
};

export default function Pagina({ params }: P) {
  const p = preocupacao(params.slug);
  if (!p) notFound();
  const itens = p.material.map(cartaoDe).filter((c): c is Cartao => !!c);
  const gratis = itens.filter((c) => !c.preco || /gr[aá]tis/i.test(c.preco));
  const pagos = itens.filter((c) => c.preco && !/gr[aá]tis/i.test(c.preco));
  const [href, botao] = TESTE[p.teste.qual];
  const outras = PREOCUPACOES.filter((x) => x.slug !== p.slug);
  return (
    <div className="wrap" style={{ maxWidth: 920, ["--lc" as string]: "var(--sup)" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd([
        { "@context": "https://schema.org", "@type": "FAQPage", url: url(`/habilidades/${p.slug}`), mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: url("/") },
          { "@type": "ListItem", position: 2, name: "Atlas Habilidades", item: url("/habilidades") },
          { "@type": "ListItem", position: 3, name: p.frase, item: url(`/habilidades/${p.slug}`) },
        ] },
      ])} />
      <section className="linha-hero">
        <p className="eyebrow-i" style={{ margin: 0 }}><Link href="/habilidades">🌱 Atlas Habilidades</Link> · fortalecer e desenvolver</p>
        <h1 className="hero-t" style={{ margin: 0 }}><span aria-hidden="true">{p.emoji} </span>{p.frase}</h1>
        <p className="lead" style={{ margin: 0 }}>{p.intro}</p>
      </section>

      <h2 className="ini-h"><span className="ini-kick">entender</span><span className="marca">O que costuma estar por trás</span></h2>
      <div className="sup-causas">
        {p.porTras.map(([t, d]) => <article key={t} className="card"><h3 style={{ marginTop: 0 }}>{t}</h3><p style={{ margin: 0 }}>{d}</p></article>)}
      </div>

      <section className="card sup-teste">
        <p className="eyebrow-i" style={{ margin: 0 }}>Grátis · 10 minutos</p>
        <h2 style={{ margin: 0 }}>Descubra onde está a dificuldade</h2>
        <p style={{ margin: 0 }}>{p.teste.texto}</p>
        <div className="row"><Link className="btn" href={href} data-rec={`guia-teste ${p.slug}`}>{botao} →</Link></div>
      </section>

      <h2 className="ini-h"><span className="ini-kick">15 minutos por dia</span><span className="marca">O que fazer em casa</span></h2>
      <ol className="sup-casa">{p.emCasa.map((x) => <li key={x}>{x}</li>)}</ol>

      <h2 className="ini-h"><span className="ini-kick">pronto para usar</span><span className="marca">Material para treinar</span></h2>
      {gratis.length > 0 && <GradeMateriais itens={gratis} rec={`guia ${p.slug}`} />}
      {pagos.length > 0 && (<>
        <p className="meta" style={{ margin: "14px 0 8px" }}>Para ir mais rápido, com o caminho pronto:</p>
        <GradeMateriais itens={pagos} rec={`guia ${p.slug}`} />
      </>)}

      <section className="card" style={{ marginTop: 20 }}>
        <h3 style={{ marginTop: 0 }}>Quando procurar ajuda</h3>
        <p style={{ margin: 0 }}>{p.ajuda} Os testes e materiais do Atlas são educativos: mostram onde treinar em casa e não substituem uma avaliação profissional.</p>
      </section>

      <h3 className="ini-h">Perguntas frequentes</h3>
      <section className="card"><dl>{p.faq.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl></section>

      <h3 className="ini-h">Outras preocupações</h3>
      <div className="sup-outras">{outras.map((o) => <Link key={o.slug} href={`/habilidades/${o.slug}`}><span aria-hidden="true">{o.emoji}</span> {o.frase}</Link>)}</div>
    </div>
  );
}
