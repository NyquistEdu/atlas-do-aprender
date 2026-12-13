import PerguntasFrequentes from "@/components/PerguntasFrequentes";
import type { Metadata } from "next";
import Link from "next/link";
import Teste from "./Teste";
import { jsonLd, url } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Teste de consciência fonológica grátis: rimas, sílabas e sons (4 a 7 anos)",
  description: "Em 10 minutos, veja se a criança já percebe rimas, sílabas e os sons das palavras, a base para aprender a ler. Teste oral, feito em casa com o adulto, com resultado na hora e o próximo passo para treinar. Gratuito.",
  alternates: { canonical: "/consciencia-fonologica" },
};

const FAQ: [string, string][] = [
  ["O que é consciência fonológica?", "É perceber que as palavras faladas são feitas de pedaços menores: rimas, sílabas e sons (fonemas). A criança que percebe que PATO e GATO rimam, que SAPATO tem três pedaços e que FOGO começa com o som /f/ está pronta para ligar esses sons às letras. É uma das bases mais fortes da alfabetização."],
  ["Com que idade fazer o teste?", "Dos 4 aos 7 anos, antes e durante a alfabetização. Aos 4 e 5 anos é normal acertar mais rimas e sílabas do que sons; os sons isolados costumam firmar entre os 6 e os 7 anos. Crianças mais velhas que ainda têm dificuldade para ler também se beneficiam."],
  ["Como o teste funciona?", "São 8 partes curtas, da mais fácil para a mais difícil: rimas, contar sílabas, sílaba do começo, juntar sílabas, tirar uma sílaba, som do começo, juntar sons e separar sons. O adulto lê as perguntas, a criança responde falando ou apontando figuras e o adulto marca. Ela não precisa saber ler."],
  ["O que fazer com o resultado?", "O resultado mostra em que parte do caminho a criança está e o próximo passo: brincar com rimas e sílabas, ligar sons às letras ou começar a ler palavras. Para cada perfil, o Atlas indica material gratuito (apostila, treino diário e Laboratórios) e, se quiser ir mais rápido, um kit pago."],
  ["O teste substitui uma avaliação profissional?", "Não. Ele mostra onde treinar em casa. Se a criança tem mais de 7 anos e ainda erra rimas e sílabas, ou se troca sons também ao falar, converse com a escola e procure um fonoaudiólogo."],
];

export default function Page() {
  return (
    <div className="wrap" style={{ maxWidth: 860 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        "@context": "https://schema.org", "@type": "FAQPage", url: url("/consciencia-fonologica"),
        mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      })} />
      <p className="eyebrow-i">Gratuito · 10 minutos · de 4 a 7 anos</p>
      <h1 className="hero-t">Teste de consciência fonológica</h1>
      <p className="lead">Antes de ler, a criança precisa ouvir que as palavras são feitas de sons. Este teste, feito em casa e só com a voz, mostra se ela já percebe rimas, sílabas e os sons das palavras, e qual é o próximo passo para treinar, 15 minutos por dia.</p>

      <div id="cf" style={{ scrollMarginTop: 12 }}><Teste /></div>

      <h3 className="ini-h">Perguntas frequentes</h3>
      <section className="card">
        <PerguntasFrequentes perguntas={FAQ} />
      </section>
      <p className="meta">A criança já lê algumas palavras? Faça também o <Link href="/fluencia">Teste de fluência leitora</Link>. Para Matemática e Ciências, o <Link href="/diagnostico">Diagnóstico gratuito</Link>.</p>
    </div>
  );
}
