"use client";
import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useViva, Cronometro, type Tela } from "@/components/viva/Shell";
import { JogoTexto, Ouvir, falar, type RodadaTexto } from "@/components/viva/Comuns";
import { alternativas, embaralhar, sorteio } from "@/lib/viva";
import type { CenaPecas, Peca } from "@/components/viva/pecas";

const Pecas3D = dynamic(() => import("@/components/viva/Pecas3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando a mesa 3D…</div> });

const DESC: Record<number, string> = { 2: "o quadro de dez", 3: "4 jogos relâmpago", 4: "o ônibus da escola", 5: "boliche, mercadinho e dedos", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" };
const umaDe = <T,>(l: T[]) => l[sorteio(0, l.length - 1)];
const NUM = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"];
const azul = (n: number): Peca[] => Array.from({ length: Math.max(0, n) }, () => ({ f: "bola", c: "azul" }));
const verm = (n: number): Peca[] => Array.from({ length: Math.max(0, n) }, () => ({ f: "bola", c: "vermelho" }));
const amar = (n: number): Peca[] => Array.from({ length: Math.max(0, n) }, () => ({ f: "cubo", c: "amarelo" }));
const opcoesNum = (certa: number, max = 10) => alternativas(certa, [certa - 1, certa + 1, certa + 2, certa - 2].filter((x) => x >= 0 && x <= max)).map(String);

/* ---------------------------------------------------------------- 1. Capa */
export function Capa({ telas }: { telas: Tela[] }) {
  const v = useViva();
  const [leg, setLeg] = useState("");
  const casos = useMemo<CenaPecas[]>(() => [
    { modo: "grupos", grupos: [azul(3), verm(2)], rotulos: ["3", "2"], legenda: "3 bolinhas aqui, 2 bolinhas ali…" },
    { modo: "grupos", grupos: [[...azul(3), ...verm(2)]], rotulos: ["3 + 2 = 5"], legenda: "Juntando tudo: 3 + 2 = 5!" },
    { modo: "grupos", grupos: [azul(7)], rotulos: ["7"], legenda: "Tinha 7 bolinhas…" },
    { modo: "grupos", grupos: [azul(4), verm(3)], rotulos: ["ficaram 4", "tirei 3"], legenda: "…tirei 3 e ficaram 4: 7 − 3 = 4." },
    { modo: "pares", grupos: [azul(6), amar(4)], rotulos: ["6", "4"], legenda: "Comparando: 6 tem 2 a mais do que 4." },
    { modo: "grupos", grupos: [[...azul(7), ...verm(3)]], rotulos: ["7 + 3 = 10"], legenda: "Amigos do 10: 7 e 3 fazem 10!" },
  ], []);
  return (
    <div className="viva-capa">
      <div className="viva-capa-txt">
        <p className="viva-kick">Matemática · Alfabetização · Fase 3</p>
        <h1 className="viva-h1"><span className="viva-marca-txt">Juntar e Tirar</span></h1>
        <p className="viva-formula">3 + 2 = 5 · 7 − 3 = 4</p>
        <p className="viva-mao">somar e subtrair com as mãos, o quadro de dez e a reta</p>
        <div className="viva-mapa">
          {telas.filter((t) => t.n > 1).map((t) => (
            <button key={t.n} type="button" onClick={() => v.irPara(t.n)}><span className="viva-mapa-ic">{t.icone}</span><span><b>{t.nome}</b><small>{DESC[t.n]}</small></span></button>
          ))}
        </div>
        <div className="viva-escolha">
          <button type="button" className="viva-modo-card" onClick={() => { v.definirModo("sozinho"); v.irPara(2); }}><b>Vou jogar sozinho</b><span>No meu ritmo: ganho XP, cumpro missões e subo de nível. Os dedos são permitidos!</span></button>
          <button type="button" className="viva-modo-card escuro" onClick={() => { v.definirModo("juntos"); v.irPara(2); }}><b>Vamos jogar juntos</b><span>Time Sol contra Time Lua: irmãos, adulto e criança ou a turma toda na TV.</span></button>
        </div>
      </div>
      <div className="viva-capa-3d">
        <span className="viva-ao-vivo">● Ao vivo em 3D · juntar, tirar e comparar</span>
        <Pecas3D cena={casos[0]} casos={casos} onCaso={(c) => setLeg(c.legenda || "")} altura={420} />
        {leg && <span className="viva-legenda">{leg}</span>}
        <small className="viva-girar">arraste para girar</small>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- quadro de dez (2D) */
type Casa = "vazia" | "tinha" | "pus" | "tirei";
function QuadroDez({ casas, onToque }: { casas: Casa[]; onToque?: (i: number) => void }) {
  return (
    <div className="jt-dez" role="group" aria-label="Quadro de dez">
      {casas.map((c, i) => (
        <button key={i} type="button" className={c} onClick={() => onToque?.(i)} disabled={!onToque} aria-label={`Casa ${i + 1}: ${c === "vazia" ? "vazia" : c === "tirei" ? "tirada" : "com bolinha"}`}>
          {c === "tinha" || c === "pus" ? <i /> : c === "tirei" ? <i className="x">✕</i> : null}
        </button>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- 2. Laboratório: o quadro de dez */
type Missao = { id: string; tipo: "por" | "tirar" | "completar" | "comparar"; ini: number; k: number; hist: string; fala: string; conta: string; resp: number; dica: string };
const MISSOES: Missao[] = [
  { id: "j-juntar", tipo: "por", ini: 3, k: 2, hist: "Ana tem 3 bolinhas azuis. A amiga trouxe mais 2 vermelhas. Toque em 2 casas vazias para colocar as vermelhas.", fala: "Ana tem 3 bolinhas azuis. A amiga trouxe mais 2. Coloque as 2 no quadro.", conta: "3 + 2", resp: 5, dica: "Guarde o 3 na cabeça e conte mais 2 nos dedos: quatro, cinco." },
  { id: "j-acresc", tipo: "por", ini: 4, k: 3, hist: "No ninho tinha 4 ovos. A galinha botou mais 3. Ponha os 3 ovos novos.", fala: "No ninho tinha 4 ovos. A galinha botou mais 3. Ponha os 3 ovos novos.", conta: "4 + 3", resp: 7, dica: "Comece do 4 e conte 3 para a frente: cinco, seis, sete." },
  { id: "j-tirar", tipo: "tirar", ini: 7, k: 2, hist: "Tinha 7 balas no pote. Léo comeu 2. Toque em 2 bolinhas para tirar.", fala: "Tinha 7 balas no pote. Léo comeu 2. Toque em 2 bolinhas para tirar.", conta: "7 − 2", resp: 5, dica: "Risque 2 e conte as que ficaram sem risco." },
  { id: "j-tirar2", tipo: "tirar", ini: 9, k: 4, hist: "Tinha 9 passarinhos no fio. Voaram 4. Toque nos 4 que voaram.", fala: "Tinha 9 passarinhos no fio. Voaram 4. Toque nos 4 que voaram.", conta: "9 − 4", resp: 5, dica: "Do 9, conte 4 para trás: oito, sete, seis, cinco." },
  { id: "j-dez", tipo: "completar", ini: 6, k: 4, hist: "O quadro tem 6 bolinhas. Encha o quadro até ter 10. Quantas você colocou?", fala: "O quadro tem 6 bolinhas. Encha o quadro até ter 10.", conta: "6 + ? = 10", resp: 4, dica: "Conte as casas vazias: elas mostram quanto falta para 10." },
  { id: "j-comp", tipo: "comparar", ini: 8, k: 5, hist: "Bia tem 8 figurinhas e Tom tem 5. Olhe os fios ligando um a um.", fala: "Bia tem 8 figurinhas e Tom tem 5. Quantas Bia tem a mais?", conta: "8 − 5", resp: 3, dica: "Conte só as que ficaram sem par: elas pulam!" },
];
const casasIni = (m: Missao): Casa[] => Array.from({ length: 10 }, (_, i) => (i < m.ini ? "tinha" : "vazia"));

export function Laboratorio() {
  const v = useViva();
  const primeira = Math.max(0, MISSOES.findIndex((m) => !v.e.missoes[m.id]));
  const [mi, setMi] = useState(primeira);
  const m = MISSOES[mi];
  const [casas, setCasas] = useState<Casa[]>(() => casasIni(MISSOES[primeira]));
  const [dica, setDica] = useState(false);
  const [erros, setErros] = useState(0);
  const [feito, setFeito] = useState(false);
  const [rod, setRod] = useState(0);
  const feitas = MISSOES.filter((x) => v.e.missoes[x.id]).length;
  const ir = (i: number) => { setMi(i); setCasas(casasIni(MISSOES[i])); setDica(false); setErros(0); setFeito(false); setRod((r) => r + 1); };
  const pus = casas.filter((c) => c === "pus").length, tirei = casas.filter((c) => c === "tirei").length, tinha = casas.filter((c) => c === "tinha").length;
  const mexido = m.tipo === "comparar" || (m.tipo === "tirar" ? tirei === m.k : m.tipo === "completar" ? tinha + pus === 10 : pus === m.k);
  const ops = useMemo(() => opcoesNum(m.resp), [mi, rod]); // eslint-disable-line react-hooks/exhaustive-deps

  const tocar = (i: number) => {
    if (feito || mexido && m.tipo !== "completar") return;
    const c = casas[i];
    const nova = [...casas];
    if (m.tipo === "tirar") {
      if (c !== "tinha") return;
      nova[i] = "tirei"; falar(NUM[tirei + 1]);
    } else {
      if (c !== "vazia") return;
      const primeiraVazia = casas.indexOf("vazia");
      nova[primeiraVazia] = "pus"; falar(NUM[tinha + pus + 1]);
    }
    setCasas(nova); setRod((r) => r + 1);
  };
  const responder = (o: string) => {
    if (feito || !mexido) return;
    if (Number(o) === m.resp) {
      setFeito(true); setRod((r) => r + 1);
      const est = Math.max(1, (erros === 0 ? 3 : erros === 1 ? 2 : 1) - (dica && erros === 0 ? 1 : 0));
      const txt = `${m.conta.replace("?", String(m.resp))}${m.tipo === "completar" ? "" : ` = ${m.resp}`}`;
      falar(`Isso! ${txt.replace("+", "mais").replace("−", "menos").replace("=", "é igual a")}.`);
      if (!v.e.missoes[m.id]) { v.missao(m.id, est); v.acertou("lab", 20, `${txt} ${"⭐".repeat(est)}`); } else v.acertou("lab", 5, txt);
    } else {
      setErros((e) => e + 1);
      v.errou("lab", m.tipo === "tirar" ? "Conte só as bolinhas que ficaram, sem o X." : m.tipo === "completar" ? "Conte só as bolinhas vermelhas que você colocou." : m.tipo === "comparar" ? "Conte só as figurinhas sem par." : "Conte todas: as azuis e as vermelhas.");
    }
  };

  let cena: CenaPecas;
  if (m.tipo === "comparar") cena = { modo: "pares", grupos: [azul(m.ini), amar(m.k)], rotulos: ["Bia 8", "Tom 5"] };
  else if (m.tipo === "tirar") cena = feito ? { modo: "grupos", grupos: [azul(m.ini - m.k), verm(m.k)], rotulos: [`ficaram ${m.resp}`, `saíram ${m.k}`] } : { modo: "grupos", grupos: [azul(m.ini - tirei), verm(tirei)], rotulos: [`${m.ini - tirei}`, tirei ? `tirei ${tirei}` : "fora"] };
  else cena = feito ? { modo: "grupos", grupos: [[...azul(m.ini), ...verm(pus)]], rotulos: [`${m.ini} + ${pus} = ${m.ini + pus}`] } : { modo: "grupos", grupos: [azul(m.ini), verm(pus)], rotulos: [`${m.ini}`, `+ ${pus}`] };

  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 2 · onde a mão aprende</p>
        <h2>Laboratório: o quadro de dez</h2>
        <p className="viva-sub">Cada história vira uma conta. Primeiro mexa nas bolinhas do quadro, depois responda. Os dedos podem ajudar!</p>
      </header>
      <div className="viva-lab">
        <div className="viva-col">
          <div className="viva-card">
            <div className="viva-bolinhas">
              {MISSOES.map((x, i) => <button key={x.id} type="button" className={`${v.e.missoes[x.id] ? "feita" : ""} ${i === mi ? "atual" : ""}`} onClick={() => ir(i)} aria-label={`Missão ${i + 1}`}>{v.e.missoes[x.id] ? "★" : i + 1}</button>)}
            </div>
            <p className="viva-missao">{m.hist} <Ouvir texto={m.fala} /></p>
            {m.tipo === "comparar"
              ? <div className="jt-comp"><div>{"🟦".repeat(m.ini)}</div><div>{"🟨".repeat(m.k)}</div></div>
              : <QuadroDez casas={casas} onToque={feito ? undefined : tocar} />}
            <p className="jt-conta">{m.conta} = {feito ? <b>{m.tipo === "completar" ? 10 : m.resp}</b> : "?"}</p>
            {mexido && !feito && (
              <>
                <p className="viva-pergunta" style={{ margin: "4px 0" }}>{m.tipo === "completar" ? "Quantas você colocou?" : m.tipo === "comparar" ? "Quantas a mais?" : m.tipo === "tirar" ? "Quantas ficaram?" : "Quantas ficaram ao todo?"}</p>
                <div className="viva-opcoes txt peq">{ops.map((o) => <button key={o} type="button" onClick={() => responder(o)}>{o}</button>)}</div>
              </>
            )}
            <div className="viva-row">
              {!feito && <button type="button" className="viva-btn sec" onClick={() => { setDica(true); falar(m.dica); }}>💡 dica</button>}
              {!feito && m.tipo !== "comparar" && (pus > 0 || tirei > 0) && <button type="button" className="viva-btn sec" onClick={() => { setCasas(casasIni(m)); setRod((r) => r + 1); }}>↺ recomeçar</button>}
              {feito && <button type="button" className="viva-btn" onClick={() => ir((mi + 1) % MISSOES.length)}>Próxima missão →</button>}
              <span className="viva-prog"><small>{feitas === MISSOES.length ? "Todas as missões! ⭐" : `${feitas} de ${MISSOES.length} missões`}</small><i style={{ width: `${(feitas / MISSOES.length) * 100}%` }} /></span>
            </div>
            {dica && !feito && <p className="viva-feed"><b>Dica:</b> {m.dica}</p>}
          </div>
        </div>
        <div className="viva-col">
          <div className="viva-card escuro">
            <span className="viva-ao-vivo">● Mesa em 3D · arraste para girar</span>
            <Pecas3D cena={cena} chave={`${m.id}-${rod}`} altura={380} />
          </div>
          <div className="viva-raiox">
            <div><small>CONTA</small><b className="mini">{m.conta}</b></div>
            <div><small>{m.tipo === "tirar" ? "TIREI" : m.tipo === "comparar" ? "SEM PAR" : "COLOQUEI"}</small><b>{m.tipo === "tirar" ? tirei : m.tipo === "comparar" ? m.ini - m.k : pus}</b></div>
            <div><small>ERROS</small><b>{erros}</b></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. Treino */
const BICHOS = ["🍎", "🐟", "⭐", "🎈", "🐞", "🍓", "⚽", "🌸"];
const Figs = ({ n, e, risca = 0 }: { n: number; e: string; risca?: number }) => <span className="jt-figs">{Array.from({ length: n }, (_, i) => <span key={i} className={i >= n - risca ? "risca" : ""}>{e}</span>)}</span>;
const PROBS: { t: (a: number, b: number) => string; op: "+" | "−" }[] = [
  { t: (a, b) => `Tinha ${a} pipas no céu. Subiram mais ${b}.`, op: "+" },
  { t: (a, b) => `Mamãe comprou ${a} pães. Comemos ${b}.`, op: "−" },
  { t: (a, b) => `No aquário tem ${a} peixes. Colocaram mais ${b}.`, op: "+" },
  { t: (a, b) => `Tinha ${a} bolas de gude. Perdi ${b}.`, op: "−" },
  { t: (a, b) => `${a} crianças brincavam. Chegaram mais ${b}.`, op: "+" },
  { t: (a, b) => `A árvore tinha ${a} frutas. Caíram ${b}.`, op: "−" },
];
const gerar = {
  somar: (): RodadaTexto => {
    const a = sorteio(1, 6), b = sorteio(1, Math.min(4, 10 - a)), e = umaDe(BICHOS);
    return { enunciado: <><p className="bp-grande jt-linha"><Figs n={a} e={e} /> <b>+</b> <Figs n={b} e={e} /></p><p className="viva-pergunta">{a} + {b} = ? <Ouvir texto={`${NUM[a]} mais ${NUM[b]}. Quanto dá?`} /></p></>,
      opcoes: opcoesNum(a + b), certa: String(a + b), explica: `Guarde o ${a} na cabeça e conte mais ${b}: ${Array.from({ length: b }, (_, i) => a + i + 1).join(", ")}. ${a} + ${b} = ${a + b}.` };
  },
  tirar: (): RodadaTexto => {
    const a = sorteio(3, 10), b = sorteio(1, Math.min(5, a - 1)), e = umaDe(BICHOS);
    return { enunciado: <><p className="bp-grande jt-linha"><Figs n={a} e={e} risca={b} /></p><p className="viva-pergunta">{a} − {b} = ? <Ouvir texto={`${NUM[a]} menos ${NUM[b]}. Quanto sobra?`} /></p></>,
      opcoes: opcoesNum(a - b), certa: String(a - b), explica: `Risquei ${b}. Sobraram ${a - b} sem risco: ${a} − ${b} = ${a - b}.` };
  },
  dez: (): RodadaTexto => {
    const a = sorteio(1, 9);
    return { enunciado: <><div className="jt-dez mini">{Array.from({ length: 10 }, (_, i) => <span key={i} className={i < a ? "tinha" : "vazia"}>{i < a ? <i /> : null}</span>)}</div><p className="viva-pergunta">{a} + ? = 10 <Ouvir texto={`${NUM[a]} mais quanto dá dez?`} /></p></>,
      opcoes: opcoesNum(10 - a), certa: String(10 - a), explica: `As casas vazias mostram: faltam ${10 - a}. ${a} e ${10 - a} são amigos do 10!` };
  },
  qual: (): RodadaTexto => {
    const pr = umaDe(PROBS);
    const a = pr.op === "+" ? sorteio(2, 6) : sorteio(5, 9), b = sorteio(1, 4);
    const ops = ["➕ conta de mais", "➖ conta de menos"];
    return { enunciado: <><p className="viva-pergunta" style={{ fontSize: "1.15rem" }}>{pr.t(a, b)} <Ouvir texto={`${pr.t(a, b)} A conta é de mais ou de menos?`} /></p><p className="viva-pergunta">A conta é de mais ou de menos?</p></>,
      opcoes: ops, certa: pr.op === "+" ? ops[0] : ops[1],
      explica: pr.op === "+" ? `Chegou mais, aumentou: é de mais. ${a} + ${b} = ${a + b}.` : `Saiu, diminuiu: é de menos. ${a} − ${b} = ${a - b}.` };
  },
};
export function Treino() {
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 3 · 4 jogos relâmpago</p>
        <h2>Treino: quatro jogos, rodadas infinitas</h2>
        <p className="viva-sub">Pode usar os dedos! Toque em 🔊 para ouvir a pergunta. No modo juntos, aperte <b>Valendo!</b></p>
      </header>
      <div className="viva-jogos">
        <JogoTexto id="somar" titulo="Juntar" sub="Conte tudo junto." icone="➕" hab="somar" gerar={gerar.somar} />
        <JogoTexto id="tirar" titulo="Tirar" sub="Quantos sobram?" icone="➖" hab="tirar" gerar={gerar.tirar} />
        <JogoTexto id="dez" titulo="Amigos do 10" sub="Quanto falta para 10?" icone="🔟" hab="dez" gerar={gerar.dez} />
        <JogoTexto id="qual" titulo="Que conta eu faço?" sub="De mais ou de menos." icone="🤔" hab="qual" gerar={gerar.qual} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. O ônibus da escola (reta numérica) */
function novaParada(dentro: number) {
  const sobe = dentro <= 2 ? true : dentro >= 9 ? false : Math.random() < 0.5;
  const k = sobe ? sorteio(1, Math.min(4, 10 - dentro)) : sorteio(1, Math.min(4, dentro));
  return { de: dentro, sobe, k, para: sobe ? dentro + k : dentro - k };
}
export function Estacao() {
  const v = useViva();
  const [r, setR] = useState(() => novaParada(sorteio(2, 6)));
  const [rod, setRod] = useState(0);
  const [msg, setMsg] = useState<{ ok: boolean; txt: string } | null>(null);
  const [placar, setPlacar] = useState({ certas: 0, seq: 0 });
  const [valendo, setValendo] = useState(false);
  const [erradoN, setErradoN] = useState<number | null>(null);
  const travado = useRef(false);
  const frase = `Tinha ${r.de} criança${r.de > 1 ? "s" : ""} no ônibus. Na parada, ${r.sobe ? "subiram" : "desceram"} ${r.k}. Quantas crianças tem agora?`;
  const tocar = (n: number) => {
    if (travado.current) return;
    setValendo(false);
    if (n === r.para) {
      travado.current = true; setErradoN(null);
      const txt = `${r.de} ${r.sobe ? "+" : "−"} ${r.k} = ${r.para}`;
      setMsg({ ok: true, txt: `${txt}. ${r.sobe ? "Pulou para a frente" : "Pulou para trás"} ${r.k} na reta!` }); falar(`Isso! ${r.para} crianças.`);
      setPlacar((p) => ({ certas: p.certas + 1, seq: p.seq + 1 })); v.acertou("estacao", 20, placar.seq + 1 >= 3 ? `${placar.seq + 1} seguidas! 🔥` : "Próxima parada!");
      setTimeout(() => { setR((old) => novaParada(old.para)); setRod((x) => x + 1); setMsg(null); travado.current = false; }, 3000);
    } else {
      setErradoN(n); setPlacar((p) => ({ ...p, seq: 0 }));
      setMsg({ ok: false, txt: `Comece no ${r.de} e dê ${r.k} pulinho${r.k > 1 ? "s" : ""} para ${r.sobe ? "a frente (subiu gente: aumenta)" : "trás (desceu gente: diminui)"}.` }); v.errou("estacao");
    }
  };
  const ok = msg?.ok;
  const lo = Math.min(r.de, r.para), hi = Math.max(r.de, r.para);
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 4 · somar e subtrair na vida</p>
        <h2>Jogo de contexto: o ônibus da escola</h2>
        <p className="viva-sub">A cada parada, sobe ou desce gente. Toque na reta numérica: quantas crianças tem agora no ônibus?</p>
      </header>
      <div className="viva-van">
        <div className="viva-card escuro">
          <span className="viva-ao-vivo">● Ônibus em 3D · azul = já estava, vermelho = {r.sobe ? "subiu" : "desceu"}</span>
          <Pecas3D cena={{ modo: "grupos", grupos: r.sobe ? [azul(r.de), verm(ok ? r.k : 0)] : [azul(r.de - (ok ? r.k : 0)), verm(ok ? r.k : 0)], rotulos: ["🚌 no ônibus", r.sobe ? "subiram" : "desceram"] }} chave={`o${rod}-${ok ? 1 : 0}`} altura={360} />
        </div>
        <div className="viva-card">
          <p className="viva-missao">🚌 {frase} <Ouvir texto={frase} /></p>
          <p className="jt-conta">{r.de} {r.sobe ? "+" : "−"} {r.k} = {ok ? <b>{r.para}</b> : "?"}</p>
          <div className="jt-reta" role="group" aria-label="Reta numérica de 0 a 10">
            {Array.from({ length: 11 }, (_, n) => (
              <button key={n} type="button" onClick={() => tocar(n)}
                className={`${n === r.de ? "de" : ""} ${ok && n > lo && n <= hi ? "pulo" : ""} ${ok && n === r.para ? "para" : ""} ${erradoN === n ? "errada" : ""}`}>{n}</button>
            ))}
          </div>
          {msg && <p className={`viva-feed ${msg.ok ? "ok" : "erro"}`}><b>{msg.ok ? "Isso!" : "Ih!"}</b> {msg.txt}</p>}
          <div className="viva-contadores">
            <span><b>{placar.certas}</b><small>paradas</small></span>
            <span><b>{placar.seq}</b><small>seguidas</small></span>
            {v.modo === "juntos" && !ok && (valendo
              ? <span><Cronometro segundos={25} rodando={valendo} chaveReinicio={rod} onFim={() => { setValendo(false); v.errou("estacao", "Acabou o tempo!"); }} /><small>valendo</small></span>
              : <button type="button" className="viva-btn mini" onClick={() => setValendo(true)}>Valendo! (25 s)</button>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 5. No mundo */
type Situ = { id: string; e: string; titulo: string; texto: React.ReactNode; lido: string; p: string; op: string[]; certa: string; explica: string };
const SITUS: Situ[] = [
  { id: "boliche", e: "🎳", titulo: "Boliche de garrafas", lido: "No boliche de garrafas tinha 10 garrafas em pé. A bola derrubou 6.",
    texto: <div className="nd-papel" style={{ transform: "none" }}><b>BOLICHE</b><p style={{ fontSize: "1.7rem", margin: "6px 0 0", letterSpacing: ".04em" }}>🍼🍼🍼🍼<span style={{ opacity: .3 }}>🍼🍼🍼🍼🍼🍼</span></p><small>10 garrafas · a bola derrubou 6</small></div>,
    p: "Quantas garrafas ficaram em pé?", op: ["4", "6", "3", "5"], certa: "4", explica: "10 − 6 = 4. E 6 e 4 são amigos do 10!" },
  { id: "mercado", e: "🛒", titulo: "Mercadinho", lido: "No mercadinho, o pirulito custa 3 moedas e o suco custa 4 moedas.",
    texto: <div className="nd-papel" style={{ transform: "none" }}><b>MERCADINHO</b><p style={{ fontSize: "1.5rem", margin: "6px 0 0" }}>🍭 3 🪙 &nbsp; 🧃 4 🪙</p></div>,
    p: "Quantas moedas para comprar os dois?", op: ["7", "6", "8", "1"], certa: "7", explica: "Juntar: 3 + 4 = 7 moedas. Guarde o 4 na cabeça e conte mais 3: cinco, seis, sete." },
  { id: "dedos", e: "✋", titulo: "Os dedos", lido: "Levantei 7 dedos. Quantos dedos ainda estão abaixados?",
    texto: <div className="nd-papel" style={{ transform: "none" }}><b>MÃOS</b><p style={{ fontSize: "2rem", margin: "6px 0 0" }}>🖐️ ✌️</p><small>7 dedos levantados</small></div>,
    p: "Quantos dedos estão abaixados?", op: ["3", "2", "4", "7"], certa: "3", explica: "As duas mãos têm 10 dedos. 7 + 3 = 10: faltam 3." },
];
export function NoMundo() {
  const v = useViva();
  const [aba, setAba] = useState(SITUS[0].id);
  const [erros, setErros] = useState<Record<string, number>>({});
  const [resp, setResp] = useState<Record<string, string>>({});
  const s = SITUS.find((x) => x.id === aba)!;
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
        <h2>No mundo: boliche, mercadinho e dedos</h2>
        <p className="viva-sub">Juntar e tirar acontece o tempo todo nas brincadeiras e nas compras. Olhe, ouça e responda. Acertar de primeira vale 3 estrelas.</p>
      </header>
      <div className="viva-seg" role="group" aria-label="Situações" style={{ marginBottom: 12, flexWrap: "wrap" }}>
        {SITUS.map((x) => <button key={x.id} type="button" aria-pressed={aba === x.id} onClick={() => setAba(x.id)}>{x.e} {x.titulo}{v.e.missoes[`mundo-${x.id}`] ? " ★" : ""}</button>)}
      </div>
      <div className="viva-lab">
        <div className="viva-card">
          <div className="viva-jogo-topo"><span className="viva-jogo-ic">{s.e}</span><div><b>{s.titulo}</b><small>contas de verdade</small></div></div>
          {s.texto}
          <Ouvir texto={s.lido} />
        </div>
        <div className="viva-card">
          <p className="viva-missao">{s.p} <Ouvir texto={s.p} /></p>
          <div className="viva-opcoes txt peq">
            {s.op.map((o) => <button key={o} type="button" className={resp[s.id] === o ? (o === s.certa ? "certa" : "errada") : ""} onClick={() => responder(o)}>{o}</button>)}
          </div>
          {resp[s.id] && <p className={`viva-feed ${resp[s.id] === s.certa ? "ok" : "erro"}`}><b>{resp[s.id] === s.certa ? "Certo!" : "Tente de novo."}</b> {resp[s.id] === s.certa ? s.explica : "Use os dedos ou desenhe bolinhas para conferir."}</p>}
          <div className="viva-tracejado">
            <small>MÃO NA MASSA</small>
            <p style={{ margin: "4px 0 0", fontSize: ".92rem" }}>Montem um boliche com 10 garrafas PET. A cada jogada, a criança diz quantas caíram, quantas ficaram em pé e a conta: 10 − 6 = 4. Quem derrubar mais ganha!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
