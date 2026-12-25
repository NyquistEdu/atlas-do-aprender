"use client";
/** Tela 4 em que a criança monta a resposta com botões (peças, dinheiro, ponteiros, fileiras) e aperta "Conferir". */
import { useRef, useState, type ReactNode } from "react";
import { useViva, Cronometro } from "@/components/viva/Shell";
import { Ouvir, falar } from "@/components/viva/Comuns";

export type RodadaMontar<E> = { pedido: string; inicio: E; certo: (e: E) => boolean; ajuda: (e: E) => string; explica: string };
export type BotaoMontar<E> = { rot: string; f: (e: E) => E; pode?: (e: E) => boolean };

export default function EstacaoMontar<E>({ titulo, sub, icone, aoVivo, nova, botoes, cena, mostra, colunas = 3 }: {
  titulo: string; sub: string; icone: string; aoVivo: string; nova: (i: number) => RodadaMontar<E>; botoes: BotaoMontar<E>[] | ((e: E) => BotaoMontar<E>[]);
  cena: (e: E) => ReactNode; mostra: (e: E) => string; colunas?: number;
}) {
  const v = useViva();
  const [i, setI] = useState(0);
  const [r, setR] = useState(() => nova(0));
  const [e, setE] = useState<E>(r.inicio);
  const [msg, setMsg] = useState<{ ok: boolean; txt: string } | null>(null);
  const [placar, setPlacar] = useState({ certos: 0, seq: 0 });
  const [valendo, setValendo] = useState(false);
  const trav = useRef(false);
  const mexer = (f: (e: E) => E) => { if (!trav.current) { setE(f); setMsg(null); } };
  const conferir = () => {
    if (trav.current) return;
    if (!r.certo(e)) {
      const t = r.ajuda(e); setMsg({ ok: false, txt: t }); falar(t); setPlacar((x) => ({ ...x, seq: 0 })); v.errou("estacao"); return;
    }
    trav.current = true; setValendo(false); setMsg({ ok: true, txt: r.explica }); falar(r.explica);
    setPlacar((x) => ({ certos: x.certos + 1, seq: x.seq + 1 })); v.acertou("estacao", 15, r.explica);
  };
  const seguir = () => { const n = i + 1, nr = nova(n); setI(n); setR(nr); setE(nr.inicio); setMsg(null); trav.current = false; };
  return (
    <div className="viva-tela">
      <header className="viva-th"><p className="viva-kick">Tela 4 · jogo de contexto</p><h2>{titulo}</h2><p className="viva-sub">{sub}</p></header>
      <div className="viva-van">
        <div className="viva-card escuro"><span className="viva-ao-vivo">● {aoVivo}</span>{cena(e)}</div>
        <div className="viva-card">
          <p className="viva-missao">{icone} {r.pedido} <Ouvir texto={r.pedido} /></p>
          <p className="viva-sub" style={{ margin: "0 0 6px" }} aria-live="polite">Na mesa: <b>{mostra(e)}</b></p>
          <div className="ol-teclas" role="group" aria-label="Montar a resposta" style={{ gridTemplateColumns: `repeat(${colunas},1fr)` }}>
            {(typeof botoes === "function" ? botoes(e) : botoes).map((b) => <button key={b.rot} type="button" style={{ fontSize: "1.05rem", padding: "10px 4px" }} disabled={!!msg?.ok || (b.pode && !b.pode(e))} onClick={() => mexer(b.f)}>{b.rot}</button>)}
          </div>
          {msg?.ok
            ? <button type="button" className="viva-btn grande" onClick={seguir}>Próxima →</button>
            : <button type="button" className="viva-btn grande" onClick={conferir}>Conferir</button>}
          {msg && <p className={`viva-feed ${msg.ok ? "ok" : "erro"}`}><b>{msg.ok ? "Isso!" : "Ainda não."}</b> {msg.txt}</p>}
          <div className="viva-contadores">
            <span><b>{placar.certos}</b><small>acertos</small></span>
            <span><b>{placar.seq}</b><small>seguidos</small></span>
            {v.modo === "juntos" && !msg?.ok && (valendo
              ? <span><Cronometro segundos={45} rodando={valendo} chaveReinicio={i} onFim={() => { setValendo(false); v.errou("estacao", "Acabou o tempo!"); }} /><small>valendo</small></span>
              : <button type="button" className="viva-btn mini" onClick={() => setValendo(true)}>Valendo! (45 s)</button>)}
          </div>
        </div>
      </div>
    </div>
  );
}
