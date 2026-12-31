import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LOJA, aVenda, produtoPorSlug, type ProdutoLoja } from "@/lib/loja";
import { LAB_ANGULOS } from "@/lib/angulos";
import { LAB_FRACOES } from "@/lib/fracoes";
import CatalogoLoja, { type Assunto } from "./CatalogoLoja";
import styles from "./loja.module.css";

export const metadata: Metadata = {
  title: "Loja de jogos educativos do Atlas do Aprender",
  description: "Encontre jogos educativos de matemática, letras e corpo humano. Compare preços e conheça os kits de frações e de ângulos em 3D.",
  alternates: { canonical: "/loja" },
};

const VITRINE: Record<string, { nome: string; descricao: string }> = {
  "constelacoes-do-brasil": { nome: "Constelações do Brasil", descricao: "A onça mostra o cartão e você monta o céu do Brasil. Com caderno grátis." },
  "tabuada-de-quadradinhos": { nome: "Tabuada de Quadradinhos", descricao: "A cobrinha abraça a conta e você vê os quadradinhos. Com caderno grátis." },
  "regua-do-valor": { nome: "Régua do Valor", descricao: "Empurre as tiras, monte o número e veja quanto vale cada algarismo. Com caderno grátis." },
  "gabarito-da-chave": { nome: "Gabarito da Chave", descricao: "Arme divisões e multiplicações com cada algarismo no lugar. Com caderno grátis." },
  "abre-angulo": { nome: "Abre-Ângulo", descricao: "Encoste, abra e leia os ângulos do papel e da casa. Com caderno grátis." },
  "kit-contar-ate-cem": { nome: "Kit Contar até Cem", descricao: "Encha o quadro de dez e passeie pelo quadro dos 100. Com caderno grátis." },
  "planificacoes-do-cubo": { nome: "As 11 Planificações do Cubo", descricao: "Dobre, feche e descubra as onze maneiras de abrir um cubo. Com caderno grátis." },
  "pequenos-invisiveis": { nome: "Pequenos Invisíveis", descricao: "Abra a bactéria, o fungo e o vírus e dê nome às partes. Com caderno grátis." },
  "kit-de-fracoes": { nome: "Kit de Frações em Barras", descricao: "Compare, troque e some pedaços com 39 barras coloridas. Com caderno grátis." },
  "regua-dos-verbos": { nome: "Régua dos Verbos", descricao: "Puxe o cartão e descubra a terminação do verbo. Com caderno grátis." },
  "jogo-de-fracoes": { nome: "Jogo de Frações em 3D", descricao: "Monte inteiros e compare frações com seis círculos de encaixe." },
  "kit-de-angulos": { nome: "Kit de Ângulos de 0° a 360°", descricao: "Encaixe peças para comparar aberturas e completar uma volta inteira." },
  "domino-matematico": { nome: "Dominó Matemático", descricao: "Some ou subtraia para encontrar a peça que encaixa." },
  giragenio: { nome: "GiraGênio da Tabuada", descricao: "Gire as engrenagens e resolva contas de multiplicar e dividir." },
  "esqueleto-3d": { nome: "Esqueleto Humano em 3D", descricao: "Monte o esqueleto e descubra como os ossos se encaixam." },
  "quebra-cabeca-deslizante-natal": { nome: "Quebra-Cabeças de Natal", descricao: "Deslize as peças para montar o Papai Noel e o elfo." },
  "quebra-cabeca-deslizante-numeros-e-letras": { nome: "Quebra-Cabeça de Números e Letras", descricao: "Coloque letras de um lado e números do outro em ordem." },
};

const DESTAQUES = [
  { slug: "jogo-de-fracoes", lab: LAB_FRACOES, textoLab: "Testar frações no laboratório", classe: styles.fracoes },
  { slug: "kit-de-angulos", lab: LAB_ANGULOS, textoLab: "Testar ângulos no laboratório", classe: styles.angulos },
];

