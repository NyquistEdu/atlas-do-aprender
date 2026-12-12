import type { Metadata } from "next";
import Vitrine from "./Vitrine";
import PedirApostila from "./PedirApostila";
import Link from "next/link";
import Comprar from "@/components/Comprar";
import { FERIAS } from "@/lib/apostilas";

export const metadata: Metadata = {
  title: "Apostilas para imprimir: Português, Matemática e Ciências",
  alternates: { canonical: "/apostilas" },
  description: "Apostilas em PDF para imprimir em casa, com explicação para a família, exercícios, revisões diárias, jogos e gabarito. Criadas por Stephanie Kamarry.",
};

export default function Apostilas() {
  return (
    <div className="wrap largo">
      <p className="eyebrow-i">Para imprimir em casa</p>
      <h1 className="hero-t">Apostilas do Atlas</h1>
      <p className="lead">O material para resolver cada lacuna, 15 minutos por dia. Os treinos diários são grátis, e cada apostila aprofunda uma fase da trilha: explicação para a família, exercícios de entendimento, cinco revisões diárias em que a ajuda vai diminuindo, jogos para recortar, atividades mão na massa e gabarito.</p>
      <section id="ferias" className="ap-ferias" aria-labelledby="ferias-t">
        <h2 id="ferias-t" className="ini-h"><span className="ini-kick">revisão do ano e preparação para o próximo</span><span className="marca">Apostilas de férias</span></h2>
        <p className="meta" style={{ margin: 0 }}>Escolha pelo ano que a criança <b>acabou de terminar</b>. 30 dias, 15 minutos por dia, com gabarito, calendário e certificado. <Link href="/apostilas-de-ferias">Ver a coleção e as dúvidas frequentes</Link>.</p>
        <div className="vitrine">
          {FERIAS.map((k) => (
            <article className="produto" key={k.slug} style={{ ["--sc" as string]: "var(--por)" }}>
              <Link href={`/apostilas/${k.slug}`} className="produto-capa" aria-label={`Ver detalhes de ${k.titulo}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/apostilas/${k.slug}/capa.webp`} alt={k.seo?.altCapa || `Capa da ${k.titulo}`} width={566} height={800} loading="lazy" />
              </Link>
              <div className="produto-info">
                <div className="tags"><span className="tag por">Terminou o {k.ferias.revisa}º ano</span><span className="tag">{k.paginas} páginas</span></div>
                <h3><Link href={`/apostilas/${k.slug}`}>{k.titulo}</Link></h3>
                <p className="meta">{k.subtitulo}</p>
                <div className="row">
                  <Comprar slug={k.slug} titulo={k.titulo} checkout={k.checkout} preco={k.preco} />
                  <Link className="btn small ghost" href={`/apostilas/${k.slug}`}>Ver páginas</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <h2 className="ini-h"><span className="marca">Todas as apostilas</span></h2>
      <Vitrine />
      <PedirApostila />
      <div className="feedback">
        <p className="feedback-t">Como funciona</p>
        <p>O pagamento é feito por Pix, cartão ou boleto numa plataforma segura. Assim que o pagamento é confirmado, o PDF chega no seu e-mail. Você imprime quantas cópias precisar para as crianças da sua casa.</p>
        <p className="note">A licença é para uso pessoal e familiar. Não é permitido revender, compartilhar o arquivo ou distribuir sem autorização. Escolas e professores que quiserem usar com turmas podem escrever para combinar uma licença.</p>
      </div>
    </div>
  );
}
