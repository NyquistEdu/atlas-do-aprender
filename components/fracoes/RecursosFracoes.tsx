import Image from "next/image";
import Link from "next/link";
import { APOSTILA_FRACOES, ARTIGOS_FRACOES, FOTO_FRACOES, JOGO_FRACOES, LAB_FRACOES, PDF_FRACOES } from "@/lib/fracoes";
import type { Fracao } from "@/lib/matematica-fracoes";
import { escrita } from "@/lib/matematica-fracoes";
import { DiagramaFracao } from "./Diagramas";
import styles from "./fracoes.module.css";

export function FotoFracoes({ destaque = false }: { destaque?: boolean }) {
  return <Image src={FOTO_FRACOES} alt="Imagem do catálogo com o tabuleiro e os seis círculos identificados do Jogo de Frações" width={800} height={800} sizes={destaque?"(max-width: 680px) 92vw, 440px":"(max-width: 450px) 224px, 208px"} priority={destaque} />;
}

export function LinksGuiasFracoes() {
  return <nav aria-label="Guias de frações"><ul className="dentro">
    {ARTIGOS_FRACOES.map(([slug, label])=><li key={slug}><Link href={"/duvidas/"+slug}>{label}</Link></li>)}
  </ul></nav>;
}

export function LinksFracoes({ origem, omitir }: { origem: string; omitir?: string }) {
  const links = [[LAB_FRACOES,"Abrir o Laboratório de Frações"],[PDF_FRACOES,"Ver as 20 atividades grátis"],[APOSTILA_FRACOES,"Conhecer Pedaço por Pedaço"]];
  return <div className="row">{links.filter(([href])=>href!==omitir).map(([href, texto])=><Link key={href} className="btn ghost small" href={href} data-rec={origem}>{texto}</Link>)}</div>;
}

export function RecomendarFracoes({ origem, texto, omitir }: { origem: string; texto: string; omitir?: string }) {
  return <aside className={`card ${styles.destaque}`} aria-label="Materiais para praticar frações">
    <FotoFracoes/>
    <div>
      <h2>Do encaixe ao caderno</h2>
      <p>{texto}</p>
      <p>O jogo físico permite montar e comparar as peças. A apostila <em>Pedaço por Pedaço</em> traz registros, recortes e atividades para o 3º ano.</p>
      <Link className="btn small" data-rec={origem} href={JOGO_FRACOES}>Ver o Jogo de Frações</Link>
      <LinksFracoes origem={origem} omitir={omitir}/>
    </div>
  </aside>;
}

const FIGURAS: Fracao[][] = [
  [[1,3],[1,5],[3,4]], [[1,2],[1,3],[1,6]], [[1,5],[3,5],[3,4]],
  [[3,4],[4,4],[5,4]], [[1,2],[2,4],[3,6],[1,3],[2,6],[2,3],[4,6]], [[1,2],[2,4],[3,6]],
];

const PRATICA = [
  "Separe a metade azul, dois quartos verdes e três sextos amarelos do tabuleiro da foto. Alinhe as peças para comparar quanto do mesmo círculo elas ocupam.",
  "Retire as seis peças amarelas mostradas na foto, remonte o círculo e pergunte como nomear uma parte. Em seguida, repita a partilha com seis grupos de tampinhas.",
  "Escolha o círculo de quintos da foto. Conte uma peça e depois três. Registre 1/5 e 3/5, começando no mesmo zero da reta.",
  "Compare a abertura ocupada por três quartos e cinco sextos nas peças da foto. Depois, desenhe os mesmos inteiros em doze partes para justificar a comparação.",
  "Alinhe no mesmo centro a metade azul e dois quartos verdes. Repita com três sextos amarelos. O desenho acima registra a mesma quantidade em três partições.",
  "Reserve o tabuleiro da foto para uma estação de conferência. Durante a rotação, metade da equipe organiza as peças e a outra registra a montagem no papel.",
];

export function FigurasArtigoFracoes({ indice }: { indice: number }) {
  return <section className="ag-sec"><h2 className="ini-h">Veja as partes no mesmo inteiro</h2><div className={styles.grade}>
    {FIGURAS[indice].map(v=><figure key={escrita(v)}><DiagramaFracao valor={v}/><figcaption>{escrita(v)}</figcaption></figure>)}
  </div></section>;
}

export function ApoioArtigoFracoes({ indice }: { indice: number }) {
  return <RecomendarFracoes origem={ARTIGOS_FRACOES[indice][0]} texto={PRATICA[indice]}/>;
}
