import Link from "next/link";
import type { ReactNode } from "react";
import type { ProdutoLoja } from "@/lib/loja";
import { BNCC_FRACOES, CURRICULO_FRACOES } from "@/lib/fracoes";
import { FotoFracoes, LinksFracoes, LinksGuiasFracoes } from "@/components/fracoes/RecursosFracoes";
import styles from "@/components/fracoes/fracoes.module.css";

export default function JogoFracoes({ produto, comprar }: { produto:ProdutoLoja; comprar:ReactNode }){
  return <>
    <p className="meta"><Link href="/loja">Loja</Link> › Matemática</p>
    <div className={styles.hero}>
      <div className="produto-txt">
        <div className="tags"><span className="tag">Matemática</span><span className="tag">{produto.idade}</span></div>
        <h1 className="hero-t">Jogo Educativo de Frações em 3D</h1>
        <p className="lead">Um tabuleiro com seis círculos de encaixe para montar inteiros, comparar pedaços e descobrir quando frações diferentes representam a mesma quantidade.</p>
        {comprar}
      </div>
      <figure className={styles.foto}><FotoFracoes destaque/><figcaption>Imagem do catálogo do Jogo de Frações, com as seis divisões do tabuleiro.</figcaption></figure>
    </div>
    <section className="card">
      <h2>O que vem no jogo</h2>
      <p>Tabuleiro e peças coloridas em impressão 3D, com a fração escrita em cada peça. São seis círculos de mesmo tamanho.</p>
      <ul className="dentro"><li>1 círculo inteiro</li><li>2 metades</li><li>3 terços</li><li>4 quartos</li><li>5 quintos</li><li>6 sextos</li></ul>
    </section>
    <section className="card">
      <h2>5 maneiras de utilizar o Jogo de Frações</h2>
      <ol className="dentro">
        <li><strong>Monte cada círculo.</strong> Deixe a criança separar as peças por inscrição e dizer quantos pedaços iguais fazem cada inteiro.</li>
        <li><strong>Compare pedaços.</strong> Alinhe no centro 1/3 e 1/5. Peça que a criança aponte qual abertura cobre mais área.</li>
        <li><strong>Descubra equivalências.</strong> Compare o espaço ocupado por uma metade com dois quartos e com três sextos.</li>
        <li><strong>Complete o inteiro.</strong> Comece com uma metade e peça à criança que termine usando apenas quartos.</li>
        <li><strong>Resolva um desafio.</strong> Monte 2/3. Pergunte quantos sextos cobrem a mesma área e peça um desenho que justifique a resposta.</li>
      </ol>
      <p><strong>Em casa:</strong> monte à mesa e registre uma descoberta por vez. <strong>Na sala:</strong> use o tabuleiro em uma estação e círculos de papel nas outras para comparar as respostas da turma.</p>
    </section>
    <section className="card">
      <h2>Onde entra na BNCC</h2>
      <ul className="dentro">{CURRICULO_FRACOES.map(([c,t])=><li key={c}><strong>{c}</strong> · {t}</li>)}</ul>
      <p>Para trabalhar décimos, centésimos, decimais e posições na reta, complemente a montagem com desenho ou com o laboratório digital. <a href={BNCC_FRACOES.url}>Consultar a BNCC</a>.</p>
    </section>
    <section className="card">
      <h2>Explore com as peças e registre na apostila</h2>
      <p>Use o jogo para testar uma ideia e a apostila Pedaço por Pedaço para desenhar, escrever e resolver situações do dia a dia. O laboratório e as 20 atividades também podem ser usados por conta própria.</p>
      <LinksFracoes origem="loja-fracoes"/>
      <LinksGuiasFracoes/>
    </section>
    <section className="card loja-comprar-fim">
      <h2>Jogo de Frações no Mercado Livre</h2>
      {comprar}
    </section>
  </>;
}
