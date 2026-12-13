import PerguntasFrequentes from "@/components/PerguntasFrequentes";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { APOSTILAS, GRATUITOS, KITS, anoNome, treinoDaApostila, treinoIncluso, TREINOS_DO_KIT, kitDoTreino, type Gratuito, type Kit } from "@/lib/apostilas";
import { MATERIAS, SLUG, anoSlug } from "@/lib/data";
import { CONTATO } from "@/lib/contato";
import Comprar from "@/components/Comprar";
import LeitorVenda from "./LeitorVenda";
import Programa from "@/components/Programa";
import PaginaFerias from "@/components/PaginaFerias";
import { GuiaFamilia, ProximoPasso, Sequencia } from "@/components/Sequencia";
import BaixarComLogin from "@/components/BaixarComLogin";
import { RecomendarFracoes } from "@/components/fracoes/RecursosFracoes";
import { APOSTILA_FRACOES, PDF_FRACOES } from "@/lib/fracoes";
import { url, jsonLd } from "@/lib/seo";
import { emBreve } from "@/lib/emBreve";

type P = { params: { slug: string } };

export function generateStaticParams() {
  return [...APOSTILAS, ...GRATUITOS, ...TREINOS_DO_KIT, ...KITS].map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: P): Metadata {
  const k = KITS.find((x) => x.slug === params.slug);
  if (k?.seo) return { title: { absolute: k.seo.titulo }, description: k.seo.descricao, alternates: { canonical: `/apostilas/${k.slug}` }, openGraph: { title: k.seo.titulo, description: k.seo.descricao, images: [{ url: `/apostilas/${k.slug}/capa.webp`, alt: k.seo.altCapa }] } };
  if (k) return { title: k.titulo.toLowerCase().includes(k.selo.toLowerCase()) ? `${k.titulo} · kit para imprimir` : `${k.titulo} · kit de ${k.selo} para imprimir`, description: `${k.subtitulo}. ${k.publico}, ${k.paginas} páginas para imprimir em casa.`, alternates: { canonical: `/apostilas/${k.slug}` }, openGraph: { images: [`/apostilas/${k.slug}/capa.webp`] } };
  const tk = TREINOS_DO_KIT.find((x) => x.slug === params.slug);
  if (tk?.seo) return { title: { absolute: tk.seo.titulo }, description: tk.seo.descricao, alternates: { canonical: `/apostilas/${tk.slug}` }, openGraph: { title: tk.seo.titulo, description: tk.seo.descricao, images: [{ url: `/apostilas/${tk.slug}/capa.webp`, alt: `Capa do ${tk.titulo}` }] } };
  if (tk) return { title: `${tk.titulo} · vem no kit da apostila`, description: `${tk.subtitulo}. ${tk.paginas} páginas, junto com a apostila ${kitDoTreino(tk)?.titulo}.`, alternates: { canonical: `/apostilas/${tk.slug}` }, openGraph: { images: [`/apostilas/${tk.slug}/capa.webp`] } };
  const g = GRATUITOS.find((x) => x.slug === params.slug);
  if (g?.seo) return { title: { absolute: g.seo.titulo }, description: g.seo.descricao, alternates: { canonical: `/apostilas/${g.slug}` }, openGraph: { title: g.seo.titulo, description: g.seo.descricao, images: [{ url: `/apostilas/${g.slug}/capa.webp`, alt: `Capa do ${g.titulo}` }] } };
  if (g) return { title: `${g.titulo} · PDF gratuito`, description: `${g.subtitulo}. ${g.paginas} páginas, gratuito.`, alternates: { canonical: `/apostilas/${g.slug}` }, openGraph: { images: [`/apostilas/${g.slug}/capa.webp`] } };
  const a = APOSTILAS.find((x) => x.slug === params.slug);
  if (!a) return {};
  if (a.seo) return { title: { absolute: a.seo.titulo }, description: a.seo.descricao, alternates: { canonical: `/apostilas/${a.slug}` }, openGraph: { title: a.seo.titulo, description: a.seo.descricao, images: [{ url: `/apostilas/${a.slug}/capa.webp`, alt: `Capa da apostila ${a.titulo}` }] } };
  return {
    title: `${a.titulo} · apostila para imprimir`,
    description: `${a.subtitulo}. ${MATERIAS[a.materia]}, ${anoNome(a.ano)}. ${a.paginas} páginas com explicação, exercícios, jogos e gabarito.`,
    alternates: { canonical: `/apostilas/${a.slug}` },
    openGraph: { images: [`/apostilas/${a.slug}/capa.webp`] },
  };
}

