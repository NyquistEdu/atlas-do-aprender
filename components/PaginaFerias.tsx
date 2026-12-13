import PerguntasFrequentes from "@/components/PerguntasFrequentes";
import Link from "next/link";
import { KITS, type Kit } from "@/lib/apostilas";
import { CONTATO } from "@/lib/contato";
import Comprar from "@/components/Comprar";
import { url, jsonLd } from "@/lib/seo";

/**
 * Página de vendas das apostilas de férias: o argumento é chegar ao próximo ano mais preparado,
 * não só ocupar a criança. Tudo o que aparece vem do catálogo (lib/apostilas.ts, campo "ferias").
 */
export default function PaginaFerias({ k }: { k: Kit & { ferias: NonNullable<Kit["ferias"]> } }) {
  const { revisa, prepara, por, mat } = k.ferias;
  const comprar = <Comprar slug={k.slug} titulo={k.titulo} checkout={k.checkout} preco={k.preco} grande />;
  const outros = KITS.filter((x) => x.ferias && x.slug !== k.slug && x.checkout);
  const video = k.video;
  const yt = video?.src.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/)?.[1];
  // Artigo do Guia dos Pais sobre esta passagem (do 1º ao 4º ano); a passagem para o 6º usa o artigo geral.
  const guia = Number(prepara) <= 5 ? `/duvidas/o-que-revisar-nas-ferias-antes-do-${prepara}-ano` : "/duvidas/preparar-para-o-proximo-ano";
  const email = CONTATO.email || "o e-mail do rodapé";
  const faq: [string, string][] = [
    ["Para qual ano é esta apostila?", `Para a criança que terminou o ${revisa}º ano e vai começar o ${prepara}º. Ela revisa os conteúdos do ${revisa}º ano que são a base do ${prepara}º.`],
    [`Meu filho teve dificuldade no ${revisa}º ano. Serve?`, "Serve, e ajuda justamente a firmar o que ficou fraco. Se ele travar muito, vale começar pela apostila do ano anterior. Se a dificuldade for grande, converse com a escola."],
    ["Precisa fazer todos os dias?", "Não. As 30 páginas cabem em 6 semanas de férias. O que importa é a constância: pouco e quase todo dia."],
    ["Como recebo?", "Depois que o pagamento é confirmado, a plataforma envia o link do PDF para o seu e-mail. No Pix, costuma ser em poucos minutos."],
    ["Posso imprimir mais de uma vez?", "Pode. A licença permite imprimir quantas cópias precisar para as crianças da sua casa."],
    ["Sou professora. Posso usar com a turma?", `A licença comum é só para uso familiar. Para turmas, escreva para ${email} e combinamos uma licença.`],
  ];
  return (
    <div className="wrap ferias-vendas">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd([
        {
          "@context": "https://schema.org", "@type": "Product", name: k.titulo, description: k.seo?.descricao || k.resumo, sku: k.slug,
          category: "Apostila de férias · Português e Matemática", url: url(`/apostilas/${k.slug}`),
          image: url(`/apostilas/${k.slug}/capa.webp`), brand: { "@type": "Brand", name: "Atlas do Aprender" },
          ...(k.checkout ? { offers: { "@type": "Offer", price: k.preco.replace(/[^0-9,]/g, "").replace(",", "."), priceCurrency: "BRL", availability: "https://schema.org/InStock", url: url(`/apostilas/${k.slug}`), seller: { "@id": url("/") + "/#org" } } } : {}),
        },
        ...(video ? [{ "@context": "https://schema.org", "@type": "VideoObject", name: video.titulo, description: video.descricao, thumbnailUrl: url(video.poster), uploadDate: video.publicado, ...(yt ? { embedUrl: `https://www.youtube.com/embed/${yt}` } : { contentUrl: url(video.src) }) }] : []),
        { "@context": "https://schema.org", "@type": "FAQPage", url: url(`/apostilas/${k.slug}`), mainEntity: faq.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: url("/") },
          { "@type": "ListItem", position: 2, name: "Apostilas", item: url("/apostilas") },
          { "@type": "ListItem", position: 3, name: k.titulo, item: url(`/apostilas/${k.slug}`) },
        ] },
      ])} />
      <p className="meta"><Link href="/apostilas">Apostilas</Link> › {k.titulo}</p>

      <div className="produto-topo" style={{ ["--sc" as string]: "var(--por)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="produto-capa-g" src={`/apostilas/${k.slug}/capa.webp`} alt={k.seo?.altCapa || `Capa de ${k.titulo}`} width={566} height={800} />
        <div className="produto-txt">
          <div className="tags"><span className="tag por">Apostila de férias</span><span className="tag">PDF para imprimir</span><span className="tag">{k.paginas} páginas</span></div>
          <h1 className="hero-t">{k.titulo}</h1>
          <p className="lead">{k.subtitulo}</p>
          <ul className="fv-destaques">
            <li><b>Revisão do {revisa}º ano</b> e preparação para o {prepara}º ano</li>
            <li><b>Português e Matemática</b> em todas as páginas</li>
            <li><b>15 minutos por dia</b>, durante 30 dias</li>
            <li><b>Gabarito completo</b> para corrigir junto</li>
          </ul>
          <div className="row">{comprar}</div>
          <p className="note">PDF em tamanho A4, para imprimir em casa. O link chega no seu e-mail assim que o pagamento é confirmado.</p>
        </div>
      </div>

      <section className="card fv-porque">
        <h2 style={{ marginTop: 0 }}>Por que revisar nas férias?</h2>
        <p>Depois de semanas sem ler, escrever e fazer contas, muita criança volta às aulas precisando relembrar o básico, justamente quando o ano novo começa a cobrar conteúdos que dependem dele. Quem faz uma revisão curta durante as férias chega ao {prepara}º ano com a base firme e mais segura para acompanhar a turma.</p>
        <p style={{ marginBottom: 0 }}>Esta apostila não é para ocupar o tempo: cada página retoma um conteúdo do {revisa}º ano que o {prepara}º ano vai usar. E, em vez de juntar atividades soltas da internet, você tem um caminho pronto, na ordem certa, com começo, meio e fim.</p>
      </section>

      <section className="card">
        <h2 style={{ marginTop: 0 }}>O que a criança revisa</h2>
        <div className="fv-materias">
          <div className="fv-materia por">
            <h3>📖 Português</h3>
            <ul className="dentro">{por.map((x) => <li key={x}>{x}</li>)}<li>8 textos inéditos com perguntas de compreensão</li></ul>
          </div>
          <div className="fv-materia mat">
            <h3>🔢 Matemática</h3>
            <ul className="dentro">{mat.map((x) => <li key={x}>{x}</li>)}<li>Um problema do dia a dia em cada página</li></ul>
          </div>
        </div>
      </section>

      <section className="card">
        <h2 style={{ marginTop: 0 }}>Antes de comprar: descubra o que revisar</h2>
        <p>No Guia dos Pais, o artigo <Link href={guia}>{Number(prepara) <= 5 ? `O que revisar nas férias antes do ${prepara}º ano` : "Como preparar a criança para o próximo ano escolar"}</Link> mostra as habilidades do {revisa}º ano que mais pesam no {prepara}º, um teste rápido para fazer em casa e uma semana de exemplo.</p>
        <p style={{ marginBottom: 0 }}>Para saber em que ponto a criança está em cada matéria, faça o <Link href="/diagnostico">diagnóstico gratuito</Link>, que também mostra temas de anos anteriores.</p>
      </section>

      <section className="card">
        <h2 style={{ marginTop: 0 }}>Como funciona: 15 minutos por dia</h2>
        <ol className="fv-passos">
          <li><b>Uma página por dia.</b> Cada página tem uma atividade de Português, uma de Matemática, um problema do dia a dia e um desafio de férias para fazer fora do papel.</li>
          <li><b>Corrijam juntos.</b> O gabarito do fim mostra as respostas, e o guia explica como ajudar sem fazer pela criança.</li>
          <li><b>Pintem o calendário.</b> A cada dia concluído, a criança pinta o calendário de férias. No fim, ganha o certificado.</li>
        </ol>
        <p className="meta" style={{ marginBottom: 0 }}>{k.comoUsar[0]}</p>
      </section>

      {video && (
        <section className="card fv-video">
          <h2 style={{ marginTop: 0 }}>Veja a apostila por dentro</h2>
          {yt ? (
            <div className="fv-video-quadro"><iframe src={`https://www.youtube-nocookie.com/embed/${yt}`} title={video.titulo} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen /></div>
          ) : (
            <video className="fv-video-quadro" src={video.src} poster={video.poster} controls playsInline preload="metadata" />
          )}
          <p className="meta" style={{ marginBottom: 0 }}>{video.descricao}</p>
        </section>
      )}

      <h2 className="ini-h">Veja algumas páginas</h2>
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
        <h2 style={{ marginTop: 0 }}>O que vem na apostila</h2>
        <ul className="dentro">{k.dentro.map((d) => <li key={d}>{d}</li>)}</ul>
      </section>

      <section className="card fv-oferta">
        <p className="eyebrow-i" style={{ margin: 0 }}>Para quem terminou o {revisa}º ano e vai para o {prepara}º</p>
        <h2 style={{ margin: 0 }}>{k.titulo}</h2>
        <p style={{ margin: 0 }}>30 dias de Português e Matemática, 15 minutos por dia, com gabarito, calendário e certificado.</p>
        <p className="fv-preco">{k.preco}</p>
        <div className="row">{comprar}</div>
      </section>

      <section className="card">
        <h2 style={{ marginTop: 0 }}>Perguntas frequentes</h2>
        <PerguntasFrequentes perguntas={faq.map(([q, r]) => [q,
          q.startsWith("Sou professora") && CONTATO.email ? <>A licença comum é só para uso familiar. Para turmas, escreva para <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a> e combinamos uma licença.</> : r,
        ])} />
      </section>

      {outros.length > 0 && (
        <section>
          <h2 className="ini-h">Seu filho está em outro ano?</h2>
          <p className="meta" style={{ marginTop: 0 }}><Link href="/apostilas-de-ferias">Ver a coleção completa de apostilas de férias →</Link></p>
          <div className="fv-outros">
            {outros.map((o) => (
              <Link key={o.slug} className="ag-prod" href={`/apostilas/${o.slug}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/apostilas/${o.slug}/capa.webp`} alt="" width={56} height={79} loading="lazy" />
                <span><small>{o.publico}</small><b>{o.titulo}</b><em>{o.preco} →</em></span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
