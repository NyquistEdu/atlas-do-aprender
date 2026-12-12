import type { Metadata } from "next";
import Link from "next/link";
import { anoNome } from "@/lib/apostilas";
import { ANOS, MATERIAS } from "@/lib/data";
import { LINHAS } from "@/lib/linhas";
import { jsonLd, url } from "@/lib/seo";
import {
  AMOSTRA_GRATUITA, CAMPANHA, CATALOGO, LIVROS_CAMPANHA, LIVROS_FERIAS, NECESSIDADES, NOVIDADES, PORTAS, TEMAS_ATIVOS, type Produto,
} from "./catalogo";
import Livro from "./Livro";
import PedirApostila from "./PedirApostila";
import Vitrine from "./Vitrine";
import styles from "./livraria.module.css";

const TITLE = "Apostilas Educativas para Imprimir – Alfabetização, Reforço Escolar e Férias | Atlas do Aprender";
const DESCRIPTION = "Encontre apostilas educativas gratuitas e pagas para imprimir. Atividades de alfabetização, Português, Matemática, revisão escolar, férias e materiais temáticos para crianças.";
const PATH = "/apostilas";
const NOME = "Encontre a apostila ideal para seu filho";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website", locale: "pt_BR", siteName: "Atlas do Aprender", title: TITLE, description: DESCRIPTION, url: PATH,
    images: [{ url: "/apostilas/diretorio/ano.webp", width: 1280, height: 720, alt: PORTAS[1].alt }],
  },
};

export const revalidate = 86400;

const ANOS_CATALOGO = [...new Set([...ANOS.map(([ano]) => ano), ...CATALOGO.flatMap((item) => item.anos)])]
  .filter((ano) => CATALOGO.some((item) => item.anos.includes(ano)))
  .map((ano) => ({ id: ano, titulo: ano === "1" ? "1º ano · Alfabetização" : anoNome(ano) }));

const MATERIAS_CATALOGO = [
  ...Object.entries(MATERIAS).map(([id, titulo]) => ({ id, titulo })), { id: "gerais", titulo: "Gerais" },
];

function Estante({ itens, origem, temporada = false }: { itens: Produto[]; origem: string; temporada?: boolean }) {
  return (
    <div className={temporada ? styles.estanteFerias : styles.estante}>
      {itens.map((item) => <Livro key={item.slug} item={item} origem={origem} ferias={temporada && !!item.prepara} />)}
    </div>
  );
}

