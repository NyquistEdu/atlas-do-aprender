"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { VIVAS } from "@/lib/vivasLista";

/** A mesma atividade pode entrar no filtro de mais de uma série. */
const seriesDe = (tema: string) => /Alfabetiza/.test(tema) ? ["1"] : Array.from(tema.matchAll(/(\d)º/g), (m) => m[1]);
const NOME: Record<string, string> = { "1": "Alfabetização (1º ano)", "2": "2º ano", "3": "3º ano", "4": "4º ano", "5": "5º ano" };
const SERIES = ["1", "2", "3", "4", "5"];

export default function Lista() {
  const [serie, setSerie] = useState("");
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("serie") ?? "";
    if (SERIES.includes(s)) setSerie(s);
  }, []);
  const escolher = (s: string) => {
    setSerie(s);
    const u = new URL(window.location.href);
    if (s) u.searchParams.set("serie", s); else u.searchParams.delete("serie");
    window.history.replaceState(null, "", u);
  };
  const conta = (s: string) => VIVAS.filter((v) => v.slug && seriesDe(v.tema).includes(s)).length;
  const lista = VIVAS.filter((v) => !serie || seriesDe(v.tema).includes(serie))
    .sort((a, b) => (seriesDe(a.tema)[0] || "").localeCompare(seriesDe(b.tema)[0] || "") || a.tema.localeCompare(b.tema));
  return (
    <>
      <div className="vivas-filtro" role="group" aria-label="Filtrar por série">
        <button type="button" aria-pressed={!serie} onClick={() => escolher("")}>Todas <small>{VIVAS.filter((v) => v.slug).length}</small></button>
        {SERIES.map((s) => (
          <button key={s} type="button" aria-pressed={serie === s} onClick={() => escolher(s)} disabled={!conta(s)} title={conta(s) ? undefined : "Em breve"}>
            {NOME[s]} <small>{conta(s) || "em breve"}</small>
          </button>
        ))}
      </div>
      <div className="vivas-lista">
        {lista.map((v) => {
          const corpo = (
            <>
              <span className="vivas-e">{v.e}</span>
              <span className="vivas-t"><small>{v.tema}</small><b>{v.titulo}</b><span>{v.desc}</span></span>
              <span className={`tag ${v.livre ? "cie" : ""}`}>{v.livre ? "Grátis · jogar agora" : "Em breve"}</span>
            </>
          );
          return v.slug ? <Link key={v.titulo} className="vivas-item on" href={`/vivas/${v.slug}`}>{corpo}</Link> : <div key={v.titulo} className="vivas-item">{corpo}</div>;
        })}
      </div>
    </>
  );
}
