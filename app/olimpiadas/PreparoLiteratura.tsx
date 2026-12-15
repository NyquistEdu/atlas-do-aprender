import Image from "next/image";
import Link from "next/link";
import BaixarComLogin from "@/components/BaixarComLogin";
import { emBreve } from "@/lib/emBreve";
import { materialCandura19 } from "@/lib/candura19";
import { KITS } from "@/lib/apostilas";
import { MATERIAIS } from "@/lib/olimpiadas";
import AvisoCandura from "./AvisoCandura";
import styles from "./olimpiadas.module.css";

export default function PreparoLiteratura() {
  const rapunzel = KITS.find((kit) => kit.slug === "rapunzel-olimpiada" && kit.checkout);
  const kitCandura = KITS.find((kit) => kit.slug === "e-para-o-meu-bem-olimpiada" && kit.checkout);
  const candura = kitCandura ? { slug: kitCandura.slug, preco: kitCandura.preco } : materialCandura19();
  return (
    <section id="preparo-literatura" className={styles.resultados} aria-labelledby="literatura-titulo">
      <header>
        <h2 id="literatura-titulo">Prepare-se para a Olimpíada de Literatura</h2>
        <p className="lead">Edição de férias · prova em 2 de fevereiro de 2027. Os materiais do Atlas são independentes da organização.</p>
      </header>
      <div className={styles.literatura}>
        <article className={`card ${styles.mirim}`}>
          <div>
            <p className={styles.categoria}>Mirim 29 · até 12 anos</p>
            <h3>Rapunzel</h3>
            <p>Mapa das cenas, leitura guiada, atividades e dois simulados para praticar a consulta ao texto.</p>
            {rapunzel && <div className={styles.compra}>
              <strong>{rapunzel.preco}</strong>
              <Link className="btn" href={`/apostilas/${rapunzel.slug}`}>Ver o kit de Rapunzel</Link>
            </div>}
            <a href="https://www.olimpiadadeliteratura.com.br/competicao/rapunzel">Site oficial da Mirim</a>
          </div>
          {rapunzel && <Image src={`/apostilas/${rapunzel.slug}/capa.webp`} alt="Capa do kit de preparação de Rapunzel" width={800} height={1131} unoptimized />}
        </article>
        <article id="candura" className={`card ${styles.candura}${kitCandura ? ` ${styles.comKit}` : ""}`}>
          <div>
            <p className={styles.categoria}>Candura 19 · até 9 anos</p>
            <h3>É para o meu bem</h3>
            {kitCandura
              ? <p>Livro de Fernanda Witwytzky. Mapa das cenas, leitura guiada, atividades e dois simulados para praticar a consulta ao livro.</p>
              : <p>Livro de Fernanda Witwytzky.</p>}
            {candura
              ? <div className={styles.compra}>
                  {kitCandura && <strong>{candura.preco}</strong>}
                  <Link className="btn" href={`/apostilas/${candura.slug}`}>{kitCandura ? "Ver o kit da Candura" : `Ver o material da Candura · ${candura.preco}`}</Link>
                </div>
              : <p><span className={styles.breve}>Material do Atlas em breve</span></p>}
            <AvisoCandura disponivel={!!candura} />
            <a href="https://www.olimpiadadeliteratura.com.br/competicao/e-para-o-meu-bem">Site oficial da Candura</a>
          </div>
          {kitCandura && <Image src={`/apostilas/${kitCandura.slug}/capa.webp`} alt="Capa do kit de preparação de É para o meu bem" width={800} height={1131} unoptimized />}
        </article>
      </div>
      <details className={`card ${styles.arquivo}`}>
        <summary>Materiais gratuitos de edições anteriores</summary>
        <div className={styles.arquivoGrid}>
          {MATERIAIS.map((material) => (
            <article className="card" key={material.slug}>
              <p className="meta">{material.competicao}</p>
              <h3>{material.titulo}</h3>
              <p>{material.resumo}</p>
              <div className={styles.acoes}>
                <Link className="btn small ghost" href={`/apostilas/olimpiada-${material.slug}`}>Ver páginas</Link>
                {!emBreve(material.arquivo) && <BaixarComLogin className="btn small" href={material.arquivo} nome={material.nomeArquivo} titulo={material.titulo} />}
              </div>
            </article>
          ))}
        </div>
      </details>
    </section>
  );
}
