"use client";
import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useViva, Cronometro, type Tela } from "@/components/viva/Shell";
import { JogoTexto, Ouvir, falar, type RodadaTexto } from "@/components/viva/Comuns";
import { alternativas, embaralhar, sorteio } from "@/lib/viva";
import { CapaGen, MundoGen, OficinaPassos, Opcoes, type MissaoPassos, type Situ } from "@/components/viva/Generico";
import type { CenaMalha, CasaM } from "@/components/viva/Malha3D";

const Malha3D = dynamic(() => import("@/components/viva/Malha3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando a mesa 3D…</div> });
const Cena3D = dynamic(() => import("@/components/viva/Cena3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 360 }}>carregando a fábrica 3D…</div> });

const DESC: Record<number, string> = { 2: "a conta em pedaços", 3: "4 jogos relâmpago", 4: "a fábrica de caixas", 5: "excursão, figurinhas e mercado", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" };
const fmt = (n: number) => n.toLocaleString("pt-BR");
const ops = (certa: number, dist: number[]) => alternativas(certa, dist).map(fmt);

/** Retângulo a × b: a parte das dezenas em azul e a das unidades em laranja. */
export function retangulo(a: number, b: number, rotulo?: string, so?: "dez" | "uni"): CenaMalha {
  const dz = Math.floor(a / 10) * 10;
  const casas: CasaM[] = [];
  for (let y = 0; y < b; y++) for (let x = 0; x < a; x++) {
    const dez = x < dz;
    if (so === "dez" && !dez) continue;
    if (so === "uni" && dez) continue;
    casas.push({ x, y, c: dez ? "azul" : "laranja" });
  }
  return { w: a, h: b, casas, cortes: dz > 0 && dz < a ? [dz] : [], rotulo, semGrade: a > 30 };
}

/* ---------------------------------------------------------------- 1. Capa */
export function Capa({ telas }: { telas: Tela[] }) {
  const [leg, setLeg] = useState("");
  const casos = useMemo<CenaMalha[]>(() => [
    { ...retangulo(23, 4, "23 × 4"), legenda: "23 × 4: um retângulo de 4 fileiras com 23 quadradinhos." },
    { ...retangulo(23, 4, "20 × 4 + 3 × 4"), legenda: "Corte em 20 e 3: 20 × 4 = 80 e 3 × 4 = 12. Total: 92." },
    { ...retangulo(15, 6, "15 × 6 = 60 + 30"), legenda: "15 × 6 = 10 × 6 + 5 × 6 = 60 + 30 = 90." },
    { ...retangulo(21, 4, "84 ÷ 4 = 21"), legenda: "Dividir também é retângulo: 84 quadradinhos em 4 fileiras dão 21 em cada." },
    { ...retangulo(12, 5, "5 caixas de 12"), legenda: "Proporção: 1 caixa tem 12, 5 caixas têm 5 × 12 = 60." },
  ], []);
  return <CapaGen telas={telas} kick="Matemática · 4º ano · Fase 1" titulo="Contas Grandes" formula="23 × 4 = 20 × 4 + 3 × 4" mao="multiplicar e dividir com números maiores, em pedaços"
    desc={DESC} aoVivo="Ao vivo em 3D · a conta vira retângulo" legenda={leg}
    cena={<Malha3D cena={casos[0]} casos={casos} onCaso={(c) => setLeg(c.legenda || "")} altura={420} />} />;
}

/* ---------------------------------------------------------------- 2. Oficina */
type Conta = { t: "x"; a: number; b: number } | { t: "÷"; n: number; d: number };
const CONTAS: Conta[] = [{ t: "x", a: 23, b: 4 }, { t: "x", a: 15, b: 6 }, { t: "x", a: 34, b: 3 }, { t: "÷", n: 84, d: 4 }, { t: "÷", n: 72, d: 6 }];
function missao(c: Conta, i: number): MissaoPassos {
  if (c.t === "x") {
    const dz = Math.floor(c.a / 10) * 10, u = c.a - dz, p1 = dz * c.b, p2 = u * c.b, tot = p1 + p2;
    return {
      id: `cg-${i}`, hist: `Quanto é ${c.a} × ${c.b}? Vamos cortar o ${c.a} em dezenas e unidades e multiplicar cada pedaço.`,
      dica: `Separe o ${c.a} em ${dz} + ${u}. Multiplicar por ${dz} é multiplicar por ${dz / 10} e acrescentar um zero.`,
      passos: [
        { p: `Como separar o ${c.a}?`, op: embaralhar([`${dz} + ${u}`, `${dz / 10} + ${u}`, `${c.a} + 0`]), certa: `${dz} + ${u}`, diz: `${c.a} = ${dz} + ${u}` },
        { p: `Quanto é ${dz} × ${c.b}? (parte azul)`, op: ops(p1, [p1 / 10, p1 + 10, dz + c.b]), certa: fmt(p1), diz: `${dz} × ${c.b} = ${p1}` },
        { p: `Quanto é ${u} × ${c.b}? (parte laranja)`, op: ops(p2, [p2 + c.b, p2 - c.b, u + c.b]), certa: fmt(p2), diz: `${u} × ${c.b} = ${p2}` },
        { p: `Junte as partes: ${p1} + ${p2} = ?`, op: ops(tot, [tot + 10, tot - 10, p1 + p2 * 10]), certa: fmt(tot), diz: `${c.a} × ${c.b} = ${tot}` },
      ],
      fim: `${c.a} × ${c.b} = ${p1} + ${p2} = ${tot}.`,
    };
  }
  const q = c.n / c.d, p1 = c.d * Math.floor(q / 10) * 10, p2 = c.n - p1, q1 = p1 / c.d, q2 = p2 / c.d;
  return {
    id: `cg-${i}`, hist: `Quanto é ${c.n} ÷ ${c.d}? Vamos separar o ${c.n} em pedaços fáceis de dividir por ${c.d}.`,
    dica: `Procure um pedaço “redondo” que dá para dividir por ${c.d}: ${p1}. O que sobra (${p2}) também se divide.`,
    passos: [
      { p: `Como separar o ${c.n}?`, op: embaralhar([`${p1} + ${p2}`, `${c.n - 1} + 1`, `${p1 + 5} + ${p2 - 5}`]), certa: `${p1} + ${p2}`, diz: `${c.n} = ${p1} + ${p2}` },
      { p: `Quanto é ${p1} ÷ ${c.d}?`, op: ops(q1, [q1 * 10, q1 + 1, q1 - 1]), certa: fmt(q1), diz: `${p1} ÷ ${c.d} = ${q1}` },
      { p: `Quanto é ${p2} ÷ ${c.d}?`, op: ops(q2, [q2 + 1, q2 + 2, Math.max(0, q2 - 1)]), certa: fmt(q2), diz: `${p2} ÷ ${c.d} = ${q2}` },
      { p: `Junte: ${q1} + ${q2} = ?`, op: ops(q, [q + 1, q - 1, q1 * q2]), certa: fmt(q), diz: `${c.n} ÷ ${c.d} = ${q}` },
    ],
    fim: `${c.n} ÷ ${c.d} = ${q1} + ${q2} = ${q}. Confira: ${q} × ${c.d} = ${c.n}.`,
  };
}
const MISSOES = CONTAS.map(missao);
export function Laboratorio() {
  const cena = (mi: number, pi: number, chave: string) => {
    const c = CONTAS[mi];
    const [a, b] = c.t === "x" ? [c.a, c.b] : [c.n / c.d, c.d];
    const rot = c.t === "x" ? `${c.a} × ${c.b}` : `${c.n} ÷ ${c.d}`;
    const so = pi === 1 ? "dez" : pi === 2 ? "uni" : undefined;
    return <Malha3D cena={retangulo(a, b, pi >= 4 ? `${rot} = ${c.t === "x" ? a * b : a}` : rot, so)} chave={chave} altura={380} />;
  };
  return <OficinaPassos titulo="Oficina: a conta em pedaços" sub="Cada conta vira um retângulo de quadradinhos. Corte em dezenas e unidades, calcule cada pedaço e junte. Na divisão, o retângulo já tem as fileiras: descubra quantos ficam em cada uma."
    missoes={MISSOES} cena={cena} aoVivo={(mi) => (CONTAS[mi].t === "x" ? "Mesa em 3D · fileiras × colunas" : "Mesa em 3D · quantos em cada fileira?")}
    raiox={(mi) => { const c = CONTAS[mi]; return c.t === "x" ? [["FILEIRAS", String(c.b)], ["EM CADA", String(c.a)], ["TOTAL", "?"]] : [["TOTAL", String(c.n)], ["FILEIRAS", String(c.d)], ["EM CADA", "?"]]; }} />;
}

/* ---------------------------------------------------------------- 3. Treino */
const gerar = {
  separar: (): RodadaTexto => {
    const a = sorteio(12, 49), b = sorteio(2, 9), dz = Math.floor(a / 10) * 10, u = a % 10, tot = a * b;
    return { enunciado: <><p className="g4-conta">{a} × {b}</p><p className="viva-pergunta">= {dz} × {b} + {u} × {b} = ? <Ouvir texto={`Quanto é ${a} vezes ${b}?`} /></p></>,
      opcoes: ops(tot, [dz * b + u, tot + 10, tot - b]), certa: fmt(tot), explica: `${dz} × ${b} = ${dz * b} e ${u} × ${b} = ${u * b}. Juntando: ${tot}.` };
  },
  dezenas: (): RodadaTexto => {
    const a = sorteio(2, 9) * 10, b = sorteio(2, 9), tot = a * b;
    return { enunciado: <><p className="g4-conta">{a} × {b}</p><p className="viva-pergunta">Quanto dá? <Ouvir texto={`Quanto é ${a} vezes ${b}?`} /></p></>,
      opcoes: ops(tot, [tot / 10, tot * 10, tot + 10]), certa: fmt(tot), explica: `${a / 10} × ${b} = ${(a / 10) * b}. Como é ${a}, acrescente um zero: ${tot}.` };
  },
  dividir: (): RodadaTexto => {
    const d = sorteio(2, 6), q = sorteio(11, 24), n = d * q;
    return { enunciado: <><p className="g4-conta">{n} ÷ {d}</p><p className="viva-pergunta">Quanto dá? <Ouvir texto={`Quanto é ${n} dividido por ${d}?`} /></p></>,
      opcoes: ops(q, [q + 1, q - 1, q + 10]), certa: fmt(q), explica: `Confira multiplicando: ${q} × ${d} = ${n}.` };
  },
  proporcao: (): RodadaTexto => {
    const itens = [["caixa", "lápis", 12], ["pacote", "biscoitos", 15], ["cartela", "ovos", 12], ["saquinho", "balas", 25], ["caixa", "suco", 6]] as const;
    const [rec, coisa, k] = itens[sorteio(0, itens.length - 1)];
    const n = sorteio(3, 9), tot = n * k;
    return { enunciado: <><p className="viva-pergunta">1 {rec} tem {k} {coisa}. Quantos {coisa} há em {n} {rec}s? <Ouvir texto={`Um ${rec} tem ${k} ${coisa}. Quantos ${coisa} há em ${n} ${rec}s?`} /></p></>,
      opcoes: ops(tot, [n + k, tot + k, tot - k]), certa: fmt(tot), explica: `Cada ${rec} tem ${k}: ${n} × ${k} = ${tot}.` };
  },
};
export function Treino() {
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 3 · 4 jogos relâmpago</p>
        <h2>Treino: quatro jogos, rodadas infinitas</h2>
        <p className="viva-sub">Use papel se quiser: o importante é separar em pedaços. Toque em 🔊 para ouvir. No modo juntos, aperte <b>Valendo!</b></p>
      </header>
      <div className="viva-jogos">
        <JogoTexto id="separar" titulo="Separe e multiplique" sub="Dezenas e unidades." icone="✂️" hab="separar" gerar={gerar.separar} />
        <JogoTexto id="dezenas" titulo="Vezes dezenas" sub="20, 30, 40…" icone="🔟" hab="dezenas" gerar={gerar.dezenas} />
        <JogoTexto id="dividir" titulo="Divida" sub="Confira multiplicando." icone="➗" hab="dividir" gerar={gerar.dividir} />
        <JogoTexto id="proporcao" titulo="Uma caixa tem…" sub="Proporção." icone="📦" hab="proporcao" gerar={gerar.proporcao} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. A fábrica de caixas */
const PRODUTOS = [{ item: "ovo" as const, nome: "ovos", k: [6, 10, 12] }, { item: "biscoito" as const, nome: "biscoitos", k: [5, 8, 10] }];
function novoPedido() {
  const p = PRODUTOS[sorteio(0, 1)];
  const k = p.k[sorteio(0, p.k.length - 1)];
  const n = sorteio(3, 6) * k + sorteio(0, k - 1);
  return { ...p, k, n, q: Math.floor(n / k), r: n % k };
}
export function Estacao() {
  const v = useViva();
  const [p, setP] = useState(novoPedido);
  const [resp, setResp] = useState<string | null>(null);
  const [mostra, setMostra] = useState(false);
  const [placar, setPlacar] = useState({ certos: 0, seq: 0 });
  const [valendo, setValendo] = useState(false);
  const [rod, setRod] = useState(0);
  const trav = useRef(false);
  const certa = `${p.q} caixas, sobram ${p.r}`;
  const opcoes = useMemo(() => embaralhar(Array.from(new Set([certa, `${p.q + 1} caixas, sobram 0`, `${p.q - 1} caixas, sobram ${p.r + p.k}`, `${p.q} caixas, sobram ${(p.r + 2) % p.k}`]))), [p]); // eslint-disable-line react-hooks/exhaustive-deps
  const frase = `Chegaram ${p.n} ${p.nome}. Cada caixa leva ${p.k}. Quantas caixas ficam cheias e quantos sobram?`;
  const escolher = (o: string) => {
    if (trav.current) return;
    setValendo(false); setResp(o);
    if (o === certa) {
      trav.current = true; setMostra(true); falar("Isso!");
      setPlacar((x) => ({ certos: x.certos + 1, seq: x.seq + 1 }));
      v.acertou("estacao", 15, `${p.n} ÷ ${p.k} = ${p.q} e sobram ${p.r}`);
      setTimeout(() => { setP(novoPedido()); setResp(null); setMostra(false); setRod((x) => x + 1); trav.current = false; }, 4200);
    } else { setPlacar((x) => ({ ...x, seq: 0 })); v.errou("estacao", `Quantas vezes o ${p.k} cabe no ${p.n}? Faça ${p.k} × ${p.q}.`); }
  };
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 4 · dividir na vida</p>
        <h2>Jogo de contexto: a fábrica de caixas</h2>
        <p className="viva-sub">Os pedidos chegam e precisam ser encaixotados. Descubra quantas caixas ficam cheias e quanto sobra. Quando acertar, a esteira em 3D mostra tudo encaixotado.</p>
      </header>
      <div className="viva-van">
        <div className="viva-card escuro">
          <span className="viva-ao-vivo">● Fábrica em 3D · caixas de {p.k}</span>
          <Cena3D key={rod} n={p.n} k={p.k} modo="agrupar" item={p.item} oculto={!mostra} altura={360} />
        </div>
        <div className="viva-card">
          <p className="viva-missao">🏭 {frase} <Ouvir texto={frase} /></p>
          <p className="g4-conta">{p.n} ÷ {p.k}</p>
          <Opcoes op={opcoes} resp={resp} certa={certa} onEscolha={escolher} />
          {resp === certa && <p className="viva-feed ok"><b>Isso!</b> {p.q} × {p.k} = {p.q * p.k}, e {p.n} − {p.q * p.k} = {p.r} sobram.</p>}
          <div className="viva-contadores">
            <span><b>{placar.certos}</b><small>pedidos</small></span>
            <span><b>{placar.seq}</b><small>seguidos</small></span>
            {v.modo === "juntos" && !mostra && (valendo
              ? <span><Cronometro segundos={30} rodando={valendo} chaveReinicio={rod} onFim={() => { setValendo(false); v.errou("estacao", "Acabou o tempo!"); }} /><small>valendo</small></span>
              : <button type="button" className="viva-btn mini" onClick={() => setValendo(true)}>Valendo! (30 s)</button>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 5. No mundo */
const SITUS: Situ[] = [
  { id: "excursao", e: "🚌", titulo: "A excursão", lido: "A escola alugou 4 ônibus para a excursão. Em cada ônibus vão 38 alunos. Quantos alunos vão ao passeio?",
    texto: <><p className="g4-conta">🚌 🚌 🚌 🚌</p><p>4 ônibus com 38 alunos em cada.</p></>, p: "Quantos alunos vão ao passeio?", op: ["152", "142", "122", "42"], certa: "152",
    explica: "38 × 4 = 30 × 4 + 8 × 4 = 120 + 32 = 152.", dica: "Separe o 38 em 30 + 8 e multiplique cada parte por 4." },
  { id: "figurinhas", e: "🃏", titulo: "As figurinhas", lido: "Lia tem 96 figurinhas repetidas e quer dividir igualmente entre 8 amigos. Quantas cada amigo ganha?",
    texto: <><p className="g4-conta">96 ÷ 8</p><p>96 figurinhas para 8 amigos, em partes iguais.</p></>, p: "Quantas figurinhas cada amigo ganha?", op: ["12", "11", "14", "88"], certa: "12",
    explica: "96 = 80 + 16. 80 ÷ 8 = 10 e 16 ÷ 8 = 2. Cada um ganha 12.", dica: "Separe 96 em 80 + 16 e divida cada parte por 8." },
  { id: "cadernos", e: "📓", titulo: "O material escolar", lido: "Um caderno custa 15 reais. Mamãe precisa comprar 7 cadernos. Quanto vai gastar?",
    texto: <><p className="g4-conta">📓 × 7</p><p>Cada caderno custa R$ 15.</p></>, p: "Quanto ela vai gastar?", op: ["R$ 105", "R$ 75", "R$ 115", "R$ 22"], certa: "R$ 105",
    explica: "15 × 7 = 10 × 7 + 5 × 7 = 70 + 35 = 105 reais." },
  { id: "mesas", e: "🎉", titulo: "A festa", lido: "Na festa vão 58 convidados. Cada mesa tem 6 lugares. Quantas mesas são necessárias para ninguém ficar em pé?",
    texto: <><p className="g4-conta">58 ÷ 6</p><p>Cada mesa tem 6 lugares.</p></>, p: "Quantas mesas são necessárias?", op: ["10", "9", "8", "6"], certa: "10",
    explica: "58 ÷ 6 = 9 mesas cheias e sobram 4 pessoas. Elas precisam de mais uma mesa: 10.", dica: "9 mesas levam 54 pessoas. E as que sobraram?" },
];
export function NoMundo() {
  return <MundoGen titulo="No mundo: excursão, figurinhas, compras e festa" sub="Multiplicar e dividir aparecem o tempo todo. Leia, pense e responda. Acertar de primeira vale 3 estrelas." situs={SITUS}
    maoNaMassa="Peguem um folheto de mercado: escolham um produto e calculem quanto custam 6 iguais. Depois, dividam um pacote de biscoitos igualmente entre a família e vejam se sobra algum." />;
}