function PaginaGratuito({ g }: { g: Gratuito }) {
  const cadernoFracoes = "/apostilas/" + g.slug === PDF_FRACOES;
  const kit = kitDoTreino(g);
  const baixar = kit
    ? <Link className="btn" href={`/apostilas/${kit.slug}`}>Vem no kit · {kit.preco}</Link>
    : <BaixarComLogin href={g.arquivo} nome={g.nomeArquivo} titulo={g.titulo} exigirConta={cadernoFracoes} />;
  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        "@context": "https://schema.org", "@type": "Book", name: g.titulo, description: g.resumo, author: { "@type": "Person", name: "Stephanie Kamarry" },
        image: url(`/apostilas/${g.slug}/capa.webp`), numberOfPages: g.paginas, inLanguage: "pt-BR", isAccessibleForFree: !kit, bookFormat: "https://schema.org/EBook",
      })} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Apostilas", item: url("/apostilas") },
          { "@type": "ListItem", position: 2, name: g.titulo, item: url(`/apostilas/${g.slug}`) },
        ],
      })} />
      <p className="meta"><Link href="/apostilas">Apostilas</Link> › {g.titulo}</p>
      <div className="produto-topo" style={{ ["--sc" as string]: "var(--cie)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="produto-capa-g" src={`/apostilas/${g.slug}/capa.webp`} alt={`Capa do ${g.titulo}`} width={566} height={800} />
        <div className="produto-txt">
          <div className="tags">{kit ? <span className="tag">Incluído no kit</span> : emBreve(g.arquivo) ? <span className="tag">Em breve</span> : <span className="tag cie">Gratuito</span>}<span className="tag">{g.publico ?? "Todas as séries"}</span><span className="tag">{g.paginas} páginas</span></div>
          <h1 className="hero-t">{g.titulo}</h1>
          <p className="lead">{g.subtitulo}</p>
          <p>{g.resumo}</p>
          <div className="row">{baixar}</div>
          <p className="note">{kit ? <>Este treino vem junto com a apostila <Link href={`/apostilas/${kit.slug}`}>{kit.titulo}</Link>: são dois PDFs na mesma compra de {kit.preco}, em tamanho A4, para imprimir em casa.</> : "PDF em tamanho A4, para imprimir ou ler no celular. Pode compartilhar com outras famílias, sem alterar e sem vender."}</p>
        </div>
      </div>
      <section className="card">
        <h3>O que tem dentro</h3>
        <ul className="dentro">{g.dentro.map((d) => <li key={d}>{d}</li>)}</ul>
        {g.apostila && (() => {
          const ap = APOSTILAS.find((a) => a.slug === g.apostila);
          return ap ? <p className="meta">Complementa a apostila <Link href={`/apostilas/${ap.slug}`}>{ap.titulo}</Link>, que explica o conteúdo passo a passo. Lá estão a explicação, os jogos e as atividades; aqui, o treino de todo dia. Tema da trilha: <Link href={`/trilhas/${SLUG[g.materia!]}/${anoSlug(g.ano!)}#tema-${g.tema}`}>{MATERIAS[g.materia!]} · {anoNome(g.ano!)}, tema {g.tema}</Link>.</p> : null;
        })()}
        <h3>Como usar</h3>
        {g.comoUsar ? (
          g.comoUsar.map((p, i) => <p key={i} style={i === 0 ? { marginTop: 0 } : undefined}>{p}</p>)
        ) : (
          <>
            <p style={{ margin: 0 }}>Terminou um livro com seu filho e não sabe por onde puxar a conversa? Leiam juntos, abram a página do livro no caderno e escolham duas ou três perguntas. Dez minutos de conversa já valem.</p>
            <p className="meta">Os livros também estão na aba <Link href="/livros">Livros</Link>, onde dá para marcar os que cada criança já leu.</p>
          </>
        )}
      </section>
      {g.oferta && (() => {
        const o = KITS.find((x) => x.slug === g.oferta);
        return o ? (
          <section className="card oferta-kit">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/apostilas/${o.slug}/capa.webp`} alt={`Capa do kit ${o.titulo}`} width={566} height={800} loading="lazy" />
            <div>
              <p className="eyebrow-i" style={{ margin: 0 }}>Quer mais para o Advento?</p>
              <h3 style={{ margin: "4px 0 6px" }}>Conheça {o.titulo.replace(/^A /, "a ")}</h3>
              <p style={{ margin: 0 }}>{o.resumo}</p>
              <div className="row" style={{ marginTop: 12 }}>
                <Link className="btn" href={`/apostilas/${o.slug}`} data-rec={`oferta ${g.slug}`}>Ver o kit · {o.preco}</Link>
                {o.slug === "duende-tico" && <Link className="btn ghost" href="/duende-tico">Ver os 24 dias e a caça</Link>}
              </div>
            </div>
          </section>
        ) : null;
      })()}
      {g.materia && g.ano && g.tema ? <Sequencia materia={g.materia} ano={g.ano} tema={g.tema} /> : null}
      {cadernoFracoes && <RecomendarFracoes origem="pdf-fracoes" texto="Use o caderno para registrar as descobertas depois de dobrar papéis ou montar círculos com as peças do jogo." omitir={PDF_FRACOES} />}
      <GuiaFamilia slug={g.slug} />
      <Programa slug={g.slug} materia={g.materia} ano={g.ano} tema={g.tema} nomeTema={APOSTILAS.find((a) => a.slug === g.apostila)?.nomeTema} />
      <h3 className="ini-h">Veja algumas páginas</h3>
      <div className="amostras">
        {g.amostras.map((leg, i) => (
          <figure key={leg}>
            <a href={`/apostilas/${g.slug}/pagina-${i + 1}.webp`} target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/apostilas/${g.slug}/pagina-${i + 1}.webp`} alt={`Página de amostra: ${leg}`} width={566} height={800} loading="lazy" />
            </a>
            <figcaption>{leg}</figcaption>
          </figure>
        ))}
      </div>
      <div className="row">
        {baixar}
        <Link className="btn ghost" href="/apostilas">Ver todas as apostilas</Link>
      </div>
      {g.materia && g.ano && g.tema ? <ProximoPasso materia={g.materia} ano={g.ano} tema={g.tema} slug={g.slug} /> : null}
    </div>
  );
}