function assuntos(produto: ProdutoLoja): Assunto[] {
  const areas = new Set([produto.area, ...produto.temas.map(([materia]) => materia)]);
  return [areas.has("mat") && "matematica", areas.has("por") && "letras", areas.has("cie") && "corpo"]
    .filter((assunto): assunto is Assunto => Boolean(assunto));
}

function ImagemJogo({ produto, destaque = false }: { produto: ProdutoLoja; destaque?: boolean }) {
  return <div className={styles.media}>
    {produto.fotos ? <Image src={`/loja/${produto.slug}.webp`} width={800} height={800}
      alt={produto.nome}
      sizes={destaque ? "(max-width: 670px) 94vw, (max-width: 1100px) 24vw, 220px" : "(max-width: 670px) 46vw, (max-width: 940px) 46vw, 360px"} />
      : <span className={styles.icone} aria-hidden="true">{produto.emoji}</span>}
  </div>;
}

function FichaCurta({ produto }: { produto: ProdutoLoja }) {
  const { nome, descricao } = VITRINE[produto.slug] ?? { nome: produto.nome, descricao: produto.trabalha[0] };
  return <article id={produto.slug} className={styles.cartao}>
    <ImagemJogo produto={produto} />
    <div className={styles.ficha}>
      <h3>{nome}</h3>
      <p className={styles.idade}>{produto.idade}</p>
      <p className={styles.descricao}>{descricao}</p>
      <div className={styles.rodapeFicha}>
        {produto.preco && <strong className={styles.preco}>R$ {produto.preco}</strong>}
        {!aVenda(produto) && <strong>Em breve</strong>}
        <Link className={`btn small ${styles.verJogo}`} href={`/loja/${produto.slug}`} aria-label={`Ver jogo: ${nome}`}>Ver jogo</Link>
      </div>
    </div>
  </article>;
}

export default function Loja() {
  // Quem ainda só tem imagem do projeto (sem foto de verdade) vai para o fim. Ao pôr a foto, tire o imagemDoProjeto do produto e ele sobe.
  const naOrdem = [...LOJA].sort((a, b) => Number(!!a.imagemDoProjeto) - Number(!!b.imagemDoProjeto));
  const itens = naOrdem.map((produto) => ({ slug: produto.slug, assuntos: assuntos(produto), cartao: <FichaCurta produto={produto} /> }));
  return <div className={`wrap largo ${styles.loja}`}>
    <header className={styles.abertura}>
      <h1 className="hero-t">Loja do Atlas</h1>
      <p className="lead">Jogos educativos para explorar matemática, letras e ciências em casa ou na sala de aula.</p>
    </header>

    <section aria-labelledby="loja-destaques" className={styles.secao}>
      <h2 id="loja-destaques">Em destaque</h2>
      <div className={styles.destaques}>
        {DESTAQUES.map(({ slug, lab, textoLab, classe }) => {
          const produto = produtoPorSlug(slug);
          if (!produto) return null;
          const { nome, descricao } = VITRINE[slug];
          return <article key={slug} className={`${styles.destaque} ${classe}`}>
            <ImagemJogo produto={produto} destaque />
            <div className={styles.destaqueTexto}>
              <h3>{nome}</h3>
              <p>{descricao}</p>
              {produto.preco && <p className={styles.preco}>R$ {produto.preco}</p>}
              <Link className={`btn small ${styles.verJogo}`} href={`/loja/${slug}`} aria-label={`Conhecer ${nome}`}>Conhecer o jogo</Link>
              <Link className={styles.linkLab} href={lab}>{textoLab} grátis <span aria-hidden="true">↗</span></Link>
            </div>
          </article>;
        })}
      </div>
    </section>

    <CatalogoLoja itens={itens} />
    <p className={styles.nota}>A compra é feita pelo Mercado Livre ou pela Shopee. Pagamento, frete e trocas são tratados pela plataforma do anúncio.</p>
  </div>;
}
