"use client";
/** Peças reaproveitadas pelos Laboratórios do 4º ano: capa padrão, opções de resposta e a tela "No mundo". */
import { useState, type ReactNode } from "react";
import { useViva, type Tela } from "@/components/viva/Shell";
import { Ouvir } from "@/components/viva/Comuns";

export function CapaGen({ telas, kick, titulo, formula, mao, desc, cena, aoVivo, legenda }: {
  telas: Tela[]; kick: string; titulo: string; formula: string; mao: string; desc: Record<number, string>; cena: ReactNode; aoVivo: string; legenda?: string;
}) {
  const v = useViva();
  return (
    <div className="viva-capa">
      <div className="viva-capa-txt">
        <p className="viva-kick">{kick}</p>
        <h1 className="viva-h1"><span className="viva-marca-txt">{titulo}</span></h1>
        <p className="viva-formula">{formula}</p>
        <p className="viva-mao">{mao}</p>
        <div className="viva-mapa">
          {telas.filter((t) => t.n > 1).map((t) => (
            <button key={t.n} type="button" onClick={() => v.irPara(t.n)}><span className="viva-mapa-ic">{t.icone}</span><span><b>{t.nome}</b><small>{desc[t.n]}</small></span></button>
          ))}
        </div>
        <div className="viva-escolha">
          <button type="button" className="viva-modo-card" onClick={() => { v.definirModo("sozinho"); v.irPara(2); }}><b>Vou jogar sozinho</b><span>No meu ritmo: ganho XP, cumpro missões e subo de nível.</span></button>
          <button type="button" className="viva-modo-card escuro" onClick={() => { v.definirModo("juntos"); v.irPara(2); }}><b>Vamos jogar juntos</b><span>Time Sol contra Time Lua: irmãos, adulto e criança ou a turma toda na TV.</span></button>
        </div>
      </div>
      <div className="viva-capa-3d">
        <span className="viva-ao-vivo">● {aoVivo}</span>
        {cena}
        {legenda && <span className="viva-legenda">{legenda}</span>}
        <small className="viva-girar">arraste para girar</small>
      </div>
    </div>
  );
}

/** Botões de resposta com marcação de certa/errada. */
export function Opcoes({ op, resp, certa, onEscolha, duas }: { op: string[]; resp: string | null; certa: string; onEscolha: (o: string) => void; duas?: boolean }) {
  return (
    <div className={`viva-opcoes txt peq ${duas || op.length === 2 ? "fp-duas" : ""}`}>
      {op.map((o) => <button key={o} type="button" className={resp === o ? (o === certa ? "certa" : "errada") : ""} onClick={() => onEscolha(o)}>{o}</button>)}
    </div>
  );
}

export type Situ = { id: string; e: string; titulo: string; texto: ReactNode; lido: string; p: string; op: string[]; certa: string; explica: string; dica?: string };