function Portas({ epoca }: { epoca: boolean }) {
  return (
    <section className={styles.secao} aria-labelledby="portas-titulo">
      <h2 id="portas-titulo">Escolha o que seu filho precisa</h2>
      <div className={styles.portas}>
        {PORTAS.map((porta, indice) => (
          <Link className={styles.porta} data-cor={porta.id} href={porta.href} data-rec={"apostilas/categoria/" + porta.id}
            key={porta.id} aria-labelledby={"porta-" + porta.id} aria-describedby={"descricao-" + porta.id}>
            <div className={styles.ilustracao}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img width={1280} height={720} src={"/apostilas/diretorio/" + porta.id + ".webp"} alt={porta.alt}
                loading={indice === 0 ? "eager" : "lazy"} fetchPriority={indice === 0 ? "high" : undefined} decoding="async" />
              {porta.id === "ferias" && epoca && <span className={styles.selo}>Destaque da temporada</span>}
            </div>
            <div className={styles.portaInfo}>
              <h3 id={"porta-" + porta.id}>{porta.titulo}</h3>
              <p id={"descricao-" + porta.id}>{porta.descricao}</p>
              <span className={styles.portaAcao}>{porta.acao}<span aria-hidden="true">→</span></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Destaques({ epoca }: { epoca: boolean }) {
  return (
    <>
      <Portas epoca={epoca} />
      <section id="ferias" className={styles.temporada} data-ativa={epoca} aria-labelledby="ferias-titulo">
        <div className={styles.temporadaCabecalho}>
          <div>
            <h2 id="ferias-titulo">{epoca ? CAMPANHA.titulo : "Apostilas de Férias"}</h2>
            <p>{CAMPANHA.descricao}</p>
          </div>
          <Link className={styles.primario} href={CAMPANHA.href} data-rec="apostilas/temporada">{CAMPANHA.acao} <span aria-hidden="true">→</span></Link>
        </div>
        <Estante itens={epoca ? LIVROS_CAMPANHA : LIVROS_FERIAS} origem="temporada" temporada />
      </section>
      <section className={styles.secao} aria-labelledby="novidades-titulo">
        <h2 id="novidades-titulo">Novidades do Atlas</h2>
        <Estante itens={NOVIDADES} origem="novidades" />
      </section>
      <section className={styles.secao} aria-labelledby="gratuitas-titulo">
        <h2 id="gratuitas-titulo">Comece gratuitamente</h2>
        <p>Experimente uma apostila em casa e veja como seu filho aprende com ela.</p>
        <Estante itens={AMOSTRA_GRATUITA} origem="gratuitas" />
      </section>
    </>
  );
}

function Reforco() {
  return (
    <section id="reforco" className={styles.secao} aria-labelledby="reforco-titulo">
      <h2 id="reforco-titulo">Em que seu filho precisa de ajuda?</h2>
      <div className={styles.necessidades}>
        {NECESSIDADES.map((n) => (
          <details key={n.slug}>
            <summary>{n.titulo}</summary>
            <ul>
              <li><Link href={n.teste.href} data-rec="apostilas/reforco">{n.teste.titulo}</Link></li>
              {n.materiais.map((item) => <li key={item.slug}><Link href={PATH + "/" + item.slug} data-rec="apostilas/reforco">{item.titulo}</Link></li>)}
              <li><Link href={n.href} data-rec="apostilas/reforco">Veja como ajudar em casa</Link></li>
            </ul>
          </details>
        ))}
        <details>
          <summary>Meu filho tem dificuldade em Matemática</summary>
          <ul>
            <li><Link href="/diagnostico" data-rec="apostilas/reforco">Diagnóstico gratuito</Link></li>
            <li><a href="/apostilas?materia=matematica#catalogo" data-rec="apostilas/reforco/matematica">Apostilas e treinos de Matemática</a></li>
          </ul>
        </details>
      </div>
    </section>
  );
}

export default function Apostilas() {
  const mes = new Intl.DateTimeFormat("en-US", { month: "numeric", timeZone: "America/Fortaleza" }).format(new Date());
  const epoca = CAMPANHA.meses.includes(Number(mes));
  return (
    <div className={styles.livraria}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd([
        {
          "@context": "https://schema.org", "@type": "CollectionPage", name: NOME, description: DESCRIPTION, url: url(PATH), inLanguage: "pt-BR",
          mainEntity: {
            "@type": "ItemList", numberOfItems: CATALOGO.length,
            itemListElement: CATALOGO.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.titulo, url: url(PATH + "/" + item.slug) })),
          },
        },
        {
          "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: url("/") },
            { "@type": "ListItem", position: 2, name: "Apostilas", item: url(PATH) },
          ],
        },
      ])} />
      <nav className={styles.trilha} aria-label="Localização"><Link href="/">Início</Link><span aria-hidden="true">›</span><span aria-current="page">Apostilas</span></nav>
      <Vitrine itens={CATALOGO} anos={ANOS_CATALOGO} materias={MATERIAS_CATALOGO}
        categorias={PORTAS.map(({ id, titulo }) => ({ id, titulo }))} temas={TEMAS_ATIVOS}
        vitrines={<Destaques epoca={epoca} />} reforco={<Reforco />} />
      <nav className={styles.linhas} aria-label="Linhas pedagógicas do Atlas">
        {LINHAS.map((linha) => <Link key={linha.id} href={linha.href}>{linha.nome} <span aria-hidden="true">↗</span></Link>)}
        <Link href="/tematicas">Coleções temáticas <span aria-hidden="true">↗</span></Link>
      </nav>
      <PedirApostila />
      <div className={styles.licenca}>
        <h2>Como funciona</h2>
        <p>O pagamento é feito por Pix, cartão ou boleto numa plataforma segura. Assim que o pagamento é confirmado, o PDF chega no seu e-mail. Você imprime quantas cópias precisar para as crianças da sua casa.</p>
        <p>A licença é para uso pessoal e familiar. Não é permitido revender, compartilhar o arquivo ou distribuir sem autorização. Escolas e professores que quiserem usar com turmas podem escrever para combinar uma licença.</p>
      </div>
    </div>
  );
}
