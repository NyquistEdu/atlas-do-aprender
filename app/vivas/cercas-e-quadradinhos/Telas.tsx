"use client";
import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useViva, Cronometro, type Tela } from "@/components/viva/Shell";
import { JogoTexto, Ouvir, falar, type RodadaTexto } from "@/components/viva/Comuns";
import { alternativas, embaralhar, sorteio } from "@/lib/viva";
import { CapaGen, MundoGen, Opcoes, type Situ } from "@/components/viva/Generico";
import type { CenaMalha } from "@/components/viva/Malha3D";

const Malha3D = dynamic(() => import("@/components/viva/Malha3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando o jardim 3D…</div> });

const DESC: Record<number, string> = { 2: "monte canteiros na malha", 3: "4 jogos relâmpago", 4: "o jardineiro", 5: "piso, rodapé e moldura", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" };

/* ---------------------------------------------------------------- geometria da malha */
export type Cel = [number, number];
const chave = (c: Cel) => `${c[0]},${c[1]}`;
export function perimetro(cs: Cel[]) {
  const s = new Set(cs.map(chave)); let p = 0;
  cs.forEach(([x, y]) => { [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { if (!s.has(`${x + dx},${y + dy}`)) p++; }); });
  return p;
}
export function conectada(cs: Cel[]) {
  if (cs.length === 0) return false;
  const s = new Set(cs.map(chave)), vis = new Set<string>([chave(cs[0])]), fila = [cs[0]];
  while (fila.length) { const [x, y] = fila.pop()!; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const k = `${x + dx},${y + dy}`; if (s.has(k) && !vis.has(k)) { vis.add(k); fila.push([x + dx, y + dy]); } }); }
  return vis.size === cs.length;
}
export function eRetangulo(cs: Cel[]) {
  const xs = cs.map((c) => c[0]), ys = cs.map((c) => c[1]);
  return cs.length > 0 && (Math.max(...xs) - Math.min(...xs) + 1) * (Math.max(...ys) - Math.min(...ys) + 1) === cs.length;
}
export function formaAleatoria(n: number, w = 6, h = 5): Cel[] {
  const cs: Cel[] = [[sorteio(1, w - 2), sorteio(1, h - 2)]]; const s = new Set([chave(cs[0])]);
  let tent = 0;
  while (cs.length < n && tent++ < 400) {
    const [x, y] = cs[sorteio(0, cs.length - 1)]; const [dx, dy] = [[1, 0], [-1, 0], [0, 1], [0, -1]][sorteio(0, 3)];
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= w || ny >= h || s.has(`${nx},${ny}`)) continue;
    cs.push([nx, ny]); s.add(`${nx},${ny}`);
  }
  return cs;
}
export function MalhaSVG({ w, h, cs, cor = "#3fa860", tam = 220, onToque, eixo }: { w: number; h: number; cs: Cel[]; cor?: string; tam?: number; onToque?: (c: Cel) => void; eixo?: number }) {
  const s = new Set(cs.map(chave)); const L = 10;
  return (
    <svg className={onToque ? "g4-grade" : undefined} viewBox={`-1 -1 ${w * L + 2} ${h * L + 2}`} width={onToque ? undefined : tam} style={onToque ? undefined : { maxWidth: "100%" }} role={onToque ? "group" : "img"} aria-label="Malha quadriculada">
      {Array.from({ length: w * h }, (_, i) => {
        const x = i % w, y = Math.floor(i / w), on = s.has(`${x},${y}`);
        return <rect key={i} className={onToque ? "c" : undefined} x={x * L} y={y * L} width={L} height={L} fill={on ? cor : "#fff"} stroke="#9aa3b8" strokeWidth={0.5} onClick={onToque ? () => onToque([x, y]) : undefined} />;
      })}
      {eixo !== undefined && <line x1={eixo * L} y1={-1} x2={eixo * L} y2={h * L + 1} stroke="#e2574c" strokeWidth={1.4} strokeDasharray="3 2" />}
    </svg>
  );
}
const cena3d = (w: number, h: number, cs: Cel[], cerca: boolean, rotulo?: string): CenaMalha => ({ w, h, casas: cs.map(([x, y]) => ({ x, y, c: "verde" })), cerca, rotulo });

