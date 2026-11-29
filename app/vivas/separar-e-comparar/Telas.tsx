"use client";
import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useViva, Cronometro, type Tela } from "@/components/viva/Shell";
import { JogoTexto, Ouvir, falar, type RodadaTexto } from "@/components/viva/Comuns";
import { embaralhar, sorteio } from "@/lib/viva";
import { HEX, type CenaPecas, type Cor, type Forma, type Peca } from "@/components/viva/pecas";

const Pecas3D = dynamic(() => import("@/components/viva/Pecas3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando a mesa 3D…</div> });

const DESC: Record<number, string> = { 2: "a gaveta bagunçada", 3: "4 jogos relâmpago", 4: "a festa dos pares", 5: "meias, fila e brinquedos", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" };
const umaDe = <T,>(l: T[]) => l[sorteio(0, l.length - 1)];
const CORES: Cor[] = ["vermelho", "azul", "amarelo", "verde"];
const FORMAS: Forma[] = ["cubo", "bola", "cone"];
const NOME_F: Record<Forma, string> = { cubo: "cubo", bola: "bola", cone: "cone" };
const corF = (c: Cor, f: Forma) => (f === "bola" ? { vermelho: "vermelha", azul: "azul", amarelo: "amarela", verde: "verde" }[c] : { vermelho: "vermelho", azul: "azul", amarelo: "amarelo", verde: "verde" }[c]);
const nomePeca = (p: Peca) => `${NOME_F[p.f]} ${corF(p.c, p.f)} ${p.g ? "grande" : p.f === "bola" ? "pequena" : "pequeno"}`;

/** Peça desenhada em 2D (para botões e enunciados). */
export function PecaSvg({ p, tam = 44 }: { p: Peca; tam?: number }) {
  const k = p.g ? 1 : 0.62, c = HEX[p.c];
  return (
    <svg width={tam} height={tam} viewBox="0 0 44 44" aria-hidden="true" style={{ display: "block" }}>
      <g transform={`translate(22 42) scale(${k})`}>
        {p.f === "cubo" && <rect x={-18} y={-36} width={36} height={36} rx={4} fill={c} stroke="#1d2433" strokeWidth={3} />}
        {p.f === "bola" && <circle cx={0} cy={-19} r={18} fill={c} stroke="#1d2433" strokeWidth={3} />}
        {p.f === "cone" && <path d="M0 -38 L19 -1 L-19 -1 Z" fill={c} stroke="#1d2433" strokeWidth={3} strokeLinejoin="round" />}
      </g>
    </svg>
  );
}

/* ---------------------------------------------------------------- 1. Capa */
const P = (f: Forma, c: Cor, g = false): Peca => ({ f, c, g });
const MONTE: Peca[] = [P("cubo", "vermelho", true), P("bola", "azul"), P("bola", "vermelho"), P("cone", "amarelo", true), P("cubo", "verde"), P("cone", "vermelho"), P("cubo", "azul", true), P("bola", "amarelo", true), P("bola", "verde", true), P("cone", "azul")];
const cubos = (n: number, c: Cor) => Array.from({ length: n }, () => P("cubo", c));

export function Capa({ telas }: { telas: Tela[] }) {
  const v = useViva();
  const [leg, setLeg] = useState("");
  const casos = useMemo<CenaPecas[]>(() => [
    { modo: "grupos", grupos: [MONTE], rotulos: ["bagunça!"], legenda: "Uma gaveta bagunçada: peças de todas as cores, formas e tamanhos." },
    { modo: "grupos", grupos: CORES.map((c) => MONTE.filter((x) => x.c === c)), rotulos: ["vermelhas", "azuis", "amarelas", "verdes"], legenda: "Separando pela COR: cada cor numa bandeja." },
    { modo: "grupos", grupos: FORMAS.map((f) => MONTE.filter((x) => x.f === f)), rotulos: ["cubos", "bolas", "cones"], legenda: "Agora pela FORMA: cubos, bolas e cones." },
    { modo: "pares", grupos: [cubos(6, "azul"), cubos(4, "amarelo")], rotulos: ["azuis", "amarelos"], legenda: "Ligando um a um: sobram 2 azuis. Tem mais azul!" },
    { modo: "torres", grupos: [cubos(1, "verde"), cubos(2, "azul"), cubos(3, "amarelo"), cubos(4, "vermelho"), cubos(5, "verde")], rotulos: ["1", "2", "3", "4", "5"], legenda: "Em ordem, da torre menor para a maior." },
  ], []);
  return (
    <div className="viva-capa">
      <div className="viva-capa-txt">
        <p className="viva-kick">Matemática · Alfabetização · Fase 2</p>
        <h1 className="viva-h1"><span className="viva-marca-txt">Separar e Comparar</span></h1>
        <p className="viva-formula">separar · comparar · ordenar</p>
        <p className="viva-mao">olhar com atenção antes de contar</p>
        <div className="viva-mapa">
          {telas.filter((t) => t.n > 1).map((t) => (
            <button key={t.n} type="button" onClick={() => v.irPara(t.n)}><span className="viva-mapa-ic">{t.icone}</span><span><b>{t.nome}</b><small>{DESC[t.n]}</small></span></button>
          ))}
        </div>
        <div className="viva-escolha">
          <button type="button" className="viva-modo-card" onClick={() => { v.definirModo("sozinho"); v.irPara(2); }}><b>Vou jogar sozinho</b><span>Com um adulto por perto para ouvir junto. Ganho XP e cumpro missões.</span></button>
          <button type="button" className="viva-modo-card escuro" onClick={() => { v.definirModo("juntos"); v.irPara(2); }}><b>Vamos jogar juntos</b><span>Time Sol contra Time Lua: irmãos, adulto e criança ou a turma toda na TV.</span></button>
        </div>
      </div>
      <div className="viva-capa-3d">
        <span className="viva-ao-vivo">● Ao vivo em 3D · a gaveta se arruma</span>
        <Pecas3D cena={casos[0]} casos={casos} onCaso={(c) => setLeg(c.legenda || "")} altura={420} />
        {leg && <span className="viva-legenda">{leg}</span>}
        <small className="viva-girar">arraste para girar</small>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. Laboratório: a gaveta bagunçada */
type Missao =
  | { id: string; tipo: "pegar"; txt: string; fala: string; dica: string; rot: string; pega: (p: Peca) => boolean; porque: (p: Peca) => string }
  | { id: string; tipo: "intruso"; txt: string; fala: string; dica: string; pecas: Peca[]; certa: number }
  | { id: string; tipo: "comparar"; txt: string; fala: string; dica: string; a: number; b: number }
  | { id: string; tipo: "ordenar"; txt: string; fala: string; dica: string; alturas: number[] };
const MISSOES: Missao[] = [
  { id: "s-cor", tipo: "pegar", txt: "Coloque na bandeja só as peças VERMELHAS.", fala: "Coloque na bandeja só as peças vermelhas.", dica: "Olhe só a cor. A forma e o tamanho não importam agora.", rot: "vermelhas",
    pega: (p) => p.c === "vermelho", porque: (p) => `Essa peça é ${corF(p.c, p.f)}. Queremos só as vermelhas.` },
  { id: "s-forma", tipo: "pegar", txt: "Agora só as BOLAS, de qualquer cor.", fala: "Agora só as bolas, de qualquer cor.", dica: "Bola é redonda e rola. Não olhe a cor desta vez.", rot: "bolas",
    pega: (p) => p.f === "bola", porque: (p) => `Essa é um ${NOME_F[p.f]}, não é bola.` },
  { id: "s-tam", tipo: "pegar", txt: "Agora só as peças GRANDES.", fala: "Agora só as peças grandes.", dica: "Compare as peças: algumas são grandes, outras pequenas. Cor e forma não importam.", rot: "grandes",
    pega: (p) => !!p.g, porque: () => "Essa peça é pequena. Queremos só as grandes." },
  { id: "s-intruso", tipo: "intruso", txt: "Todas combinam, menos uma. Qual é a intrusa?", fala: "Todas combinam, menos uma. Qual é a intrusa?", dica: "Descubra a regra: o que quase todas têm igual? A forma!",
    pecas: [P("cubo", "azul"), P("cubo", "vermelho"), P("bola", "verde"), P("cubo", "amarelo"), P("cubo", "verde")], certa: 2 },
  { id: "s-comparar", tipo: "comparar", txt: "Olhe os fios ligando um a um. Quem tem MAIS?", fala: "Olhe os fios ligando um a um. Quem tem mais?", dica: "Procure as peças que ficaram sem par: elas pulam! De que cor são?", a: 6, b: 4 },
  { id: "s-ordem", tipo: "ordenar", txt: "Toque nas torres da MENOR para a MAIOR.", fala: "Toque nas torres da menor para a maior.", dica: "Comece pela torre mais baixinha, com menos cubos.", alturas: [4, 1, 3, 2] },
];
const COR_T: Cor[] = ["vermelho", "azul", "amarelo", "verde"];

export function Laboratorio() {
  const v = useViva();
  const primeira = Math.max(0, MISSOES.findIndex((m) => !v.e.missoes[m.id]));
  const [mi, setMi] = useState(primeira);
  const [dica, setDica] = useState(false);
  const [pegas, setPegas] = useState<number[]>([]);
  const [erros, setErros] = useState(0);
  const [feito, setFeito] = useState(false);
  const [ordem, setOrdem] = useState<number[]>([]);
  const [rod, setRod] = useState(0);
  const [errada, setErrada] = useState<number | null>(null);
  const m = MISSOES[mi];
  const feitas = MISSOES.filter((x) => v.e.missoes[x.id]).length;
  const ir = (i: number) => { setMi(i); setDica(false); setPegas([]); setErros(0); setFeito(false); setOrdem([]); setErrada(null); setRod((r) => r + 1); };
  const concluir = (msg: string, e = erros) => {
    setFeito(true);
    const est = (e === 0 ? 3 : e <= 2 ? 2 : 1) - (dica && e === 0 ? 1 : 0);
    if (!v.e.missoes[m.id]) { v.missao(m.id, Math.max(1, est)); v.acertou("lab", 20, `${msg} ${"⭐".repeat(Math.max(1, est))}`); }
    else v.acertou("lab", 5, msg);
  };
  const errar = (txt: string, i: number | null = null) => { setErros((x) => x + 1); setErrada(i); v.errou("lab", txt); falar(txt); };

  // cena 3D de cada missão
  let cena: CenaPecas;
  if (m.tipo === "pegar") cena = { modo: "grupos", grupos: [pegas.map((i) => MONTE[i]), MONTE.filter((_, i) => !pegas.includes(i))], rotulos: [m.rot, "gaveta"], marcado: 0 };
  else if (m.tipo === "intruso") cena = { modo: "grupos", grupos: feito ? [m.pecas.filter((_, i) => i !== m.certa), [m.pecas[m.certa]]] : [m.pecas], rotulos: feito ? ["cubos", "intrusa"] : ["qual não combina?"] };
  else if (m.tipo === "comparar") cena = { modo: "pares", grupos: [cubos(m.a, "azul"), cubos(m.b, "amarelo")], rotulos: ["azuis", "amarelos"] };
  else {
    const idx = feito ? [...m.alturas.keys()].sort((x, y) => m.alturas[x] - m.alturas[y]) : [...m.alturas.keys()];
    cena = { modo: "torres", grupos: idx.map((i) => cubos(m.alturas[i], COR_T[i])), rotulos: idx.map((i) => (ordem.includes(i) ? `${ordem.indexOf(i) + 1}º` : "?")), marcado: null };
  }

  const tocarPeca = (i: number) => {
    if (feito || m.tipo !== "pegar" || pegas.includes(i)) return;
    const p = MONTE[i];
    if (!m.pega(p)) return errar(m.porque(p), i);
    setErrada(null);
    const novas = [...pegas, i]; setPegas(novas); setRod((r) => r + 1); falar(nomePeca(p));
    const total = MONTE.filter(m.pega).length;
    if (novas.length === total) { concluir(`Achou todas: ${total} ${m.rot}!`); setTimeout(() => falar(`Muito bem! ${total} peças ${m.rot}.`), 700); }
  };
  const tocarIntruso = (i: number) => {
    if (feito || m.tipo !== "intruso") return;
    if (i === m.certa) { setRod((r) => r + 1); concluir("A bola é a intrusa: as outras são cubos!"); falar("Isso! A bola é a intrusa. As outras são todas cubos."); }
    else errar(`Essa é um cubo, como quase todas. Procure a que tem forma diferente.`, i);
  };
  const responder = (r: "a" | "b" | "igual") => {
    if (feito || m.tipo !== "comparar") return;
    const certo = m.a > m.b ? "a" : m.a < m.b ? "b" : "igual";
    if (r === certo) { concluir(`Os azuis têm mais: sobraram ${m.a - m.b} sem par!`); falar(`Isso! Sobraram ${m.a - m.b} azuis sem par. Os azuis têm mais.`); }
    else errar(r === "igual" ? "Se fosse igual, todo mundo teria par. Olhe as peças que pulam!" : "Olhe de novo: de que cor são as peças que ficaram sem par?");
  };
  const tocarTorre = (pos: number) => {
    if (feito || m.tipo !== "ordenar") return;
    const i = pos; // antes de terminar, a posição na tela é o índice da torre
    if (ordem.includes(i)) return;
    const faltam = [...m.alturas.keys()].filter((x) => !ordem.includes(x));
    const menor = faltam.reduce((a, b) => (m.alturas[a] <= m.alturas[b] ? a : b));
    if (i !== menor) return errar(`Essa torre tem ${m.alturas[i]} cubos. Tem uma mais baixa que ela ainda.`, i);
    const nova = [...ordem, i]; setOrdem(nova); setRod((r) => r + 1); falar(`${m.alturas[i]}`);
    if (nova.length === m.alturas.length) { setTimeout(() => { concluir("Em ordem: 1, 2, 3, 4!"); setRod((r) => r + 1); }, 500); falar("Um, dois, três, quatro. Em ordem!"); }
  };

  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 2 · onde a mão aprende</p>
        <h2>Laboratório: a gaveta bagunçada</h2>
        <p className="viva-sub">Separe as peças pela cor, pela forma e pelo tamanho, ache a intrusa, compare ligando um a um e coloque as torres em ordem.</p>
      </header>
      <div className="viva-lab">
        <div className="viva-col">
          <div className="viva-card">
            <div className="viva-bolinhas">
              {MISSOES.map((x, i) => <button key={x.id} type="button" className={`${v.e.missoes[x.id] ? "feita" : ""} ${i === mi ? "atual" : ""}`} onClick={() => ir(i)} aria-label={`Missão ${i + 1}`}>{v.e.missoes[x.id] ? "★" : i + 1}</button>)}
            </div>
            <p className="viva-missao">{m.txt} <Ouvir texto={m.fala} /></p>
            {m.tipo === "pegar" && (
              <div className="sc-pecas" role="group" aria-label="Peças da gaveta">
                {MONTE.map((p, i) => <button key={i} type="button" className={`${pegas.includes(i) ? "foi" : ""} ${errada === i ? "errada" : ""}`} onClick={() => tocarPeca(i)} disabled={pegas.includes(i) || feito} aria-label={nomePeca(p)}><PecaSvg p={p} /></button>)}
              </div>
            )}
            {m.tipo === "intruso" && (
              <div className="sc-pecas" role="group" aria-label="Peças">
                {m.pecas.map((p, i) => <button key={i} type="button" className={`${feito && i === m.certa ? "certa" : ""} ${errada === i ? "errada" : ""}`} onClick={() => tocarIntruso(i)} aria-label={nomePeca(p)}><PecaSvg p={p} /></button>)}
              </div>
            )}
            {m.tipo === "comparar" && (
              <div className="viva-opcoes txt peq">
                <button type="button" onClick={() => responder("a")}>🔵 azuis</button>
                <button type="button" onClick={() => responder("b")}>🟡 amarelos</button>
                <button type="button" onClick={() => responder("igual")}>🟰 igual</button>
              </div>
            )}
            {m.tipo === "ordenar" && (
              <div className="sc-torres" role="group" aria-label="Torres">
                {m.alturas.map((h, i) => (
                  <button key={i} type="button" className={`${ordem.includes(i) ? "foi" : ""} ${errada === i ? "errada" : ""}`} onClick={() => tocarTorre(i)} disabled={ordem.includes(i) || feito} aria-label={`Torre de ${h} cubos`}>
                    <span>{Array.from({ length: h }, (_, k) => <i key={k} style={{ background: HEX[COR_T[i]] }} />)}</span>
                    <small>{ordem.includes(i) ? `${ordem.indexOf(i) + 1}º` : " "}</small>
                  </button>
                ))}
              </div>
            )}
            <div className="viva-row">
              {!feito && <button type="button" className="viva-btn sec" onClick={() => { setDica(true); falar(m.dica); }}>💡 dica</button>}
              {feito && <button type="button" className="viva-btn" onClick={() => ir((mi + 1) % MISSOES.length)}>Próxima missão →</button>}
              <span className="viva-prog"><small>{feitas === MISSOES.length ? "Todas as missões! ⭐" : `${feitas} de ${MISSOES.length} missões`}</small><i style={{ width: `${(feitas / MISSOES.length) * 100}%` }} /></span>
            </div>
            {dica && !feito && <p className="viva-feed"><b>Dica:</b> {m.dica}</p>}
          </div>
        </div>
        <div className="viva-col">
          <div className="viva-card escuro">
            <span className="viva-ao-vivo">● Mesa em 3D · arraste para girar</span>
            <Pecas3D cena={cena} chave={`${m.id}-${rod}`} onToque={(i) => { if (m.tipo === "ordenar" && !feito) tocarTorre(i); }} altura={380} />
          </div>
          <div className="viva-raiox">
            <div><small>MISSÃO</small><b>{mi + 1}/{MISSOES.length}</b></div>
            <div><small>{m.tipo === "pegar" ? "NA BANDEJA" : m.tipo === "ordenar" ? "EM ORDEM" : "TIPO"}</small><b className={m.tipo === "pegar" || m.tipo === "ordenar" ? "" : "mini"}>{m.tipo === "pegar" ? `${pegas.length}/${MONTE.filter(m.pega).length}` : m.tipo === "ordenar" ? `${ordem.length}/${m.alturas.length}` : m.tipo === "intruso" ? "intrusa" : "comparar"}</b></div>
            <div><small>ERROS</small><b>{erros}</b></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. Treino */
const ATR = ["cor", "forma", "tamanho"] as const;
type Atr = (typeof ATR)[number];
const igual = (l: Peca[], a: Atr) => l.every((x) => (a === "cor" ? x.c === l[0].c : a === "forma" ? x.f === l[0].f : !!x.g === !!l[0].g));
const ROT_REGRA: Record<Atr, string> = { cor: "🎨 mesma cor", forma: "🔷 mesma forma", tamanho: "📏 mesmo tamanho" };
const rnd = (): Peca => ({ f: umaDe(FORMAS), c: umaDe(CORES), g: Math.random() < 0.5 });
const Fila = ({ l }: { l: Peca[] }) => <div className="sc-fila">{l.map((p, i) => <span key={i}><PecaSvg p={p} tam={48} /><small>{i + 1}</small></span>)}</div>;
const Linhas = ({ a, ea, b, eb }: { a: number; ea: string; b: number; eb: string }) => (
  <div className="sc-linhas" style={{ gridTemplateColumns: `repeat(${Math.max(a, b)}, 1fr)` }}>
    {Array.from({ length: Math.max(a, b) }, (_, i) => <span key={`a${i}`}>{i < a ? ea : ""}</span>)}
    {Array.from({ length: Math.max(a, b) }, (_, i) => <span key={`b${i}`}>{i < b ? eb : ""}</span>)}
  </div>
);
const PARES_E: [string, string, string, string][] = [["🍎", "maçãs", "🍌", "bananas"], ["🐶", "cachorros", "🦴", "ossos"], ["🧒", "crianças", "🎈", "balões"], ["🐰", "coelhos", "🥕", "cenouras"]];
const FILA_E = ["🐶", "🐱", "🐰", "🐻", "🐸", "🐧"];

const gerar = {
  regra: (): RodadaTexto => {
    const alvo = umaDe([...ATR]);
    let l: Peca[] = [];
    for (let k = 0; k < 200; k++) {
      const base = rnd();
      l = Array.from({ length: 4 }, () => { const x = rnd(); if (alvo === "cor") x.c = base.c; if (alvo === "forma") x.f = base.f; if (alvo === "tamanho") x.g = base.g; return x; });
      if (ATR.filter((a) => igual(l, a)).length === 1) break;
    }
    return { enunciado: <><Fila l={l} /><p className="viva-pergunta">O que estas peças têm de igual? <Ouvir texto="O que estas peças têm de igual? A cor, a forma ou o tamanho?" /></p></>,
      opcoes: ATR.map((a) => ROT_REGRA[a]), certa: ROT_REGRA[alvo],
      explica: alvo === "cor" ? "Todas têm a mesma cor. As formas e os tamanhos mudam." : alvo === "forma" ? "Todas têm a mesma forma. As cores e os tamanhos mudam." : "Todas têm o mesmo tamanho. As cores e as formas mudam." };
  },
  intruso: (): RodadaTexto => {
    const alvo = umaDe([...ATR]);
    const base: Peca = rnd();
    const l: Peca[] = Array.from({ length: 4 }, () => ({ ...base }));
    const pos = sorteio(0, 3);
    const outro = { ...base };
    if (alvo === "cor") outro.c = umaDe(CORES.filter((c) => c !== base.c));
    if (alvo === "forma") outro.f = umaDe(FORMAS.filter((f) => f !== base.f));
    if (alvo === "tamanho") outro.g = !base.g;
    l[pos] = outro;
    return { enunciado: <><Fila l={l} /><p className="viva-pergunta">Qual peça é a intrusa? <Ouvir texto="Qual peça é a intrusa? A que não combina com as outras." /></p></>,
      opcoes: ["1", "2", "3", "4"], certa: String(pos + 1),
      explica: `A peça ${pos + 1} é a intrusa: ${alvo === "cor" ? "a cor dela é diferente" : alvo === "forma" ? "a forma dela é diferente" : outro.g ? "ela é grande e as outras são pequenas" : "ela é pequena e as outras são grandes"}.` };
  },
  comparar: (): RodadaTexto => {
    const [ea, na, eb, nb] = umaDe(PARES_E);
    const a = sorteio(1, 8), b = Math.random() < 0.2 ? a : sorteio(1, 8);
    const ops = [`mais ${na}`, `mais ${nb}`, "🟰 igual"];
    return { enunciado: <><Linhas a={a} ea={ea} b={b} eb={eb} /><p className="viva-pergunta">Tem mais {na} ou mais {nb}? <Ouvir texto={`Tem mais ${na} ou mais ${nb}? Ou é igual?`} /></p></>,
      opcoes: ops, certa: a > b ? ops[0] : a < b ? ops[1] : ops[2],
      explica: a === b ? `Cada ${na.slice(0, -1)} tem seu par: ${a} e ${b}, é igual!` : `Ligando um a um, sobram ${Math.abs(a - b)} ${a > b ? na : nb} sem par: tem mais ${a > b ? na : nb}.` };
  },
  ordem: (): RodadaTexto => {
    const fila = embaralhar(FILA_E).slice(0, 5);
    const k = sorteio(1, 5);
    return { enunciado: <><p className="sc-filabichos">🏁 {fila.join(" ")}</p><p className="viva-pergunta">A fila começa na bandeira. Quem é o {k}º? <Ouvir texto={`A fila começa na bandeira. Quem é o ${k}º da fila?`} /></p></>,
      opcoes: fila.slice(0, 5), certa: fila[k - 1],
      explica: `Contando a partir da bandeira: ${fila.slice(0, k).map((e, i) => `${i + 1}º ${e}`).join(", ")}.` };
  },
};
export function Treino() {
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 3 · 4 jogos relâmpago</p>
        <h2>Treino: quatro jogos, rodadas infinitas</h2>
        <p className="viva-sub">Olhe com calma antes de responder. Toque em 🔊 para ouvir a pergunta. No modo juntos, aperte <b>Valendo!</b></p>
      </header>
      <div className="viva-jogos">
        <JogoTexto id="regra" titulo="Qual é a regra?" sub="Cor, forma ou tamanho." icone="🔍" hab="regra" gerar={gerar.regra} />
        <JogoTexto id="intruso" titulo="Ache a intrusa" sub="A que não combina." icone="🕵️" hab="intruso" gerar={gerar.intruso} />
        <JogoTexto id="comparar" titulo="Mais, menos ou igual" sub="Ligue um a um." icone="⚖️" hab="comparar" gerar={gerar.comparar} />
        <JogoTexto id="ordem" titulo="Quem é o 3º?" sub="1º, 2º, 3º na fila." icone="🏁" hab="ordem" gerar={gerar.ordem} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. A festa dos pares */
function novaFesta() {
  const a = sorteio(2, 8);
  let b = sorteio(Math.max(1, a - 3), Math.min(9, a + 3));
  if (Math.random() < 0.2) b = a;
  const certa = a === b ? "dá certinho" : a > b ? `faltam ${a - b}` : `sobram ${b - a}`;
  const d = Math.max(1, Math.abs(a - b));
  const ops = embaralhar([...new Set([certa, "dá certinho", a > b ? `sobram ${d}` : `faltam ${d}`, a > b ? `faltam ${d + 1}` : `sobram ${d + 1}`, `faltam ${d === 1 ? 2 : d - 1}`])]).slice(0, 4);
  if (!ops.includes(certa)) ops[0] = certa;
  return { a, b, certa, ops: embaralhar(ops) };
}
export function Estacao() {
  const v = useViva();
  const [r, setR] = useState(novaFesta);
  const [rod, setRod] = useState(0);
  const [msg, setMsg] = useState<{ ok: boolean; txt: string } | null>(null);
  const [placar, setPlacar] = useState({ certas: 0, seq: 0 });
  const [valendo, setValendo] = useState(false);
  const travado = useRef(false);
  const pergunta = `Tem ${r.a} crianças e ${r.b} bolinhos. Dá um bolinho para cada criança? Sobra, falta ou dá certinho?`;
  const responder = (o: string) => {
    if (travado.current) return;
    setValendo(false);
    if (o === r.certa) {
      travado.current = true;
      const txt = r.a === r.b ? "Cada criança ganhou um bolinho e não sobrou nenhum!" : r.a > r.b ? `${r.a - r.b} criança${r.a - r.b > 1 ? "s ficaram" : " ficou"} sem bolinho: faltam ${r.a - r.b}.` : `Todo mundo ganhou e sobraram ${r.b - r.a} bolinho${r.b - r.a > 1 ? "s" : ""}.`;
      setMsg({ ok: true, txt }); falar(txt);
      setPlacar((p) => ({ certas: p.certas + 1, seq: p.seq + 1 })); v.acertou("estacao", 20, placar.seq + 1 >= 3 ? `${placar.seq + 1} seguidas! 🔥` : "Festa organizada!");
      setTimeout(() => { setR(novaFesta()); setRod((k) => k + 1); setMsg(null); travado.current = false; }, 3000);
    } else {
      setPlacar((p) => ({ ...p, seq: 0 })); setMsg({ ok: false, txt: "Olhe os fios: quem ficou sem par? Crianças sem bolinho = falta. Bolinho sem criança = sobra." }); v.errou("estacao");
    }
  };
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 4 · comparar num lugar de verdade</p>
        <h2>Jogo de contexto: a festa dos pares</h2>
        <p className="viva-sub">Cada criança ganha um bolinho. Ligando um a um, descubra: sobra bolinho, falta bolinho ou dá certinho? E quantos?</p>
      </header>
      <div className="viva-van">
        <div className="viva-card escuro">
          <span className="viva-ao-vivo">● Mesa da festa em 3D · azul = criança, vermelho = bolinho</span>
          <Pecas3D cena={{ modo: "pares", grupos: [Array.from({ length: r.a }, () => P("bola", "azul", true)), Array.from({ length: r.b }, () => P("cone", "vermelho", true))], rotulos: ["🧒 crianças", "🧁 bolinhos"] }} chave={`f${rod}`} altura={400} />
        </div>
        <div className="viva-card">
          <Linhas a={r.a} ea="🧒" b={r.b} eb="🧁" />
          <p className="viva-pergunta">Sobra, falta ou dá certinho? <Ouvir texto={pergunta} /></p>
          <div className="viva-opcoes txt peq">
            {r.ops.map((o) => <button key={o} type="button" onClick={() => responder(o)}>{o}</button>)}
          </div>
          {msg && <p className={`viva-feed ${msg.ok ? "ok" : "erro"}`}><b>{msg.ok ? "Isso!" : "Ih!"}</b> {msg.txt}</p>}
          <div className="viva-contadores">
            <span><b>{placar.certas}</b><small>festas</small></span>
            <span><b>{placar.seq}</b><small>seguidas</small></span>
            {v.modo === "juntos" && !msg?.ok && (valendo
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
const Meia = ({ c }: { c: Cor }) => <span className="sc-meia" style={{ background: HEX[c] }}>🧦</span>;
const SITUS: Situ[] = [
  { id: "meias", e: "🧦", titulo: "Gaveta de meias", lido: "Na gaveta tem meias: duas vermelhas, duas azuis, uma verde e duas amarelas.",
    texto: <div className="nd-papel" style={{ transform: "none" }}><b>GAVETA DE MEIAS</b><p style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0 0" }}>{(["vermelho", "azul", "verde", "amarelo", "vermelho", "amarelo", "azul"] as Cor[]).map((c, i) => <Meia key={i} c={c} />)}</p></div>,
    p: "Qual meia ficou sem par?", op: ["🔴 vermelha", "🔵 azul", "🟢 verde", "🟡 amarela"], certa: "🟢 verde", explica: "Juntando por cor, cada meia acha seu par. Só a verde ficou sozinha!" },
  { id: "fila", e: "🧃", titulo: "Fila do lanche", lido: "Na fila do lanche estão o cachorro, o gato, o coelho e o urso. A fila começa no balcão.",
    texto: <div className="nd-papel" style={{ transform: "none" }}><b>FILA DO LANCHE</b><p style={{ fontSize: "2rem", margin: "6px 0 0" }}>🧃 ← 🐶 🐱 🐰 🐻</p><small>a fila começa no balcão 🧃</small></div>,
    p: "Quem é o 3º da fila?", op: ["🐶", "🐱", "🐰", "🐻"], certa: "🐰", explica: "Contando do balcão: 1º cachorro, 2º gato, 3º coelho!" },
  { id: "brinquedos", e: "🧸", titulo: "Caixas de brinquedos", lido: "Os brinquedos foram guardados em duas caixas. Caixa 1: carro, ônibus e bicicleta. Caixa 2: ursinho, cachorro e girafa.",
    texto: <div className="nd-papel" style={{ transform: "none" }}><b>CAIXA 1</b><p style={{ fontSize: "1.8rem", margin: "2px 0 8px" }}>🚗 🚌 🚲</p><b>CAIXA 2</b><p style={{ fontSize: "1.8rem", margin: "2px 0 0" }}>🧸 🐶 🦒</p></div>,
    p: "Qual foi a regra para separar?", op: ["🚗 veículos e 🐻 bichos", "🎨 pela cor", "📏 pelo tamanho"], certa: "🚗 veículos e 🐻 bichos", explica: "Numa caixa ficaram as coisas que andam com rodas; na outra, os bichos. A regra foi o tipo de brinquedo!" },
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
        <h2>No mundo: meias, fila e brinquedos</h2>
        <p className="viva-sub">Separar, comparar e ordenar acontece o tempo todo em casa e na escola. Olhe, ouça e responda. Acertar de primeira vale 3 estrelas.</p>
      </header>
      <div className="viva-seg" role="group" aria-label="Situações" style={{ marginBottom: 12, flexWrap: "wrap" }}>
        {SITUS.map((x) => <button key={x.id} type="button" aria-pressed={aba === x.id} onClick={() => setAba(x.id)}>{x.e} {x.titulo}{v.e.missoes[`mundo-${x.id}`] ? " ★" : ""}</button>)}
      </div>
      <div className="viva-lab">
        <div className="viva-card">
          <div className="viva-jogo-topo"><span className="viva-jogo-ic">{s.e}</span><div><b>{s.titulo}</b><small>matemática de casa</small></div></div>
          {s.texto}
          <Ouvir texto={s.lido} />
        </div>
        <div className="viva-card">
          <p className="viva-missao">{s.p} <Ouvir texto={s.p} /></p>
          <div className="viva-opcoes txt peq">
            {s.op.map((o) => <button key={o} type="button" className={resp[s.id] === o ? (o === s.certa ? "certa" : "errada") : ""} onClick={() => responder(o)}>{o}</button>)}
          </div>
          {resp[s.id] && <p className={`viva-feed ${resp[s.id] === s.certa ? "ok" : "erro"}`}><b>{resp[s.id] === s.certa ? "Certo!" : "Tente de novo."}</b> {resp[s.id] === s.certa ? s.explica : "Olhe de novo, com calma."}</p>}
          <div className="viva-tracejado">
            <small>MÃO NA MASSA</small>
            <p style={{ margin: "4px 0 0", fontSize: ".92rem" }}>Arrumar a casa com regra: separem as meias em pares, guardem os brinquedos por tipo e coloquem os sapatos da família em fila, do menor para o maior. Depois a criança explica qual foi a regra.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
