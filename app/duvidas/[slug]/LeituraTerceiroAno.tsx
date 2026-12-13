import Link from "next/link";
import Comprar from "@/components/Comprar";
import { KITS } from "@/lib/apostilas";
import styles from "./leitura-terceiro-ano.module.css";

const primeiras = KITS.find((kit) => kit.slug === "primeiras-leituras");
const pagina = "/apostilas/primeiras-leituras";

const caminhos = [
  {
    titulo: "Ainda tem dificuldade com rimas e sílabas",
    atividade: "Digam “gato” e batam uma palma para “GA” e outra para “TO”. Repitam com o nome de alguém da família.",
    href: "/consciencia-fonologica",
    link: "Fazer o teste gratuito de consciência fonológica",
  },
  {
    titulo: "Ainda confunde os sons das letras",
    atividade: "Mostre a letra M e façam juntos o som “mmm”. Procurem no cômodo algo que comece com esse som, como mesa ou mochila.",
    href: "/vivas/ouvir-as-letras",
    link: "Praticar no Laboratório gratuito Ouvir as Letras",
  },
  {
    titulo: "Conhece as letras, mas não junta as sílabas",
    atividade: "Escreva MA e LA em dois pedaços de papel. Leiam cada um em voz alta e depois aproxime os papéis para ler MALA.",
    href: "/habilidades/nao-junta-silabas",
    link: "Ver outras atividades para juntar sílabas",
  },
  {
    titulo: "Já lê algumas palavras, mas trava nas frases",
    atividade: "Escolha uma frase curta. Leia em voz alta e peça que a criança acompanhe com o dedo. Depois, leiam juntos e conversem sobre o que a frase diz.",
    href: "/fluencia",
    link: "Fazer o teste gratuito de fluência",
  },
];

export function CaminhosLeitura() {
  return (
    <>
      <div className={styles.caminhos}>
        {caminhos.map(({ titulo, atividade, href, link }) => (
          <details key={titulo}>
            <summary>{titulo}</summary>
            <div className={styles.atividade}>
              <p><strong>Experimente hoje.</strong> {atividade}</p>
              <Link href={href} data-rec="guia 3 ano atividades">{link} <span aria-hidden="true">→</span></Link>
            </div>
          </details>
        ))}
      </div>

      <figure className={styles.silabas}>
        <figcaption>Como juntar duas sílabas</figcaption>
        <div className={styles.fichas} aria-label="MA mais LA forma MALA" role="img">
          <span>MA</span><b>+</b><span>LA</span><b>=</b><strong>MALA</strong>
        </div>
        <p>“Vamos ler cada pedaço. Agora, vamos juntar os dois?”</p>
      </figure>

      {primeiras && (
        <aside className={styles.amostra} aria-labelledby="leitura-amostra">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pagina + "/pagina-2.webp"} alt="Página real de revisão de sílabas da apostila Primeiras Leituras" width={566} height={800} loading="lazy" />
          <div>
            <h3 id="leitura-amostra">Quer mais atividades como esta?</h3>
            <p>A <strong>Primeiras Leituras</strong> reúne atividades de sons, sílabas e primeiras frases para fazer em casa, com orientações para o adulto.</p>
            <Link href={pagina + "#amostras-leitor"} className="btn ghost" data-rec="guia 3 ano amostra">Ver as páginas da apostila <span aria-hidden="true">→</span></Link>
          </div>
        </aside>
      )}
    </>
  );
}

export function EscolaEApostila() {
  return (
    <>
      <section className={styles.escola} aria-labelledby="leitura-escola">
        <h2 id="leitura-escola">O que dizer à professora?</h2>
        <p>Você pode adaptar esta mensagem ao que observou em casa.</p>
        <blockquote>“Em casa, percebo que meu filho reconhece algumas letras, mas trava para juntar os sons. O que você observa em sala? Qual habilidade podemos praticar juntos nesta semana?”</blockquote>
      </section>

      {primeiras?.checkout && (
        <section className={styles.oferta} aria-labelledby="leitura-oferta">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pagina + "/capa.webp"} alt="Capa da apostila Primeiras Leituras" width={566} height={800} loading="lazy" />
          <div>
            <h2 id="leitura-oferta">Quer um passo a passo para praticar em casa?</h2>
            <p>Se seu filho conhece algumas letras e ainda precisa de ajuda para juntar os sons, a <strong>Primeiras Leituras</strong> organiza o que fazer a cada dia.</p>
            <ul>
              <li>{primeiras.paginas} páginas em PDF para imprimir.</li>
              <li>Atividades de cerca de 15 minutos, dos sons das letras às primeiras frases.</li>
              <li>Jogos de revisão e orientações para acompanhar a criança.</li>
            </ul>
            <Comprar slug={primeiras.slug} titulo={primeiras.titulo} checkout={primeiras.checkout} preco={primeiras.preco} />
          </div>
        </section>
      )}
    </>
  );
}
