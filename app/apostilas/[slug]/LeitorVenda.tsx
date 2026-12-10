import Link from "next/link";
import { type Kit } from "@/lib/apostilas";
import { CONTATO } from "@/lib/contato";
import Comprar from "@/components/Comprar";
import { GuiaFamilia } from "@/components/Sequencia";
import styles from "./leitor-venda.module.css";

const legendasDasAmostras = ["Bolo de banana", "Medição de 1 minuto", "O gato Tito", "Guia para o adulto"];

const leituras = [
  { titulo: "A criança escuta", texto: "Você lê o texto em voz alta para mostrar como ele soa, com pausas e expressão." },
  { titulo: "Vocês leem juntos", texto: "A criança acompanha no papel e vocês leem o mesmo texto lado a lado." },
  { titulo: "Ela lê sozinha", texto: "Na terceira leitura, ela tenta por conta própria. Depois, vocês conversam sobre o texto." },
];

export default function LeitorVenda({ kit }: { kit: Kit }) {
  const capa = `/apostilas/${kit.slug}/capa.webp`;
  const amostra = (index: number) => `/apostilas/${kit.slug}/pagina-${index + 1}.webp`;
  const comprar = <Comprar slug={kit.slug} titulo={kit.titulo} checkout={kit.checkout} preco={kit.preco} grande />;

  return (
    <div className={styles.page}>
      <p className={styles.breadcrumb}><Link href="/apostilas">Apostilas</Link> <span aria-hidden="true">/</span> Leitor em 30 Dias</p>
      <section className={styles.hero} aria-labelledby="leitor-titulo">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Fluência leitora para iniciantes</p>
          <h1 id="leitor-titulo">Leitor em<br />30 Dias</h1>
          <p className={styles.intro}>Seu filho já lê, mas ainda vai devagar? Pratiquem juntos por <strong>15 minutos por dia</strong>, com textos curtos e um passo a passo para você acompanhar.</p>
          <div className={styles.actions}>
            {comprar}
            <a className={styles.sampleLink} href="#amostras-leitor">Ver páginas da apostila <span aria-hidden="true">↓</span></a>
          </div>
          <p className={styles.delivery}>PDF para imprimir · Enviado por e-mail após a compra</p>
        </div>
        <div className={styles.stage}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.sheet} src={amostra(0)} alt="" width={566} height={800} aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.cover} src={capa} alt="Capa da apostila Leitor em 30 Dias" width={566} height={800} fetchPriority="high" />
        </div>
      </section>

      <ul className={styles.facts} aria-label="O programa em números">
        <li><strong>24</strong><span>textos inéditos</span></li>
        <li><strong>4</strong><span>semanas com medição</span></li>
        <li><strong>{kit.paginas}</strong><span>páginas em PDF</span></li>
      </ul>

      <section className={styles.section} aria-labelledby="leitor-publico">
        <div className={styles.fit}>
          <h2 id="leitor-publico">Para quem já lê frases e textos curtos</h2>
          <div>
            <p>O programa é para a criança que já consegue ler um texto curto sozinha e precisa praticar para ler com mais naturalidade. Costuma atender do 1º ao 3º ano. O que orienta a escolha é a leitura da criança.</p>
            <p>Em dúvida sobre por onde começar? <Link href="/fluencia">Faça o teste de fluência gratuito</Link>.</p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="leitor-metodo">
        <div className={styles.sectionHeading}>
          <h2 id="leitor-metodo">Um texto, três leituras</h2>
          <p>Você mostra como ler. Aos poucos, a criança assume a leitura.</p>
        </div>
        <ol className={styles.steps}>
          {leituras.map(({ titulo, texto }, i) => (
            <li key={titulo}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} id="amostras-leitor" aria-labelledby="leitor-amostras">
        <div className={styles.sectionHeading}>
          <h2 id="leitor-amostras">Veja a apostila por dentro</h2>
          <p>Toque ou clique em uma página para ampliar.</p>
        </div>
        <ul className={styles.samples}>
          {legendasDasAmostras.map((legenda, i) => (
            <li key={legenda}>
              <a href={amostra(i)} target="_blank" rel="noopener" aria-label={`Ampliar: ${legenda} (nova aba)`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={amostra(i)} alt="" width={566} height={800} loading="lazy" />
                <span>{legenda} <span aria-hidden="true">↗</span></span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.offer} aria-labelledby="leitor-conteudo">
        <div className={styles.contents}>
          <h2 id="leitor-conteudo">O que vem no programa</h2>
          <ul>
            <li><strong>Textos que crescem em dificuldade</strong> Contos, poemas, bilhetes, notícias e instruções, com aquecimento e perguntas para conversar.</li>
            <li><strong>Guia para o adulto</strong> Orientações para acompanhar as três leituras e ajudar quando a criança tropeçar.</li>
            <li><strong>Registro do progresso</strong> Quatro medições de um minuto, nos dias 7, 14, 21 e 28, e um gráfico que a criança pode colorir.</li>
            <li><strong>Encerramento em família</strong> Sarau no dia 29, novo teste no site no dia 30 e certificado.</li>
          </ul>
        </div>
        <div className={styles.buyBox}>
          <h3>Leitor em 30 Dias</h3>
          <p>{kit.paginas} páginas em PDF A4 para imprimir em casa.</p>
          {comprar}
          <p className={styles.delivery}>Pagamento pela Kiwify · Pix, cartão ou boleto</p>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="leitor-faq">
        <h2 id="leitor-faq">Perguntas frequentes</h2>
        <details>
          <summary>Preciso começar no dia 1º do mês?</summary>
          <p>Não. Comece quando quiser e faça uma atividade por dia, seguindo a ordem da apostila.</p>
        </details>
        <details>
          <summary>Como recebo o kit?</summary>
          <p>Depois que o pagamento é confirmado, a plataforma envia o link do PDF para o seu e-mail. No Pix, costuma ser em poucos minutos.</p>
        </details>
        <details>
          <summary>Posso imprimir mais de uma vez?</summary>
          <p>Pode. A licença permite imprimir quantas cópias precisar para as crianças da sua casa, inclusive para repetir no ano que vem.</p>
        </details>
        <details>
          <summary>Sou professora. Posso usar com a turma?</summary>
          <p>A licença comum é só para uso familiar. Para turmas, escreva para {CONTATO.email ? <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a> : "o e-mail do rodapé"} e combinamos uma licença.</p>
        </details>
      </section>
      <div className={styles.tail}>
        <GuiaFamilia slug={kit.slug} />
        <Link href="/apostilas">Ver todas as apostilas</Link>
      </div>
    </div>
  );
}