/* ---------------------------------------------------------------- 1. Capa */
export function Capa({ telas }: { telas: Tela[] }) {
  const [leg, setLeg] = useState("");
  const ret = (a: number, b: number, ox = 1, oy = 1): Cel[] => Array.from({ length: a * b }, (_, i) => [ox + (i % a), oy + Math.floor(i / a)] as Cel);
  const casos = useMemo<CenaMalha[]>(() => [
    { ...cena3d(8, 6, ret(4, 3, 2, 1), false, "área = 12"), legenda: "Área: quantos quadradinhos cobrem a figura. Aqui, 12." },
    { ...cena3d(8, 6, ret(4, 3, 2, 1), true, "perímetro = 14"), legenda: "Perímetro: o tamanho da cerca em volta. 4 + 3 + 4 + 3 = 14." },
    { ...cena3d(8, 6, ret(6, 2, 1, 2), true, "área 12 · perímetro 16"), legenda: "Mesma área (12), outra forma: a cerca ficou maior (16)!" },
    { ...cena3d(8, 6, [[2, 1], [3, 1], [4, 1], [4, 2], [4, 3], [5, 3]], true, "área 6 · perímetro 14"), legenda: "Figuras tortas também têm área e perímetro: conte quadrado por quadrado." },
  ], []);
  return <CapaGen telas={telas} kick="Matemática · 4º ano · Fase 4" titulo="Cercas e Quadradinhos" formula="área = quadradinhos · perímetro = cerca" mao="área, perímetro e a malha quadriculada"
    desc={DESC} aoVivo="Ao vivo em 3D · o jardim na malha" legenda={leg}
    cena={<Malha3D cena={casos[0]} casos={casos} onCaso={(c) => setLeg(c.legenda || "")} altura={420} />} />;
}

