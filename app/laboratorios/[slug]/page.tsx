import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CENTRAL, LABORATORIOS, laboratorioDe, novosPublicados, publico, type LaboratorioNovo } from "@/lib/laboratorios/catalogo";
import { cartaoDe } from "@/lib/linhas";
import { LOJA } from "@/lib/loja";
import { jsonLd, url } from "@/lib/seo";
import { PdfLab, ProdutoLab, VisitaLab } from "@/components/laboratorios/Experiencia";
import { CartaoLab } from "@/components/laboratorios/Central";
import Simulador from "@/components/laboratorios/Simulador";
import s from "@/components/laboratorios/laboratorios.module.css";

type Props = { params: { slug: string } };
export const dynamicParams = false;
export const generateStaticParams = () => novosPublicados.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const lab = laboratorioDe(params.slug);
  if (!lab) return {};
  return {
    title: lab.tituloSeo, description: lab.descricaoSeo, alternates: { canonical: lab.href },
    openGraph: { title: lab.tituloSeo, description: lab.descricaoSeo, url: url(lab.href), type: "website", images: [lab.imagem] },
    twitter: { card: "summary_large_image", title: lab.tituloSeo, description: lab.descricaoSeo, images: [lab.imagem] },
  };
}

const ROTULOS = {
  materiais: "Materiais", sondagem: "Sondagem inicial", exploracao: "Exploração", discussao: "Discussão coletiva",
  desafio: "Desafio", avaliacao: "Avaliação formativa", adaptacao: "Adaptação", continuidade: "Continuidade",
} as const;

function Materiais({ lab }: { lab: LaboratorioNovo }) {
  const produtos = lab.produtos.flatMap(({ tipo, slug, beneficio }) => {
    if (tipo === "loja") {
      const p = LOJA.find((item) => item.slug === slug && (item.shopee || item.mercadoLivre));
      return p ? [{ href: `/loja/${p.slug}`, nome: p.nome, capa: p.fotos ? `/loja/${p.slug}.webp` : undefined,
        preco: p.preco ? `R$ ${p.preco}` : "Ver preço na loja", beneficio }] : [];
    }
    const p = cartaoDe(slug);
    return p && p.preco !== "Em breve" ? [{ href: p.href, nome: p.titulo, capa: p.capa, preco: p.preco ?? "Grátis", beneficio }] : [];
  });
  return <section className={`${s.infoBox} ${s.plan}`}>
    <h2>Materiais para continuar em casa ou na escola</h2>
    <div className={s.products}>
      {produtos.map((p) => <article className={s.product} key={p.href}>
        {p.capa && <Image src={p.capa} alt="" width={62} height={72} unoptimized />}
        <div><h3>{p.nome}</h3><p>{p.beneficio}</p><ProdutoLab slug={lab.slug} href={p.href}>Ver material · {p.preco}</ProdutoLab></div>
      </article>)}
    </div>
  </section>;
}

