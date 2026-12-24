import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { VisitaGerador } from "@/components/geradores/Medicao";
import s from "@/components/geradores/geradores.module.css";
import { arteGerador, AVISO_CONTA_GERADORES, caminhoGerador, DESCRICAO_GERADORES, geradores, TITULO_GERADORES } from "@/lib/geradores/catalogo";
import { CENTRAL_GERADORES } from "@/lib/geradores/nucleo";
import { jsonLd, url } from "@/lib/seo";

export const metadata: Metadata = {
  title: TITULO_GERADORES, description: DESCRICAO_GERADORES,
  alternates: { canonical: CENTRAL_GERADORES },
  openGraph: { title: TITULO_GERADORES, description: DESCRICAO_GERADORES, type: "website", url: url(CENTRAL_GERADORES), images: [arteGerador("matematica")] },
  twitter: { card: "summary_large_image", images: [arteGerador("matematica")] },
};
export default function CentralGeradores() {
  return <div className={s.central}>
    <VisitaGerador id="central" />
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
      "@context": "https://schema.org", "@graph": [
        { "@type": "CollectionPage", name: TITULO_GERADORES, description: DESCRICAO_GERADORES, url: url(CENTRAL_GERADORES), inLanguage: "pt-BR",
          mainEntity: { "@type": "ItemList", itemListElement: geradores.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.nome, url: url(caminhoGerador(g.slug)) })) } },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Início", item: url() }, { "@type": "ListItem", position: 2, name: "Geradores", item: url(CENTRAL_GERADORES) }] },
      ],
    })} />
    <nav className={s.breadcrumb} aria-label="Caminho da página"><Link href="/">Início</Link><span aria-hidden="true">/</span><span aria-current="page">Geradores</span></nav>
    <section className={s.hero}>
      <div className={s.heroTexto}>
        <h1>Geradores de Atividades Educativas Gratuitas <em>para Imprimir</em></h1>
        <p>{DESCRICAO_GERADORES}</p>
        <a href="#ferramentas" className={s.heroBotao}>Escolher uma atividade <span aria-hidden="true">↓</span></a>
      </div>
      <div className={s.heroArte}><Image src={arteGerador("matematica")} alt="" priority fill unoptimized sizes="(max-width: 800px) 100vw, 50vw" /></div>
    </section>
    <div className={s.tituloFerramentas} id="ferramentas"><h2>O que você quer praticar hoje?</h2><p>Escolha uma ferramenta, personalize e leve a atividade para o papel.</p></div>
    <div className={s.cards}>
      {geradores.map((g) => <Link href={caminhoGerador(g.slug)} key={g.id} className={s.card} style={{ backgroundColor: g.fundo, color: g.cor }}>
        <div className={s.cardArte}><Image src={arteGerador(g.id)} alt="" fill unoptimized sizes="(max-width: 600px) 100vw, (max-width: 900px) 49vw, 33vw" /></div>
        <div className={s.cardTexto}><div className={s.cardInfo}>{g.categoria} <span aria-hidden="true">·</span> {g.publico}</div><h3>{g.nome}</h3><p>{g.descricao}</p><span className={s.cardAcao}>Abrir gerador <span aria-hidden="true">↗</span></span></div>
      </Link>)}
      <aside className={s.conectar}><h3>Da tela para o papel</h3><p>Explore um conceito nos Laboratórios, pratique com uma folha personalizada e aprofunde o assunto nas Trilhas.</p>
        <Link href="/laboratorios">Explorar os Laboratórios <span aria-hidden="true">↗</span></Link><Link href="/vivas">Jogos educativos online <span aria-hidden="true">↗</span></Link><Link href="/trilhas">Ver Trilhas de aprendizagem <span aria-hidden="true">↗</span></Link>
      </aside>
    </div>
    <section className={s.editorial}><div><h2>Como funciona?</h2><p>Abra um gerador e escolha as opções para a sua turma ou para estudar em casa. Navegue pela prévia para conferir a atividade e o gabarito. Baixe o PDF e imprima quantas cópias precisar.</p></div>
      <div><h2>O download exige cadastro?</h2><p>{AVISO_CONTA_GERADORES} Você pode gerar e visualizar a atividade sem cadastro.</p></div>
    </section>
  </div>;
}
