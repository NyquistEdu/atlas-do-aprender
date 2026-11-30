import type { Metadata } from "next";
import Link from "next/link";
import { CabecalhoLinha, GradeMateriais, Portas, type Cartao } from "@/components/Linhas";
import { gratuitosDa, kitsDa } from "@/lib/linhas";
import { EXPERIMENTOS, JOGOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Atlas Especial: kits de Natal, cadernos de férias, olimpíadas e experimentos",
  description: "Aprender brincando: calendário do Advento do Duende Tico, cadernos de férias do 1º ao 5º ano, materiais para a Olimpíada de Literatura, experimentos, jogos e livros.",
  alternates: { canonical: "/especial" },
};

export default function Especial() {
  const kits = kitsDa("especial");
  const grat = gratuitosDa("especial");
  const card = (k: (typeof kits)[number]): Cartao => ({ href: k.slug === "duende-tico" ? "/duende-tico" : `/apostilas/${k.slug}`, titulo: k.titulo, sub: k.publico, capa: `/apostilas/${k.slug}/capa.webp`, preco: k.checkout ? k.preco : "Em breve", etiqueta: k.selo });
  const gcard = (g: (typeof grat)[number], et: string): Cartao => ({ href: `/apostilas/${g.slug}`, titulo: g.titulo, sub: g.subtitulo, capa: `/apostilas/${g.slug}/capa.webp`, etiqueta: et });
  const natal = [...kits.filter((k) => k.selo === "Natal").map(card), ...grat.filter((g) => g.oferta === "duende-tico" || /natal|presépio/i.test(g.titulo)).map((g) => gcard(g, "Natal"))];
  const ferias = kits.filter((k) => k.selo === "Férias").map(card);
  const olimp = [...kits.filter((k) => k.selo === "Olimpíada").map(card), ...grat.filter((g) => g.slug.startsWith("olimpiada-")).map((g) => gcard(g, "Olimpíada"))];
  const mundo: [string, string, string, string][] = [
    ["/mao-na-massa", "🔬", "Mão na massa", `${EXPERIMENTOS.length} experimentos e invenções com material de casa`],
    ["/jogos", "🎲", "Jogos", `${JOGOS.length} jogos comentados, do jogo da memória ao GeoMundo`],
    ["/livros", "📚", "Livros", "Indicações de leitura por tema e por idade"],
    ["/tematicas", "🎄", "Temáticas", "Livros, filmes e atividades da época do ano"],
    ["/desafio", "🏅", "Desafio do mês", "Uma missão por mês, com mural de conquistas das famílias"],
    ["/olimpiadas", "🏆", "Olimpíadas", "Competições com inscrição individual e quando abrem"],
  ];
  return (
    <div className="wrap largo">
      <CabecalhoLinha id="especial" titulo="Aprender brincando, com o que a criança gosta" lead="Datas especiais, férias, desafios e curiosidades. Materiais para viver o conteúdo de um jeito diferente, sem a cara de lição." />
      <Portas atual="especial" />

      {natal.length > 0 && (<>
        <h2 className="ini-h"><span className="ini-kick">em destaque</span><span className="marca">Natal</span></h2>
        <GradeMateriais itens={natal} />
      </>)}
      {ferias.length > 0 && (<>
        <h2 className="ini-h"><span className="ini-kick">dezembro e janeiro</span><span className="marca">Cadernos de férias</span></h2>
        <GradeMateriais itens={ferias} />
      </>)}
      {olimp.length > 0 && (<>
        <h2 className="ini-h"><span className="ini-kick">para competir e aprender</span><span className="marca">Olimpíadas</span></h2>
        <GradeMateriais itens={olimp} />
      </>)}

      <h2 className="ini-h"><span className="ini-kick">grátis</span><span className="marca">Para explorar o mundo</span></h2>
      <div className="lmats">
        {mundo.map(([href, e, t, d]) => (
          <Link key={href} href={href} className="lmat teste">
            <span className="lmat-e" aria-hidden="true">{e}</span>
            <span className="lmat-t"><b>{t}</b><span>{d}</span></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
