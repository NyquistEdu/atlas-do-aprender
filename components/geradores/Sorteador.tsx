"use client";
import { useRef, useState } from "react";
import type { Jogo } from "@/lib/geradores/bingo";
import s from "./geradores.module.css";

export default function Sorteador({ jogo, seed }: { jogo: Jogo; seed: string }) {
  const tela = useRef<HTMLElement>(null);
  const [quantidade, setQuantidade] = useState(0);
  const [revelada, setRevelada] = useState(false);
  const atual = jogo.chamadas[quantidade - 1];
  const [ampliada, setAmpliada] = useState(false);
  async function telaCheia() {
    if (document.fullscreenElement) { await document.exitFullscreen(); return; }
    if (ampliada) { setAmpliada(false); return; }
    if (tela.current?.requestFullscreen) {
      try { await tela.current.requestFullscreen(); return; } catch { /* A versão ampliada atende navegadores sem suporte. */ }
    }
    setAmpliada(true);
  }
  return <section ref={tela} className={s.sorteador + (ampliada ? " " + s.sorteadorAmpliado : "")} aria-label="Sorteador de Bingo Matemático" onKeyDown={(e) => { if (e.key === "Escape") setAmpliada(false); }}>
    <h2>Sorteador de Bingo Matemático</h2>
    <p>Versão <code>{seed}</code> · {quantidade} de {jogo.chamadas.length} chamadas</p>
    <div aria-live="polite">
      <p className={s.chamada}>{atual?.texto ?? "Pronto para começar"}</p>
      {atual && revelada && <p className={s.resultado}>Resultado {atual.resposta}</p>}
    </div>
    <div className={s.acoes}>
      <button className={s.principal} type="button" disabled={quantidade === jogo.chamadas.length} onClick={() => { setQuantidade((n) => n + 1); setRevelada(false); }}>Sortear</button>
      <button type="button" disabled={!atual} onClick={() => setRevelada(!revelada)}>{revelada ? "Ocultar resposta" : "Revelar resposta"}</button>
      <button type="button" onClick={() => { void telaCheia().catch(() => setAmpliada(true)); }}>{ampliada ? "Reduzir tela" : "Tela cheia"}</button>
      <button type="button" disabled={!atual} onClick={() => { setQuantidade(0); setRevelada(false); }}>Reiniciar</button>
    </div>
    {!!quantidade && <details><summary>Histórico de chamadas</summary><ol>{jogo.chamadas.slice(0, quantidade).map((op) => <li key={op.resposta}>{op.texto}</li>)}</ol></details>}
  </section>;
}
