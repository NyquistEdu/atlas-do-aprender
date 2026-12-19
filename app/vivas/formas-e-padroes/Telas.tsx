"use client";
import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useViva, Cronometro, type Tela } from "@/components/viva/Shell";
import { JogoTexto, Ouvir, falar, type RodadaTexto } from "@/components/viva/Comuns";
import { embaralhar, sorteio } from "@/lib/viva";
import { CSS_FORMA, LADOS, NOME, type CenaFormas, type Cor, type NomeForma, type PecaForma } from "@/components/viva/formas";

const Formas3D = dynamic(() => import("@/components/viva/Formas3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando a mesa 3D…</div> });

const DESC: Record<number, string> = { 2: "a malha de pontos", 3: "4 jogos relâmpago", 4: "o colar de contas", 5: "relógio, sanduíche, porta e calçada", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" };
const umaDe = <T,>(l: T[]) => l[sorteio(0, l.length - 1)];
const CORES: Cor[] = ["vermelho", "azul", "amarelo", "verde"];
const FORMAS: NomeForma[] = ["circulo", "quadrado", "triangulo", "retangulo"];
const Nome = (f: NomeForma) => NOME[f].charAt(0).toUpperCase() + NOME[f].slice(1);

/* ---------------------------------------------------------------- desenho 2D das formas */
type Var = { f: NomeForma; c: Cor; rot: number; v: number };
const TRI: [number, number][][] = [
  [[14, 78], [86, 78], [50, 16]],      // igual dos três lados
  [[20, 82], [82, 82], [20, 22]],      // com um canto retinho
  [[8, 74], [92, 74], [34, 26]],       // torto e baixinho
  [[38, 88], [62, 88], [50, 10]],      // fininho e alto
];
const RET: [number, number][] = [[78, 38], [84, 30], [70, 34]];
export function Forma({ f, c, rot = 0, v = 0, tam = 96, contorno = false }: { f: NomeForma; c: Cor; rot?: number; v?: number; tam?: number; contorno?: boolean }) {
  const cor = CSS_FORMA[c];
  const est = { fill: contorno ? "none" : cor, stroke: "#1d2433", strokeWidth: contorno ? 4 : 3, strokeLinejoin: "round" as const };
  let el: React.ReactNode;
  if (f === "circulo") el = <circle cx="50" cy="50" r="38" {...est} />;
  else if (f === "quadrado") el = <rect x="23" y="23" width="54" height="54" {...est} />;
  else if (f === "retangulo") { const [w, h] = RET[v % RET.length]; el = <rect x={50 - w / 2} y={50 - h / 2} width={w} height={h} {...est} />; }
  else el = <polygon points={TRI[v % TRI.length].map((p) => p.join(",")).join(" ")} {...est} />;
  return <svg className="fp-forma" viewBox="-6 -6 112 112" width={tam} height={tam} aria-label={NOME[f]} role="img"><g transform={`rotate(${rot} 50 50)`}>{el}</g></svg>;
}
const sortearVar = (f?: NomeForma): Var => {
  const ff = f ?? umaDe(FORMAS);
  return { f: ff, c: umaDe(CORES), rot: ff === "circulo" ? 0 : umaDe([0, 0, 15, 30, 45, 60, 90, 120, 180, 200, 270, 300]), v: sorteio(0, 3) };
};

/* ---------------------------------------------------------------- 1. Capa */
const triVar = (i: number, c: Cor, rot = 0): PecaForma => ({ f: "poli", c, rot, pts: TRI[i].map(([x, y]) => [x / 100, y / 100]) });
export function Capa({ telas }: { telas: Tela[] }) {
  const v = useViva();
  const [leg, setLeg] = useState("");
  const casos = useMemo<CenaFormas[]>(() => [
    { modo: "grupos", grupos: [[{ f: "circulo", c: "amarelo" }], [{ f: "quadrado", c: "azul" }], [{ f: "triangulo", c: "vermelho" }], [{ f: "retangulo", c: "verde" }]], rotulos: ["círculo", "quadrado", "triângulo", "retângulo"], legenda: "As quatro formas: círculo, quadrado, triângulo e retângulo." },
    { modo: "grupos", grupos: [[{ f: "quadrado", c: "azul" }], [{ f: "quadrado", c: "azul", rot: 45 }]], rotulos: ["quadrado", "de ponta"], legenda: "Girou de ponta? Continua quadrado: 4 lados iguais!" },
    { modo: "grupos", grupos: [[triVar(0, "vermelho"), triVar(1, "amarelo"), triVar(2, "verde"), triVar(3, "azul", 180)]], rotulos: ["todos triângulos"], legenda: "Grande, fino, torto ou de ponta-cabeça: 3 lados, é triângulo." },
    { modo: "fila", pecas: [{ f: "circulo", c: "vermelho" }, { f: "quadrado", c: "azul" }, { f: "circulo", c: "vermelho" }, { f: "quadrado", c: "azul" }, { f: "circulo", c: "vermelho" }, { f: "quadrado", c: "azul", vazio: true }], fio: true, legenda: "Padrão: círculo, quadrado, círculo, quadrado… o que vem agora?" },
    { modo: "grupos", grupos: [[{ f: "retangulo", c: "verde" }, { f: "retangulo", c: "verde", rot: 90 }], [{ f: "quadrado", c: "amarelo" }, { f: "quadrado", c: "amarelo", rot: 30 }]], rotulos: ["retângulos", "quadrados"], legenda: "Retângulo: dois lados compridos e dois curtos." },
  ], []);
  return (
    <div className="viva-capa">
      <div className="viva-capa-txt">
        <p className="viva-kick">Matemática · Alfabetização · Fase 4</p>
        <h1 className="viva-h1"><span className="viva-marca-txt">Formas e Padrões</span></h1>
        <p className="viva-formula">🔺 3 lados · 🟦 4 lados · 🔴 nenhum</p>
        <p className="viva-mao">círculo, quadrado, triângulo, retângulo e o que se repete</p>
        <div className="viva-mapa">
          {telas.filter((t) => t.n > 1).map((t) => (
            <button key={t.n} type="button" onClick={() => v.irPara(t.n)}><span className="viva-mapa-ic">{t.icone}</span><span><b>{t.nome}</b><small>{DESC[t.n]}</small></span></button>
          ))}
        </div>
        <div className="viva-escolha">
          <button type="button" className="viva-modo-card" onClick={() => { v.definirModo("sozinho"); v.irPara(2); }}><b>Vou jogar sozinho</b><span>No meu ritmo: ganho XP, cumpro missões e subo de nível.</span></button>
          <button type="button" className="viva-modo-card escuro" onClick={() => { v.definirModo("juntos"); v.irPara(2); }}><b>Vamos jogar juntos</b><span>Time Sol contra Time Lua: irmãos, adulto e criança ou a turma toda na TV.</span></button>
        </div>
      </div>
      <div className="viva-capa-3d">
        <span className="viva-ao-vivo">● Ao vivo em 3D · formas na mesa</span>
        <Formas3D cena={casos[0]} casos={casos} onCaso={(c) => setLeg(c.legenda || "")} altura={420} />
        {leg && <span className="viva-legenda">{leg}</span>}
        <small className="viva-girar">arraste para girar</small>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. Oficina: a malha de pontos */
type Pt = [number, number];
type Missao = { id: string; alvo: "triangulo" | "quadrado" | "retangulo" | "ponta" | "cabeca"; n: number; hist: string; p: string; op: string[]; certa: string; dica: string; diz: string };
const MISSOES: Missao[] = [
  { id: "f-tri", alvo: "triangulo", n: 3, hist: "Faça um triângulo: toque em 3 pontos que não estejam na mesma fileira.", p: "Quantos lados tem o seu triângulo?", op: ["2", "3", "4", "5"], certa: "3", dica: "Escolha dois pontos embaixo e um lá em cima.", diz: "Triângulo: 3 lados e 3 pontas." },
  { id: "f-quad", alvo: "quadrado", n: 4, hist: "Faça um quadrado: 4 lados do mesmo tamanho e cantos retinhos. Toque nos 4 cantos, um depois do outro.", p: "Quantas pontas tem o seu quadrado?", op: ["3", "4", "5", "0"], certa: "4", dica: "Conte o mesmo número de pulinhos para o lado e para baixo: 2 para o lado, 2 para baixo.", diz: "Quadrado: 4 lados iguais e 4 pontas." },
  { id: "f-ret", alvo: "retangulo", n: 4, hist: "Faça um retângulo comprido: dois lados compridos e dois curtos, com cantos retinhos.", p: "Quantos lados tem o seu retângulo?", op: ["2", "3", "4", "6"], certa: "4", dica: "Vá 4 pulinhos para o lado e só 2 para baixo.", diz: "Retângulo: 4 lados, dois compridos e dois curtos." },
  { id: "f-ponta", alvo: "ponta", n: 4, hist: "Faça um quadrado de ponta, com um canto apontando para cima, como uma pipa.", p: "Ele girou. Ainda é um quadrado?", op: ["Sim, continua quadrado", "Não, virou outra forma"], certa: "Sim, continua quadrado", dica: "Comece no ponto do meio lá em cima e desça em diagonal: um para o lado e um para baixo, de cada vez.", diz: "Girou, mas continua quadrado: 4 lados iguais." },
  { id: "f-cabeca", alvo: "cabeca", n: 3, hist: "Faça um triângulo de ponta-cabeça: com a ponta virada para baixo.", p: "De ponta-cabeça, ainda é um triângulo?", op: ["Sim, tem 3 lados", "Não, virou quadrado"], certa: "Sim, tem 3 lados", dica: "Escolha dois pontos lá em cima e um embaixo.", diz: "Continua triângulo: 3 lados e 3 pontas." },
];
const COR_MISSAO: Record<Missao["alvo"], Cor> = { triangulo: "vermelho", quadrado: "azul", retangulo: "verde", ponta: "amarelo", cabeca: "vermelho" };
const sub = (a: Pt, b: Pt): Pt => [b[0] - a[0], b[1] - a[1]];
const dot = (a: Pt, b: Pt) => a[0] * b[0] + a[1] * b[1];
const len2 = (a: Pt) => dot(a, a);
function conferir(m: Missao, pts: Pt[]): string | null {
  if (m.n === 3) {
    const [a, b, c] = pts;
    const area = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]);
    if (area === 0) return "Os 3 pontos ficaram na mesma fileira: viraram um risco, não um triângulo.";
    if (m.alvo === "cabeca") {
      const ys = pts.map((p) => p[1]).sort((x, y) => x - y);
      if (!(ys[2] > ys[1])) return "Ficou um triângulo, mas a ponta não está virada para baixo. Ponha dois pontos em cima e um embaixo.";
    }
    return null;
  }
  const lados = pts.map((p, i) => sub(p, pts[(i + 1) % 4]));
  if (lados.some((l) => len2(l) === 0)) return "Dois cantos caíram no mesmo ponto.";
  const retos = lados.every((l, i) => dot(l, lados[(i + 1) % 4]) === 0);
  if (!retos) return "Os cantos não ficaram retinhos. Toque nos cantos um depois do outro, dando a volta.";
  const iguais = lados.every((l) => len2(l) === len2(lados[0]));
  const deitado = lados.every((l) => l[0] === 0 || l[1] === 0);
  if (m.alvo === "quadrado") return iguais ? null : "Ficou um retângulo: os lados não têm o mesmo tamanho. No quadrado, todos são iguais.";
  if (m.alvo === "retangulo") return iguais ? "Ficou um quadrado: os 4 lados são iguais. Faça dois lados mais compridos." : null;
  if (!iguais) return "Os lados não ficaram do mesmo tamanho.";
  return deitado ? "Ficou um quadrado, mas deitado. Para ficar de ponta, use as diagonais." : null;
}
const PONTOS: Pt[] = Array.from({ length: 25 }, (_, i) => [i % 5, Math.floor(i / 5)]);
const px = (q: number) => 10 + q * 20;
function Malha({ pts, fechado, cor, onToque }: { pts: Pt[]; fechado: boolean; cor: Cor; onToque?: (p: Pt) => void }) {
  return (
    <svg className="fp-malha" viewBox="0 0 100 100" role="group" aria-label="Malha de pontos">
      {fechado && pts.length >= 3 && <polygon points={pts.map((p) => `${px(p[0])},${px(p[1])}`).join(" ")} fill={CSS_FORMA[cor]} fillOpacity=".85" stroke="#1d2433" strokeWidth="1.6" strokeLinejoin="round" />}
      {!fechado && pts.length > 1 && <polyline points={pts.map((p) => `${px(p[0])},${px(p[1])}`).join(" ")} fill="none" stroke="#1d2433" strokeWidth="1.6" strokeLinecap="round" />}
      {PONTOS.map((p) => {
        const k = pts.findIndex((q) => q[0] === p[0] && q[1] === p[1]);
        return (
          <g key={p.join("-")} onClick={() => onToque?.(p)} style={{ cursor: onToque ? "pointer" : "default" }} role="button" aria-label={`ponto ${p[0] + 1}, ${p[1] + 1}`}>
            <circle cx={px(p[0])} cy={px(p[1])} r="8.5" fill="transparent" />
            <circle cx={px(p[0])} cy={px(p[1])} r={k >= 0 ? 3.6 : 2.6} fill={k >= 0 ? "#1d2433" : "#9aa3b8"} />
            {k >= 0 && !fechado && <text x={px(p[0]) + 4} y={px(p[1]) - 4} fontSize="6" fontWeight="800" fill="#1d2433">{k + 1}</text>}
          </g>
        );
      })}
    </svg>
  );
}

export function Laboratorio() {
  const v = useViva();
  const primeira = Math.max(0, MISSOES.findIndex((m) => !v.e.missoes[m.id]));
  const [mi, setMi] = useState(primeira);
  const m = MISSOES[mi];
  const [pts, setPts] = useState<Pt[]>([]);
  const [problema, setProblema] = useState<string | null>(null);
  const [dica, setDica] = useState(false);
  const [erros, setErros] = useState(0);
  const [resp, setResp] = useState<string | null>(null);
  const [rod, setRod] = useState(0);
  const feitas = MISSOES.filter((x) => v.e.missoes[x.id]).length;
  const desenhou = pts.length === m.n && !problema;
  const feito = resp === m.certa;
  const cor = COR_MISSAO[m.alvo];
  const ir = (i: number) => { setMi(i); setPts([]); setProblema(null); setDica(false); setErros(0); setResp(null); setRod((r) => r + 1); };
  const limpar = () => { setPts([]); setProblema(null); setRod((r) => r + 1); };

  const tocar = (p: Pt) => {
    if (pts.length >= m.n) return;
    if (pts.some((q) => q[0] === p[0] && q[1] === p[1])) return;
    const novos = [...pts, p];
    setPts(novos);
    if (novos.length === m.n) {
      const prob = conferir(m, novos);
      setProblema(prob); setRod((r) => r + 1);
      if (prob) { setErros((e) => e + 1); v.errou("lab", prob); } else falar(m.p);
    }
  };
  const responder = (o: string) => {
    if (!desenhou || feito) return;
    setResp(o);
    if (o === m.certa) {
      const est = Math.max(1, (erros === 0 ? 3 : erros === 1 ? 2 : 1) - (dica && erros === 0 ? 1 : 0));
      falar(`Isso! ${m.diz}`);
      if (!v.e.missoes[m.id]) { v.missao(m.id, est); v.acertou("lab", 20, `${m.diz} ${"⭐".repeat(est)}`); } else v.acertou("lab", 5, m.diz);
    } else { setErros((e) => e + 1); v.errou("lab", "Conte de novo, passando o dedo em cada lado."); }
  };

  const ALVO_I: Record<Missao["alvo"], number> = { triangulo: 2, cabeca: 2, quadrado: 1, ponta: 1, retangulo: 3 };
  const cena: CenaFormas = desenhou
    ? { modo: "grupos", grupos: [[{ f: "poli", c: cor, g: true, pts: pts.map(([x, y]) => [x / 4, y / 4]) }]], rotulos: [m.alvo === "retangulo" ? "retângulo · 4 lados" : m.n === 3 ? "triângulo · 3 lados" : "quadrado · 4 lados"] }
    : { modo: "grupos", grupos: FORMAS.map((f) => [{ f, c: f === "circulo" ? "amarelo" : f === "quadrado" ? "azul" : f === "triangulo" ? "vermelho" : "verde" }]), rotulos: FORMAS.map((f) => NOME[f]), marcado: ALVO_I[m.alvo] };

  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 2 · onde a mão aprende</p>
        <h2>Oficina: a malha de pontos</h2>
        <p className="viva-sub">Toque nos pontos, um depois do outro, para desenhar a forma pedida. A linha fecha sozinha no último ponto. Depois responda a pergunta.</p>
      </header>
      <div className="viva-lab">
        <div className="viva-col">
          <div className="viva-card">
            <div className="viva-bolinhas">
              {MISSOES.map((x, i) => <button key={x.id} type="button" className={`${v.e.missoes[x.id] ? "feita" : ""} ${i === mi ? "atual" : ""}`} onClick={() => ir(i)} aria-label={`Missão ${i + 1}`}>{v.e.missoes[x.id] ? "★" : i + 1}</button>)}
            </div>
            <p className="viva-missao">{m.hist} <Ouvir texto={m.hist} /></p>
            <Malha pts={pts} fechado={pts.length === m.n} cor={problema ? "vermelho" : cor} onToque={pts.length < m.n ? tocar : undefined} />
            {problema && <p className="viva-feed erro"><b>Quase!</b> {problema}</p>}
            {desenhou && (
              <>
                <p className="viva-pergunta" style={{ margin: "4px 0" }}>{m.p} <Ouvir texto={m.p} /></p>
                <div className={`viva-opcoes txt peq ${m.op.length === 2 ? "fp-duas" : ""}`}>
                  {m.op.map((o) => <button key={o} type="button" className={resp === o ? (o === m.certa ? "certa" : "errada") : ""} onClick={() => responder(o)}>{o}</button>)}
                </div>
                {feito && <p className="viva-feed ok"><b>Isso!</b> {m.diz}</p>}
              </>
            )}
            <div className="viva-row">
              {!feito && <button type="button" className="viva-btn sec" onClick={() => { setDica(true); falar(m.dica); }}>💡 dica</button>}
              {!feito && pts.length > 0 && <button type="button" className="viva-btn sec" onClick={limpar}>↺ apagar</button>}
              {feito && <button type="button" className="viva-btn" onClick={() => ir((mi + 1) % MISSOES.length)}>Próxima missão →</button>}
              <span className="viva-prog"><small>{feitas === MISSOES.length ? "Todas as missões! ⭐" : `${feitas} de ${MISSOES.length} missões`}</small><i style={{ width: `${(feitas / MISSOES.length) * 100}%` }} /></span>
            </div>
            {dica && !feito && <p className="viva-feed"><b>Dica:</b> {m.dica}</p>}
          </div>
        </div>
        <div className="viva-col">
          <div className="viva-card escuro">
            <span className="viva-ao-vivo">● Mesa em 3D · {desenhou ? "a forma que você fez" : "qual forma vamos fazer?"}</span>
            <Formas3D cena={cena} chave={`${m.id}-${rod}`} altura={380} />
          </div>
          <div className="viva-raiox">
            <div><small>PONTOS</small><b>{pts.length}/{m.n}</b></div>
            <div><small>LADOS</small><b>{desenhou ? m.n : "?"}</b></div>
            <div><small>ERROS</small><b>{erros}</b></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. Treino */
const PADROES = [{ regra: "AB" }, { regra: "AAB" }, { regra: "ABB" }, { regra: "ABC" }, { regra: "AABB" }];
const CONTAS = ["🔴", "🟦", "🔺", "🟡", "🟩", "🔵"];
function sequencia(regra: string, simbolos: string[], tamanho: number) {
  const mapa: Record<string, string> = { A: simbolos[0], B: simbolos[1], C: simbolos[2] };
  return Array.from({ length: tamanho }, (_, i) => mapa[regra[i % regra.length]]);
}
const gerar = {
  nome: (): RodadaTexto => {
    const x = sortearVar();
    const ops = embaralhar(FORMAS.map(Nome));
    const explica = x.f === "circulo" ? "É redondo, sem lados e sem pontas: é um círculo." : x.f === "triangulo" ? "Tem 3 lados e 3 pontas: é um triângulo, mesmo girado." : x.f === "quadrado" ? "Tem 4 lados do mesmo tamanho: é um quadrado, mesmo de ponta." : "Tem 4 lados, dois compridos e dois curtos: é um retângulo.";
    return { enunciado: <><div className="fp-centro"><Forma {...x} tam={130} /></div><p className="viva-pergunta">Que forma é esta? <Ouvir texto="Que forma é esta?" /></p></>, opcoes: ops, certa: Nome(x.f), explica };
  },
  lados: (): RodadaTexto => {
    const x = sortearVar();
    const n = LADOS[x.f];
    return { enunciado: <><div className="fp-centro"><Forma {...x} tam={130} /></div><p className="viva-pergunta">Quantos lados tem esta forma? <Ouvir texto="Quantos lados tem esta forma?" /></p></>,
      opcoes: ["0", "3", "4", "5"], certa: String(n), explica: n === 0 ? "O círculo é todo redondo: não tem lados nem pontas." : `Passe o dedo em cada lado e conte: ${Array.from({ length: n }, (_, i) => i + 1).join(", ")}. São ${n} lados.` };
  },
  quadret: (): RodadaTexto => {
    const x = sortearVar(Math.random() < 0.5 ? "quadrado" : "retangulo");
    return { enunciado: <><div className="fp-centro"><Forma {...x} tam={130} /></div><p className="viva-pergunta">Quadrado ou retângulo? <Ouvir texto="É um quadrado ou um retângulo?" /></p></>,
      opcoes: ["Quadrado", "Retângulo"], certa: Nome(x.f), explica: x.f === "quadrado" ? "Os 4 lados têm o mesmo tamanho: quadrado." : "Tem dois lados compridos e dois curtos: retângulo." };
  },
  padrao: (): RodadaTexto => {
    const p = umaDe(PADROES);
    const simb = embaralhar(CONTAS).slice(0, 3);
    const tam = p.regra.length * 2 + sorteio(0, p.regra.length - 1);
    const seq = sequencia(p.regra, simb, tam + 1);
    const certa = seq[tam];
    const ops = Array.from(new Set([certa, ...embaralhar(Array.from(new Set(seq))), ...embaralhar(CONTAS)])).slice(0, 3);
    const parte = sequencia(p.regra, simb, p.regra.length).join(" ");
    return { enunciado: <><p className="fp-seq">{seq.slice(0, tam).map((s, i) => <span key={i}>{s}</span>)}<span className="fp-q">?</span></p><p className="viva-pergunta">O que vem depois? <Ouvir texto="O que vem depois?" /></p></>,
      opcoes: embaralhar(ops), certa, explica: `A parte que se repete é ${parte}. Depois vem ${certa}.` };
  },
};
export function Treino() {
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 3 · 4 jogos relâmpago</p>
        <h2>Treino: quatro jogos, rodadas infinitas</h2>
        <p className="viva-sub">As formas aparecem giradas, grandes, finas e de ponta-cabeça. Toque em 🔊 para ouvir a pergunta. No modo juntos, aperte <b>Valendo!</b></p>
      </header>
      <div className="viva-jogos">
        <JogoTexto id="nome" titulo="Qual é o nome?" sub="Círculo, quadrado, triângulo ou retângulo." icone="🔷" hab="nome" gerar={gerar.nome} />
        <JogoTexto id="lados" titulo="Conte os lados" sub="Passe o dedo e conte." icone="✋" hab="lados" gerar={gerar.lados} />
        <JogoTexto id="quadret" titulo="Quadrado ou retângulo?" sub="Lados iguais ou não?" icone="🟦" hab="quadret" gerar={gerar.quadret} />
        <JogoTexto id="padrao" titulo="O que vem depois?" sub="Ache o que se repete." icone="🔁" hab="padrao" gerar={gerar.padrao} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. O colar de contas (padrões) */
const CONTA3D: Record<string, PecaForma> = {
  "🔴": { f: "circulo", c: "vermelho" }, "🟦": { f: "quadrado", c: "azul" }, "🔺": { f: "triangulo", c: "vermelho" },
  "🟡": { f: "circulo", c: "amarelo" }, "🟩": { f: "quadrado", c: "verde" }, "🔵": { f: "circulo", c: "azul" },
};
const NIVEIS_COLAR = ["AB", "AB", "AAB", "ABB", "ABC", "AABB", "AAB", "ABC"];
function novoColar(nivel: number) {
  const regra = NIVEIS_COLAR[Math.min(nivel, NIVEIS_COLAR.length - 1)];
  const simb = embaralhar(CONTAS).slice(0, regra.includes("C") ? 3 : 2);
  const mostra = regra.length * 2;
  const seq = sequencia(regra, simb, mostra + 3);
  const paleta = embaralhar([...simb, ...embaralhar(CONTAS.filter((c) => !simb.includes(c))).slice(0, 4 - simb.length)]);
  return { regra, seq, mostra, paleta };
}
export function Estacao() {
  const v = useViva();
  const [nivel, setNivel] = useState(0);
  const [c, setC] = useState(() => novoColar(0));
  const [pos, setPos] = useState(0);
  const [rod, setRod] = useState(0);
  const [msg, setMsg] = useState<{ ok: boolean; txt: string } | null>(null);
  const [placar, setPlacar] = useState({ colares: 0, seq: 0 });
  const [valendo, setValendo] = useState(false);
  const travado = useRef(false);
  const pronto = pos === 3;
  const parte = c.seq.slice(0, c.regra.length).join(" ");
  const frase = "Continue o colar: toque nas contas que vêm depois, na ordem certa.";
  const tocar = (s: string) => {
    if (travado.current || pronto) return;
    setValendo(false);
    const certa = c.seq[c.mostra + pos];
    if (s === certa) {
      const np = pos + 1; setPos(np); setRod((x) => x + 1); setMsg(null);
      if (np === 3) {
        travado.current = true;
        setMsg({ ok: true, txt: `A parte que se repete é ${parte}. Colar pronto!` }); falar("Isso! Colar pronto!");
        setPlacar((p) => ({ colares: p.colares + 1, seq: p.seq + 1 }));
        v.acertou("estacao", 20, placar.seq + 1 >= 3 ? `${placar.seq + 1} colares seguidos! 🔥` : "Colar pronto!");
        setTimeout(() => { const n = nivel + 1; setNivel(n); setC(novoColar(n)); setPos(0); setMsg(null); setRod((x) => x + 1); travado.current = false; }, 3000);
      }
    } else {
      setPlacar((p) => ({ ...p, seq: 0 }));
      setMsg({ ok: false, txt: `Olhe a parte que se repete: ${parte}. Depois dela, tudo começa de novo.` }); v.errou("estacao");
    }
  };
  const cena: CenaFormas = { modo: "fila", fio: true, pecas: c.seq.map((s, i) => (i < c.mostra + pos ? CONTA3D[s] : { ...CONTA3D[s], vazio: true })) };
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 4 · padrões na vida</p>
        <h2>Jogo de contexto: o colar de contas</h2>
        <p className="viva-sub">Cada colar segue um padrão. Descubra a parte que se repete e toque nas 3 contas que faltam, na ordem. Os colares ficam mais difíceis!</p>
      </header>
      <div className="viva-van">
        <div className="viva-card escuro">
          <span className="viva-ao-vivo">● Colar em 3D · padrão {c.regra}</span>
          <Formas3D cena={cena} chave={`c${rod}`} altura={360} />
        </div>
        <div className="viva-card">
          <p className="viva-missao">📿 {frase} <Ouvir texto={frase} /></p>
          <p className="fp-seq colar">
            {c.seq.map((s, i) => i < c.mostra + pos ? <span key={i} className={i >= c.mostra ? "nova" : ""}>{s}</span> : <span key={i} className={`fp-q ${i === c.mostra + pos ? "agora" : ""}`}>?</span>)}
          </p>
          <div className="fp-paleta" role="group" aria-label="Contas para escolher">
            {c.paleta.map((s) => <button key={s} type="button" onClick={() => tocar(s)} disabled={pronto} aria-label={`conta ${s}`}>{s}</button>)}
          </div>
          {msg && <p className={`viva-feed ${msg.ok ? "ok" : "erro"}`}><b>{msg.ok ? "Isso!" : "Ih!"}</b> {msg.txt}</p>}
          <div className="viva-contadores">
            <span><b>{placar.colares}</b><small>colares</small></span>
            <span><b>{placar.seq}</b><small>seguidos</small></span>
            {v.modo === "juntos" && !pronto && (valendo
              ? <span><Cronometro segundos={30} rodando={valendo} chaveReinicio={rod} onFim={() => { setValendo(false); v.errou("estacao", "Acabou o tempo!"); }} /><small>valendo</small></span>
              : <button type="button" className="viva-btn mini" onClick={() => setValendo(true)}>Valendo! (30 s)</button>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 5. No mundo */
type Situ = { id: string; e: string; titulo: string; texto: React.ReactNode; lido: string; p: string; op: string[]; certa: string; explica: string };
const SITUS: Situ[] = [
  { id: "relogio", e: "🕰️", titulo: "O relógio", lido: "Olhe o relógio da parede. Que forma tem o contorno dele?",
    texto: <svg className="fp-cena" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="48" fill="#fff" stroke="#1d2433" strokeWidth="5" />{Array.from({ length: 12 }, (_, i) => <line key={i} x1="60" y1="18" x2="60" y2="24" stroke="#1d2433" strokeWidth="3" transform={`rotate(${i * 30} 60 60)`} />)}<line x1="60" y1="60" x2="60" y2="32" stroke="#1d2433" strokeWidth="4" strokeLinecap="round" /><line x1="60" y1="60" x2="80" y2="60" stroke="#e2574c" strokeWidth="4" strokeLinecap="round" /></svg>,
    p: "Que forma tem o contorno do relógio?", op: ["Círculo", "Quadrado", "Triângulo", "Retângulo"], certa: "Círculo", explica: "O contorno é todo redondo, sem pontas: um círculo. Pratos, moedas e tampas também!" },
  { id: "sanduiche", e: "🥪", titulo: "O sanduíche", lido: "O pão de forma é quadrado. Cortei de uma ponta até a outra ponta. Que forma tem cada pedaço?",
    texto: <svg className="fp-cena" viewBox="0 0 120 120" aria-hidden="true"><rect x="18" y="18" width="84" height="84" rx="6" fill="#f2c98a" stroke="#1d2433" strokeWidth="5" /><rect x="26" y="26" width="68" height="68" rx="4" fill="#fbe9c6" /><line x1="18" y1="18" x2="102" y2="102" stroke="#1d2433" strokeWidth="4" strokeDasharray="7 5" /></svg>,
    p: "Que forma tem cada pedaço?", op: ["Triângulo", "Quadrado", "Círculo", "Retângulo"], certa: "Triângulo", explica: "Cada pedaço ficou com 3 lados e 3 pontas: dois triângulos!" },
  { id: "porta", e: "🚪", titulo: "A porta", lido: "Olhe a porta. Ela tem dois lados compridos e dois lados curtos. Que forma ela tem?",
    texto: <svg className="fp-cena" viewBox="0 0 120 120" aria-hidden="true"><rect x="36" y="8" width="48" height="104" fill="#c98a5a" stroke="#1d2433" strokeWidth="5" /><rect x="44" y="18" width="32" height="34" fill="none" stroke="#8a5a34" strokeWidth="3" /><rect x="44" y="62" width="32" height="38" fill="none" stroke="#8a5a34" strokeWidth="3" /><circle cx="75" cy="60" r="4" fill="#f2b33d" stroke="#1d2433" strokeWidth="2" /></svg>,
    p: "Que forma tem a porta?", op: ["Retângulo", "Quadrado", "Triângulo", "Círculo"], certa: "Retângulo", explica: "Dois lados compridos e dois curtos: é um retângulo. Livros, celulares e janelas também costumam ser." },
  { id: "calcada", e: "🧱", titulo: "A calçada", lido: "Os ladrilhos da calçada seguem um padrão. Qual ladrilho vem depois?",
    texto: <p className="fp-seq calcada"><span>🟦</span><span>🟨</span><span>🟨</span><span>🟦</span><span>🟨</span><span>🟨</span><span>🟦</span><span className="fp-q">?</span></p>,
    p: "Qual ladrilho vem depois?", op: ["🟨", "🟦", "🟥"], certa: "🟨", explica: "A parte que se repete é 🟦 🟨 🟨. Depois do azul vêm dois amarelos." },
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
        <h2>No mundo: relógio, sanduíche, porta e calçada</h2>
        <p className="viva-sub">As formas e os padrões estão pela casa e pela rua. Olhe, ouça e responda. Acertar de primeira vale 3 estrelas.</p>
      </header>
      <div className="viva-seg" role="group" aria-label="Situações" style={{ marginBottom: 12, flexWrap: "wrap" }}>
        {SITUS.map((x) => <button key={x.id} type="button" aria-pressed={aba === x.id} onClick={() => setAba(x.id)}>{x.e} {x.titulo}{v.e.missoes[`mundo-${x.id}`] ? " ★" : ""}</button>)}
      </div>
      <div className="viva-lab">
        <div className="viva-card">
          <div className="viva-jogo-topo"><span className="viva-jogo-ic">{s.e}</span><div><b>{s.titulo}</b><small>formas de verdade</small></div></div>
          <div className="fp-centro">{s.texto}</div>
          <Ouvir texto={s.lido} />
        </div>
        <div className="viva-card">
          <p className="viva-missao">{s.p} <Ouvir texto={s.p} /></p>
          <div className="viva-opcoes txt peq">
            {s.op.map((o) => <button key={o} type="button" className={resp[s.id] === o ? (o === s.certa ? "certa" : "errada") : ""} onClick={() => responder(o)}>{o}</button>)}
          </div>
          {resp[s.id] && <p className={`viva-feed ${resp[s.id] === s.certa ? "ok" : "erro"}`}><b>{resp[s.id] === s.certa ? "Certo!" : "Tente de novo."}</b> {resp[s.id] === s.certa ? s.explica : "Passe o dedo no contorno e conte os lados e as pontas."}</p>}
          <div className="viva-tracejado">
            <small>MÃO NA MASSA</small>
            <p style={{ margin: "4px 0 0", fontSize: ".92rem" }}>Caça às formas: em 5 minutos, procurem pela casa um círculo, um quadrado, um triângulo e um retângulo (pratos, azulejos, porta, livro…). Depois, façam um colar de macarrão pintado com um padrão inventado pela criança.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
