import PerguntasFrequentes from "@/components/PerguntasFrequentes";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { GradeMateriais, type Cartao } from "@/components/Linhas";
import { cartaoDe } from "@/lib/linhas";
import { APOSTILAS, KITS } from "@/lib/apostilas";
import { AUTORA, AUTORA_DESC, AUTORA_FOTO, AUTORA_URL, autoraJsonLd, TEMAS_GUIA, dataBR, type Artigo, type Secao } from "@/lib/guia/tipos";
import { tituloDe } from "@/lib/guia";
import { jsonLd, url } from "@/lib/seo";
import styles from "./artigo-guia.module.css";

/** Material pago indicado dentro de um cartão (capa, nome, preço e link), lido do catálogo. */
function ProdutoDoCartao({ slug }: { slug: string }) {
  const it = KITS.find((k) => k.slug === slug && k.checkout) || APOSTILAS.find((x) => x.slug === slug && x.checkout && !x.arquivo);
  if (!it) return null;
  const nome = it.titulo.split(" · ")[0];
  return (
    <Link className="ag-prod" href={`/apostilas/${it.slug}`} data-rec={`guia ${slug}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/apostilas/${it.slug}/capa.webp`} alt="" width={56} height={79} loading="lazy" />
      <span><small>Material indicado</small><b>{nome}</b><em>{it.preco} · Ver o material →</em></span>
    </Link>
  );
}

