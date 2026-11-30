import type { Metadata } from "next";
import Link from "next/link";
import { CabecalhoLinha, GradeMateriais, Portas, type Cartao } from "@/components/Linhas";
import { gratuitosDa, kitsDa } from "@/lib/linhas";
import { PREOCUPACOES } from "@/lib/superacao";

export const metadata: Metadata = {
  title: "Atlas Superação: troca de letras, leitura lenta e consciência fonológica",
  description: "Para quando algo trava na aprendizagem: testes gratuitos de consciência fonológica e de fluência leitora, treino para a troca de T e D e programas de 30 dias de fluência leitora.",
  alternates: { canonical: "/superacao" },
};

const TESTES: [string, string, string, string][] = [
  ["/consciencia-fonologica", "🗣️", "Teste de consciência fonológica", "Para quem ainda não lê, de 4 a 7 anos: rimas, sílabas e sons, só com a voz. 10 minutos."],
  ["/fluencia", "📖", "Teste de fluência leitora", "Para quem já lê: palavras por minuto, precisão, ritmo e compreensão. 10 minutos."],
  ["/olhar-atento", "👀", "Olhar Atento", "Fichas de observação para acompanhar leitura, escrita, matemática, atenção e comportamento em casa."],
];

export default function Superacao() {
  const leitura: Cartao[] = [
    ...gratuitosDa("superacao").map((g) => ({ href: `/apostilas/${g.slug}`, titulo: g.titulo.replace("Treino Diário · ", "Treino diário: "), sub: g.subtitulo, capa: `/apostilas/${g.slug}/capa.webp`, etiqueta: "Troca de letras" })),
    ...kitsDa("superacao").map((k) => ({ href: `/apostilas/${k.slug}`, titulo: k.titulo, sub: k.publico, capa: `/apostilas/${k.slug}/capa.webp`, preco: k.preco, etiqueta: "Fluência leitora" })),
  ];
  return (
    <div className="wrap largo">
      <CabecalhoLinha id="superacao" titulo="Quando algo trava, a gente fortalece" lead="Toda criança tem um ponto que custa mais: juntar as sílabas, não trocar letras, ler sem travar. Aqui você descobre onde está a dificuldade e recebe um caminho curto para treinar, 15 minutos por dia." />
      <Portas atual="superacao" />

      <h2 className="ini-h"><span className="ini-kick">qual é a sua preocupação?</span><span className="marca">Comece pelo que você está vendo</span></h2>
      <div className="sup-pre">
        {PREOCUPACOES.map((p) => (
          <Link key={p.slug} href={`/superacao/${p.slug}`} className="sup-pre-i">
            <span aria-hidden="true">{p.emoji}</span>
            <b>{p.frase}</b>
            <small>Entender, testar e treinar →</small>
          </Link>
        ))}
      </div>

      <h2 className="ini-h"><span className="ini-kick">grátis · comece por aqui</span><span className="marca">Descubra onde está a dificuldade</span></h2>
      <div className="lmats">
        {TESTES.map(([href, e, t, d]) => (
          <Link key={href} href={href} className="lmat teste">
            <span className="lmat-e" aria-hidden="true">{e}</span>
            <span className="lmat-t"><b>{t}</b><span>{d}</span></span>
            <span className="lmat-p gratis">Grátis</span>
          </Link>
        ))}
      </div>

      <h2 className="ini-h"><span className="ini-kick">material para treinar</span><span className="marca">Leitura e escrita</span></h2>
      <GradeMateriais itens={leitura} />

      <section className="card" style={{ marginTop: 18 }}>
        <p style={{ margin: 0 }}>Os testes e materiais do Atlas são educativos: mostram onde treinar em casa e não substituem uma avaliação profissional. Se a dificuldade continua depois de alguns meses de treino, converse com a escola e procure um fonoaudiólogo ou psicopedagogo. E, se tiver uma dúvida sobre a sua criança, <Link href="/duvidas">pergunte à professora</Link>.</p>
      </section>
    </div>
  );
}
