import Link from "next/link";
import { APOSTILAS, GRATUITOS, TREINOS_DO_KIT, anoNome, treinoIncluso } from "@/lib/apostilas";
import { MATERIAS, SLUG, anoSlug, type Materia } from "@/lib/data";
import { HABILIDADES_DIAG } from "@/lib/diagnostico";
import { VIVAS } from "@/lib/vivasLista";
import { guiaDe } from "@/lib/preocupacoes";

type Passo = { tema: number; slug: string; titulo: string; nomeTema: string; preco: string; tipo: "apostila" | "treino" };

/** Fases da trilha de uma matéria/série que têm material (apostila; se não houver, o treino diário). */
export function fasesDe(materia: Materia, ano: string): Passo[] {
  const temas = [...new Set([
    ...APOSTILAS.filter((a) => a.materia === materia && a.ano === ano).map((a) => a.tema),
    ...[...GRATUITOS, ...TREINOS_DO_KIT].filter((g) => g.materia === materia && g.ano === ano && g.tema).map((g) => g.tema!),
  ])].sort((x, y) => x - y);
  return temas.flatMap((tema): Passo[] => {
    const a = APOSTILAS.find((x) => x.materia === materia && x.ano === ano && x.tema === tema);
    if (a) return [{ tema, slug: a.slug, titulo: a.titulo, nomeTema: a.nomeTema, preco: a.arquivo ? "Grátis" : a.preco, tipo: "apostila" }];
    const g = GRATUITOS.find((x) => x.materia === materia && x.ano === ano && x.tema === tema);
    return g ? [{ tema, slug: g.slug, titulo: g.titulo.replace("Treino Diário · ", ""), nomeTema: g.subtitulo, preco: "Grátis", tipo: "treino" }] : [];
  });
}

/** Faixa "Apostila 2 de 4 · Português · Alfabetização", com todas as fases e anterior/próxima. */
export function Sequencia({ materia, ano, tema }: { materia: Materia; ano: string; tema: number }) {
  const fases = fasesDe(materia, ano);
  const i = fases.findIndex((f) => f.tema === tema);
  if (i < 0 || fases.length < 2) return null;
  const ant = fases[i - 1], prox = fases[i + 1];
  return (
    <nav className="seq" aria-label="Posição na trilha" style={{ ["--sc" as string]: `var(--${materia})` }}>
      <p className="seq-t"><b>Fase {tema}</b> · material {i + 1} de {fases.length} de {MATERIAS[materia]} · {anoNome(ano)}</p>
      <ol className="seq-fases">
        {fases.map((f) => (
          <li key={f.slug} aria-current={f.tema === tema ? "step" : undefined}>
            <Link href={`/apostilas/${f.slug}`} title={`Fase ${f.tema}: ${f.titulo}`}><span>{f.tema}</span><small>{f.titulo}</small></Link>
          </li>
        ))}
      </ol>
      <div className="seq-nav">
        {ant ? <Link href={`/apostilas/${ant.slug}`}>← Fase {ant.tema}: {ant.titulo}</Link> : <span />}
        {prox ? <Link href={`/apostilas/${prox.slug}`}>Fase {prox.tema}: {prox.titulo} →</Link> : <Link href={`/trilhas/${SLUG[materia]}/${anoSlug(ano)}`}>Ver a trilha completa →</Link>}
      </div>
    </nav>
  );
}

/** Teste gratuito que combina com a matéria e a série. */
function testeDe(materia: Materia, ano: string): [string, string, string] | null {
  if (materia === "por" && ano === "1") return ["/consciencia-fonologica", "Teste de consciência fonológica", "10 minutos, só com a voz: rimas, sílabas e sons. Mostra o próximo passo da alfabetização."];
  if (materia === "por") return ["/fluencia", "Teste de fluência leitora", "10 minutos: palavras por minuto, precisão e compreensão."];
  return ["/diagnostico", "Diagnóstico gratuito", "5 minutos para ver em que fase a criança está em Português, Matemática e Ciências."];
}

/** "Próximo passo": a habilidade trabalhada, a próxima fase, o Laboratório e o teste. Não substitui nem esconde o download. */
export function ProximoPasso({ materia, ano, tema, slug }: { materia: Materia; ano: string; tema: number; slug: string }) {
  const fases = fasesDe(materia, ano);
  const i = fases.findIndex((f) => f.tema === tema);
  const prox = i >= 0 ? fases[i + 1] : undefined;
  const hab = HABILIDADES_DIAG[materia]?.find((h) => h.ano === ano && h.tema === tema);
  const viva = VIVAS.find((v) => v.slug && (v.slug === slug || `treino-${v.slug}` === slug));
  const teste = testeDe(materia, ano);
  const itens: { href: string; titulo: string; texto: string; selo: string }[] = [];
  if (prox) itens.push({ href: `/apostilas/${prox.slug}`, titulo: `Fase ${prox.tema}: ${prox.titulo}`, texto: `${prox.nomeTema}${prox.tipo === "apostila" && treinoIncluso(prox.slug) ? ", com treino diário" : ""}.`, selo: prox.preco === "Grátis" ? "Grátis" : prox.preco });
  if (viva) itens.push({ href: `/vivas/${viva.slug}`, titulo: `Laboratório ${viva.titulo}`, texto: "Jogo no celular ou no computador para treinar o mesmo assunto.", selo: "Grátis" });
  if (teste) itens.push({ href: teste[0], titulo: teste[1], texto: teste[2], selo: "Grátis" });
  if (!itens.length) return null;
  return (
    <section className="card prox-passo" style={{ ["--sc" as string]: `var(--${materia})` }}>
      <p className="eyebrow-i" style={{ margin: 0 }}>Depois deste material</p>
      <h3 style={{ margin: 0 }}>Próximo passo</h3>
      {hab && <p style={{ margin: 0 }}><b>O que a criança desenvolve aqui:</b> {hab.frase.charAt(0).toLowerCase() + hab.frase.slice(1)}</p>}
      <div className="prox-itens">
        {itens.map((x) => (
          <Link key={x.href} href={x.href} className="prox-item" data-rec={`proximo ${slug}`}>
            <b>{x.titulo}</b>
            <span>{x.texto}</span>
            <small className={x.selo === "Grátis" ? "gratis" : ""}>{x.selo}</small>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Link para a página-guia da família ligada a este material (Atlas Habilidades). */
export function GuiaFamilia({ slug }: { slug: string }) {
  const g = guiaDe(slug);
  if (!g) return null;
  return (
    <Link href={`/habilidades/${g.slug}`} className="guia-fam" data-rec={`guia ${slug}`}>
      <span aria-hidden="true">{g.emoji}</span>
      <span><small>Guia para a família · Atlas Habilidades</small><b>{g.frase}: entender, testar e treinar em casa →</b></span>
    </Link>
  );
}