function PaginaKit({ k }: { k: Kit }) {
  const faqFluencia = ["leitor-30-dias", "primeiras-leituras", "leitor-fluente"].includes(k.slug);
  const comprar = <Comprar slug={k.slug} titulo={k.titulo} checkout={k.checkout} preco={k.preco} grande />;
  const produto = (
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
      "@context": "https://schema.org", "@type": "Product", name: k.titulo, description: k.resumo,
      image: url(`/apostilas/${k.slug}/capa.webp`), brand: { "@type": "Brand", name: "Atlas do Aprender" },
      audience: { "@type": "PeopleAudience", suggestedMinAge: 6, suggestedMaxAge: 10 },
      ...(k.checkout ? { offers: { "@type": "Offer", price: k.preco.replace(/[^0-9,]/g, "").replace(",", "."), priceCurrency: "BRL", availability: "https://schema.org/InStock", url: url(`/apostilas/${k.slug}`) } } : {}),
    })} />
  );
  if (k.slug === "leitor-30-dias" || k.slug === "primeiras-leituras") return <>{produto}<LeitorVenda kit={k} /></>;
  return (
    <div className="wrap">
      {produto}
      <p className="meta"><Link href="/apostilas">Apostilas</Link> › {k.titulo}</p>
      <div className="produto-topo" style={{ ["--sc" as string]: "var(--por)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="produto-capa-g" src={`/apostilas/${k.slug}/capa.webp`} alt={`Capa do kit ${k.titulo}`} width={566} height={800} />
        <div className="produto-txt">
          <div className="tags"><span className="tag por">{k.selo}</span><span className="tag">{k.publico}</span><span className="tag">{k.paginas} páginas</span></div>
          <h1 className="hero-t">{k.titulo}</h1>
          <p className="lead">{k.subtitulo}</p>
          <p>{k.resumo}</p>
          <div className="row">{comprar}{k.slug === "duende-tico" && <Link className="btn ghost" href="/duende-tico">Ver os 24 dias e a caça</Link>}</div>
          <p className="note">PDF em tamanho A4, para imprimir em casa. Pix, cartão ou boleto; o arquivo chega no seu e-mail.</p>
        </div>
      </div>
      <section className="card">
        <h3>O que tem dentro</h3>
        <ul className="dentro">{k.dentro.map((d) => <li key={d}>{d}</li>)}</ul>
        <h3>Como usar</h3>
        {k.comoUsar.map((p, i) => <p key={i} style={i === 0 ? { marginTop: 0 } : undefined}>{p}</p>)}
      </section>
      <GuiaFamilia slug={k.slug} />
      <Programa slug={k.slug} />
      <h3 className="ini-h">Veja algumas páginas</h3>
      <div className="amostras">
        {k.amostras.map((leg, i) => (
          <figure key={leg}>
            <a href={`/apostilas/${k.slug}/pagina-${i + 1}.webp`} target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/apostilas/${k.slug}/pagina-${i + 1}.webp`} alt={`Página de amostra: ${leg}`} width={566} height={800} loading="lazy" />
            </a>
            <figcaption>{leg}</figcaption>
          </figure>
        ))}
      </div>
      <section className="card">
        <h3>Perguntas frequentes</h3>
        <PerguntasFrequentes perguntas={[
          ["Como recebo o kit?", "Depois que o pagamento é confirmado, a plataforma envia o link do PDF para o seu e-mail. No Pix, costuma ser em poucos minutos."],
          ["Posso imprimir mais de uma vez?", "Pode. A licença permite imprimir quantas cópias precisar para as crianças da sua casa, inclusive para repetir no ano que vem."],
          [faqFluencia ? "Preciso começar no dia 1º do mês?" : "Comecei depois do dia 1º. E agora?", faqFluencia
            ? "Não. Comece quando quiser e faça uma atividade por dia, seguindo a ordem da apostila."
            : "Sem problema: faça dois ou três cartões por dia até alcançar a data. O importante é todas as letras chegarem ao painel até o dia 24."],
          ["Sou professora. Posso usar com a turma?", <>A licença comum é só para uso familiar. Para turmas, escreva para {CONTATO.email ? <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a> : "o e-mail do rodapé"} e combinamos uma licença.</>],
        ]} />
      </section>
      <div className="row">
        {comprar}
        <Link className="btn ghost" href="/apostilas">Ver todas as apostilas</Link>
      </div>
    </div>
  );
}

/** Mostra o treino diário do tema dentro da página da apostila: o que é, como usar e algumas folhas. */
function TreinoNaApostila({ a }: { a: (typeof APOSTILAS)[number] }) {
  const t = treinoIncluso(a.slug) || treinoDaApostila(a.slug);
  if (!t) return null;
  const junto = !!treinoIncluso(a.slug);
  return (
    <section className="card treino-ap">
      <p className="eyebrow-i" style={{ margin: 0 }}>{junto ? "Vem junto na compra" : emBreve(t.arquivo) ? "Em breve" : a.arquivo ? "Também grátis" : "Complemento grátis"}</p>
      <h3 style={{ margin: 0 }}>E o treino diário</h3>
      <p style={{ margin: 0 }}>A apostila ensina; o treino fixa. São {t.paginas >= 30 ? "30 folhas curtas" : `${t.paginas} páginas curtas`}, de 5 a 10 minutos cada: a criança faz uma por dia, depois de estudar a parte correspondente da apostila. Quando acerta quase tudo, passa para a próxima. Pouquinho, todo dia, até o conteúdo ficar fácil.</p>
      <ul className="dentro">{t.dentro.slice(0, 4).map((d) => <li key={d}>{d}</li>)}</ul>
      <div className="amostras">
        {t.amostras.slice(0, 3).map((leg, i) => (
          <figure key={leg}>
            <a href={`/apostilas/${t.slug}/pagina-${i + 1}.webp`} target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/apostilas/${t.slug}/pagina-${i + 1}.webp`} alt={`Folha do treino: ${leg}`} width={566} height={800} loading="lazy" />
            </a>
            <figcaption>{leg}</figcaption>
          </figure>
        ))}
      </div>
      <p className="meta" style={{ margin: 0 }}>{junto ? <>O treino chega junto com a apostila, como um segundo PDF. <Link href={`/apostilas/${t.slug}`}>Ver o treino em detalhe</Link>.</> : emBreve(t.arquivo) ? <><Link href={`/apostilas/${t.slug}`}>{t.titulo}</Link>: volta em breve.</> : <><Link href={`/apostilas/${t.slug}`}>{t.titulo}</Link>: baixe grátis com sua conta.</>}</p>
    </section>
  );
}

