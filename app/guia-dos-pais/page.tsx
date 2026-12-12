import type { Metadata } from "next";
import Link from "next/link";
import { ARTIGOS } from "@/lib/guia";
import { AUTORA, AUTORA_DESC, TEMAS_GUIA } from "@/lib/guia/tipos";
import { jsonLd, url } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Guia dos Pais: dúvidas sobre alfabetização, leitura, matemática e estudo em casa",
  description: "Respostas de uma professora às dúvidas mais comuns das famílias: alfabetização, fluência leitora, troca de letras, o que a criança aprende em cada ano, rotina de estudos e férias. Com testes gratuitos, atividades para fazer em casa e referências.",
  alternates: { canonical: "/guia-dos-pais" },
};

const ATALHOS: [string, string, string][] = [
  ["/consciencia-fonologica", "🗣️", "Teste de consciência fonológica"],
  ["/fluencia", "📖", "Teste de fluência leitora"],
  ["/diagnostico", "🧭", "Diagnóstico gratuito"],
  ["/mao-na-massa", "🛠️", "Experimentos e mão na massa"],
  ["/trilhas/portugues/1-ano", "🗺️", "Trilhas por ano e matéria"],
  ["/jogos", "🎲", "Jogos para aprender"],
  ["/olimpiadas", "🏅", "Olimpíadas para crianças"],
  ["/duvidas", "✉️", "Mande a sua dúvida"],
];

export default function GuiaDosPais() {
  const temas = TEMAS_GUIA.map((t) => ({ ...t, itens: ARTIGOS.filter((a) => a.tema === t.id) })).filter((t) => t.itens.length);
  return (
    <div className="wrap" style={{ maxWidth: 1000, ["--lc" as string]: "var(--sup)" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        "@context": "https://schema.org", "@type": "CollectionPage", name: "Guia dos Pais", url: url("/guia-dos-pais"), inLanguage: "pt-BR",
        author: { "@type": "Person", "@id": url("/sobre-a-autora") + "#autora", name: AUTORA, url: url("/sobre-a-autora") },
        hasPart: ARTIGOS.map((a) => ({ "@type": "Article", headline: a.pergunta, url: url(a.caminho), dateModified: a.atualizado, ...(a.publicado ? { datePublished: a.publicado } : {}), author: { "@id": url("/sobre-a-autora") + "#autora" } })),
      })} />
      <section className="linha-hero">
        <p className="eyebrow-i" style={{ margin: 0 }}>Guia dos Pais</p>
        <h1 className="hero-t" style={{ margin: 0 }}>As dúvidas das famílias, respondidas por uma professora</h1>
        <p className="lead" style={{ margin: 0 }}>Cada artigo começa com uma resposta curta e depois explica o porquê, dá exemplos, sugere o que fazer em casa e indica um teste gratuito para ver onde a criança está. Escritos por {AUTORA}, {AUTORA_DESC}.</p>
      </section>

      <nav className="sup-outras" aria-label="Temas" style={{ margin: "16px 0 8px" }}>
        {temas.map((t) => <a key={t.id} href={`#${t.id}`}><span aria-hidden="true">{t.emoji}</span> {t.nome}</a>)}
      </nav>

      {temas.map((t) => (
        <section key={t.id} id={t.id} className="ag-sec" style={{ scrollMarginTop: 12 }}>
          <h2 className="ini-h"><span className="ini-kick">{t.desc}</span><span className="marca"><span aria-hidden="true">{t.emoji}</span> {t.nome}</span></h2>
          <div className="list">
            {t.itens.map((a) => (
              <Link key={a.caminho} href={a.caminho} className="card duv" data-rec="guia-dos-pais">
                <b>{a.pergunta}</b><span>{a.resposta.length > 170 ? a.resposta.slice(0, a.resposta.lastIndexOf(" ", 170)) + "…" : a.resposta}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <h2 className="ini-h"><span className="ini-kick">grátis</span><span className="marca">Também no Atlas</span></h2>
      <div className="sup-outras">{ATALHOS.map(([h, e, t]) => <Link key={h} href={h} data-rec="guia-dos-pais"><span aria-hidden="true">{e}</span> {t}</Link>)}</div>
    </div>
  );
}
