"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { Lab, Roteiro } from "./roteiro";
import s from "./ferias.module.css";

const CHAVE = "atlas-ferias";

export default function Ferias({ roteiros }: { roteiros: Roteiro[] }) {
  const [ano, setAno] = useState("1");
  const [feito, setFeito] = useState<Record<string, boolean>>({});
  useEffect(() => {
    const h = window.location.hash.match(/^#terminou-o-([1-5])-ano$/)?.[1];
    if (h) setAno(h);
    try { setFeito(JSON.parse(localStorage.getItem(CHAVE) || "{}")); } catch { /* sem armazenamento: segue sem guardar */ }
  }, []);
  const escolher = (a: string) => { setAno(a); window.history.replaceState(null, "", `#terminou-o-${a}-ano`); };
  const marcar = (id: string) => setFeito((f) => { const n = { ...f, [id]: !f[id] }; try { localStorage.setItem(CHAVE, JSON.stringify(n)); } catch { /* idem */ } return n; });

  const caixa = (id: string, rot: string) => <input type="checkbox" className={s.caixa} checked={!!feito[id]} onChange={() => marcar(id)} aria-label={`Já fizemos: ${rot}`} />;
  const cartao = (a: string, l: Lab, dia: string) => (
    <li key={l.slug} className={s.item} style={{ ["--sc" as string]: `var(--${l.m})` }}>
      {caixa(`${a}:${l.slug}`, l.titulo)}
      <span className={s.emoji} aria-hidden="true">{l.e}</span>
      <span className={s.texto}>
        <small>{dia} · {l.materia}</small>
        <Link href={`/vivas/${l.slug}`}>{l.titulo}</Link>
        <span>{l.desc}</span>
        {l.gratis && <Link className={s.pdf} href={`/apostilas/${l.gratis}`}>+ apostila grátis em PDF</Link>}
      </span>
    </li>
  );

  return (
    <div>
      <div className={`${s.anos} no-print`} role="group" aria-label="Que ano a criança terminou?">
        {roteiros.map((r) => <button key={r.ano} type="button" aria-pressed={ano === r.ano} onClick={() => escolher(r.ano)}><small>terminou o</small>{r.terminou}</button>)}
      </div>
      {roteiros.map((r) => {
        const ids = r.semanas.flatMap((w) => [...w.labs.map((l) => l.slug), `mao-${w.mao.slug}`]);
        const n = ids.filter((i) => feito[`${r.ano}:${i}`]).length;
        return (
          <section key={r.ano} id={`terminou-o-${r.ano}-ano`} hidden={ano !== r.ano} className={s.roteiro}>
            <div className={s.topo}>
              <h2>Roteiro de férias para quem terminou o {r.terminou}</h2>
              <p className="no-print" aria-live="polite"><b>{n} de {ids.length}</b> atividades feitas</p>
              <button type="button" className="btn small ghost no-print" onClick={() => window.print()}>🖨️ Imprimir este roteiro</button>
            </div>
            <div className={s.semanas}>
              {r.semanas.map((w) => (
                <article key={w.n} className={s.semana}>
                  <h3>Semana {w.n}</h3>
                  <ul>
                    {w.labs.map((l, i) => cartao(r.ano, l, ["Segunda", "Quarta", "Sexta"][i]))}
                    <li className={s.item} style={{ ["--sc" as string]: "var(--ink)" }}>
                      {caixa(`${r.ano}:mao-${w.mao.slug}`, w.mao.titulo)}
                      <span className={s.emoji} aria-hidden="true">✂️</span>
                      <span className={s.texto}>
                        <small>Fim de semana · Mão na massa · {w.mao.tempo}</small>
                        <Link href={`/mao-na-massa/${w.mao.slug}`}>{w.mao.titulo}</Link>
                        <span>Adulto: {w.mao.adulto}</span>
                      </span>
                    </li>
                  </ul>
                </article>
              ))}
            </div>
            {r.extras.length > 0 && <div className={s.extra}><h3>Se sobrar tempo</h3><ul>{r.extras.map((l) => cartao(r.ano, l, "Extra"))}</ul></div>}
            <p className={s.rodape}>Jogue grátis em atlasdoaprender.com.br/vivas/ferias</p>
            <p className="no-print">Quer saber o que é mais importante revisar? <Link href={r.guia}>{r.ano === "5" ? "Como preparar a criança para o próximo ano" : `O que revisar nas férias antes do ${Number(r.ano) + 1}º ano`}</Link>.</p>
          </section>
        );
      })}
    </div>
  );
}
