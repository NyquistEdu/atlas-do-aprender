import Link from "next/link";
import type { ReactNode } from "react";
import { BNCC_ANGULOS, LAB_ANGULOS, PECAS_ANGULOS } from "@/lib/angulos";
import type { ProdutoLoja } from "@/lib/loja";
import { FotoAngulos, FOTOS_ANGULOS, LinksArtigosAngulos } from "@/components/angulos/RecursosAngulos";
import styles from "@/components/angulos/angulos.module.css";

export default function KitAngulos({ produto, comprar }: { produto: ProdutoLoja; comprar: ReactNode }) {
  return (
    <>
      <p className="meta"><Link href="/loja">Loja</Link> › Matemática</p>
      <div className={styles.kitTopo}>
        <div className="produto-txt">
          <div className="tags"><span className="tag">Matemática</span><span className="tag">{produto.idade}</span></div>
          <h1 className="hero-t">{produto.nome}</h1>
          <p className="lead">Compare as aberturas com peças em 3D, encaixe os ângulos nos cantos das figuras e descubra como duas peças formam uma volta inteira.</p>
          {comprar}
          <Link href={LAB_ANGULOS}>Testar as aberturas no laboratório gratuito</Link>
        </div>
        <div className={styles.kitCapa}><FotoAngulos indice={0} sizes="(max-width: 720px) 94vw, 440px" destaque /></div>
      </div>

      <section className="card">
        <h2>O que vem na caixa</h2>
        <ul className="dentro">
          <li>Cinco molduras: triângulo, quadrado, paralelogramo, hexágono e círculo.</li>
          {PECAS_ANGULOS.map(({ graus, quantidade }) => <li key={graus}>{quantidade} {quantidade === 1 ? "peça" : "peças"} de {graus}°</li>)}
          <li>Um cubo e uma pirâmide vazados.</li>
        </ul>
        <div className={styles.fotos}>
          {FOTOS_ANGULOS.slice(1).map(({ src, legenda }, i) => (
            <figure key={src}><FotoAngulos indice={i + 1} /><figcaption>{legenda}</figcaption></figure>
          ))}
        </div>
      </section>
      <section className="card">
        <h2>Experimente três formas de usar</h2>
        <ol className="dentro">
          <li><strong>Em casa, procure o canto reto.</strong> Encaixe 90° no quadrado. Depois compare a abertura com a quina de um livro.</li>
          <li><strong>Na sala, compare cantos.</strong> Em duplas, use 60° e 120° no paralelogramo. Peça que cada criança aponte um canto mais fechado e outro mais aberto que 90° e explique como conferiu.</li>
          <li><strong>Complete a volta.</strong> Coloque 300° no círculo e descubra qual peça cabe no espaço restante. Teste também 270° + 90° e 240° + 120°.</li>
        </ol>
        <h3>O que essas montagens permitem explorar</h3>
        <p>As peças servem de referência para comparar aberturas, reconhecer o ângulo reto e explicar a distância até uma volta completa. O cubo e a pirâmide ajudam a apontar faces, arestas e vértices em sólidos.</p>
      </section>
      <section className="card">
        <h2>Relação com a BNCC</h2>
        <p><strong>4º ano · EF04MA18.</strong> Use a peça de 90° ou um esquadro de papel para identificar ângulos retos e não retos nas molduras poligonais.</p>
        <p><strong>5º ano · EF05MA17.</strong> Compare as molduras dos polígonos contando lados e vértices e observando seus ângulos. Peça à turma para desenhar as figuras que comparou.</p>
        <p><a href={BNCC_ANGULOS.url}>Consultar a BNCC do Ministério da Educação</a></p>
      </section>
      <section className="card">
        <h2>Guias e materiais gratuitos para usar com o kit</h2>
        <LinksArtigosAngulos />
        <div className="row">
          <Link className="btn ghost" href={LAB_ANGULOS}>Abrir laboratório interativo</Link>
          <Link className="btn ghost" href={LAB_ANGULOS + "#atividades-para-imprimir"}>Ver atividades em PDF</Link>
        </div>
      </section>
      <section className="card loja-comprar-fim">
        <h2>Leve o kit físico para casa ou para a escola</h2>
        {comprar}
      </section>
    </>
  );
}