/* ---------------------------------------------------------------- 2. Oficina */
type MissaoC = { id: string; hist: string; area: number; per?: number; ret?: boolean; dica: string; fim: string };
const MISSOES: MissaoC[] = [
  { id: "ap-1", hist: "Monte um canteiro com área 5: cinco quadradinhos, todos encostados pelos lados.", area: 5, dica: "Toque em 5 quadradinhos vizinhos (lado com lado, não só pela pontinha).", fim: "Área 5: cinco quadradinhos." },
  { id: "ap-2", hist: "Monte um canteiro retangular com área 12.", area: 12, ret: true, dica: "Pense em fileiras iguais: 3 fileiras de 4, ou 2 de 6.", fim: "Retângulo de área 12: fileiras × colunas = 12." },
  { id: "ap-3", hist: "Monte um canteiro com área 9 e perímetro 12.", area: 9, per: 12, dica: "Um quadrado de 3 por 3!", fim: "O quadrado 3 × 3 tem área 9 e perímetro 3 + 3 + 3 + 3 = 12." },
  { id: "ap-4", hist: "Monte um canteiro com área 6 e perímetro 14: bem esticado ou torto.", area: 6, per: 14, dica: "Evite blocos de 2 × 2: uma fileira de 6, ou uma forma em L, funcionam.", fim: "Área 6 com perímetro 14: quanto mais espichada a figura, maior a cerca." },
  { id: "ap-5", hist: "Monte um canteiro com área 8 e perímetro 12.", area: 8, per: 12, dica: "Tente 2 fileiras de 4.", fim: "2 × 4: área 8 e perímetro 4 + 2 + 4 + 2 = 12." },
];
const W = 8, H = 6;
export function Laboratorio() {
  const v = useViva();
  const primeira = Math.max(0, MISSOES.findIndex((m) => !v.e.missoes[m.id]));
  const [mi, setMi] = useState(primeira);
  const [cs, setCs] = useState<Cel[]>([]);
  const [msg, setMsg] = useState<{ ok: boolean; txt: string } | null>(null);
  const [erros, setErros] = useState(0);
  const [dica, setDica] = useState(false);
  const [feito, setFeito] = useState(false);
  const m = MISSOES[mi];
  const area = cs.length, per = perimetro(cs), con = conectada(cs);
  const feitas = MISSOES.filter((x) => v.e.missoes[x.id]).length;
  const ir = (i: number) => { setMi(i); setCs([]); setMsg(null); setErros(0); setDica(false); setFeito(false); };
  const tocar = (c: Cel) => { if (feito) return; setMsg(null); setCs((l) => (l.some((x) => x[0] === c[0] && x[1] === c[1]) ? l.filter((x) => !(x[0] === c[0] && x[1] === c[1])) : [...l, c])); };
  const conferir = () => {
    let prob: string | null = null;
    if (!con) prob = "Os quadradinhos precisam estar todos juntos, encostados pelos lados.";
    else if (area !== m.area) prob = `A área está ${area}: precisa ser ${m.area}.`;
    else if (m.ret && !eRetangulo(cs)) prob = "A área está certa, mas a figura não é um retângulo.";
    else if (m.per !== undefined && per !== m.per) prob = `A área está certa, mas o perímetro está ${per}: precisa ser ${m.per}.`;
    if (prob) { setErros((e) => e + 1); setMsg({ ok: false, txt: prob }); v.errou("lab", prob); return; }
    setFeito(true); setMsg({ ok: true, txt: m.fim }); falar("Isso!");
    const est = Math.max(1, (erros === 0 ? 3 : erros === 1 ? 2 : 1) - (dica && erros === 0 ? 1 : 0));
    if (!v.e.missoes[m.id]) { v.missao(m.id, est); v.acertou("lab", 20, `${m.fim} ${"⭐".repeat(est)}`); } else v.acertou("lab", 5, m.fim);
  };
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 2 · onde a mão aprende</p>
        <h2>Oficina: monte canteiros na malha</h2>
        <p className="viva-sub">Toque nos quadradinhos para plantar (ou tirar) grama. A <b>área</b> é quantos quadradinhos; o <b>perímetro</b> é quantos lados ficam por fora, onde vai a cerca. Monte o canteiro pedido e confira.</p>
      </header>
      <div className="viva-lab">
        <div className="viva-col">
          <div className="viva-card">
            <div className="viva-bolinhas">
              {MISSOES.map((x, i) => <button key={x.id} type="button" className={`${v.e.missoes[x.id] ? "feita" : ""} ${i === mi ? "atual" : ""}`} onClick={() => ir(i)} aria-label={`Missão ${i + 1}`}>{v.e.missoes[x.id] ? "★" : i + 1}</button>)}
            </div>
            <p className="viva-missao">{m.hist} <Ouvir texto={m.hist} /></p>
            <MalhaSVG w={W} h={H} cs={cs} onToque={tocar} />
            {msg && <p className={`viva-feed ${msg.ok ? "ok" : "erro"}`}><b>{msg.ok ? "Isso!" : "Quase!"}</b> {msg.txt}</p>}
            <div className="viva-row">
              {!feito && <button type="button" className="viva-btn" onClick={conferir} disabled={!cs.length}>Conferir</button>}
              {!feito && <button type="button" className="viva-btn sec" onClick={() => { setCs([]); setMsg(null); }}>↺ apagar</button>}
              {!feito && <button type="button" className="viva-btn sec" onClick={() => setDica(true)}>💡 dica</button>}
              {feito && <button type="button" className="viva-btn" onClick={() => ir((mi + 1) % MISSOES.length)}>Próxima missão →</button>}
              <span className="viva-prog"><small>{feitas === MISSOES.length ? "Todas as missões! ⭐" : `${feitas} de ${MISSOES.length} missões`}</small><i style={{ width: `${(feitas / MISSOES.length) * 100}%` }} /></span>
            </div>
            {dica && !feito && <p className="viva-feed"><b>Dica:</b> {m.dica}</p>}
          </div>
        </div>
        <div className="viva-col">
          <div className="viva-card escuro">
            <span className="viva-ao-vivo">● Jardim em 3D · {feito ? "com cerca" : "plantando"}</span>
            <Malha3D cena={cena3d(W, H, cs, feito || (con && cs.length > 0))} chave={`${mi}-${cs.length}-${feito}`} altura={380} />
          </div>
          <div className="viva-raiox">
            <div><small>ÁREA</small><b>{area}</b></div>
            <div><small>PERÍMETRO</small><b>{con ? per : "–"}</b></div>
            <div><small>META</small><b>{m.area}{m.per ? ` · ${m.per}` : m.ret ? " ▭" : ""}</b></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. Treino */
const gerar = {
  area: (): RodadaTexto => {
    const cs = formaAleatoria(sorteio(4, 10)), a = cs.length;
    return { enunciado: <><div className="g4-texto"><MalhaSVG w={6} h={5} cs={cs} /></div><p className="viva-pergunta">Qual é a área (quantos quadradinhos)? <Ouvir texto="Qual é a área da figura?" /></p></>,
      opcoes: alternativas(a, [a + 1, a - 1, perimetro(cs)]).map(String), certa: String(a), explica: `Conte um por um: são ${a} quadradinhos.` };
  },
  perimetro: (): RodadaTexto => {
    const cs = formaAleatoria(sorteio(3, 8)), p = perimetro(cs);
    return { enunciado: <><div className="g4-texto"><MalhaSVG w={6} h={5} cs={cs} cor="#e8873a" /></div><p className="viva-pergunta">Qual é o perímetro (quantos ladinhos por fora)? <Ouvir texto="Qual é o perímetro da figura?" /></p></>,
      opcoes: alternativas(p, [p + 2, p - 2, cs.length]).map(String), certa: String(p), explica: `Contorne a figura com o dedo contando os ladinhos de fora: ${p}.` };
  },
  retangulo: (): RodadaTexto => {
    const a = sorteio(2, 7), b = sorteio(2, 5), qual = Math.random() < 0.5 ? "área" : "perímetro";
    const cs: Cel[] = Array.from({ length: a * b }, (_, i) => [i % a, Math.floor(i / a)]);
    const certa = qual === "área" ? a * b : 2 * (a + b);
    return { enunciado: <><div className="g4-texto"><MalhaSVG w={a} h={b} cs={cs} cor="#3a6fd8" tam={Math.min(260, a * 34)} /><p>{a} de largura e {b} de altura</p></div><p className="viva-pergunta">Qual é a {qual}? <Ouvir texto={`Um retângulo de ${a} por ${b}. Qual é a ${qual}?`} /></p></>,
      opcoes: alternativas(certa, [qual === "área" ? 2 * (a + b) : a * b, a + b, certa + 2]).map(String), certa: String(certa),
      explica: qual === "área" ? `${b} fileiras de ${a}: ${a} × ${b} = ${a * b}.` : `${a} + ${b} + ${a} + ${b} = ${2 * (a + b)}.` };
  },
  compara: (): RodadaTexto => {
    const n = sorteio(5, 8);
    let A = formaAleatoria(n), B = formaAleatoria(n);
    let tent = 0; while (perimetro(A) === perimetro(B) && tent++ < 10) B = formaAleatoria(n);
    const pa = perimetro(A), pb = perimetro(B), certa = pa > pb ? "A" : pb > pa ? "B" : "Iguais";
    return { enunciado: <><div className="g4-texto" style={{ flexDirection: "row", gap: 12 }}><div><b>A</b><MalhaSVG w={6} h={5} cs={A} tam={150} /></div><div><b>B</b><MalhaSVG w={6} h={5} cs={B} tam={150} cor="#8a63c9" /></div></div><p className="viva-pergunta">As duas têm área {n}. Qual tem o maior perímetro? <Ouvir texto="As duas figuras têm a mesma área. Qual tem o maior perímetro?" /></p></>,
      opcoes: ["A", "B", "Iguais"], certa, explica: `Perímetro de A: ${pa}. De B: ${pb}. Mesma área pode ter cercas diferentes!` };
  },
};
export function Treino() {
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 3 · 4 jogos relâmpago</p>
        <h2>Treino: quatro jogos, rodadas infinitas</h2>
        <p className="viva-sub">Área: conte os quadradinhos de dentro. Perímetro: conte os ladinhos de fora. Toque em 🔊 para ouvir.</p>
      </header>
      <div className="viva-jogos">
        <JogoTexto id="area" titulo="Conte a área" sub="Quadradinhos de dentro." icone="🟩" hab="area" gerar={gerar.area} />
        <JogoTexto id="perimetro" titulo="Conte o perímetro" sub="Ladinhos de fora." icone="🪵" hab="perimetro" gerar={gerar.perimetro} />
        <JogoTexto id="retangulo" titulo="Retângulos" sub="Área ou perímetro." icone="▭" hab="retangulo" gerar={gerar.retangulo} />
        <JogoTexto id="compara" titulo="Mesma área?" sub="Quem tem mais cerca?" icone="⚖️" hab="compara" gerar={gerar.compara} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. O jardineiro */
function novoJardim() { const a = sorteio(2, 7), b = sorteio(2, 5); return { a, b, A: a * b, P: 2 * (a + b) }; }
export function Estacao() {
  const v = useViva();
  const [j, setJ] = useState(novoJardim);
  const [etapa, setEtapa] = useState<0 | 1 | 2>(0);
  const [resp, setResp] = useState<string | null>(null);
  const [placar, setPlacar] = useState({ certos: 0, seq: 0 });
  const [valendo, setValendo] = useState(false);
  const [rod, setRod] = useState(0);
  const trav = useRef(false);
  const cs: Cel[] = useMemo(() => Array.from({ length: j.A }, (_, i) => [i % j.a, Math.floor(i / j.a)]), [j]);
  const pergunta = etapa === 0 ? `Quantos metros de cerca são precisos para cercar o canteiro de ${j.a} m por ${j.b} m?` : `Quantas mudas cabem, uma em cada metro quadrado?`;
  const certa = String(etapa === 0 ? j.P : j.A);
  const opcoes = useMemo(() => (etapa === 0 ? alternativas(j.P, [j.A, j.a + j.b, j.P + 2]) : alternativas(j.A, [j.P, j.a + j.b, j.A + j.a])).map(String), [j, etapa]);
  const escolher = (o: string) => {
    if (trav.current || etapa === 2) return;
    setValendo(false); setResp(o);
    if (o !== certa) { setPlacar((x) => ({ ...x, seq: 0 })); v.errou("estacao", etapa === 0 ? "A cerca vai em volta: some os 4 lados." : "As mudas cobrem o canteiro: fileiras × colunas."); return; }
    if (etapa === 0) { setTimeout(() => { setEtapa(1); setResp(null); }, 900); return; }
    trav.current = true; setEtapa(2); falar("Jardim pronto!");
    setPlacar((x) => ({ certos: x.certos + 1, seq: x.seq + 1 }));
    v.acertou("estacao", 20, `Perímetro ${j.P} m e área ${j.A} m²`);
    setTimeout(() => { setJ(novoJardim()); setEtapa(0); setResp(null); setRod((x) => x + 1); trav.current = false; }, 3800);
  };
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 4 · área e perímetro na vida</p>
        <h2>Jogo de contexto: o jardineiro</h2>
        <p className="viva-sub">Cada cliente quer um canteiro. Primeiro calcule a cerca (perímetro), depois as mudas (área). Cada quadradinho é 1 metro quadrado.</p>
      </header>
      <div className="viva-van">
        <div className="viva-card escuro">
          <span className="viva-ao-vivo">● Jardim em 3D · {j.a} m × {j.b} m</span>
          <Malha3D cena={cena3d(j.a, j.b, etapa === 0 ? [] : cs, etapa >= 1, etapa === 2 ? `${j.P} m de cerca · ${j.A} mudas` : undefined)} chave={`${rod}-${etapa}`} altura={360} />
        </div>
        <div className="viva-card">
          <p className="viva-missao">🌱 {pergunta} <Ouvir texto={pergunta} /></p>
          <div className="g4-texto"><MalhaSVG w={j.a} h={j.b} cs={etapa >= 1 ? cs : []} tam={Math.min(280, j.a * 40)} /><p>{j.a} m de largura · {j.b} m de altura</p></div>
          {etapa < 2 && <Opcoes op={opcoes} resp={resp} certa={certa} onEscolha={escolher} />}
          {etapa === 2 && <p className="viva-feed ok"><b>Jardim pronto!</b> Cerca: {j.a} + {j.b} + {j.a} + {j.b} = {j.P} m. Mudas: {j.a} × {j.b} = {j.A}.</p>}
          <div className="viva-contadores">
            <span><b>{placar.certos}</b><small>jardins</small></span>
            <span><b>{placar.seq}</b><small>seguidos</small></span>
            {v.modo === "juntos" && etapa < 2 && (valendo
              ? <span><Cronometro segundos={30} rodando={valendo} chaveReinicio={rod * 3 + etapa} onFim={() => { setValendo(false); v.errou("estacao", "Acabou o tempo!"); }} /><small>valendo</small></span>
              : <button type="button" className="viva-btn mini" onClick={() => setValendo(true)}>Valendo! (30 s)</button>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 5. No mundo */
const ret = (a: number, b: number): Cel[] => Array.from({ length: a * b }, (_, i) => [i % a, Math.floor(i / a)]);
const SITUS: Situ[] = [
  { id: "piso", e: "🏠", titulo: "O piso da sala", lido: "A sala tem 4 metros de comprimento e 3 de largura. Cada lajota cobre 1 metro quadrado. Quantas lajotas são precisas?",
    texto: <><MalhaSVG w={4} h={3} cs={ret(4, 3)} cor="#c98a5a" tam={200} /><p>Sala de 4 m × 3 m</p></>, p: "Quantas lajotas cobrem a sala?", op: ["7", "12", "14", "16"], certa: "12",
    explica: "Cobrir é área: 4 × 3 = 12 lajotas.", dica: "Cobrir o chão é área: conte os quadradinhos." },
  { id: "rodape", e: "📐", titulo: "O rodapé", lido: "Na mesma sala de 4 metros por 3, quantos metros de rodapé são precisos para dar a volta toda?",
    texto: <><MalhaSVG w={4} h={3} cs={ret(4, 3)} cor="#fbf6ea" tam={200} /><p>O rodapé vai em volta das paredes.</p></>, p: "Quantos metros de rodapé?", op: ["12", "14", "7", "24"], certa: "14",
    explica: "Rodapé é contorno, perímetro: 4 + 3 + 4 + 3 = 14 metros.", dica: "Em volta é perímetro: some os 4 lados." },
  { id: "moldura", e: "🖼️", titulo: "A moldura", lido: "Um quadro mede 5 palmos de largura e 2 de altura. Quantos palmos de fita são precisos para fazer uma moldura em volta?",
    texto: <><p className="g4-conta">🖼️ 5 × 2 palmos</p></>, p: "Quantos palmos de fita?", op: ["10", "14", "7", "12"], certa: "14",
    explica: "Em volta: 5 + 2 + 5 + 2 = 14 palmos." },
  { id: "toalhas", e: "🧺", titulo: "As toalhas", lido: "A toalha A tem 6 por 2 quadradinhos e a toalha B tem 4 por 3. Qual cobre mais a mesa?",
    texto: <><div style={{ display: "flex", gap: 10 }}><MalhaSVG w={6} h={2} cs={ret(6, 2)} cor="#e58fb3" tam={150} /><MalhaSVG w={4} h={3} cs={ret(4, 3)} cor="#8a63c9" tam={100} /></div></>, p: "Qual toalha cobre mais?", op: ["A", "B", "As duas cobrem igual"], certa: "As duas cobrem igual",
    explica: "6 × 2 = 12 e 4 × 3 = 12: mesma área, formatos diferentes." },
];
export function NoMundo() {
  return <MundoGen titulo="No mundo: piso, rodapé, moldura e toalhas" sub="Cobrir é área; contornar é perímetro. Pense em qual dos dois a pergunta quer. Acertar de primeira vale 3 estrelas." situs={SITUS}
    maoNaMassa="Meçam o quarto com passos ou com uma fita: quantos metros de rodapé ele tem (perímetro)? Depois desenhem a planta numa folha quadriculada e contem a área." />;
}
