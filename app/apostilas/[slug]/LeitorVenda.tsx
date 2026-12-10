import Link from "next/link";
import { type Kit } from "@/lib/apostilas";
import { CONTATO } from "@/lib/contato";
import Comprar from "@/components/Comprar";
import { GuiaFamilia } from "@/components/Sequencia";
import styles from "./leitor-venda.module.css";

const leitor = {
  titulo: "Leitor em 30 Dias",
  linhasTitulo: ["Leitor em", "30 Dias"] as const,
  chamada: "Fluência leitora para iniciantes",
  pergunta: "Seu filho já lê, mas ainda vai devagar?",
  pratica: "Pratiquem juntos por",
  complemento: "com textos curtos e um passo a passo para você acompanhar.",
  destaques: [{ valor: "24", rotulo: "textos inéditos" }, { valor: "4", rotulo: "semanas com medição" }],
  publicoTitulo: "Para quem já lê frases e textos curtos",
  publico: "O programa é para a criança que já consegue ler um texto curto sozinha e precisa praticar para ler com mais naturalidade. Costuma atender do 1º ao 3º ano. O que orienta a escolha é a leitura da criança.",
  metodoTitulo: "Um texto, três leituras",
  metodo: "Você mostra como ler. Aos poucos, a criança assume a leitura.",
  etapas: [
    { titulo: "A criança escuta", texto: "Você lê o texto em voz alta para mostrar como ele soa, com pausas e expressão." },
    { titulo: "Vocês leem juntos", texto: "A criança acompanha no papel e vocês leem o mesmo texto lado a lado." },
    { titulo: "Ela lê sozinha", texto: "Na terceira leitura, ela tenta por conta própria. Depois, vocês conversam sobre o texto." },
  ],
  amostras: ["Bolo de banana", "Medição de 1 minuto", "O gato Tito", "Guia para o adulto"],
  conteudo: [
    { titulo: "Textos que crescem em dificuldade", texto: "Contos, poemas, bilhetes, notícias e instruções, com aquecimento e perguntas para conversar." },
    { titulo: "Guia para o adulto", texto: "Orientações para acompanhar as três leituras e ajudar quando a criança tropeçar." },
    { titulo: "Registro do progresso", texto: "Quatro medições de um minuto, nos dias 7, 14, 21 e 28, e um gráfico que a criança pode colorir." },
    { titulo: "Encerramento em família", texto: "Sarau no dia 29, novo teste no site no dia 30 e certificado." },
  ],
};

const primeiras = {
  titulo: "Primeiras Leituras",
  linhasTitulo: ["Primeiras", "Leituras"] as const,
  chamada: "Alfabetização · Primeiros passos",
  pergunta: "Seu filho conhece algumas letras e está aprendendo a juntar os sons?",
  pratica: "Brinquem com letras e sílabas por",
  complemento: "até chegar às primeiras palavras, frases e uma história inteira.",
  destaques: [{ valor: "20", rotulo: "sons e dígrafos" }, { valor: "4", rotulo: "semanas de prática" }],
  publicoTitulo: "Para quem está começando a juntar os sons",
  publico: "A apostila é para a criança que ainda está aprendendo como os sons das letras formam sílabas e palavras. É uma etapa comum no fim da educação infantil e no 1º ano. As atividades partem dos sons já praticados.",
  metodoTitulo: "Do som da letra à primeira frase",
  metodo: "A cada atividade, vocês praticam um som e usam o que a criança já aprendeu.",
  etapas: [
    { titulo: "Escutem o som", texto: "O guia mostra como apresentar o som da letra. Vocês dizem o som juntos e observam como a boca se move." },
    { titulo: "Juntem as sílabas", texto: "A criança combina os sons, lê sílabas em ordens diferentes e forma palavras." },
    { titulo: "Leiam e brinquem", texto: "A criança tenta ler uma frase com as letras já praticadas e termina com um jogo curto." },
  ],
  amostras: ["O som do M", "Revisão de sílabas", "Conquista de 1 minuto", "Como ajudar a juntar os sons"],
  conteudo: [
    { titulo: "20 sons e dígrafos em sequência", texto: "Atividades para ligar letras a sons, juntar sílabas e ler palavras e frases." },
    { titulo: "Guia para o adulto", texto: "Orientações para mostrar os sons, ajudar a juntá-los e lidar com as trocas de letras." },
    { titulo: "Jogos de revisão e primeira história", texto: "Bingo de sílabas, palavras para completar e uma história inteira no dia 27." },
    { titulo: "Acompanhamento e certificado", texto: "Quatro leituras de um minuto, um gráfico para pintar, festa da leitura e um novo teste no dia 30." },
  ],
};

export default function LeitorVenda({ kit }: { kit: Kit }) {
  const pagina = kit.slug === "primeiras-leituras" ? primeiras : leitor;
  const capa = `/apostilas/${kit.slug}/capa.webp`;
  const amostra = (index: number) => `/apostilas/${kit.slug}/pagina-${index + 1}.webp`;
  const comprar = <Comprar slug={kit.slug} titulo={kit.titulo} checkout={kit.checkout} preco={kit.preco} grande />;

  return (
    <div className={styles.page} data-produto={kit.slug}>
      <p className={styles.breadcrumb}><Link href="/apostilas">Apostilas</Link> <span aria-hidden="true">/</span> {pagina.titulo}</p>
      <section className={styles.hero} aria-labelledby="leitor-titulo">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{pagina.chamada}</p>
          <h1 id="leitor-titulo">{pagina.linhasTitulo[0]}<br />{pagina.linhasTitulo[1]}</h1>
          <p className={styles.intro}>{pagina.pergunta} {pagina.pratica} <strong>15 minutos por dia</strong>, {pagina.complemento}</p>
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
          <img className={styles.cover} src={capa} alt={`Capa da apostila ${pagina.titulo}`} width={566} height={800} fetchPriority="high" />
        </div>
      </section>

      <ul className={styles.facts} aria-label="O programa em números">
        {pagina.destaques.map(({ valor, rotulo }) => (
          <li key={rotulo}><strong>{valor}</strong><span>{rotulo}</span></li>
        ))}
        <li><strong>{kit.paginas}</strong><span>páginas em PDF</span></li>
      </ul>

      <section className={styles.section} aria-labelledby="leitor-publico">
        <div className={styles.fit}>
          <h2 id="leitor-publico">{pagina.publicoTitulo}</h2>
          <div>
            <p>{pagina.publico}</p>
            <p>Em dúvida sobre por onde começar? <Link href="/fluencia">Faça o teste de fluência gratuito</Link>.</p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="leitor-metodo">
        <div className={styles.sectionHeading}>
          <h2 id="leitor-metodo">{pagina.metodoTitulo}</h2>
          <p>{pagina.metodo}</p>
        </div>
        <ol className={styles.steps}>
          {pagina.etapas.map(({ titulo, texto }, i) => (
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
          {pagina.amostras.map((legenda, i) => (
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
            {pagina.conteudo.map(({ titulo, texto }) => (
              <li key={titulo}><strong>{titulo}</strong> {texto}</li>
            ))}
          </ul>
        </div>
        <div className={styles.buyBox}>
          <h3>{pagina.titulo}</h3>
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