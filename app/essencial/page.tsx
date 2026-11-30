import type { Metadata } from "next";
import Link from "next/link";
import { CabecalhoLinha, GradeMateriais, Portas, type Cartao } from "@/components/Linhas";
import { anoNome, treinoIncluso } from "@/lib/apostilas";
import { MATERIAS, SLUG, anoSlug, type Materia } from "@/lib/data";
import { apostilasDa, gratuitosDa } from "@/lib/linhas";
import { VIVAS } from "@/lib/vivasLista";

export const metadata: Metadata = {
  title: "Atlas Essencial: apostilas de Português, Matemática e Ciências por série e fase",
  description: "Aprender e avançar: apostilas, treinos diários e Laboratórios organizados por matéria, série e fase, da alfabetização ao 5º ano. A primeira fase de cada matéria é gratuita.",
  alternates: { canonical: "/essencial" },
};

const ORDEM: Materia[] = ["por", "mat", "cie"] as Materia[];

export default function Essencial() {
  const aps = apostilasDa("essencial");
  const trs = gratuitosDa("essencial");
  const grupos = ORDEM.flatMap((m) => {
    const anos = [...new Set([...aps.filter((a) => a.materia === m).map((a) => a.ano), ...trs.filter((t) => t.materia === m).map((t) => t.ano!)])].sort();
    return anos.map((ano) => {
      const temas = [...new Set([...aps.filter((a) => a.materia === m && a.ano === ano).map((a) => a.tema), ...trs.filter((t) => t.materia === m && t.ano === ano).map((t) => t.tema!)])].sort((x, y) => x - y);
      const itens: Cartao[] = temas.flatMap((tema) => {
        const a = aps.find((x) => x.materia === m && x.ano === ano && x.tema === tema);
        if (a) return [{ href: `/apostilas/${a.slug}`, titulo: a.titulo, sub: `${a.nomeTema}${treinoIncluso(a.slug) ? " · com treino diário" : ""}`, capa: `/apostilas/${a.slug}/capa.webp`, preco: a.preco, etiqueta: `Fase ${tema}` }];
        const t = trs.find((x) => x.materia === m && x.ano === ano && x.tema === tema);
        return t ? [{ href: `/apostilas/${t.slug}`, titulo: t.titulo.replace("Treino Diário · ", "Treino diário: "), sub: t.subtitulo, capa: `/apostilas/${t.slug}/capa.webp`, etiqueta: `Fase ${tema}` }] : [];
      });
      return { m, ano, itens };
    });
  });
  return (
    <div className="wrap largo">
      <CabecalhoLinha id="essencial" titulo="Aprender e avançar, uma fase de cada vez" lead="Cada matéria é uma trilha dividida em fases, do mais simples ao mais difícil. Cada fase tem apostila, treino diário para fixar e, em muitas, um Laboratório interativo. A primeira fase de cada matéria em cada série é gratuita." />
      <Portas atual="essencial" />

      <h2 className="ini-h"><span className="ini-kick">por onde começar</span><span className="marca">Descubra a fase certa</span></h2>
      <div className="grid2">
        <article className="card"><h3>Diagnóstico gratuito</h3><p>Em 5 minutos, você responde sobre o que a criança já faz e o Atlas mostra a fase de cada matéria, inclusive o que ficou para trás de anos anteriores.</p><div className="row"><Link className="btn small" href="/diagnostico">Fazer o diagnóstico</Link></div></article>
        <article className="card"><h3>Mapa das trilhas</h3><p>Todas as fases de Português, Matemática e Ciências, com livros, filmes, jogos e experimentos para cada uma. Veja o caminho inteiro de uma vez.</p><div className="row"><Link className="btn small ghost" href="/trilhas/portugues/1-ano">Ver o mapa</Link></div></article>
      </div>

      <h2 className="ini-h"><span className="ini-kick">material pronto para imprimir</span><span className="marca">Apostilas por matéria e série</span></h2>
      {grupos.map((g) => (
        <section key={`${g.m}-${g.ano}`} className="linha-grupo">
          <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
            <h3 style={{ margin: 0 }}>{MATERIAS[g.m]} · {anoNome(g.ano)}</h3>
            <Link href={`/trilhas/${SLUG[g.m]}/${anoSlug(g.ano)}`}>Ver a trilha completa →</Link>
          </div>
          <GradeMateriais itens={g.itens} />
        </section>
      ))}

      <h2 className="ini-h"><span className="ini-kick">grátis, no celular ou no computador</span><span className="marca">Laboratórios</span></h2>
      <GradeMateriais itens={VIVAS.filter((v) => v.slug).map((v) => ({ href: `/vivas/${v.slug}`, titulo: v.titulo, sub: `${v.tema} · ${v.desc}`, emoji: v.e }))} />
      <p className="meta">Quer ajuda para montar a rotina? Peça o <Link href="/planejamento">planejamento gratuito</Link>: uma conversa por vídeo e um plano feito para a sua criança.</p>
    </div>
  );
}
