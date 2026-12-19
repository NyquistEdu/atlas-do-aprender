"use client";
import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useViva, Cronometro, type Tela } from "@/components/viva/Shell";
import { JogoTexto, Ouvir, falar, type RodadaTexto } from "@/components/viva/Comuns";
import { alternativas, embaralhar, sorteio } from "@/lib/viva";
import { CapaGen, MundoGen, OficinaPassos, type MissaoPassos, type Situ } from "@/components/viva/Generico";
import type { CasoFracao } from "@/components/viva/Fracoes3D";
import { BarraSVG, Frac, PizzaSVG } from "../pedaco-por-pedaco/Telas";

const Fracoes3D = dynamic(() => import("@/components/viva/Fracoes3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando a cena 3D…</div> });

const DESC: Record<number, string> = { 2: "corte de novo e compare", 3: "4 jogos relâmpago", 4: "a confeitaria em 3D", 5: "receita, corrida e bombons", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" };
const fs = (a: number, b: number) => `${a}/${b}`;

/* ---------------------------------------------------------------- 1. Capa */
export function Capa({ telas }: { telas: Tela[] }) {
  const [leg, setLeg] = useState("");
  const casos = useMemo<CasoFracao[]>(() => [
    { n: 2, k: 1, forma: "chocolate", legenda: "Metade da barra: 1/2." },
    { n: 4, k: 2, forma: "chocolate", legenda: "Corte cada metade em 2: agora são 2/4. O mesmo tanto!" },
    { n: 8, k: 4, forma: "chocolate", legenda: "Corte de novo: 4/8. Ainda é a metade." },
    { n: 3, k: 1, legenda: "1/3 da pizza…" },
    { n: 6, k: 2, legenda: "…é igual a 2/6: mais pedaços, menores." },
    { n: 4, k: 3, forma: "chocolate", legenda: "3/4 = 6/8: multiplique em cima e embaixo pelo mesmo número." },
  ], []);
  return <CapaGen telas={telas} kick="Matemática · 4º ano · Fase 2" titulo="Metade é Dois Quartos" formula="1/2 = 2/4 = 4/8" mao="frações equivalentes, comparar e ordenar frações"
    desc={DESC} aoVivo="Ao vivo em 3D · corte de novo e compare" legenda={leg}
    cena={<Fracoes3D n={2} k={1} casos={casos} onCaso={(c) => setLeg(c.legenda || "")} altura={420} />} />;
}

/* ---------------------------------------------------------------- 2. Oficina */
const BASE: [number, number, number][] = [[1, 2, 2], [1, 3, 2], [3, 4, 2], [1, 2, 3], [2, 5, 2]];
function missao([a, b, f]: [number, number, number], i: number): MissaoPassos {
  const n = b * f, k = a * f;
  return {
    id: `md-${i}`, hist: `A barra mostra ${fs(a, b)}. Vamos cortar cada pedaço em ${f} partes iguais e ver que fração aparece.`,
    dica: `Cada pedaço virou ${f}: multiplique o número de baixo (${b}) e o de cima (${a}) por ${f}.`,
    passos: [
      { p: `Cortando cada pedaço em ${f}, em quantas partes a barra fica?`, op: alternativas(n, [b + f, n + 1, b]).map(String), certa: String(n), diz: `${b} × ${f} = ${n} partes` },
      { p: `E quantas partes ficam pintadas?`, op: alternativas(k, [a + f, k + 1, a]).map(String), certa: String(k), diz: `${a} × ${f} = ${k} pintadas` },
      { p: `Então ${fs(a, b)} é igual a…`, op: embaralhar([fs(k, n), fs(a + f, b + f), fs(k, b), fs(a, n)]), certa: fs(k, n), diz: `${fs(a, b)} = ${fs(k, n)}` },
      { p: `A parte pintada mudou de tamanho?`, op: ["Não, é o mesmo tanto", "Sim, ficou maior"], certa: "Não, é o mesmo tanto", diz: "É o mesmo tanto: só tem mais pedaços, menores." },
    ],
    fim: `${fs(a, b)} = ${fs(k, n)}: frações equivalentes.`,
  };
}
const MISSOES = BASE.map(missao);
export function Laboratorio() {
  const cena = (mi: number, pi: number, chave: string) => {
    const [a, b, f] = BASE[mi];
    const cortado = pi >= 1;
    return <Fracoes3D key={chave} n={cortado ? b * f : b} k={cortado ? a * f : a} forma={mi % 2 ? "pizza" : "chocolate"} altura={380} />;
  };
  return <OficinaPassos titulo="Oficina: corte de novo" sub="Cada pedaço é cortado em partes iguais. A fração muda de nome, mas o tanto pintado continua o mesmo: isso é fração equivalente."
    missoes={MISSOES} cena={cena} aoVivo={(mi, pi) => (pi >= 1 ? "Mesa em 3D · depois de cortar" : "Mesa em 3D · antes de cortar")}
    raiox={(mi, pi) => { const [a, b, f] = BASE[mi]; return [["ANTES", fs(a, b)], ["CORTE", `× ${f}`], ["DEPOIS", pi >= 3 ? fs(a * f, b * f) : "?"]]; }} />;
}

/* ---------------------------------------------------------------- 3. Treino */
const PARES: [number, number][] = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5]];
const gerar = {
  equiv: (): RodadaTexto => {
    const [a, b] = PARES[sorteio(0, PARES.length - 1)];
    const f = sorteio(2, 3);
    const sim = Math.random() < 0.55;
    const c = sim ? a * f : a * f + 1, d = b * f;
    return { enunciado: <><div className="g4-texto"><BarraSVG n={b} k={a} larg={240} alt={40} /><BarraSVG n={d} k={Math.min(c, d)} larg={240} alt={40} /></div><p className="viva-pergunta"><Frac a={a} b={b} /> é igual a <Frac a={c} b={d} />? <Ouvir texto={`${a} sobre ${b} é igual a ${c} sobre ${d}?`} /></p></>,
      opcoes: ["Sim", "Não"], certa: sim ? "Sim" : "Não", explica: sim ? `${a} × ${f} = ${c} e ${b} × ${f} = ${d}: são equivalentes.` : `${a} × ${f} seria ${a * f}, não ${c}. Não são equivalentes.` };
  },
  complete: (): RodadaTexto => {
    const [a, b] = PARES[sorteio(0, PARES.length - 1)];
    const f = sorteio(2, 4), d = b * f, c = a * f;
    return { enunciado: <><p className="g4-conta"><Frac a={a} b={b} grande /> = <Frac a="?" b={d} grande /></p><p className="viva-pergunta">Que número falta? <Ouvir texto={`${a} sobre ${b} é igual a quanto sobre ${d}?`} /></p></>,
      opcoes: alternativas(c, [c + 1, a + f, d - c]).map(String), certa: String(c), explica: `${b} × ${f} = ${d}, então ${a} × ${f} = ${c}.` };
  },
  comparar: (): RodadaTexto => {
    const tipo = sorteio(0, 1);
    let a: number, b: number, c: number, d: number;
    if (tipo === 0) { b = sorteio(3, 8); d = b; a = sorteio(1, b - 1); c = sorteio(1, b - 1); while (c === a) c = sorteio(1, b - 1); }
    else { a = sorteio(1, 3); c = a; b = sorteio(a + 1, 8); d = sorteio(a + 1, 8); while (d === b) d = sorteio(a + 1, 9); }
    const maior = a / b > c / d ? fs(a, b) : fs(c, d);
    return { enunciado: <><div className="g4-texto" style={{ flexDirection: "row", gap: 20 }}><PizzaSVG n={b} k={a} tam={110} /><PizzaSVG n={d} k={c} tam={110} /></div><p className="viva-pergunta">Qual é maior? <Ouvir texto="Qual fração é maior?" /></p></>,
      opcoes: [fs(a, b), fs(c, d)], certa: maior, explica: tipo === 0 ? `Mesmos pedaços (${b} partes): ganha quem pegou mais.` : `Mesma quantidade de pedaços (${a}): quanto menos partes no total, maior o pedaço.` };
  },
  quantidade: (): RodadaTexto => {
    const [a, b] = PARES[sorteio(0, PARES.length - 1)];
    const q = b * sorteio(2, 6), r = (q / b) * a;
    return { enunciado: <><p className="g4-conta"><Frac a={a} b={b} grande /> de {q}</p><p className="viva-pergunta">Quanto é? <Ouvir texto={`Quanto é ${a} sobre ${b} de ${q}?`} /></p></>,
      opcoes: alternativas(r, [q / b, r + a, q - r]).map(String), certa: String(r), explica: `${q} ÷ ${b} = ${q / b} em cada parte. ${a} partes: ${a} × ${q / b} = ${r}.` };
  },
};
export function Treino() {
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 3 · 4 jogos relâmpago</p>
        <h2>Treino: quatro jogos, rodadas infinitas</h2>
        <p className="viva-sub">Olhe as barras e as pizzas antes de responder. Toque em 🔊 para ouvir. No modo juntos, aperte <b>Valendo!</b></p>
      </header>
      <div className="viva-jogos">
        <JogoTexto id="equiv" titulo="É igual?" sub="Frações equivalentes." icone="🟰" hab="equiv" gerar={gerar.equiv} />
        <JogoTexto id="complete" titulo="Complete" sub="Multiplique em cima e embaixo." icone="✍️" hab="complete" gerar={gerar.complete} />
        <JogoTexto id="comparar" titulo="Qual é maior?" sub="Compare as frações." icone="⚖️" hab="comparar" gerar={gerar.comparar} />
        <JogoTexto id="quantidade" titulo="Fração de quantidade" sub="2/3 de 12…" icone="🍬" hab="quantidade" gerar={gerar.quantidade} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. A confeitaria */
const PEDIDOS: [number, number][] = [[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [1, 2], [2, 5], [3, 5]];
function novoPedido(i: number) {
  const [a, b] = PEDIDOS[i % PEDIDOS.length];
  const opc = [4, 6, 8, 10].filter((n) => n % b === 0 && n !== b);
  const n = opc.length ? opc[sorteio(0, opc.length - 1)] : b * 2;
  return { a, b, n, k: (n / b) * a };
}
export function Estacao() {
  const v = useViva();
  const [i, setI] = useState(0);
  const [p, setP] = useState(() => novoPedido(0));
  const [k, setK] = useState(0);
  const [servido, setServido] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; txt: string } | null>(null);
  const [placar, setPlacar] = useState({ certos: 0, seq: 0 });
  const [valendo, setValendo] = useState(false);
  const trav = useRef(false);
  const frase = `O cliente quer ${p.a === 1 && p.b === 2 ? "a metade" : fs(p.a, p.b)} do bolo. O bolo foi cortado em ${p.n} fatias iguais. Quantas fatias vão na caixa?`;
  const servir = () => {
    if (trav.current) return;
    setValendo(false);
    if (k === p.k) {
      trav.current = true; setServido(true); falar("Pedido certo!");
      setMsg({ ok: true, txt: `${fs(p.a, p.b)} = ${fs(p.k, p.n)}: ${p.k} de ${p.n} fatias.` });
      setPlacar((x) => ({ certos: x.certos + 1, seq: x.seq + 1 }));
      v.acertou("estacao", 15, `${fs(p.a, p.b)} = ${fs(p.k, p.n)}`);
      setTimeout(() => { const ni = i + 1; setI(ni); setP(novoPedido(ni)); setK(0); setServido(false); setMsg(null); trav.current = false; }, 3800);
    } else {
      setPlacar((x) => ({ ...x, seq: 0 }));
      setMsg({ ok: false, txt: `${fs(k, p.n)} não é igual a ${fs(p.a, p.b)}. Cada 1/${p.b} do bolo tem ${p.n / p.b} fatias.` }); v.errou("estacao");
    }
  };
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 4 · frações na vida</p>
        <h2>Jogo de contexto: a confeitaria</h2>
        <p className="viva-sub">Os clientes pedem frações do bolo, mas o bolo já está cortado em outras partes. Descubra a fração equivalente, escolha as fatias e sirva.</p>
      </header>
      <div className="viva-van">
        <div className="viva-card escuro">
          <span className="viva-ao-vivo">● Confeitaria em 3D · bolo em {p.n} fatias</span>
          <Fracoes3D n={p.n} k={k} destino="caixa" servido={servido} altura={360} />
        </div>
        <div className="viva-card">
          <p className="viva-missao">🎂 {frase} <Ouvir texto={frase} /></p>
          <p className="g4-conta"><Frac a={p.a} b={p.b} grande /> = <Frac a={k} b={p.n} grande /></p>
          <div className="viva-row" style={{ justifyContent: "center" }}>
            <button type="button" className="viva-btn sec" onClick={() => setK((x) => Math.max(0, x - 1))} disabled={servido}>− fatia</button>
            <button type="button" className="viva-btn sec" onClick={() => setK((x) => Math.min(p.n, x + 1))} disabled={servido}>+ fatia</button>
            <button type="button" className="viva-btn" onClick={servir} disabled={servido}>Servir 📦</button>
          </div>
          {msg && <p className={`viva-feed ${msg.ok ? "ok" : "erro"}`}><b>{msg.ok ? "Isso!" : "Ih!"}</b> {msg.txt}</p>}
          <div className="viva-contadores">
            <span><b>{placar.certos}</b><small>pedidos</small></span>
            <span><b>{placar.seq}</b><small>seguidos</small></span>
            {v.modo === "juntos" && !servido && (valendo
              ? <span><Cronometro segundos={30} rodando={valendo} chaveReinicio={i} onFim={() => { setValendo(false); v.errou("estacao", "Acabou o tempo!"); }} /><small>valendo</small></span>
              : <button type="button" className="viva-btn mini" onClick={() => setValendo(true)}>Valendo! (30 s)</button>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 5. No mundo */
const SITUS: Situ[] = [
  { id: "receita", e: "🥣", titulo: "A receita", lido: "A receita pede meia xícara de leite, mas só achei o copo medidor de um quarto de xícara. Quantos copos de um quarto eu uso?",
    texto: <><p className="g4-conta"><Frac a={1} b={2} grande /> = ? × <Frac a={1} b={4} grande /></p><p>Meia xícara usando o copinho de 1/4.</p></>, p: "Quantos copinhos de 1/4 dão meia xícara?", op: ["1", "2", "3", "4"], certa: "2",
    explica: "1/2 = 2/4: dois copinhos de um quarto." },
  { id: "corrida", e: "🏃", titulo: "A corrida", lido: "Na corrida, Ana já fez três quartos da pista e Beto fez dois terços. Quem correu mais?",
    texto: <><div className="g4-texto"><BarraSVG n={4} k={3} larg={240} alt={36} /><BarraSVG n={3} k={2} larg={240} alt={36} /></div><p>Ana: 3/4 · Beto: 2/3</p></>, p: "Quem correu mais?", op: ["Ana", "Beto", "Os dois igual"], certa: "Ana",
    explica: "3/4 = 9/12 e 2/3 = 8/12. Ana correu um pouquinho mais.", dica: "Compare as barras: qual parte pintada é maior?" },
  { id: "bombons", e: "🍫", titulo: "Os bombons", lido: "Uma caixa tem 12 bombons. Um terço é de morango. Quantos bombons de morango há na caixa?",
    texto: <><p className="g4-conta"><Frac a={1} b={3} grande /> de 12</p><p>12 bombons, 1/3 de morango.</p></>, p: "Quantos são de morango?", op: ["3", "4", "6", "9"], certa: "4",
    explica: "12 ÷ 3 = 4. Um terço de 12 é 4." },
  { id: "hora", e: "⏰", titulo: "Meia hora", lido: "Meia hora tem 30 minutos. Quantos quartos de hora cabem em meia hora?",
    texto: <><p className="g4-conta">🕒</p><p>1 hora = 60 minutos · 1/4 de hora = 15 minutos</p></>, p: "Quantos quartos de hora há em meia hora?", op: ["1", "2", "3", "4"], certa: "2",
    explica: "15 + 15 = 30 minutos: 1/2 hora = 2/4 de hora." },
];
export function NoMundo() {
  return <MundoGen titulo="No mundo: receita, corrida, bombons e relógio" sub="Frações equivalentes aparecem na cozinha, no esporte e no relógio. Acertar de primeira vale 3 estrelas." situs={SITUS}
    maoNaMassa="Dobrem uma folha ao meio, depois ao meio de novo e mais uma vez. Pintem a metade da folha e contem: a metade é quantos quartos? E quantos oitavos?" />;
}