/** Destaque da apostila correspondente ao artigo (ex.: apostila de férias do ano), lido do catálogo. */
function Destaque({ slug, artigo }: { slug: string; artigo: string }) {
  if (slug === "/apostilas-de-ferias") {
    const fs = KITS.filter((x) => x.ferias && x.checkout);
    return (
      <section className="card ag-destaque ag-destaque-col">
        <div className="ag-destaque-capas">{fs.map((x) => (
          <Link key={x.slug} href={`/apostilas/${x.slug}`} data-rec={`guia-destaque ${artigo}`} aria-label={x.titulo}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/apostilas/${x.slug}/capa.webp`} alt={x.seo?.altCapa || x.titulo} width={566} height={800} loading="lazy" />
          </Link>
        ))}</div>
        <div>
          <p className="eyebrow-i" style={{ margin: 0 }}>Para revisar com um caminho pronto</p>
          <h2 style={{ margin: "2px 0 6px" }}>Apostilas de Férias, do 2º ao 6º ano</h2>
          <p style={{ margin: "0 0 10px" }}>Uma para cada passagem: revisão de Português e Matemática do ano que terminou, 30 dias de 15 minutos, com gabarito{fs[0] ? `, por ${fs[0].preco} cada` : ""}.</p>
          <div className="row"><Link className="btn" href="/apostilas-de-ferias" data-rec={`guia-destaque ${artigo}`}>Ver as apostilas de férias</Link></div>
          <p className="meta" style={{ margin: "8px 0 0" }}>Opcional: o teste e os materiais gratuitos deste artigo funcionam sem a apostila.</p>
        </div>
      </section>
    );
  }
  const k = KITS.find((x) => x.slug === slug && x.checkout);
  if (!k) return null;
  const itens = k.ferias ? [...k.ferias.por.slice(0, 3), ...k.ferias.mat.slice(0, 3)] : k.dentro.slice(0, 5);
  return (
    <section className="card ag-destaque" style={{ ["--sc" as string]: "var(--por)" }}>
      <Link href={`/apostilas/${k.slug}`} className="ag-destaque-capa" data-rec={`guia-destaque ${artigo}`} aria-label={`Ver a ${k.titulo}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/apostilas/${k.slug}/capa.webp`} alt={k.seo?.altCapa || `Capa da ${k.titulo}`} width={566} height={800} loading="lazy" />
      </Link>
      <div>
        <p className="eyebrow-i" style={{ margin: 0 }}>{k.ferias ? "Para revisar com um caminho pronto" : "Material indicado"}</p>
        <h2 style={{ margin: "2px 0 6px" }}>{k.titulo}</h2>
        <p style={{ margin: "0 0 8px" }}>{k.subtitulo}{k.ferias ? ": 30 dias de Português e Matemática, 15 minutos por dia, com gabarito." : "."}</p>
        <ul className="ag-destaque-lista">{itens.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="row" style={{ alignItems: "center" }}>
          <Link className="btn" href={`/apostilas/${k.slug}`} data-rec={`guia-destaque ${artigo}`}>Ver a apostila · {k.preco}</Link>
          {k.ferias && <Link className="btn small ghost" href="/apostilas-de-ferias">Todas as apostilas de férias</Link>}
        </div>
        <p className="meta" style={{ margin: "8px 0 0" }}>Opcional: o teste e os materiais gratuitos deste artigo funcionam sem a apostila.</p>
      </div>
    </section>
  );
}

function Bloco({ s, children }: { s: Secao; children?: ReactNode }) {
  return (
    <section className="ag-sec">
      <h2 className="ini-h">{s.kick && <span className="ini-kick">{s.kick}</span>}<span className="marca">{s.h}</span></h2>
      {s.p?.map((t) => <p key={t.slice(0, 32)}>{t}</p>)}
      {s.lista && <ul>{s.lista.map((t) => <li key={t}>{t}</li>)}</ul>}
      {s.numerada && <ol className="sup-casa">{s.numerada.map((t) => <li key={t}>{t}</li>)}</ol>}
      {s.cards && <div className="sup-causas">{s.cards.map(([t, d, prod]) => <article key={t} className="card"><h3 style={{ marginTop: 0 }}>{t}</h3><p style={{ margin: 0 }}>{d}</p>{prod && <ProdutoDoCartao slug={prod} />}</article>)}</div>}
      {children}
    </section>
  );
}

/**
 * Página de artigo do Guia dos Pais. A ordem é sempre a mesma: resposta curta, explicação,
 * exemplos, teste, atividades em casa, materiais (ferramentas, gratuitos, pagos), quando procurar
 * ajuda, perguntas frequentes, referências, autoria e conteúdos relacionados.
 * Os pontos de extensão permitem blocos próprios da página, como temas do ano e exemplos visuais.
 */
export default function ArtigoGuia({ a, depoisDaExplicacao, depoisDosExemplos, antesDoFaq, migalha }: {
  a: Artigo;
  depoisDaExplicacao?: ReactNode;
  depoisDosExemplos?: ReactNode;
  antesDoFaq?: ReactNode;
  migalha?: [string, string];
}) {
  const tema = TEMAS_GUIA.find((t) => t.id === a.tema)!;
  const itens = (a.recomendados || []).map(cartaoDe).filter((c): c is Cartao => !!c).filter((c) => c.href !== a.teste?.href && c.href !== (a.destaque ? `/apostilas/${a.destaque}` : ""));
  const ehFerramenta = (c: Cartao) => c.etiqueta === "Teste grátis" || c.etiqueta === "Jogo interativo";
  const pago = (c: Cartao) => !!c.preco && !/gr[aá]tis/i.test(c.preco);
  const ferramentas = itens.filter(ehFerramenta);
  const gratis = itens.filter((c) => !ehFerramenta(c) && !pago(c));
  const pagos = itens.filter((c) => !ehFerramenta(c) && pago(c));
  const rel = (a.relacionados || []).map((h) => [h, tituloDe(h)] as const).filter(([, t]) => t);
  const autoria = a.autoria || AUTORA;
  const [migHref, migNome] = migalha || ["/guia-dos-pais", "Guia dos Pais"];
  const rec = `guia ${a.slug}`;
  return (
    <article className="wrap artigo-guia" style={{ maxWidth: 920, ["--lc" as string]: "var(--sup)" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd([
        {
          "@context": "https://schema.org", "@type": "Article", headline: a.titulo || a.pergunta, description: a.descricao, inLanguage: "pt-BR",
          author: autoria === AUTORA ? autoraJsonLd() : { "@type": "Person", name: autoria }, dateModified: a.atualizado, ...(a.publicado ? { datePublished: a.publicado } : {}),
          publisher: { "@type": "Organization", "@id": url("/") + "/#org", name: "Atlas do Aprender", url: url("/"), logo: { "@type": "ImageObject", url: url("/logo.png") } },
          mainEntityOfPage: url(a.caminho), image: url(a.ilustracao?.src ?? "/og-v2.png"),
          ...(a.referencias?.length ? { citation: a.referencias.map((r) => ({ "@type": "CreativeWork", name: r.titulo, author: r.autor, ...(/^\d{4}$/.test(r.ano) ? { datePublished: r.ano } : {}), url: r.url })) } : {}),
        },
        ...(a.faq?.length ? [{ "@context": "https://schema.org", "@type": "FAQPage", url: url(a.caminho), mainEntity: a.faq.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) }] : []),
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: url("/") },
          { "@type": "ListItem", position: 2, name: migNome, item: url(migHref) },
          { "@type": "ListItem", position: 3, name: a.pergunta, item: url(a.caminho) },
        ] },
      ])} />

      <header className="linha-hero">
        <p className="eyebrow-i" style={{ margin: 0 }}><Link href={migHref}>{migNome}</Link> · <Link href={`/guia-dos-pais#${tema.id}`}>{tema.nome}</Link></p>
        <h1 className="hero-t" style={{ margin: 0 }}>{a.emoji && <span aria-hidden="true">{a.emoji} </span>}{a.pergunta}</h1>
        <p className="meta ag-autor" style={{ margin: 0 }}>Por {autoria === AUTORA ? <Link href={AUTORA_URL} rel="author"><b>{autoria}</b></Link> : <b>{autoria}</b>}, {AUTORA_DESC} · Atualizado em <time dateTime={a.atualizado}>{dataBR(a.atualizado)}</time></p>
      </header>

      <section className="card ag-resposta">
        <p className="eyebrow-i" style={{ margin: 0 }}>Resposta curta</p>
        <p style={{ margin: 0 }}>{a.resposta}</p>
      </section>

      {a.ilustracao && (
        <figure className={styles.ilustracao}>
          <Image {...a.ilustracao} sizes="(max-width: 920px) 100vw, 888px" priority />
        </figure>
      )}

      {a.explicacao.map((s) => <Bloco key={s.h} s={s} />)}
      {depoisDaExplicacao}
      {a.exemplos && <Bloco s={{ kick: "na prática", ...a.exemplos }}>{depoisDosExemplos}</Bloco>}
      {a.destaque && <Destaque slug={a.destaque} artigo={a.slug} />}

      {a.teste && (
        <section className="card sup-teste">
          <p className="eyebrow-i" style={{ margin: 0 }}>Grátis · {a.teste.href === "/diagnostico" ? "5 minutos" : a.teste.href === "/olhar-atento" ? "fichas de observação" : "10 minutos"}</p>
          <h2 style={{ margin: 0 }}>Descubra onde a criança está</h2>
          <p style={{ margin: 0 }}>{a.teste.texto}</p>
          <div className="row"><Link className="btn" href={a.teste.href} data-rec={`guia-teste ${a.slug}`}>{a.teste.botao} →</Link></div>
        </section>
      )}

      {a.emCasa && a.emCasa.length > 0 && <Bloco s={{ kick: "15 minutos por dia", h: "O que fazer em casa", numerada: a.emCasa }} />}

      {itens.length > 0 && (
        <section className="ag-sec">
          <h2 className="ini-h"><span className="ini-kick">no Atlas</span><span className="marca">Para continuar</span></h2>
          {ferramentas.length > 0 && <><h3 className="ag-sub">Testes e jogos gratuitos</h3><GradeMateriais itens={ferramentas} rec={rec} /></>}
          {gratis.length > 0 && <><h3 className="ag-sub">Materiais gratuitos</h3><GradeMateriais itens={gratis} rec={rec} /></>}
          {pagos.length > 0 && <><h3 className="ag-sub">Kits e apostilas completas</h3><p className="meta" style={{ margin: "0 0 8px" }}>Para quem quer o caminho pronto. Tudo o que está neste artigo funciona sem eles.</p><GradeMateriais itens={pagos} rec={rec} /></>}
        </section>
      )}

      {a.ajuda && (
        <section className="card" style={{ marginTop: 20 }}>
          <h3 style={{ marginTop: 0 }}>Quando procurar ajuda</h3>
          <p style={{ margin: 0 }}>{a.ajuda} Os testes e materiais do Atlas são educativos: mostram onde treinar em casa e não substituem uma avaliação profissional.</p>
        </section>
      )}

      {antesDoFaq}

      {a.faq && a.faq.length > 0 && (<>
        <h2 className="ini-h">Perguntas frequentes</h2>
        <section className="card"><PerguntasFrequentes perguntas={a.faq} /></section>
      </>)}

      {a.referencias && a.referencias.length > 0 && (
        <section className="ag-sec ag-refs">
          <h2 className="ini-h">Referências</h2>
          <ol>{a.referencias.map((r) => <li key={r.url}>{r.autor} ({r.ano}). <i>{r.titulo}</i>.{r.fonte && <> {r.fonte}.</>} <a href={r.url} target="_blank" rel="noopener noreferrer">{r.url.replace(/^https?:\/\//, "").slice(0, 60)}</a></li>)}</ol>
        </section>
      )}

      {autoria === AUTORA && (
        <aside className="ag-quem" aria-label="Quem escreveu">
          <Image className="ag-quem-foto" src={AUTORA_FOTO} alt={`Foto de ${AUTORA}`} width={56} height={56} />
          <div>
            <p className="ag-quem-kick">Quem escreveu</p>
            <p style={{ margin: 0 }}><Link href={AUTORA_URL} rel="author"><b>{AUTORA}</b></Link> é professora do Instituto Federal de Sergipe (IFS), Campus Lagarto, doutora em Engenharia Elétrica pela UFCG, pesquisadora da área de educação há 15 anos, fundadora do Instituto Irradiar (ONG de educação para crianças em situação de vulnerabilidade social) e mãe de três. Criou o Atlas do Aprender ao organizar a formação dos próprios filhos. Os artigos seguem a BNCC e se apoiam nas pesquisas citadas nas referências.</p>
            <p className="meta" style={{ margin: "6px 0 0" }}><Link href={AUTORA_URL}>Conheça a autora e como os artigos são feitos →</Link></p>
          </div>
        </aside>
      )}

      {rel.length > 0 && (<>
        <h2 className="ini-h">Leia também</h2>
        <div className="sup-outras">{rel.map(([h, t]) => <Link key={h} href={h} data-rec={rec}>{t}</Link>)}</div>
      </>)}
      <p className="meta" style={{ marginTop: 24 }}><Link href="/guia-dos-pais">← Todas as dúvidas no Guia dos Pais</Link></p>
    </article>
  );
}
