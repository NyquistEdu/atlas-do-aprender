import type { ReactNode } from "react";
import styles from "./perguntas-frequentes.module.css";

export default function PerguntasFrequentes({ perguntas }: { perguntas: readonly (readonly [string, ReactNode])[] }) {
  return (
    <div className={styles.lista} data-faq="">
      {perguntas.map(([pergunta, resposta]) => (
        <details className={styles.item} key={pergunta}>
          <summary className={styles.pergunta}>
            <span>{pergunta}</span>
            <span className={styles.icone} aria-hidden="true" />
          </summary>
          <div className={styles.resposta}><p>{resposta}</p></div>
        </details>
      ))}
    </div>
  );
}
