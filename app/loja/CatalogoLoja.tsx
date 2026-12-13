"use client";

import { useState, type ReactNode } from "react";
import styles from "./loja.module.css";

export type Assunto = "matematica" | "letras" | "corpo";
type Item = { slug: string; assuntos: Assunto[]; cartao: ReactNode };

const FILTROS = [
  ["todos", "Todos"], ["matematica", "Matemática"], ["letras", "Letras"], ["corpo", "Corpo humano"],
] as const;

export default function CatalogoLoja({ itens }: { itens: Item[] }) {
  const [assunto, setAssunto] = useState<Assunto | "todos">("todos");
  const opcoes = FILTROS.filter(([id]) => id === "todos" || itens.some((item) => item.assuntos.includes(id)));
  const visiveis = assunto === "todos" ? itens : itens.filter((item) => item.assuntos.includes(assunto));

  return <section className={styles.secao} aria-labelledby="loja-catalogo">
    <h2 id="loja-catalogo">Todos os jogos</h2>
    <div className={styles.barra}>
      <div className={styles.filtros} role="group" aria-label="Filtrar por assunto">
        {opcoes.map(([id, nome]) =>
          <button key={id} type="button" aria-pressed={assunto === id} onClick={() => setAssunto(id)}>{nome}</button>
        )}
      </div>
      <p className={styles.contagem} role="status">{visiveis.length} {visiveis.length === 1 ? "jogo" : "jogos"}</p>
    </div>
    <div className={styles.grade}>
      {visiveis.map(({ slug, cartao }) => <div className={styles.item} key={slug}>{cartao}</div>)}
    </div>
  </section>;
}