export default function Apostila({ params }: P) {
  const k = KITS.find((x) => x.slug === params.slug);
  if (k?.ferias) return <PaginaFerias k={{ ...k, ferias: k.ferias }} />;
  if (k) return <PaginaKit k={k} />;
  const g = GRATUITOS.find((x) => x.slug === params.slug) || TREINOS_DO_KIT.find((x) => x.slug === params.slug);
  if (g) return <PaginaGratuito g={g} />;
  const a = APOSTILAS.find((x) => x.slug === params.slug);
  if (!a) notFound();
  const trilha = `/trilhas/${SLUG[a.materia]}/${anoSlug(a.ano)}#tema-${a.tema}`;
  const botao = a.arquivo ? <BaixarComLogin href={a.arquivo} nome={a.nomeArquivo} titulo={a.titulo} /> : <Comprar slug={a.slug} titulo={a.titulo} checkout={a.checkout} preco={a.preco} grande />;
  const produto = (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
      "@context": "https://schema.org", "@type": "Product", name: `Apostila ${a.titulo}`, description: a.resumo,
      image: url(`/apostilas/${a.slug}/capa.webp`), brand: { "@type": "Brand", name: "Atlas do Aprender" },
      category: `${MATERIAS[a.materia]} · ${anoNome(a.ano)}`, audience: { "@type": "PeopleAudience", suggestedMinAge: 6, suggestedMaxAge: 11 },
      ...(a.arquivo ? { offers: { "@type": "Offer", price: "0", priceCurrency: "BRL", availability: "https://schema.org/InStock", url: url(`/apostilas/${a.slug}`) } } : a.checkout ? { offers: { "@type": "Offer", price: a.preco.replace(/[^0-9,]/g, "").replace(",", "."), priceCurrency: "BRL", availability: "https://schema.org/InStock", url: url(`/apostilas/${a.slug}`) } } : {}),
    })} />
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
      "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Apostilas", item: url("/apostilas") },
        { "@type": "ListItem", position: 2, name: a.titulo, item: url(`/apostilas/${a.slug}`) },
      ],
    })} />
    </>
  );
  if (a.slug === "ler-bonito" && !a.arquivo && a.checkout) {
    return (
      <>
        {produto}
        <LeitorVenda kit={a}>
          <Sequencia materia={a.materia} ano={a.ano} tema={a.tema} />
          <Programa slug={a.slug} materia={a.materia} ano={a.ano} tema={a.tema} nomeTema={a.nomeTema} />
          <TreinoNaApostila a={a} />
          <ProximoPasso materia={a.materia} ano={a.ano} tema={a.tema} slug={a.slug} />
        </LeitorVenda>
      </>
    );
  }
  return (
    <div className="wrap">
      {produto}
      <p className="meta"><Link href="/apostilas">Apostilas</Link> › {a.titulo}</p>
      <div className="produto-topo" style={{ ["--sc" as string]: `var(--${a.materia})` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="produto-capa-g" src={`/apostilas/${a.slug}/capa.webp`} alt={`Capa da apostila ${a.titulo}`} width={566} height={800} />
        <div className="produto-txt">
          <div className="tags">{a.arquivo && <span className="tag cie">Gratuito</span>}<span className={`tag ${a.materia}`}>{MATERIAS[a.materia]}</span><span className="tag">{anoNome(a.ano)}</span><span className="tag">{a.paginas} páginas</span></div>
          <h1 className="hero-t">{a.titulo}</h1>
          <p className="lead">{a.subtitulo}</p>
          <p>{a.resumo}</p>
          <div className="row">
            {botao}
            {a.viva && <Link className="btn ghost" href={a.viva}>✨ Abrir o Laboratório</Link>}
          </div>
          <p className="note">{!a.arquivo && !a.checkout ? "Este material volta em breve. Enquanto isso, a primeira fase de cada trilha continua grátis." : a.arquivo ? "PDF em tamanho A4, para imprimir em casa. Gratuito por tempo limitado: pode compartilhar com outras famílias, sem alterar e sem vender." : `PDF em tamanho A4, para imprimir em casa${treinoIncluso(a.slug) ? ", com o treino diário junto" : ""}. Pix, cartão ou boleto; o acesso chega no seu e-mail.`}</p>
        </div>
      </div>
      <Sequencia materia={a.materia} ano={a.ano} tema={a.tema} />
      {"/apostilas/" + a.slug === APOSTILA_FRACOES && <RecomendarFracoes origem="apostila-pedaco-por-pedaco" texto="Antes de resolver a página da metade ou do quarto, monte essas aberturas no tabuleiro e peça à criança que desenhe o que fez." omitir={APOSTILA_FRACOES} />}
      <GuiaFamilia slug={a.slug} />
      <section className="card">
        <h3>O que tem dentro</h3>
        <ul className="dentro">{a.dentro.map((d) => <li key={d}>{d}</li>)}</ul>
        <p className="meta">Faz parte da trilha de {MATERIAS[a.materia]} · {anoNome(a.ano)}, tema {a.tema}: <Link href={trilha}>{a.nomeTema}</Link>. Lá estão os livros, filmes e jogos indicados para o mesmo assunto.</p>
      </section>
      <Programa slug={a.slug} materia={a.materia} ano={a.ano} tema={a.tema} nomeTema={a.nomeTema} />
      <h3 className="ini-h">Veja algumas páginas</h3>
      <div className="amostras">
        {a.amostras.map((leg, i) => (
          <figure key={leg}>
            <a href={`/apostilas/${a.slug}/pagina-${i + 1}.webp`} target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/apostilas/${a.slug}/pagina-${i + 1}.webp`} alt={`Página de amostra: ${leg}`} width={566} height={800} loading="lazy" />
            </a>
            <figcaption>{leg}</figcaption>
          </figure>
        ))}
      </div>
      <TreinoNaApostila a={a} />
      <ProximoPasso materia={a.materia} ano={a.ano} tema={a.tema} slug={a.slug} />
      <section className="card">
        <h3>Perguntas frequentes</h3>
        <PerguntasFrequentes perguntas={[
          ["Como recebo a apostila?", a.arquivo ? "Toque em “Baixar grátis” e entre com sua conta gratuita (só o e-mail). O download começa sozinho e o PDF fica salvo no seu celular ou computador." : "Depois que o pagamento é confirmado, a plataforma envia o link do PDF para o seu e-mail. No Pix, costuma ser em poucos minutos."],
          ["Posso imprimir mais de uma vez?", "Pode. A licença permite imprimir quantas cópias precisar para as crianças da sua casa, inclusive para refazer os exercícios."],
          ["Preciso de algum material especial?", "Não. As atividades usam coisas comuns de casa: lápis de cor, tesoura, tampinhas, palitos, feijões."],
          ["Sou professora. Posso usar com a turma?", <>A licença comum é só para uso familiar. Para turmas, escreva para {CONTATO.email ? <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a> : "o e-mail do rodapé"} e combinamos uma licença.</>],
        ]} />
      </section>
      <div className="row">
        {botao}
        <Link className="btn ghost" href="/apostilas">Ver todas as apostilas</Link>
      </div>
    </div>
  );
}