export default function PaginaLaboratorio({ params }: Props) {
  const lab = laboratorioDe(params.slug);
  if (!lab) notFound();
  const recomendados = LABORATORIOS.filter((l) => l.slug !== lab.slug && l.area === lab.area).slice(0, 3);
  return <div className={s.detail}>
    <VisitaLab slug={lab.slug} />
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
      "@context": "https://schema.org", "@graph": [
        { "@type": "LearningResource", name: lab.nome, description: lab.descricaoSeo, url: url(lab.href), image: url(lab.imagem), inLanguage: "pt-BR",
          isAccessibleForFree: true, educationalLevel: lab.anos.map((ano) => `${ano}º ano`),
          learningResourceType: ["Simulação", "Exercício interativo"], teaches: lab.objetivos },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: url("/") },
          { "@type": "ListItem", position: 2, name: "Laboratórios", item: url(CENTRAL) },
          { "@type": "ListItem", position: 3, name: lab.nome, item: url(lab.href) },
        ] },
      ],
    })} />
    <nav className={s.breadcrumb} aria-label="Caminho da página"><Link href="/">Início</Link><span aria-hidden="true">/</span><Link href={CENTRAL}>Laboratórios</Link><span aria-hidden="true">/</span><span aria-current="page">{lab.nome}</span></nav>
    <header className={s.detailHeader}>
      <div><span className={s.eyebrow}>Matemática · {publico(lab.anos)} · Gratuito</span><h1>{lab.nome}</h1><p>{lab.resumo}</p></div>
      <div className={s.detailArt}><Image src={lab.imagem} alt="" fill priority unoptimized sizes="235px" /></div>
    </header>
    <Simulador lab={lab} />
    <div className={s.articleSections}>
      <section className={s.infoBox} id="como-usar">
        <h2>Como usar</h2><ol>{lab.instrucoes.map((item) => <li key={item}>{item}</li>)}</ol>
        <p>O simulador é aberto, sem cadastro. Recomendado para crianças de {lab.idade}.</p>
      </section>
      <section className={s.infoBox}>
        <h2>O que a criança aprende</h2><ul>{lab.objetivos.map((item) => <li key={item}>{item}</li>)}</ul>
        <Link className={s.textLink} href={lab.artigo[0]}>{lab.artigo[1]}</Link>
      </section>
      <section className={`${s.infoBox} ${s.plan}`} id="plano-de-aula" tabIndex={-1}>
        <h2>Plano de aula</h2><p>{publico(lab.anos)} do Ensino Fundamental · {lab.plano.duracao} · {lab.assunto}</p>
        <p>Objetivo da aula: {lab.objetivos[0]}</p>
        <dl className={s.lessonGrid}>{Object.entries(ROTULOS).map(([chave, rotulo]) => <div key={chave}>
          <dt>{rotulo}</dt><dd>{lab.plano[chave as keyof typeof ROTULOS]}</dd>
        </div>)}</dl>
        <PdfLab href={`${lab.href}/plano.pdf`} titulo={`Plano de aula · ${lab.nome}`}>Baixar plano em PDF</PdfLab>
      </section>
      <section className={s.infoBox} id="atividades">
        <h2>Atividades complementares</h2>
        <p>Uma folha de exercícios e gabarito para trabalhar depois de explorar o simulador.</p>
        <div className={s.actions}>
          <PdfLab href={lab.atividade} titulo={`Atividades · ${lab.nome}`}>Baixar atividades em PDF</PdfLab>
          <Link className={s.textLink} href={lab.complementar[0]}>{lab.complementar[1]}</Link>
        </div>
        <p>Entre com a conta gratuita do Atlas para baixar os PDFs.</p>
      </section>
      <section className={s.infoBox}>
        <h2>Habilidades da BNCC</h2>
        <ul>{lab.habilidades.map(({ codigo, texto }) => <li key={codigo}><strong>{codigo}</strong> · {texto}</li>)}</ul>
        <Link className={s.textLink} href={`/trilhas/matematica/${lab.anos[0]}-ano`}>Abrir trilha de Matemática</Link>
      </section>
      <Materiais lab={lab} />
      <section className={s.infoBox}>
        <h2>Perguntas frequentes</h2>
        {lab.perguntas.map(([pergunta, resposta]) => <details key={pergunta}><summary>{pergunta}</summary><p>{resposta}</p></details>)}
      </section>
      <section className={s.infoBox}>
        <h2>Referências</h2>
        <ul>{lab.referencias.map(([href, nome]) => <li key={href}><a className={s.textLink} href={href}>{nome}</a></li>)}</ul>
      </section>
    </div>
    <section className={s.centralSection}><div className={s.sectionTitle}><h2>Outros laboratórios de Matemática</h2></div>
      <div className={s.cards}>{recomendados.map((rel) => <CartaoLab key={rel.slug} lab={rel} />)}</div>
    </section>
  </div>;
}
