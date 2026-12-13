import styles from "./exemplo-fluencia.module.css";

function Erro({ children }: { children: string }) {
  return <mark className={styles.erro}>{children}<span className={styles.sr}> (erro)</span></mark>;
}

export default function ExemploFluencia() {
  return (
    <figure className={styles.exemplo}>
      <figcaption>
        <h3>Veja como marcar a leitura</h3>
        <p>Num texto inventado, as palavras sublinhadas foram lidas com erro. O traço marca onde o minuto terminou.</p>
      </figcaption>

      <div className={styles.trecho}>
        <p>
          Naquela manhã, Bia levou uma <Erro>sacola</Erro> até a praça. Dentro dela havia um livro, uma <Erro>maçã</Erro> e um pote
          de sementes. Bia sentou perto do jardim e abriu o livro. Enquanto lia, um <Erro>passarinho</Erro> pousou no banco.
          Ela ficou quieta por um instante, <Erro>ouviu</Erro> o canto e voltou à história, bem na parte em que o sapo{" "}
          <span className={styles.fim}>encontrou</span><span className={styles.sr}> (fim de 1 minuto)</span>{" "}
          <span className={styles.restante}>um amigo.</span>
        </p>
      </div>

      <div className={styles.conta} aria-label="Cálculo de palavras corretas por minuto">
        <p><strong>58</strong><span>palavras lidas</span></p>
        <span className={styles.sinal} aria-hidden="true">−</span>
        <p><strong>4</strong><span>erros</span></p>
        <span className={styles.sinal} aria-hidden="true">=</span>
        <p className={styles.resultado}><strong>54</strong><span>palavras corretas por minuto</span></p>
      </div>
      <p className={styles.precisao}><b>Precisão de 93%</b> · 54 palavras corretas entre as 58 lidas.</p>
      <p className={styles.precisao}><b>E 54 é bom?</b> Num 2º ano, ainda fica abaixo da referência de 65 palavras por minuto: é sinal para seguir treinando com a leitura repetida, um pouco por dia.</p>
      <p className={styles.lembrete}><b>Compare a criança com ela mesma ao longo do tempo.</b> Depois da leitura, converse sobre o que ela entendeu da história.</p>
    </figure>
  );
}
