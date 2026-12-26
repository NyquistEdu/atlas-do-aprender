import type { Metadata } from "next";
import Link from "next/link";
import PerguntasFrequentes from "@/components/PerguntasFrequentes";
import { jsonLd, url } from "@/lib/seo";
import Ferias from "./Ferias";
import { ROTEIROS } from "./roteiro";

const TITULO = "Roteiro de férias grátis: jogos e atividades por ano";
const DESC = "Roteiro de férias grátis de 4 semanas, do 1º ao 5º ano: 3 jogos educativos por semana e uma atividade mão na massa. Marque o que já fez ou imprima.";

export const metadata: Metadata = {
  title: TITULO, description: DESC, alternates: { canonical: "/vivas/ferias" },
  openGraph: { title: TITULO, description: DESC },
};

const FAQ: [string, string][] = [
  ["O roteiro é grátis mesmo?", "Sim. Os Laboratórios e as atividades mão na massa são grátis. A capa e a oficina de cada Laboratório são abertas; do treino em diante, é só entrar com uma conta grátis do Atlas. As apostilas marcadas como grátis também pedem essa conta para baixar."],
  ["Qual roteiro escolher?", "O do ano que a criança acabou de terminar. Se ela teve muita dificuldade, comece pelo roteiro do ano anterior."],
  ["Precisa seguir os dias?", "Não. Segunda, quarta e sexta são uma sugestão. Vale trocar os dias, pular uma semana de viagem e repetir o jogo preferido."],
  ["Quanto tempo por dia?", "Cerca de 15 minutos por Laboratório já rendem. Pare enquanto ainda está divertido: férias também são para descansar e brincar."],
];

export default function Page() {
  return (
    <div className="wrap" style={{ paddingBlock: "24px 60px", display: "grid", gap: 22 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd([
        { "@context": "https://schema.org", "@type": "FAQPage", url: url("/vivas/ferias"), mainEntity: FAQ.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: url("/") },
          { "@type": "ListItem", position: 2, name: "Laboratórios", item: url("/vivas") },
          { "@type": "ListItem", position: 3, name: "Roteiro de férias", item: url("/vivas/ferias") },
        ] },
      ])} />
      <div className="no-print">
        <p className="meta"><Link href="/vivas">Laboratórios</Link> › Roteiro de férias</p>
        <h1 className="hero-t">Roteiro de férias <span className="marca-amarela">grátis</span>: 4 semanas de jogos e atividades</h1>
        <p className="lead">Três Laboratórios por semana, um de Português, um de Matemática e um de Ciências, e uma atividade mão na massa para o fim de semana. A criança revisa o ano que terminou brincando. Escolha o ano, marque o que já fizeram e, se quiser, imprima para pôr na geladeira.</p>
      </div>
      <Ferias roteiros={ROTEIROS} />
      <section className="card no-print">
        <h2>Como usar</h2>
        <ol>
          <li><b>Descubra por onde começar.</b> O <Link href="/diagnostico">diagnóstico gratuito</Link> mostra em que ponto a criança está, e o <Link href="/fluencia">teste de fluência</Link> mostra como vai a leitura.</li>
          <li><b>Jogue um Laboratório por vez.</b> Comece pela oficina, junto com a criança, e siga para o treino.</li>
          <li><b>Converse depois.</b> Pergunte: o que você descobriu? Onde isso aparece aqui em casa?</li>
          <li><b>Prefere papel?</b> As <Link href="/apostilas-de-ferias">apostilas de férias</Link> (pagas) trazem 30 dias de Português e Matemática para imprimir.</li>
        </ol>
      </section>
      <section className="card no-print"><h2>Perguntas frequentes</h2><PerguntasFrequentes perguntas={FAQ} /></section>
    </div>
  );
}
