"use client";

import { Fragment, useEffect, useState } from "react";
import type { Olimpiada } from "@/lib/olimpiadas";
import styles from "./olimpiadas.module.css";

type Area = Olimpiada["area"];
const AREAS: [Area, string][] = [["por", "Português"], ["lin", "Inglês e Espanhol"], ["mat", "Matemática"], ["cie", "Ciências"]];
const cor = (a: Area) => (a === "lin" ? "var(--jog)" : `var(--${a})`);
const hojeISO = () => new Date().toLocaleDateString("sv-SE", { timeZone: "America/Fortaleza" });
const dataBR = (iso: string) => iso.split("-").reverse().slice(0, 2).join("/");

export default function ListaOlimpiadas({ olimpiadas }: { olimpiadas: Olimpiada[] }) {
  const [area, setArea] = useState<Area | null>(null);
  const [soAbertas, setSoAbertas] = useState(false);
  const [hoje, setHoje] = useState<string | null>(null);
  useEffect(() => setHoje(hojeISO()), []);

  const aberta = (o: Olimpiada) => Boolean(hoje && o.inscricoesAte && o.inscricoesAte >= hoje);
  const nAbertas = olimpiadas.filter(aberta).length;
  const lista = olimpiadas
    .filter((o) => (!area || o.area === area) && (!soAbertas || aberta(o)))
    .sort((a, b) => Number(aberta(b)) - Number(aberta(a)) || (aberta(a) && aberta(b) ? a.inscricoesAte!.localeCompare(b.inscricoesAte!) : 0));

  return (
    <>
      <div className={`filters ${styles.filtros}`}>
        <div className="seg subj" role="group" aria-label="Área">
          <button type="button" aria-pressed={!area} onClick={() => setArea(null)}>Todas <span className="conta">{olimpiadas.length}</span></button>
          {AREAS.map(([a, n]) => {
            const total = olimpiadas.filter((o) => o.area === a).length;
            return total > 0 && (
              <button key={a} type="button" data-s={a === "lin" ? "gerais" : a} aria-pressed={area === a} onClick={() => setArea(a)}>
                {n} <span className="conta">{total}</span>
              </button>
            );
          })}
        </div>
        {nAbertas > 0 && (
          <div className="seg yr" role="group" aria-label="Inscrições">
            <button type="button" aria-pressed={!soAbertas} onClick={() => setSoAbertas(false)}>Todas</button>
            <button type="button" aria-pressed={soAbertas} onClick={() => setSoAbertas(true)}>Inscrições abertas <span className="conta">{nAbertas}</span></button>
          </div>
        )}
      </div>
      <div className={styles.catalogo}>
        {lista.map((o) => {
          const dados = [["Quem pode", o.quem], ["Inscrição", o.inscricao], ["Valor", o.custo], ["Datas", o.quando]].filter(([, valor]) => valor);
          const [preparoHref, preparoRotulo] = o.preparo;
          return (
            <article className={`card ${styles.competicao}`} key={o.nome} style={{ borderTopColor: cor(o.area) }}>
              <div className="tags">
                <span className="tag">{o.series}</span>
                {aberta(o) && <span className="tag cie">Inscrições até {dataBR(o.inscricoesAte!)}</span>}
              </div>
              <h3>{o.nome}</h3>
              <p>{o.como}</p>
              {dados.length > 0 && (
                <details className={styles.detalhes}>
                  <summary>Quem pode participar e como se inscrever</summary>
                  <dl>{dados.map(([rotulo, valor]) => <Fragment key={rotulo}><dt>{rotulo}</dt><dd>{valor}</dd></Fragment>)}</dl>
                </details>
              )}
              <div className={styles.acoes}>
                <a className="btn small ghost" href={o.site} target="_blank" rel="noopener noreferrer">Site oficial <span aria-hidden="true">↗</span></a>
                <a className="btn small" href={preparoHref} aria-label={`Material preparatório: ${preparoRotulo}`}>Material preparatório</a>
              </div>
              <p className={styles.destino}>{preparoRotulo}</p>
            </article>
          );
        })}
      </div>
      {lista.length === 0 && <p role="status" className="card">Nenhuma olimpíada com inscrições abertas nesta área agora. Escolha “Todas” para ver as outras opções.</p>}
    </>
  );
}