export function MundoGen({ titulo, sub, situs, maoNaMassa, selo = "matemática de verdade" }: { titulo: string; sub: string; situs: Situ[]; maoNaMassa: string; selo?: string }) {
  const v = useViva();
  const [aba, setAba] = useState(situs[0].id);
  const [erros, setErros] = useState<Record<string, number>>({});
  const [resp, setResp] = useState<Record<string, string>>({});
  const s = situs.find((x) => x.id === aba)!;
  const est = (id: string) => ((erros[id] ?? 0) === 0 ? 3 : (erros[id] ?? 0) === 1 ? 2 : 1);
  const responder = (o: string) => {
    if (resp[s.id] === s.certa) return;
    setResp((r) => ({ ...r, [s.id]: o }));
    if (o === s.certa) { v.missao(`mundo-${s.id}`, est(s.id)); v.acertou("mundo", est(s.id) * 5, `${s.titulo}: certo! ${"⭐".repeat(est(s.id))}`); }
    else { setErros((e) => ({ ...e, [s.id]: (e[s.id] ?? 0) + 1 })); v.errou("mundo"); }
  };
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 5 · cadê isso na vida</p>
        <h2>{titulo}</h2>
        <p className="viva-sub">{sub}</p>
      </header>
      <div className="viva-seg" role="group" aria-label="Situações" style={{ marginBottom: 12, flexWrap: "wrap" }}>
        {situs.map((x) => <button key={x.id} type="button" aria-pressed={aba === x.id} onClick={() => setAba(x.id)}>{x.e} {x.titulo}{v.e.missoes[`mundo-${x.id}`] ? " ★" : ""}</button>)}
      </div>
      <div className="viva-lab">
        <div className="viva-card">
          <div className="viva-jogo-topo"><span className="viva-jogo-ic">{s.e}</span><div><b>{s.titulo}</b><small>{selo}</small></div></div>
          <div className="g4-texto">{s.texto}</div>
          <Ouvir texto={s.lido} />
        </div>
        <div className="viva-card">
          <p className="viva-missao">{s.p} <Ouvir texto={s.p} /></p>
          <Opcoes op={s.op} resp={resp[s.id] ?? null} certa={s.certa} onEscolha={responder} />
          {resp[s.id] && <p className={`viva-feed ${resp[s.id] === s.certa ? "ok" : "erro"}`}><b>{resp[s.id] === s.certa ? "Certo!" : "Tente de novo."}</b> {resp[s.id] === s.certa ? s.explica : (s.dica ?? "Leia de novo com calma e tente outra vez.")}</p>}
          <div className="viva-tracejado">
            <small>MÃO NA MASSA</small>
            <p style={{ margin: "4px 0 0", fontSize: ".92rem" }}>{maoNaMassa}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Oficina em passos */
export type Passo = { p: string; op: string[]; certa: string; diz: string };
export type MissaoPassos = { id: string; hist: string; dica: string; passos: Passo[]; fim: string };

export function OficinaPassos({ titulo, sub, missoes, cena, aoVivo, raiox }: {
  titulo: string; sub: string; missoes: MissaoPassos[];
  cena: (mi: number, passo: number, chave: string) => ReactNode; aoVivo: (mi: number, passo: number) => string;
  raiox?: (mi: number, passo: number) => [string, string][];
}) {
  const v = useViva();
  const primeira = Math.max(0, missoes.findIndex((m) => !v.e.missoes[m.id]));
  const [mi, setMi] = useState(primeira);
  const [pi, setPi] = useState(0);
  const [resp, setResp] = useState<string | null>(null);
  const [erros, setErros] = useState(0);
  const [dica, setDica] = useState(false);
  const m = missoes[mi];
  const feito = pi >= m.passos.length;
  const passo = m.passos[Math.min(pi, m.passos.length - 1)];
  const feitas = missoes.filter((x) => v.e.missoes[x.id]).length;
  const ir = (i: number) => { setMi(i); setPi(0); setResp(null); setErros(0); setDica(false); };
  const responder = (o: string) => {
    if (feito || resp === passo.certa) return;
    setResp(o);
    if (o !== passo.certa) { setErros((e) => e + 1); v.errou("lab", "Olhe a mesa 3D e tente de novo."); return; }
    setTimeout(() => {
      const np = pi + 1; setPi(np); setResp(null);
      if (np >= m.passos.length) {
        const est = Math.max(1, (erros === 0 ? 3 : erros === 1 ? 2 : 1) - (dica && erros === 0 ? 1 : 0));
        if (!v.e.missoes[m.id]) { v.missao(m.id, est); v.acertou("lab", 20, `${m.fim} ${"⭐".repeat(est)}`); } else v.acertou("lab", 5, m.fim);
      }
    }, 700);
  };
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 2 · onde a mão aprende</p>
        <h2>{titulo}</h2>
        <p className="viva-sub">{sub}</p>
      </header>
      <div className="viva-lab">
        <div className="viva-col">
          <div className="viva-card">
            <div className="viva-bolinhas">
              {missoes.map((x, i) => <button key={x.id} type="button" className={`${v.e.missoes[x.id] ? "feita" : ""} ${i === mi ? "atual" : ""}`} onClick={() => ir(i)} aria-label={`Missão ${i + 1}`}>{v.e.missoes[x.id] ? "★" : i + 1}</button>)}
            </div>
            <p className="viva-missao">{m.hist} <Ouvir texto={m.hist} /></p>
            <ol className="g4-passos">
              {m.passos.map((x, i) => <li key={i} className={i < pi ? "ok" : i === pi ? "agora" : ""}>{i < pi ? <><b>✓</b> {x.diz}</> : i === pi ? x.p : "…"}</li>)}
            </ol>
            {!feito && <><p className="viva-pergunta" style={{ margin: "4px 0" }}>{passo.p} <Ouvir texto={passo.p} /></p><Opcoes op={passo.op} resp={resp} certa={passo.certa} onEscolha={responder} /></>}
            {feito && <p className="viva-feed ok"><b>Missão cumprida!</b> {m.fim}</p>}
            <div className="viva-row">
              {!feito && <button type="button" className="viva-btn sec" onClick={() => setDica(true)}>💡 dica</button>}
              {feito && <button type="button" className="viva-btn" onClick={() => ir((mi + 1) % missoes.length)}>Próxima missão →</button>}
              <span className="viva-prog"><small>{feitas === missoes.length ? "Todas as missões! ⭐" : `${feitas} de ${missoes.length} missões`}</small><i style={{ width: `${(feitas / missoes.length) * 100}%` }} /></span>
            </div>
            {dica && !feito && <p className="viva-feed"><b>Dica:</b> {m.dica}</p>}
          </div>
        </div>
        <div className="viva-col">
          <div className="viva-card escuro">
            <span className="viva-ao-vivo">● {aoVivo(mi, pi)}</span>
            {cena(mi, pi, `${m.id}-${pi}`)}
          </div>
          {raiox && <div className="viva-raiox">{raiox(mi, pi).map(([a, b]) => <div key={a}><small>{a}</small><b>{b}</b></div>)}</div>}
        </div>
      </div>
    </div>
  );
}
