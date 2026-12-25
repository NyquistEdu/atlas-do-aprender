import PerguntasFrequentes from "@/components/PerguntasFrequentes";
import Link from "next/link";
import { url, jsonLd } from "@/lib/seo";
import { seoDe, VIVAS_SEO } from "@/lib/vivasSeo";
import { caminhoGerador } from "@/lib/geradores/catalogo";

/** Gerador de folhas que combina com o tema do Laboratório. */
const GERADOR: Record<string, [string, string]> = {
  ...Object.fromEntries(["ouvir-as-letras", "escrever-o-nome", "ler-o-que-eu-sei"].map((x) => [x, ["caligrafia", "Criar folhas de caligrafia com o nome da criança"]])),
  ...Object.fromEntries(["brincar-com-as-palavras", "sabia-sabia-sabia", "nomear-e-descrever", "alem-do-ba-be-bi"].map((x) => [x, ["caca-palavras", "Criar um caça-palavras para imprimir"]])),
  ...Object.fromEntries(["contar-ate-cem", "juntar-e-tirar", "divide-ai", "contas-grandes", "centavos-e-virgulas", "cem-dez-e-um", "dez-vira-um", "tabuada-sem-decoreba", "mais-ou-menos-mil"].map((x) => [x, ["atividades-de-matematica", "Criar atividades de Matemática para imprimir"]])),
  ...Object.fromEntries(["pedaco-por-pedaco", "metade-e-dois-quartos", "tres-jeitos-de-dizer-metade"].map((x) => [x, ["atividades-de-fracoes", "Criar atividades de frações para imprimir"]])),
};

/** Bloco fixo (renderizado no servidor) embaixo de cada Laboratório: o que a criança aprende, BNCC e perguntas frequentes. */
export default function SobreFase({ slug }: { slug: string }) {
  const s = seoDe(slug);
  const pagina = url(`/vivas/${slug}`);
  // Mesma matéria e mesmo ano primeiro; depois, outras matérias do mesmo ano.
  const outros = VIVAS_SEO.filter((x) => x.slug !== slug && x.ano === s.ano)
    .sort((a, b) => Number(b.materia === s.materia) - Number(a.materia === s.materia)).slice(0, 6);
  const gerador = GERADOR[slug];
  return (
    <section className="viva-sobre" aria-labelledby="sobre-fase">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "LearningResource", "@id": `${pagina}#recurso`, name: `${s.nome} · Laboratório`, headline: s.titulo, description: s.descricao, url: pagina,
            ...(s.apostila ? { image: url(`/apostilas/${s.apostila}/capa.webp`) } : {}), inLanguage: "pt-BR", isAccessibleForFree: true,
            learningResourceType: ["jogo educativo", "atividade interativa"], interactivityType: "active", educationalLevel: `Ensino Fundamental · ${s.ano}`,
            about: s.materia, teaches: s.aprende, typicalAgeRange: `${s.idade[0]}-${s.idade[1]}`,
            audience: { "@type": "EducationalAudience", educationalRole: ["student", "parent", "teacher"] },
            educationalAlignment: s.bncc.map(([codigo, texto]) => ({ "@type": "AlignmentObject", alignmentType: "teaches", educationalFramework: "BNCC", targetName: codigo, targetDescription: texto })),
            author: { "@type": "Person", name: "Stephanie Kamarry" }, publisher: { "@type": "Organization", name: "Atlas do Aprender", url: url("/") },
          },
          { "@type": "FAQPage", mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Atlas do Aprender", item: url("/") },
            { "@type": "ListItem", position: 2, name: "Laboratórios", item: url("/vivas") },
            { "@type": "ListItem", position: 3, name: s.nome, item: pagina },
          ] },
        ],
      })} />
      <h2 id="sobre-fase">Sobre o Laboratório {s.nome}</h2>
      <p className="viva-sobre-tags"><span>{s.materia}</span><span>{s.ano}</span><span>{s.idade[0]} a {s.idade[1]} anos</span><span>grátis, no navegador</span></p>
      <p>{s.intro}</p>
      <div className="viva-sobre-grid">
        <div>
          <h3>O que a criança aprende</h3>
          <ul>{s.aprende.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div>
          <h3>Habilidades da BNCC</h3>
          <ul className="viva-sobre-bncc">{s.bncc.map(([c, t]) => <li key={c}><b>{c}</b> {t}</li>)}</ul>
          <h3>Como usar</h3>
          <p>São 7 telas: capa, laboratório, treino em rodadas de 10, jogo de contexto, situações do dia a dia, desafio do chefão e resumo. Dá para jogar <b>sozinho</b>, ganhando XP e estrelas, ou <b>juntos</b>, Time Sol contra Time Lua, na mesa da cozinha ou na TV da sala de aula.</p>
        </div>
      </div>
      <h3>Perguntas frequentes</h3>
      <PerguntasFrequentes perguntas={s.faq} />
      {outros.length > 0 && <>
        <h3>Outros jogos do mesmo ano</h3>
        <ul>{outros.map((x) => <li key={x.slug}><Link href={`/vivas/${x.slug}`}>{x.nome}</Link>: {x.titulo.split(" online")[0].toLowerCase()}</li>)}</ul>
      </>}
      <p className="viva-sobre-links">
        {s.apostila && <Link href={`/apostilas/${s.apostila}`}>📘 Apostila do tema para imprimir</Link>}
        <Link href={s.trilha}>🗺️ Ver o tema na trilha</Link>
        {gerador && <Link href={caminhoGerador(gerador[0])}>✏️ {gerador[1]}</Link>}
        <Link href="/vivas">✨ Todos os jogos online</Link>
      </p>
    </section>
  );
}
