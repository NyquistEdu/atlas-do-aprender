"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useAtlas } from "@/components/Providers";
import { falar } from "@/components/viva/Comuns";
import { contar } from "@/lib/contagem";
import { HABILIDADES, media, passosCF, pct, perfilCF, type Item, type ResultadoCF } from "@/lib/consciencia";

const CHAVE = "atlas-consciencia";
const IDADES = ["4", "5", "6", "7", "8", "9"];
type Fase = { f: "inicio" } | { f: "intro"; h: number } | { f: "item"; h: number; i: number } | { f: "resultado"; r: ResultadoCF };

const ler = (): ResultadoCF[] => { try { const v = JSON.parse(localStorage.getItem(CHAVE) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };
const gravar = (h: ResultadoCF[]) => { try { localStorage.setItem(CHAVE, JSON.stringify(h)); } catch {} };
const hojeISO = () => new Date().toISOString().slice(0, 10);
const dataBR = (d: string) => d.split("-").reverse().join("/");
const novoId = () => (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()));
const TOTAL = HABILIDADES.reduce((s, h) => s + h.itens.length, 0);

/** Embaralha as figuras sempre do mesmo jeito para cada item (a certa não fica sempre no mesmo lugar). */
function ordem(h: number, i: number) {
  const k = (h * 7 + i * 3) % 3;
  return [[0, 1, 2], [1, 0, 2], [2, 1, 0]][k];
}

export default function Teste() {
  const { crianca: criancaAtual } = useAtlas();
  const [fase, setFase] = useState<Fase>({ f: "inicio" });
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [ac, setAc] = useState<Record<string, (boolean | null)[]>>(() => Object.fromEntries(HABILIDADES.map((h) => [h.id, h.itens.map(() => null)])));
  const [hist, setHist] = useState<ResultadoCF[]>([]);

  useEffect(() => { setHist(ler()); }, []);
  useEffect(() => { if (criancaAtual && !nome) setNome(criancaAtual); }, [criancaAtual]); // eslint-disable-line react-hooks/exhaustive-deps

  const topo = () => document.getElementById("cf")?.scrollIntoView({ behavior: "smooth", block: "start" });
  const feitos = (h: number, i: number) => HABILIDADES.slice(0, h).reduce((s, x) => s + x.itens.length, 0) + i;

  function responder(h: number, i: number, certo: boolean) {
    const H = HABILIDADES[h];
    const novo = { ...ac, [H.id]: ac[H.id].map((x, j) => (j === i ? certo : x)) };
    setAc(novo);
    if (i + 1 < H.itens.length) setFase({ f: "item", h, i: i + 1 });
    else proxima(h, novo);
  }
  function pular(h: number) { proxima(h, ac); }
  function proxima(h: number, a: typeof ac) {
    if (h + 1 < HABILIDADES.length) { setFase({ f: "intro", h: h + 1 }); topo(); return; }
    const r: ResultadoCF = { id: novoId(), data: hojeISO(), crianca: nome.trim() || "Criança", idade, acertos: a };
    const h2 = [...hist, r]; setHist(h2); gravar(h2);
    contar("CFConcluido", perfilCF(r).id);
    setFase({ f: "resultado", r }); topo();
  }
  function recomecar() {
    setAc(Object.fromEntries(HABILIDADES.map((h) => [h.id, h.itens.map(() => null)])));
    setFase({ f: "inicio" }); topo();
  }

  // ------------------------------------------------------------- INÍCIO
  if (fase.f === "inicio") {
    return (
      <section className="card diag cf">
        <p className="eyebrow-i" style={{ margin: 0 }}>Antes de começar</p>
        <h2 style={{ margin: 0 }}>Um teste para fazer juntos, só com a voz</h2>
        <p style={{ margin: 0 }}>Sente ao lado da criança, num lugar calmo, com o celular ou o computador entre vocês. Você lê cada pergunta em voz alta e ela responde falando ou apontando a figura. Ela não precisa saber ler. São 8 partes curtas, uns 10 minutos no total.</p>
        <ul className="dentro" style={{ margin: 0 }}>
          <li>Não corrija e não dê a resposta: o teste serve para ver onde ela está.</li>
          <li>Pode repetir a pergunta uma vez. Se ela não souber, marque como erro e siga.</li>
          <li>Se ela errar quase tudo numa parte e ficar cansada, toque em “Pular esta parte”.</li>
        </ul>
        <div className="f"><span>Nome da criança</span><input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como ela se chama?" maxLength={40} /></div>
        <div className="f"><span>Idade</span><div className="seg">{IDADES.map((x) => <button key={x} type="button" aria-pressed={idade === x} onClick={() => setIdade(x)}>{x} anos</button>)}</div></div>
        <div className="row"><button className="btn" type="button" onClick={() => { contar("CFIniciado", idade ? `${idade} anos` : ""); setFase({ f: "intro", h: 0 }); topo(); }}>Começar o teste</button></div>
        {hist.length > 0 && <p className="meta" style={{ margin: 0 }}>Testes anteriores neste aparelho: {hist.slice(-3).map((r) => `${r.crianca} em ${dataBR(r.data)} (${perfilCF(r).nome})`).join(" · ")}</p>}
      </section>
    );
  }

  // ------------------------------------------------------------- APRESENTAÇÃO DA PARTE
  if (fase.f === "intro") {
    const H = HABILIDADES[fase.h];
    return (
      <section className="card diag cf">
        <Barra n={feitos(fase.h, 0)} />
        <p className="eyebrow-i" style={{ margin: 0 }}>Parte {fase.h + 1} de {HABILIDADES.length} · {H.nivel === "silaba" ? "sílabas e rimas" : "sons"}</p>
        <h2 style={{ margin: 0 }}>{H.nome}</h2>
        <p className="meta" style={{ margin: 0 }}>Diga para a criança:</p>
        <p className="cf-fala">“{H.instrucao}”</p>
        <div className="row"><button className="btn" type="button" onClick={() => setFase({ f: "item", h: fase.h, i: 0 })}>Começar esta parte</button></div>
      </section>
    );
  }

  // ------------------------------------------------------------- ITEM
  if (fase.f === "item") {
    const H = HABILIDADES[fase.h];
    const it: Item = H.itens[fase.i];
    const perg = H.pergunta(it);
    const podeOuvir = H.nivel === "silaba" || it.t === "escolha";
    const textoOuvir = it.t === "escolha" ? `${perg} ${ordem(fase.h, fase.i).map((k) => it.opcoes[k].p).join(", ")}?` : it.t === "numero" ? it.alvo.p : perg;
    return (
      <section className="card diag cf">
        <Barra n={feitos(fase.h, fase.i)} />
        <p className="eyebrow-i" style={{ margin: 0 }}>{H.nome} · {fase.i + 1} de {H.itens.length}</p>
        <p className="diag-q" style={{ margin: 0 }}>{perg}</p>
        <p className="meta" style={{ margin: 0 }}>{H.dica}</p>
        {podeOuvir && <div><button type="button" className="btn small ghost" onClick={() => falar(textoOuvir)}>🔊 Ouvir</button></div>}

        {it.t === "escolha" && (
          <div className="cf-figs">
            {ordem(fase.h, fase.i).map((k) => {
              const o = it.opcoes[k];
              return <button key={o.p} type="button" className="cf-fig" onClick={() => responder(fase.h, fase.i, k === 0)}><span>{o.e}</span>{o.p}</button>;
            })}
          </div>
        )}
        {it.t === "numero" && (
          <>
            <div className="cf-alvo"><span>{it.alvo.e}</span>{it.alvo.p}</div>
            <p className="meta" style={{ margin: 0 }}>Quantas palmas ela bateu?</p>
            <div className="cf-nums">{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" onClick={() => responder(fase.h, fase.i, n === it.certo)}>{n}</button>)}</div>
          </>
        )}
        {it.t === "oral" && (
          <>
            {it.e && <div className="cf-alvo pequeno"><span>{it.e}</span></div>}
            <p className="meta" style={{ margin: 0 }}>Resposta certa: <b>{it.resposta}</b></p>
            <div className="cf-oral">
              <button type="button" className="sim" onClick={() => responder(fase.h, fase.i, true)}>✓ Acertou</button>
              <button type="button" className="nao" onClick={() => responder(fase.h, fase.i, false)}>✗ Não acertou</button>
            </div>
          </>
        )}
        <div className="row" style={{ justifyContent: "space-between" }}>
          <button type="button" className="link-btn" onClick={() => pular(fase.h)}>Pular esta parte</button>
          {it.t === "escolha" && <button type="button" className="link-btn" onClick={() => responder(fase.h, fase.i, false)}>Ela não sabe</button>}
        </div>
      </section>
    );
  }

  // ------------------------------------------------------------- RESULTADO
  return <Resultado r={fase.r} hist={hist} recomecar={recomecar} />;
}

function Barra({ n }: { n: number }) {
  return <div className="diag-barra" aria-hidden="true"><i style={{ width: `${(n / TOTAL) * 100}%` }} /></div>;
}

function Resultado({ r, hist, recomecar }: { r: ResultadoCF; hist: ResultadoCF[]; recomecar: () => void }) {
  const pf = perfilCF(r);
  const passos = passosCF(pf.id);
  const anterior = useMemo(() => [...hist].reverse().find((x) => x.crianca === r.crianca && x.id !== r.id), [hist, r]);
  const nome = r.crianca === "Criança" ? "a criança" : r.crianca;
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <section className={`card diag cf-res ${pf.id}`}>
        <p className="eyebrow-i" style={{ margin: 0 }}>Resultado · {r.crianca}{r.idade ? `, ${r.idade} anos` : ""} · {dataBR(r.data)}</p>
        <h2 style={{ margin: 0 }}>{pf.nome}</h2>
        <p style={{ margin: 0 }}>{pf.desc}</p>
        <div className="cf-grupos">
          <div><b>{media(r, "silaba")}%</b><span>rimas e sílabas</span></div>
          <div><b>{media(r, "fonema")}%</b><span>sons (fonemas)</span></div>
        </div>
        <ol className="cf-hab">
          {HABILIDADES.map((h) => {
            const v = pct(r.acertos[h.id]);
            const pulou = (r.acertos[h.id] || []).every((x) => x === null);
            return (
              <li key={h.id}>
                <div className="pn-rank-t"><span>{h.nome}</span><b>{pulou ? "pulou" : `${(r.acertos[h.id] || []).filter(Boolean).length} de ${h.itens.length}`}</b></div>
                <div className="pn-track"><i style={{ width: `${v}%`, background: v >= 75 ? "var(--cie)" : v >= 50 ? "var(--mat)" : "var(--por)" }} /></div>
              </li>
            );
          })}
        </ol>
        {anterior && <p className="meta" style={{ margin: 0 }}>No teste de {dataBR(anterior.data)}: {media(anterior, "silaba")}% em rimas e sílabas e {media(anterior, "fonema")}% em sons.</p>}
        <p className="meta" style={{ margin: 0 }}>Referência: aos 4 e 5 anos, rimas e sílabas aparecem primeiro; os sons isolados costumam firmar entre os 6 e os 7 anos, junto com a alfabetização. Compare {nome} com ela mesma: refaça o teste daqui a 1 ou 2 meses.</p>
      </section>

      <section className="card">
        <p className="eyebrow-i" style={{ margin: 0 }}>Próximo passo</p>
        <h2 style={{ margin: "0 0 6px" }}>O que fazer agora, 15 minutos por dia</h2>
        <div className="cf-passos">
          {passos.map((p) => (
            <div key={p.href} className="cf-passo">
              <b>{p.titulo}</b>
              <span>{p.texto}</span>
              <Link className={`btn small${p.pago ? "" : " ghost"}`} href={p.href} data-rec={`cf ${pf.id}`}>{p.botao}</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <p style={{ margin: 0 }}>Se a criança tem mais de 7 anos e ainda erra rimas e sílabas, ou se também troca sons ao falar, vale conversar com a escola e procurar um fonoaudiólogo. Este teste mostra onde treinar em casa; ele não substitui uma avaliação profissional.</p>
        <div className="row" style={{ marginTop: 10 }}>
          <button type="button" className="btn ghost" onClick={recomecar}>Fazer com outra criança</button>
          <button type="button" className="btn ghost" onClick={() => window.print()}>Imprimir o resultado</button>
        </div>
      </section>
    </div>
  );
}
