"use client";
import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useViva, Cronometro, type Tela } from "@/components/viva/Shell";
import { JogoTexto, Ouvir, falar, type RodadaTexto } from "@/components/viva/Comuns";
import { embaralhar, sorteio } from "@/lib/viva";
import { CapaGen, MundoGen, Opcoes, type Situ } from "@/components/viva/Generico";
import type { CenaMalha, CasaM } from "@/components/viva/Malha3D";
import { MalhaSVG, type Cel } from "../cercas-e-quadradinhos/Telas";

const Malha3D = dynamic(() => import("@/components/viva/Malha3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando a mesa 3D…</div> });

const DESC: Record<number, string> = { 2: "cantos, espelho e robô", 3: "4 jogos relâmpago", 4: "a caça ao tesouro", 5: "porta, borboleta e ruas", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" };
type Dir = 0 | 1 | 2 | 3;
const DIRS = ["norte", "leste", "sul", "oeste"];
const PASSO: [number, number][] = [[0, -1], [1, 0], [0, 1], [-1, 0]];

/* ---------------------------------------------------------------- desenhos */
export function AnguloSVG({ graus, tam = 120, rot = 0 }: { graus: number; tam?: number; rot?: number }) {
  const a = (graus * Math.PI) / 180, vx = 42, vy = 70, R = 46;
  const ex = vx + R * Math.cos(-a), ey = vy + R * Math.sin(-a);
  return (
    <svg viewBox="0 0 100 100" width={tam} height={tam} aria-label={`ângulo de ${graus} graus`} role="img">
      <g transform={`rotate(${rot} 50 50)`}>
        <line x1={vx} y1={vy} x2={vx + R} y2={vy} stroke="#1d2433" strokeWidth="4" strokeLinecap="round" />
        <line x1={vx} y1={vy} x2={ex} y2={ey} stroke="#1d2433" strokeWidth="4" strokeLinecap="round" />
        {graus === 90 ? <rect x={vx} y={vy - 12} width="12" height="12" fill="none" stroke="#e2574c" strokeWidth="2.5" /> : <path d={`M ${vx + 14} ${vy} A 14 14 0 0 0 ${vx + 14 * Math.cos(-a)} ${vy + 14 * Math.sin(-a)}`} fill="none" stroke="#3a6fd8" strokeWidth="2.5" />}
      </g>
    </svg>
  );
}
const LETRAS = "ABCDEFGH";
export function GradeCoord({ w, h, marcas, tam = 220 }: { w: number; h: number; marcas: { x: number; y: number; e: string }[]; tam?: number }) {
  const L = 10;
  return (
    <svg viewBox={`-8 -8 ${w * L + 10} ${h * L + 10}`} width={tam} style={{ maxWidth: "100%" }} role="img" aria-label="Malha com letras e números">
      {Array.from({ length: w }, (_, i) => <text key={`l${i}`} x={i * L + 5} y={-2} fontSize="5" textAnchor="middle" fontWeight="700">{LETRAS[i]}</text>)}
      {Array.from({ length: h }, (_, j) => <text key={`n${j}`} x={-4} y={j * L + 7} fontSize="5" textAnchor="middle" fontWeight="700">{j + 1}</text>)}
      {Array.from({ length: w * h }, (_, i) => <rect key={i} x={(i % w) * L} y={Math.floor(i / w) * L} width={L} height={L} fill="#fff" stroke="#9aa3b8" strokeWidth={0.5} />)}
      {marcas.map((m, i) => <text key={i} x={m.x * L + 5} y={m.y * L + 7.5} fontSize="7" textAnchor="middle">{m.e}</text>)}
    </svg>
  );
}

/* ---------------------------------------------------------------- robô */
export type Prog = ("F" | "E" | "D")[];
export function executar(ini: { x: number; y: number; dir: Dir }, prog: Prog, w: number, h: number, bloq: Set<string>) {
  let { x, y, dir } = ini; const trilha: [number, number][] = [[x, y]]; let bateu = false;
  for (const c of prog) {
    if (c === "E") dir = ((dir + 3) % 4) as Dir;
    else if (c === "D") dir = ((dir + 1) % 4) as Dir;
    else {
      const nx = x + PASSO[dir][0], ny = y + PASSO[dir][1];
      if (nx < 0 || ny < 0 || nx >= w || ny >= h || bloq.has(`${nx},${ny}`)) { bateu = true; break; }
      x = nx; y = ny; trilha.push([x, y]);
    }
  }
  return { x, y, dir, trilha, bateu };
}
const ICONE = { F: "⬆️", E: "↰", D: "↱" };
function Programador({ prog, setProg, onRodar, travado }: { prog: Prog; setProg: (p: Prog) => void; onRodar: () => void; travado?: boolean }) {
  return (
    <>
      <div className="g4-fila" aria-label="Programa">{prog.length ? prog.map((c, i) => <span key={i}>{ICONE[c]}</span>) : <small style={{ color: "#9aa3b8", fontSize: ".9rem", alignSelf: "center" }}>toque nos comandos abaixo</small>}</div>
      <div className="g4-cmd">
        <button type="button" onClick={() => !travado && setProg([...prog, "F"])} aria-label="andar para frente">⬆️</button>
        <button type="button" onClick={() => !travado && setProg([...prog, "E"])} aria-label="virar à esquerda">↰</button>
        <button type="button" onClick={() => !travado && setProg([...prog, "D"])} aria-label="virar à direita">↱</button>
        <button type="button" onClick={() => !travado && setProg(prog.slice(0, -1))} aria-label="apagar o último">⌫</button>
      </div>
      <div className="viva-row" style={{ justifyContent: "center" }}><button type="button" className="viva-btn" onClick={onRodar} disabled={!prog.length || travado}>▶ Executar</button></div>
      <p style={{ fontSize: ".85rem", color: "#5b6476", textAlign: "center", margin: 0 }}>⬆️ anda uma casa · ↰ vira à esquerda · ↱ vira à direita (virar não sai do lugar)</p>
    </>
  );
}

/* ---------------------------------------------------------------- 1. Capa */
export function Capa({ telas }: { telas: Tela[] }) {
  const [leg, setLeg] = useState("");
  const borboleta: CasaM[] = [[2, 1], [2, 2], [3, 2], [3, 3], [2, 4], [3, 1]].flatMap(([x, y]) => [{ x, y, c: "roxo" }, { x: 7 - x, y, c: "roxo" }]);
  const casos = useMemo<CenaMalha[]>(() => [
    { w: 8, h: 6, casas: borboleta, eixo: { tipo: "v", pos: 4 }, rotulo: "simetria", legenda: "O espelho no meio: cada lado é o reflexo do outro." },
    { w: 6, h: 6, casas: [{ x: 4, y: 1, c: "amarelo" }], pino: { x: 1, y: 4, dir: 0 }, trilha: [[1, 4], [1, 3], [1, 2], [1, 1], [2, 1], [3, 1], [4, 1]], rotulo: "3 passos, vira à direita, 3 passos", legenda: "Programe o robô: frente, frente, frente, vira à direita…" },
    { w: 6, h: 6, casas: [{ x: 0, y: 5, c: "azul" }, { x: 1, y: 5, c: "azul" }, { x: 2, y: 5, c: "azul" }, { x: 0, y: 4, c: "azul" }, { x: 0, y: 3, c: "azul" }], rotulo: "ângulo reto", legenda: "Duas linhas que formam um canto “quadradinho”: ângulo reto, 90°." },
  ], []); // eslint-disable-line react-hooks/exhaustive-deps
  return <CapaGen telas={telas} kick="Matemática · 4º ano · Fase 5" titulo="Cantos, Espelhos e Caminhos" formula="90° · eixo de simetria · direita e esquerda" mao="ângulos retos, simetria e localização na malha"
    desc={DESC} aoVivo="Ao vivo em 3D · malha, espelho e robô" legenda={leg}
    cena={<Malha3D cena={casos[0]} casos={casos} onCaso={(c) => setLeg(c.legenda || "")} altura={420} />} />;
}

/* ---------------------------------------------------------------- 2. Oficina */
type MissaoAng = { id: string; tipo: "ang"; hist: string; graus: number[]; certa: number };
type MissaoSim = { id: string; tipo: "sim"; hist: string; meia: Cel[] };
type MissaoCam = { id: string; tipo: "cam"; hist: string; ini: { x: number; y: number; dir: Dir }; alvo: [number, number]; bloq: Cel[] };
type Missao = MissaoAng | MissaoSim | MissaoCam;
const SW = 8, SH = 6, EIXO = 4, CW = 6, CH = 6;
const MISSOES: Missao[] = [
  { id: "ce-1", tipo: "ang", hist: "Qual destes cantos é um ângulo reto, como o canto de uma folha de papel?", graus: [60, 90, 130], certa: 1 },
  { id: "ce-2", tipo: "sim", hist: "Complete a figura do outro lado do espelho, para ela ficar simétrica.", meia: [[3, 1], [2, 2], [3, 2], [3, 3], [1, 3], [3, 4]] },
  { id: "ce-3", tipo: "cam", hist: "Programe o robô para chegar à estrela ⭐.", ini: { x: 0, y: 5, dir: 0 }, alvo: [3, 2], bloq: [] },
  { id: "ce-4", tipo: "sim", hist: "Mais uma: complete o reflexo da figura.", meia: [[0, 0], [1, 1], [2, 2], [3, 3], [3, 2], [2, 4], [1, 5]] },
  { id: "ce-5", tipo: "cam", hist: "Agora há árvores no caminho 🌳. Leve o robô até a estrela sem bater.", ini: { x: 0, y: 5, dir: 1 }, alvo: [5, 0], bloq: [[2, 5], [2, 4], [4, 1], [3, 1], [4, 2]] },
];
const reflexo = (cs: Cel[]): Cel[] => cs.map(([x, y]) => [2 * EIXO - 1 - x, y]);
export function Laboratorio() {
  const v = useViva();
  const primeira = Math.max(0, MISSOES.findIndex((m) => !v.e.missoes[m.id]));
  const [mi, setMi] = useState(primeira);
  const [cs, setCs] = useState<Cel[]>([]);
  const [prog, setProg] = useState<Prog>([]);
  const [run, setRun] = useState<ReturnType<typeof executar> | null>(null);
  const [resp, setResp] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; txt: string } | null>(null);
  const [erros, setErros] = useState(0);
  const [feito, setFeito] = useState(false);
  const m = MISSOES[mi];
  const feitas = MISSOES.filter((x) => v.e.missoes[x.id]).length;
  const ir = (i: number) => { setMi(i); setCs([]); setProg([]); setRun(null); setResp(null); setMsg(null); setErros(0); setFeito(false); };
  const ganhar = (fim: string) => {
    setFeito(true); setMsg({ ok: true, txt: fim }); falar("Isso!");
    const est = erros === 0 ? 3 : erros === 1 ? 2 : 1;
    if (!v.e.missoes[m.id]) { v.missao(m.id, est); v.acertou("lab", 20, `${fim} ${"⭐".repeat(est)}`); } else v.acertou("lab", 5, fim);
  };
  const perder = (txt: string) => { setErros((e) => e + 1); setMsg({ ok: false, txt }); v.errou("lab", txt); };

  let corpo: React.ReactNode = null; let cena: CenaMalha;
  if (m.tipo === "ang") {
    const ops = ["A", "B", "C"];
    corpo = <>
      <div className="g4-texto" style={{ flexDirection: "row", gap: 8 }}>{m.graus.map((g, i) => <div key={i} style={{ textAlign: "center" }}><AnguloSVG graus={g} tam={100} /><b>{ops[i]}</b></div>)}</div>
      <Opcoes op={ops} resp={resp} certa={ops[m.certa]} onEscolha={(o) => { if (feito) return; setResp(o); if (o === ops[m.certa]) ganhar("O ângulo reto mede 90°: é o canto “quadradinho”, marcado com um quadradinho."); else perder("Compare com o canto de uma folha de papel."); }} />
    </>;
    cena = { w: 6, h: 6, casas: [{ x: 1, y: 4, c: "azul" }, { x: 2, y: 4, c: "azul" }, { x: 3, y: 4, c: "azul" }, { x: 4, y: 4, c: "azul" }, { x: 1, y: 3, c: "azul" }, { x: 1, y: 2, c: "azul" }, { x: 1, y: 1, c: "azul" }], rotulo: "90°" };
  } else if (m.tipo === "sim") {
    const alvo = reflexo(m.meia); const meiaSet = new Set(m.meia.map((c) => c.join(",")));
    const tocar = (c: Cel) => { if (feito || c[0] < EIXO) return; setMsg(null); setCs((l) => (l.some((x) => x[0] === c[0] && x[1] === c[1]) ? l.filter((x) => !(x[0] === c[0] && x[1] === c[1])) : [...l, c])); };
    const conferir = () => {
      const a = new Set(alvo.map((c) => c.join(","))), b = new Set(cs.map((c) => c.join(",")));
      const ok = a.size === b.size && [...a].every((k) => b.has(k));
      if (ok) ganhar("Cada quadradinho ficou à mesma distância do espelho, do outro lado: figura simétrica!"); else perder("Confira: cada quadradinho precisa estar na mesma fileira e à mesma distância do espelho.");
    };
    corpo = <>
      <MalhaSVG w={SW} h={SH} cs={[...m.meia, ...cs]} cor="#8a63c9" onToque={tocar} eixo={EIXO} />
      <div className="viva-row"><button type="button" className="viva-btn" onClick={conferir} disabled={feito || !cs.length}>Conferir</button><button type="button" className="viva-btn sec" onClick={() => { setCs([]); setMsg(null); }} disabled={feito}>↺ apagar</button></div>
    </>;
    cena = { w: SW, h: SH, casas: [...m.meia.map(([x, y]) => ({ x, y, c: "roxo" })), ...cs.map(([x, y]) => ({ x, y, c: meiaSet.size ? "rosa" : "rosa" }))], eixo: { tipo: "v", pos: EIXO } };
  } else {
    const bloq = new Set(m.bloq.map((c) => c.join(",")));
    const rodar = () => {
      const r = executar(m.ini, prog, CW, CH, bloq); setRun(r);
      if (r.bateu) perder("O robô bateu! Confira cada comando.");
      else if (r.x === m.alvo[0] && r.y === m.alvo[1]) ganhar(`Chegou com ${prog.length} comandos!`);
      else perder("O robô parou longe da estrela. Lembre: virar não sai do lugar.");
    };
    corpo = <>
      <p style={{ margin: "2px 0", textAlign: "center" }}>O robô começa olhando para o <b>{DIRS[m.ini.dir]}</b> {m.ini.dir === 0 ? "(para cima)" : m.ini.dir === 1 ? "(para a direita)" : ""}.</p>
      <Programador prog={prog} setProg={(p) => { setProg(p); setRun(null); setMsg(null); }} onRodar={rodar} travado={feito} />
    </>;
    const pos = run ?? { ...m.ini, trilha: [] as [number, number][] };
    cena = { w: CW, h: CH, casas: [{ x: m.alvo[0], y: m.alvo[1], c: "amarelo" }, ...m.bloq.map(([x, y]) => ({ x, y, c: "verde" }))], pino: { x: pos.x, y: pos.y, dir: pos.dir as Dir }, trilha: run?.trilha };
  }
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 2 · onde a mão aprende</p>
        <h2>Oficina: cantos, espelho e robô</h2>
        <p className="viva-sub">Cinco missões: achar o ângulo reto, completar figuras simétricas no espelho e programar o robô na malha com frente, direita e esquerda.</p>
      </header>
      <div className="viva-lab">
        <div className="viva-col">
          <div className="viva-card">
            <div className="viva-bolinhas">
              {MISSOES.map((x, i) => <button key={x.id} type="button" className={`${v.e.missoes[x.id] ? "feita" : ""} ${i === mi ? "atual" : ""}`} onClick={() => ir(i)} aria-label={`Missão ${i + 1}`}>{v.e.missoes[x.id] ? "★" : i + 1}</button>)}
            </div>
            <p className="viva-missao">{m.hist} <Ouvir texto={m.hist} /></p>
            {corpo}
            {msg && <p className={`viva-feed ${msg.ok ? "ok" : "erro"}`}><b>{msg.ok ? "Isso!" : "Quase!"}</b> {msg.txt}</p>}
            <div className="viva-row">
              {feito && <button type="button" className="viva-btn" onClick={() => ir((mi + 1) % MISSOES.length)}>Próxima missão →</button>}
              <span className="viva-prog"><small>{feitas === MISSOES.length ? "Todas as missões! ⭐" : `${feitas} de ${MISSOES.length} missões`}</small><i style={{ width: `${(feitas / MISSOES.length) * 100}%` }} /></span>
            </div>
          </div>
        </div>
        <div className="viva-col">
          <div className="viva-card escuro">
            <span className="viva-ao-vivo">● Mesa em 3D · {m.tipo === "ang" ? "o canto reto" : m.tipo === "sim" ? "o espelho" : "o robô"}</span>
            <Malha3D cena={cena} chave={`${mi}-${cs.length}-${run ? run.trilha.length + prog.length : 0}-${feito}`} altura={380} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. Treino */
const SIM_SIM = "AHIMOTUVWXY", SIM_NAO = "FGJLNPRSZ";
const gerar = {
  angulo: (): RodadaTexto => {
    const g = [30, 45, 60, 90, 90, 90, 120, 135, 150][sorteio(0, 8)], rot = [0, 0, -20, 15, -45][sorteio(0, 4)];
    const certa = g === 90 ? "Reto" : g < 90 ? "Menor que o reto" : "Maior que o reto";
    return { enunciado: <><div className="g4-texto"><AnguloSVG graus={g} rot={rot} tam={140} /></div><p className="viva-pergunta">Este ângulo é… <Ouvir texto="Este ângulo é reto, menor ou maior que o reto?" /></p></>,
      opcoes: ["Reto", "Menor que o reto", "Maior que o reto"], certa, explica: g === 90 ? "É o canto quadradinho: 90°." : g < 90 ? "É mais fechado que o canto de uma folha." : "É mais aberto que o canto de uma folha." };
  },
  simetria: (): RodadaTexto => {
    const sim = Math.random() < 0.5; const fonte = sim ? SIM_SIM : SIM_NAO; const l = fonte[sorteio(0, fonte.length - 1)];
    return { enunciado: <><p className="g4-conta" style={{ fontSize: "4rem", fontFamily: "Arial, sans-serif" }}>{l}</p><p className="viva-pergunta">Dá para dobrar esta letra ao meio, de cima a baixo, e os dois lados ficarem iguais? <Ouvir texto="Esta letra tem eixo de simetria vertical?" /></p></>,
      opcoes: ["Sim", "Não"], certa: sim ? "Sim" : "Não", explica: sim ? `A letra ${l} tem eixo de simetria vertical: os dois lados são reflexos.` : `Os dois lados da letra ${l} não são iguais: não tem eixo vertical.` };
  },
  direcao: (): RodadaTexto => {
    const ini = sorteio(0, 3) as Dir; const n = sorteio(1, 3); const giros = Array.from({ length: n }, () => (Math.random() < 0.5 ? "direita" : "esquerda"));
    let d = ini; giros.forEach((g) => { d = ((d + (g === "direita" ? 1 : 3)) % 4) as Dir; });
    const txt = `O robô olha para o ${DIRS[ini]}. Ele vira à ${giros.join(", depois à ")}.`;
    return { enunciado: <><div className="g4-texto"><p style={{ fontSize: "2.2rem", margin: 0 }}>🧭</p><p>N acima · L à direita · S abaixo · O à esquerda</p></div><p className="viva-pergunta">{txt} Para onde ele olha agora? <Ouvir texto={`${txt} Para onde ele olha agora?`} /></p></>,
      opcoes: ["norte", "leste", "sul", "oeste"], certa: DIRS[d], explica: `Cada virada à direita gira um quarto de volta no sentido do relógio. Ele termina olhando para o ${DIRS[d]}.` };
  },
  coordenada: (): RodadaTexto => {
    const x = sorteio(0, 4), y = sorteio(0, 4), certa = `${LETRAS[x]}${y + 1}`;
    const ops = embaralhar(Array.from(new Set([certa, `${LETRAS[y]}${x + 1}`, `${LETRAS[(x + 1) % 5]}${y + 1}`, `${LETRAS[x]}${((y + 1) % 5) + 1}`]))).slice(0, 4);
    return { enunciado: <><div className="g4-texto"><GradeCoord w={5} h={5} marcas={[{ x, y, e: "⭐" }]} /></div><p className="viva-pergunta">Em que casa está a estrela? <Ouvir texto="Em que casa está a estrela? Diga a letra e o número." /></p></>,
      opcoes: ops.includes(certa) ? ops : [certa, ...ops.slice(1)], certa, explica: `Coluna ${LETRAS[x]} (letra de cima), linha ${y + 1} (número do lado): ${certa}.` };
  },
};
export function Treino() {
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 3 · 4 jogos relâmpago</p>
        <h2>Treino: quatro jogos, rodadas infinitas</h2>
        <p className="viva-sub">Use uma folha de papel para comparar ângulos e o corpo para testar as viradas. Toque em 🔊 para ouvir.</p>
      </header>
      <div className="viva-jogos">
        <JogoTexto id="angulo" titulo="Reto ou não?" sub="Compare com a folha." icone="📐" hab="angulo" gerar={gerar.angulo} />
        <JogoTexto id="simetria" titulo="Dobra ao meio?" sub="Eixo de simetria." icone="🦋" hab="simetria" gerar={gerar.simetria} />
        <JogoTexto id="direcao" titulo="Para onde ele olha?" sub="Direita e esquerda." icone="🧭" hab="direcao" gerar={gerar.direcao} />
        <JogoTexto id="coordenada" titulo="Qual é a casa?" sub="Letra e número." icone="🗺️" hab="coordenada" gerar={gerar.coordenada} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. Caça ao tesouro */
function alcanca(ini: [number, number], alvo: [number, number], bloq: Set<string>) {
  const vis = new Set([ini.join(",")]); const fila = [ini];
  while (fila.length) { const [x, y] = fila.shift()!; if (x === alvo[0] && y === alvo[1]) return true; PASSO.forEach(([dx, dy]) => { const nx = x + dx, ny = y + dy, k = `${nx},${ny}`; if (nx >= 0 && ny >= 0 && nx < CW && ny < CH && !bloq.has(k) && !vis.has(k)) { vis.add(k); fila.push([nx, ny]); } }); }
  return false;
}
function novoMapa() {
  for (;;) {
    const ini = { x: sorteio(0, 1), y: sorteio(4, 5), dir: 0 as Dir };
    const alvo: [number, number] = [sorteio(3, 5), sorteio(0, 2)];
    const bloq: Cel[] = [];
    while (bloq.length < sorteio(3, 5)) { const c: Cel = [sorteio(0, 5), sorteio(0, 5)]; const k = c.join(","); if ((c[0] === ini.x && c[1] === ini.y) || (c[0] === alvo[0] && c[1] === alvo[1]) || bloq.some((b) => b.join(",") === k)) continue; bloq.push(c); }
    if (alcanca([ini.x, ini.y], alvo, new Set(bloq.map((b) => b.join(","))))) return { ini, alvo, bloq };
  }
}
export function Estacao() {
  const v = useViva();
  const [mp, setMp] = useState(novoMapa);
  const [prog, setProg] = useState<Prog>([]);
  const [run, setRun] = useState<ReturnType<typeof executar> | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; txt: string } | null>(null);
  const [placar, setPlacar] = useState({ certos: 0, seq: 0 });
  const [valendo, setValendo] = useState(false);
  const [rod, setRod] = useState(0);
  const trav = useRef(false);
  const bloq = useMemo(() => new Set(mp.bloq.map((b) => b.join(","))), [mp]);
  const frase = `O robô começa olhando para o norte. Leve-o até o baú do tesouro sem bater nas árvores.`;
  const rodar = () => {
    if (trav.current) return;
    setValendo(false);
    const r = executar(mp.ini, prog, CW, CH, bloq); setRun(r);
    if (!r.bateu && r.x === mp.alvo[0] && r.y === mp.alvo[1]) {
      trav.current = true; falar("Tesouro encontrado!");
      setMsg({ ok: true, txt: `Tesouro encontrado com ${prog.length} comandos!` });
      setPlacar((x) => ({ certos: x.certos + 1, seq: x.seq + 1 }));
      v.acertou("estacao", 20, "Tesouro encontrado! 💰");
      setTimeout(() => { setMp(novoMapa()); setProg([]); setRun(null); setMsg(null); setRod((x) => x + 1); trav.current = false; }, 3500);
    } else {
      setPlacar((x) => ({ ...x, seq: 0 }));
      setMsg({ ok: false, txt: r.bateu ? "O robô bateu numa árvore ou na borda! Ajuste o programa." : "O robô parou antes do tesouro. Ajuste o programa." }); v.errou("estacao");
    }
  };
  const pos = run ?? { ...mp.ini, trilha: [] as [number, number][] };
  const cena: CenaMalha = { w: CW, h: CH, casas: [{ x: mp.alvo[0], y: mp.alvo[1], c: "amarelo" }, ...mp.bloq.map(([x, y]) => ({ x, y, c: "verde" }))], pino: { x: pos.x, y: pos.y, dir: pos.dir as Dir }, trilha: run?.trilha };
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 4 · localização na vida</p>
        <h2>Jogo de contexto: a caça ao tesouro</h2>
        <p className="viva-sub">Cada mapa tem árvores (verde) e um baú (amarelo). Monte o programa do robô com frente, direita e esquerda e execute. A malha no papel mostra o mesmo mapa visto de cima.</p>
      </header>
      <div className="viva-van">
        <div className="viva-card escuro">
          <span className="viva-ao-vivo">● Mapa em 3D · {placar.certos} tesouros</span>
          <Malha3D cena={cena} chave={`${rod}-${run ? run.trilha.length : 0}-${prog.length}`} altura={360} />
        </div>
        <div className="viva-card">
          <p className="viva-missao">🏴‍☠️ {frase} <Ouvir texto={frase} /></p>
          <div className="g4-texto"><GradeCoord w={CW} h={CH} tam={200} marcas={[{ x: mp.ini.x, y: mp.ini.y, e: "🤖" }, { x: mp.alvo[0], y: mp.alvo[1], e: "💰" }, ...mp.bloq.map(([x, y]) => ({ x, y, e: "🌳" }))]} /></div>
          <Programador prog={prog} setProg={(p) => { setProg(p); setRun(null); setMsg(null); }} onRodar={rodar} />
          {msg && <p className={`viva-feed ${msg.ok ? "ok" : "erro"}`}><b>{msg.ok ? "Isso!" : "Ih!"}</b> {msg.txt}</p>}
          <div className="viva-contadores">
            <span><b>{placar.certos}</b><small>tesouros</small></span>
            <span><b>{placar.seq}</b><small>seguidos</small></span>
            {v.modo === "juntos" && (valendo
              ? <span><Cronometro segundos={60} rodando={valendo} chaveReinicio={rod} onFim={() => { setValendo(false); v.errou("estacao", "Acabou o tempo!"); }} /><small>valendo</small></span>
              : <button type="button" className="viva-btn mini" onClick={() => setValendo(true)}>Valendo! (60 s)</button>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 5. No mundo */
const SITUS: Situ[] = [
  { id: "porta", e: "🚪", titulo: "O canto da porta", lido: "Olhe o canto de uma porta, onde o lado de cima encontra o lado de baixo. Que tipo de ângulo ele forma?",
    texto: <><AnguloSVG graus={90} tam={130} /><p>O canto da porta, de perto.</p></>, p: "Que ângulo o canto da porta forma?", op: ["Reto", "Menor que o reto", "Maior que o reto"], certa: "Reto",
    explica: "Portas, janelas, livros e azulejos têm cantos retos: 90°." },
  { id: "borboleta", e: "🦋", titulo: "A borboleta de papel", lido: "Dobrei um papel ao meio, desenhei meia borboleta junto da dobra e recortei. Ao abrir, onde fica o eixo de simetria?",
    texto: <><p className="g4-conta" style={{ fontSize: "3.4rem" }}>🦋</p><p>Papel dobrado, recortado e aberto.</p></>, p: "Onde fica o eixo de simetria?", op: ["Na dobra do papel", "Na ponta da asa", "Não tem eixo"], certa: "Na dobra do papel",
    explica: "A dobra é o espelho: cada lado da borboleta é o reflexo do outro." },
  { id: "mapa", e: "🗺️", titulo: "O mapa do tesouro", lido: "No mapa, você está na casa A5. Ande 3 casas para cima e depois 2 casas para a direita. Em que casa você chega?",
    texto: <><GradeCoord w={5} h={5} marcas={[{ x: 0, y: 4, e: "🧒" }]} tam={200} /></>, p: "Em que casa você chega?", op: ["C2", "B3", "C3", "D2"], certa: "C2",
    explica: "De A5, 3 para cima chega em A2. Depois 2 para a direita: C2.", dica: "Para cima o número diminui; para a direita a letra avança." },
  { id: "ruas", e: "🛣️", titulo: "As ruas", lido: "A Rua das Flores cruza a Rua do Sol formando cantos retos. A Rua da Lua corre ao lado da Rua das Flores sem nunca se encontrar com ela. Como são a Rua das Flores e a Rua da Lua?",
    texto: <><svg viewBox="0 0 120 80" width={200} aria-hidden="true"><rect x="0" y="34" width="120" height="12" fill="#cfd3dc" /><rect x="30" y="0" width="12" height="80" fill="#cfd3dc" /><rect x="78" y="0" width="12" height="80" fill="#cfd3dc" /><text x="2" y="30" fontSize="7">Rua do Sol</text><text x="24" y="78" fontSize="6">Flores</text><text x="74" y="78" fontSize="6">Lua</text></svg></>,
    p: "A Rua das Flores e a Rua da Lua são…", op: ["Paralelas", "Perpendiculares", "Iguais"], certa: "Paralelas",
    explica: "Ruas que nunca se encontram, sempre à mesma distância, são paralelas. As que se cruzam em canto reto são perpendiculares." },
];
export function NoMundo() {
  return <MundoGen titulo="No mundo: porta, borboleta, mapa e ruas" sub="Ângulos, simetria e direções estão pela casa e pela cidade. Acertar de primeira vale 3 estrelas." situs={SITUS}
    maoNaMassa="Façam um “medidor de ângulo reto” dobrando uma folha duas vezes e caçem cantos retos pela casa. Depois, dobrem e recortem figuras simétricas e desenhem o mapa do quarto numa folha quadriculada." />;
}
