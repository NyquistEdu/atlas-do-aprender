import Link from "next/link";
import type { Produto } from "./catalogo";
import styles from "./livraria.module.css";

export default function Livro({ item, origem, ferias = false }: { item: Produto; origem: string; ferias?: boolean }) {
  return (
    <article className={styles.livro}>
      <Link href={"/apostilas/" + item.slug} data-rec={"apostilas/" + origem} prefetch={false}
        aria-label={"Conhecer " + item.titulo}>
        <div className={styles.capa}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={"/apostilas/" + item.slug + "/capa.webp"} alt={item.alt} width={566} height={800} loading="lazy" decoding="async" />
        </div>
        <div className={styles.livroInfo}>
          {!ferias && <p className={styles.publico}>{item.publico}</p>}
          <h3>{ferias ? "Preparação para o " + item.prepara + "º ano" : item.titulo}</h3>
          <p>{ferias ? "Revisa o " + item.revisa + "º ano de Português e Matemática." : item.descricao}</p>
          {item.paginas > 0 && <p className={styles.paginas}>{item.paginas} páginas</p>}
          <p className={styles.livroRodape}><strong data-gratis={item.acesso === "gratis"}>{item.preco}</strong><span aria-hidden="true">↗</span></p>
        </div>
      </Link>
    </article>
  );
}
