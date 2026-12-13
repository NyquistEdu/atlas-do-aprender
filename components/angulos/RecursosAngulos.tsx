import Image from "next/image";
import Link from "next/link";
import BaixarComLogin from "@/components/BaixarComLogin";
import { ARTIGOS_ANGULOS, KIT_ANGULOS, LAB_ANGULOS, PDF_ANGULOS, TIPOS_ANGULOS } from "@/lib/angulos";
import Transferidor from "./Transferidor";
import styles from "./angulos.module.css";

export const FOTOS_ANGULOS = [
  { src: "/loja/kit-de-angulos.webp", alt: "Peças coloridas, molduras e cubo vazado sobre fundo escuro", legenda: "Peças e molduras do kit" },
  { src: "/loja/kit-de-angulos-2.webp", alt: "Peças encaixadas no hexágono, no triângulo e no quadrado", legenda: "Encaixes de 120°, 60° e 90°" },
  { src: "/loja/kit-de-angulos-3.webp", alt: "Pirâmide e cubo vazados ao lado de peças angulares", legenda: "Cubo e pirâmide vazados" },
  { src: "/loja/kit-de-angulos-4.webp", alt: "Paralelogramo com peças de 60° e 120° nos cantos", legenda: "Dois tipos de canto no paralelogramo" },
  { src: "/loja/kit-de-angulos-5.webp", alt: "Peças de 300° e 60° encaixadas na moldura circular", legenda: "300° + 60° completam 360°" },
];

export function FotoAngulos({ indice, sizes = "(max-width: 480px) 85vw, 288px", destaque = false }: { indice: number; sizes?: string; destaque?: boolean }) {
  const { src, alt } = FOTOS_ANGULOS[indice];
  return <Image src={src} alt={alt} width={800} height={800} sizes={sizes} priority={destaque} />;
}

export function FolhasAngulos() {
  return (
    <section className="card" id="atividades-para-imprimir" aria-labelledby="titulo-atividades-angulos">
      <h2 id="titulo-atividades-angulos">10 atividades de ângulos para imprimir</h2>
      <p>PDF gratuito para o 4º e 5º ano, com desenhos, espaço para responder e gabarito. Dá para fazer com os materiais de casa.</p>
      <BaixarComLogin href={PDF_ANGULOS} titulo="10 atividades sobre ângulos" exigirConta>Baixar PDF gratuito</BaixarComLogin>
      <p className="meta">Entre com seu e-mail para baixar. O acesso é grátis.</p>
    </section>
  );
}

export function RecomendarKitAngulos({ origem, foto, texto }: { origem: string; foto: number; texto: string }) {
  return (
    <aside className={`card ${styles.recurso}`} aria-label="Kit físico de ângulos">
      <FotoAngulos indice={foto} />
      <div>
        <h2>Experimente com o kit físico</h2>
        <p>{texto}</p>
        <Link className="btn small" href={KIT_ANGULOS} data-rec={origem}>Ver o Kit de Ângulos</Link>
      </div>
    </aside>
  );
}

export function LinksArtigosAngulos() {
  return (
    <nav aria-label="Guias de ângulos">
      <ul className="dentro">{ARTIGOS_ANGULOS.map(({ slug, label }) => <li key={slug}><Link href={`/duvidas/${slug}`}>{label}</Link></li>)}</ul>
    </nav>
  );
}

const ATIVIDADES_COM_KIT = [
  { foto: 4, proposta: "Na foto, a peça azul de 300° e a peça rosa de 60° dividem a mesma moldura. Deixe a peça de 300° no círculo e peça à criança que encontre o pedaço que falta." },
  { foto: 3, proposta: "Compare as pontas do paralelogramo da foto com o canto de uma folha. As peças de 60° e 120° mostram os dois tipos de canto dessa moldura." },
  { foto: 1, proposta: "Monte uma estação de conferência com as molduras da foto. A turma pode testar a peça de 90° no quadrado depois de comparar os cantos com a dobradura." },
  { foto: 1, proposta: "A foto mostra 60° no triângulo, 90° no quadrado e 120° no hexágono. Para comparar no mesmo vértice, retire uma peça de cada encaixe e alinhe um lado de cada peça." },
  { foto: 4, proposta: "Observe a fronteira entre as peças de 60° e 300° na foto. Elas partem do mesmo centro e ocupam lados diferentes da abertura, preenchendo 360° juntas." },
];

const DIAGRAMAS = [[60, 90, 180], [60, 90, 120], [60, 90, 120], [90, 120, 240], TIPOS_ANGULOS.map(({ exemplo }) => exemplo)];

export function FigurasArtigoAngulos({ indice }: { indice: number }) {
  return (
    <section className="ag-sec" aria-label="Exemplos ilustrados de aberturas">
      <h2 className="ini-h">Compare as aberturas</h2>
      <div className={styles.grade}>
        {DIAGRAMAS[indice].map((graus) => {
          const tipo = TIPOS_ANGULOS.find(({ exemplo }) => exemplo === graus);
          return <figure key={graus}>
            <Transferidor graus={graus} rotulo={`Abertura de ${graus} graus`} />
            <figcaption>{graus}° · {tipo?.nome}</figcaption>
          </figure>;
        })}
      </div>
    </section>
  );
}

export function RecursosArtigoAngulos({ indice }: { indice: number }) {
  const { foto, proposta } = ATIVIDADES_COM_KIT[indice];
  return (
    <>
      <RecomendarKitAngulos origem={ARTIGOS_ANGULOS[indice].slug} foto={foto} texto={proposta} />
      <div className="row"><Link className="btn ghost" href={LAB_ANGULOS}>Experimentar o Laboratório de Ângulos</Link></div>
      <FolhasAngulos />
    </>
  );
}
