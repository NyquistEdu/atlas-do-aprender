import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArtigoGuia from "@/components/ArtigoGuia";
import { DUVIDAS, duvida } from "@/lib/duvidas";
import { MATERIAS, SLUG, TRILHAS, anoSlug, type Materia } from "@/lib/data";
import { apostilaDoTema } from "@/lib/apostilas";
import ExemploFluencia from "./ExemploFluencia";
import { ARTIGOS_ANGULOS } from "@/lib/angulos";
import { ARTIGOS_FRACOES } from "@/lib/fracoes";
import { ApoioArtigoFracoes, FigurasArtigoFracoes } from "@/components/fracoes/RecursosFracoes";
import { FigurasArtigoAngulos, RecursosArtigoAngulos } from "@/components/angulos/RecursosAngulos";
import { CaminhosLeitura, EscolaEApostila } from "./LeituraTerceiroAno";

type P = { params: { slug: string } };
export const generateStaticParams = () => DUVIDAS.map((d) => ({ slug: d.slug }));

export function generateMetadata({ params }: P): Metadata {
  const d = duvida(params.slug);
  if (!d) return {};
  const t = d.titulo || d.pergunta;
  return {
    title: t, description: d.descricao, alternates: { canonical: d.caminho },
    openGraph: {
      title: t, description: d.descricao, type: "article",
      ...(d.ilustracao && { images: [{ url: d.ilustracao.src, alt: d.ilustracao.alt, width: d.ilustracao.width, height: d.ilustracao.height }] }),
    },
  };
}

/** Os temas do ano, com link para a trilha e a apostila de cada um. */
function TemasDoAno({ ano }: { ano: string }) {
  return (
    <section className="ag-sec">
      <h2 className="ini-h"><span className="ini-kick">BNCC</span><span className="marca">Os temas do {ano}º ano, matéria por matéria</span></h2>
      <div className="res">
        {(Object.keys(MATERIAS) as Materia[]).map((m) => (
          <section key={m}>
            <h4><Link href={`/trilhas/${SLUG[m]}/${anoSlug(ano)}`}>{MATERIAS[m]}</Link></h4>
            <ul>{TRILHAS[m][ano].map((t, i) => {
              const ap = apostilaDoTema(m, ano, i + 1);
              return <li key={t.t}><Link href={`/trilhas/${SLUG[m]}/${anoSlug(ano)}#tema-${i + 1}`}>{t.t}</Link>{ap && <> · <Link href={`/apostilas/${ap.slug}`}>apostila</Link></>}{ap?.viva && <> · <Link href={ap.viva}>jogo online</Link></>}</li>;
            })}</ul>
          </section>
        ))}
      </div>
    </section>
  );
}

export default function Pagina({ params }: P) {
  const d = duvida(params.slug);
  if (!d) notFound();
  const fracoes = ARTIGOS_FRACOES.findIndex(([slug]) => slug === d.slug);
  if (fracoes >= 0) return <ArtigoGuia a={d} depoisDaExplicacao={<FigurasArtigoFracoes indice={fracoes} />} antesDoFaq={<ApoioArtigoFracoes indice={fracoes} />} />;
  const angulos = ARTIGOS_ANGULOS.findIndex(({ slug }) => slug === d.slug);
  if (angulos >= 0) return <ArtigoGuia a={d} depoisDaExplicacao={<FigurasArtigoAngulos indice={angulos} />} antesDoFaq={<RecursosArtigoAngulos indice={angulos} />} />;
  const terceiroAno = d.slug === "crianca-no-3-ano-nao-sabe-ler";
  return <ArtigoGuia
    a={d}
    depoisDaExplicacao={d.ano ? <TemasDoAno ano={d.ano} /> : undefined}
    depoisDosExemplos={terceiroAno ? <CaminhosLeitura /> : d.slug === "quantas-palavras-por-minuto" ? <ExemploFluencia /> : undefined}
    antesDoFaq={terceiroAno ? <EscolaEApostila /> : undefined}
  />;
}
