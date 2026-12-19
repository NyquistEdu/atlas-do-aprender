"use client";
import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useViva, Cronometro, type Tela } from "@/components/viva/Shell";
import { JogoTexto, Ouvir, falar, type RodadaTexto } from "@/components/viva/Comuns";
import { embaralhar, sorteio } from "@/lib/viva";
import { CapaGen, MundoGen, Opcoes, type Situ } from "@/components/viva/Generico";
import type { CenaMalha, CasaM } from "@/components/viva/Malha3D";

const Malha3D = dynamic(() => import("@/components/viva/Malha3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando a mesa 3D…</div> });

const DESC: Record<number, string> = { 2: "a grade de 100", 3: "4 jogos relâmpago", 4: "o caixa do mercadinho", 5: "encarte, quilo e metro", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" };
/** centavos -> "R$ 3,05" */
export const rs = (c: number) => `R$ ${Math.floor(c / 100)},${String(c % 100).padStart(2, "0")}`;
/** centésimos -> "0,35" */
export const dec = (c: number, casas = 2) => (c / 100).toFixed(casas).replace(".", ",");
const decCurto = (c: number) => (c % 10 === 0 ? dec(c, 1) : dec(c));

/** Grade 10 × 10 com c centésimos pintados, coluna por coluna (cada coluna = 1 décimo). */
export function grade(c: number, rotulo?: string): CenaMalha {
  const casas: CasaM[] = [];
  for (let i = 0; i < c; i++) casas.push({ x: Math.floor(i / 10), y: 9 - (i % 10), c: Math.floor(i / 10) % 2 ? "verde" : "azul" });
  return { w: 10, h: 10, casas, rotulo };
}

/* ---------------------------------------------------------------- 1. Capa */
export function Capa({ telas }: { telas: Tela[] }) {
  const [leg, setLeg] = useState("");
  const casos = useMemo<CenaMalha[]>(() => [
    { ...grade(100, "1 inteiro = 100"), legenda: "A grade inteira é 1 inteiro: 100 quadradinhos, como 1 real tem 100 centavos." },
    { ...grade(10, "0,1"), legenda: "Uma coluna: 1 décimo, 0,1. Como 10 centavos." },
    { ...grade(35, "0,35"), legenda: "3 colunas e 5 quadradinhos: 0,35. Como R$ 0,35." },
    { ...grade(50, "0,5 = 0,50"), legenda: "5 décimos são 50 centésimos: 0,5 = 0,50." },
    { ...grade(5, "0,05"), legenda: "Só 5 quadradinhos: 0,05. Cuidado: é bem diferente de 0,5!" },
  ], []);
  return <CapaGen telas={telas} kick="Matemática · 4º ano · Fase 3" titulo="Centavos e Vírgulas" formula="R$ 1,00 = 100 centavos" mao="décimos, centésimos, preços e troco"
    desc={DESC} aoVivo="Ao vivo em 3D · a grade de 100" legenda={leg}
    cena={<Malha3D cena={casos[0]} casos={casos} onCaso={(c) => setLeg(c.legenda || "")} altura={420} />} />;
}

/* ---------------------------------------------------------------- 2. Oficina: a grade de 100 */
type MissaoG = { id: string; alvo: number; hist: string; p: string; op: string[]; certa: string; diz: string };
const MISSOES: MissaoG[] = [
  { id: "cv-1", alvo: 30, hist: "Pinte 0,3 da grade: três décimos.", p: "Quantos centésimos você pintou?", op: ["3", "30", "300"], certa: "30", diz: "0,3 = 30 centésimos = 0,30." },
  { id: "cv-2", alvo: 25, hist: "Pinte 0,25 da grade: vinte e cinco centésimos.", p: "Em dinheiro, 0,25 de 1 real é…", op: ["R$ 0,25", "R$ 2,50", "R$ 25,00"], certa: "R$ 0,25", diz: "0,25 do real = 25 centavos." },
  { id: "cv-3", alvo: 8, hist: "Pinte 0,08 da grade: oito centésimos.", p: "0,08 é maior ou menor que 0,8?", op: ["Menor", "Maior", "Igual"], certa: "Menor", diz: "0,08 são 8 quadradinhos; 0,8 são 80." },
  { id: "cv-4", alvo: 50, hist: "Pinte metade da grade.", p: "Que número com vírgula mostra a metade?", op: ["0,5", "0,05", "5,0"], certa: "0,5", diz: "Metade = 0,5 = 0,50 = 50 centavos." },
  { id: "cv-5", alvo: 75, hist: "Pinte 0,75 da grade.", p: "Quanto falta para completar 1 inteiro?", op: ["0,25", "0,35", "0,75"], certa: "0,25", diz: "0,75 + 0,25 = 1." },
];
export function Laboratorio() {
  const v = useViva();
  const primeira = Math.max(0, MISSOES.findIndex((m) => !v.e.missoes[m.id]));
  const [mi, setMi] = useState(primeira);
  const [c, setC] = useState(0);
  const [resp, setResp] = useState<string | null>(null);
  const [erros, setErros] = useState(0);
  const m = MISSOES[mi];
  const chegou = c === m.alvo;
  const feito = resp === m.certa;
  const feitas = MISSOES.filter((x) => v.e.missoes[x.id]).length;
  const ir = (i: number) => { setMi(i); setC(0); setResp(null); setErros(0); };
  const mudar = (d: number) => { if (feito) return; setResp(null); setC((x) => Math.max(0, Math.min(100, x + d))); };
  const responder = (o: string) => {
    if (!chegou || feito) return;
    setResp(o);
    if (o === m.certa) {
      const est = erros === 0 ? 3 : erros === 1 ? 2 : 1; falar(m.diz);
      if (!v.e.missoes[m.id]) { v.missao(m.id, est); v.acertou("lab", 20, `${m.diz} ${"⭐".repeat(est)}`); } else v.acertou("lab", 5, m.diz);
    } else { setErros((e) => e + 1); v.errou("lab", "Olhe a grade e conte as colunas e os quadradinhos."); }
  };
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 2 · onde a mão aprende</p>
        <h2>Oficina: a grade de 100</h2>
        <p className="viva-sub">A grade é 1 inteiro (ou 1 real). Cada coluna é 1 décimo (10 centavos) e cada quadradinho é 1 centésimo (1 centavo). Use os botões para pintar exatamente o número pedido.</p>
      </header>
      <div className="viva-lab">
        <div className="viva-col">
          <div className="viva-card">
            <div className="viva-bolinhas">
              {MISSOES.map((x, i) => <button key={x.id} type="button" className={`${v.e.missoes[x.id] ? "feita" : ""} ${i === mi ? "atual" : ""}`} onClick={() => ir(i)} aria-label={`Missão ${i + 1}`}>{v.e.missoes[x.id] ? "★" : i + 1}</button>)}
            </div>
            <p className="viva-missao">{m.hist} <Ouvir texto={m.hist} /></p>
            <p className="g4-conta">{dec(c)}</p>
            <div className="viva-row" style={{ justifyContent: "center", flexWrap: "wrap" }}>
              <button type="button" className="viva-btn sec" onClick={() => mudar(10)}>+ 0,1 (coluna)</button>
              <button type="button" className="viva-btn sec" onClick={() => mudar(1)}>+ 0,01</button>
              <button type="button" className="viva-btn sec" onClick={() => mudar(-1)}>− 0,01</button>
              <button type="button" className="viva-btn sec" onClick={() => mudar(-10)}>− 0,1</button>
            </div>
            {c > m.alvo && <p className="viva-feed erro"><b>Passou!</b> Tire alguns quadradinhos.</p>}
            {chegou && (
              <>
                <p className="viva-feed ok"><b>Isso!</b> A grade mostra {decCurto(m.alvo)}.</p>
                <p className="viva-pergunta" style={{ margin: "4px 0" }}>{m.p} <Ouvir texto={m.p} /></p>
                <Opcoes op={m.op} resp={resp} certa={m.certa} onEscolha={responder} />
                {feito && <p className="viva-feed ok"><b>Certo!</b> {m.diz}</p>}
              </>
            )}
            <div className="viva-row">
              {feito && <button type="button" className="viva-btn" onClick={() => ir((mi + 1) % MISSOES.length)}>Próxima missão →</button>}
              <span className="viva-prog"><small>{feitas === MISSOES.length ? "Todas as missões! ⭐" : `${feitas} de ${MISSOES.length} missões`}</small><i style={{ width: `${(feitas / MISSOES.length) * 100}%` }} /></span>
            </div>
          </div>
        </div>
        <div className="viva-col">
          <div className="viva-card escuro">
            <span className="viva-ao-vivo">● Grade em 3D · cada coluna é 0,1</span>
            <Malha3D cena={grade(c, dec(c))} chave={`${mi}-${c}`} altura={380} />
          </div>
          <div className="viva-raiox">
            <div><small>DÉCIMOS</small><b>{Math.floor(c / 10)}</b></div>
            <div><small>CENTÉSIMOS</small><b>{c % 10}</b></div>
            <div><small>CENTAVOS</small><b>{c}</b></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. Treino */
const MOEDAS = [100, 50, 25, 10, 5];
const nomeMoeda = (m: number) => (m === 100 ? "1 real" : `${m} centavos`);
const opsRs = (certa: number, dist: number[]) => embaralhar(Array.from(new Set([certa, ...dist.filter((d) => d > 0 && d !== certa)])).slice(0, 4)).map(rs);
const gerar = {
  contar: (): RodadaTexto => {
    const notas = sorteio(0, 2), ms = Array.from({ length: sorteio(2, 4) }, () => MOEDAS[sorteio(0, 4)]);
    const tot = notas * 200 + ms.reduce((a, b) => a + b, 0);
    const txt = [...Array(notas).fill("nota de R$ 2"), ...ms.map(nomeMoeda)].join(" + ");
    return { enunciado: <><p className="viva-pergunta" style={{ fontSize: "1.1rem" }}>{txt}</p><p className="viva-pergunta">Quanto dinheiro? <Ouvir texto={`${txt}. Quanto dinheiro?`} /></p></>,
      opcoes: opsRs(tot, [tot + 10, tot - 5, tot + 100, tot * 10]), certa: rs(tot), explica: `Some as notas e depois as moedas: ${rs(tot)}.` };
  },
  comparar: (): RodadaTexto => {
    const pares: [number, number][] = [[80, 45], [30, 30], [5, 50], [70, 7], [99, 100], [25, 52], [60, 6], [40, 40], [9, 10], [75, 57]];
    const [a, b] = pares[sorteio(0, pares.length - 1)];
    const sinal = a > b ? ">" : a < b ? "<" : "=";
    const da = Math.random() < 0.5 ? decCurto(a) : dec(a), db = Math.random() < 0.5 ? decCurto(b) : dec(b);
    return { enunciado: <><p className="g4-conta">{da} __ {db}</p><p className="viva-pergunta">Que sinal vai no meio? <Ouvir texto={`Compare ${da} e ${db}`} /></p></>,
      opcoes: [">", "<", "="], certa: sinal, explica: `Iguale as casas: ${dec(a)} e ${dec(b)}. Em centavos: ${a} e ${b}.` };
  },
  somar: (): RodadaTexto => {
    const a = sorteio(1, 12) * 100 + sorteio(0, 19) * 5, b = sorteio(1, 9) * 100 + sorteio(0, 19) * 5, tot = a + b;
    return { enunciado: <><p className="g4-conta">{rs(a)} + {rs(b)}</p><p className="viva-pergunta">Quanto dá junto? <Ouvir texto="Quanto dá a soma dos preços?" /></p></>,
      opcoes: opsRs(tot, [tot + 100, tot - 10, tot + 10]), certa: rs(tot), explica: `Some os reais e os centavos; 100 centavos viram 1 real: ${rs(tot)}.` };
  },
  troco: (): RodadaTexto => {
    const pago = [500, 1000, 2000][sorteio(0, 2)], preco = sorteio(1, pago / 100 - 1) * 100 + sorteio(1, 19) * 5, t = pago - preco;
    return { enunciado: <><p className="viva-pergunta">Comprei por <b>{rs(preco)}</b> e paguei com <b>{rs(pago)}</b>. Qual é o troco? <Ouvir texto={`Comprei por ${rs(preco)} e paguei com ${rs(pago)}. Qual é o troco?`} /></p></>,
      opcoes: opsRs(t, [t + 100, t - 10, t + 10]), certa: rs(t), explica: `Conte do preço até o valor pago: ${rs(pago)} − ${rs(preco)} = ${rs(t)}.` };
  },
};
export function Treino() {
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 3 · 4 jogos relâmpago</p>
        <h2>Treino: quatro jogos, rodadas infinitas</h2>
        <p className="viva-sub">Pense em reais e centavos. Toque em 🔊 para ouvir. No modo juntos, aperte <b>Valendo!</b></p>
      </header>
      <div className="viva-jogos">
        <JogoTexto id="contar" titulo="Quanto dinheiro?" sub="Notas e moedas." icone="🪙" hab="contar" gerar={gerar.contar} />
        <JogoTexto id="comparar" titulo="Maior ou menor?" sub="Iguale as casas." icone="⚖️" hab="comparar" gerar={gerar.comparar} />
        <JogoTexto id="somar" titulo="Some os preços" sub="Vírgula embaixo de vírgula." icone="🧾" hab="somar" gerar={gerar.somar} />
        <JogoTexto id="troco" titulo="Qual é o troco?" sub="Conte para cima." icone="💵" hab="troco" gerar={gerar.troco} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. O caixa do mercadinho */
const DINHEIRO: { v: number; nome: string; cor: string; nota?: boolean }[] = [
  { v: 500, nome: "R$ 5", cor: "roxo", nota: true }, { v: 200, nome: "R$ 2", cor: "azul", nota: true }, { v: 100, nome: "R$ 1", cor: "amarelo" },
  { v: 50, nome: "50¢", cor: "cinza" }, { v: 25, nome: "25¢", cor: "laranja" }, { v: 10, nome: "10¢", cor: "rosa" }, { v: 5, nome: "5¢", cor: "vermelho" },
];
const PROD = ["🍞 pão de forma", "🥛 leite", "🍫 chocolate", "🧃 suco", "🍌 banana", "🧀 queijo", "🍪 biscoito", "🥚 ovos"];
function novaCompra() {
  const pago = [500, 1000][sorteio(0, 1)];
  const preco = sorteio(1, pago / 100 - 1) * 100 + sorteio(1, 19) * 5;
  return { prod: PROD[sorteio(0, PROD.length - 1)], preco, pago, troco: pago - preco };
}
export function Estacao() {
  const v = useViva();
  const [cmp, setCmp] = useState(novaCompra);
  const [dado, setDado] = useState<number[]>([]);
  const [msg, setMsg] = useState<{ ok: boolean; txt: string } | null>(null);
  const [placar, setPlacar] = useState({ certos: 0, seq: 0 });
  const [valendo, setValendo] = useState(false);
  const [rod, setRod] = useState(0);
  const trav = useRef(false);
  const soma = dado.reduce((a, b) => a + b, 0);
  const frase = `O cliente levou ${cmp.prod} por ${rs(cmp.preco)} e pagou com ${rs(cmp.pago)}. Monte o troco com as moedas e notas.`;
  const cena: CenaMalha = useMemo(() => {
    const casas: CasaM[] = []; let i = 0;
    dado.forEach((d) => { const cor = DINHEIRO.find((x) => x.v === d)!.cor; for (let k = 0; k < d / 5; k++, i++) casas.push({ x: i % 20, y: Math.floor(i / 20), c: cor }); });
    return { w: 20, h: Math.max(5, Math.ceil(cmp.troco / 100)), casas, rotulo: "cada fileira = R$ 1,00" };
  }, [dado, cmp]);
  const conferir = () => {
    if (trav.current) return;
    setValendo(false);
    if (soma === cmp.troco) {
      trav.current = true; falar("Troco certo!");
      setMsg({ ok: true, txt: `${rs(cmp.pago)} − ${rs(cmp.preco)} = ${rs(cmp.troco)}. Troco certinho!` });
      setPlacar((x) => ({ certos: x.certos + 1, seq: x.seq + 1 }));
      v.acertou("estacao", 15, `Troco de ${rs(cmp.troco)}`);
      setTimeout(() => { setCmp(novaCompra()); setDado([]); setMsg(null); setRod((x) => x + 1); trav.current = false; }, 3500);
    } else {
      setPlacar((x) => ({ ...x, seq: 0 }));
      setMsg({ ok: false, txt: soma > cmp.troco ? `Você deu ${rs(soma)}: passou ${rs(soma - cmp.troco)}.` : `Você deu ${rs(soma)}: faltam ${rs(cmp.troco - soma)}.` }); v.errou("estacao");
    }
  };
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 4 · dinheiro na vida</p>
        <h2>Jogo de contexto: o caixa do mercadinho</h2>
        <p className="viva-sub">Você é o caixa! Calcule o troco e monte com notas e moedas. Na mesa 3D, cada quadradinho vale 5 centavos e cada fileira vale 1 real.</p>
      </header>
      <div className="viva-van">
        <div className="viva-card escuro">
          <span className="viva-ao-vivo">● Troco em 3D · {rs(soma)}</span>
          <Malha3D cena={cena} chave={`${rod}-${dado.length}`} altura={360} />
        </div>
        <div className="viva-card">
          <p className="viva-missao">🛒 {frase} <Ouvir texto={frase} /></p>
          <p className="g4-conta">{rs(cmp.pago)} − {rs(cmp.preco)}</p>
          <div className="g4-moedas">
            {DINHEIRO.map((d) => <button key={d.v} type="button" className={d.nota ? "nota" : ""} onClick={() => !trav.current && setDado((x) => [...x, d.v])}>{d.nome}</button>)}
          </div>
          <p style={{ textAlign: "center", margin: "4px 0" }}>Troco dado: <b>{rs(soma)}</b></p>
          <div className="viva-row" style={{ justifyContent: "center" }}>
            <button type="button" className="viva-btn sec" onClick={() => setDado((x) => x.slice(0, -1))}>↶ tirar a última</button>
            <button type="button" className="viva-btn" onClick={conferir}>Entregar o troco</button>
          </div>
          {msg && <p className={`viva-feed ${msg.ok ? "ok" : "erro"}`}><b>{msg.ok ? "Isso!" : "Ih!"}</b> {msg.txt}</p>}
          <div className="viva-contadores">
            <span><b>{placar.certos}</b><small>clientes</small></span>
            <span><b>{placar.seq}</b><small>seguidos</small></span>
            {v.modo === "juntos" && (valendo
              ? <span><Cronometro segundos={40} rodando={valendo} chaveReinicio={rod} onFim={() => { setValendo(false); v.errou("estacao", "Acabou o tempo!"); }} /><small>valendo</small></span>
              : <button type="button" className="viva-btn mini" onClick={() => setValendo(true)}>Valendo! (40 s)</button>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 5. No mundo */
const SITUS: Situ[] = [
  { id: "encarte", e: "📰", titulo: "O encarte", lido: "No encarte, o suco A custa 4 reais e 9 centavos, o suco B custa 4 reais e 90 centavos e o suco C custa 4 reais e 50 centavos. Qual é o mais barato?",
    texto: <><p className="g4-conta">A: R$ 4,09 · B: R$ 4,90 · C: R$ 4,50</p></>, p: "Qual suco é o mais barato?", op: ["Suco A", "Suco B", "Suco C"], certa: "Suco A",
    explica: "4,09 tem só 9 centavos; 4,50 tem 50 e 4,90 tem 90. O A é o mais barato.", dica: "Os reais são iguais: compare os centavos." },
  { id: "quilo", e: "⚖️", titulo: "O preço por quilo", lido: "Um quilo de maçã custa 7 reais e 50 centavos. Quanto custa meio quilo?",
    texto: <><p className="g4-conta">1 kg = R$ 7,50</p><p>Meio quilo é a metade.</p></>, p: "Quanto custa meio quilo?", op: ["R$ 3,75", "R$ 3,50", "R$ 3,25", "R$ 15,00"], certa: "R$ 3,75",
    explica: "A metade de 7 reais é 3,50 e a metade de 50 centavos é 25: R$ 3,75." },
  { id: "metro", e: "📏", titulo: "A fita métrica", lido: "Pedro mediu a altura e a fita marcou 1,35 metro. Quantos centímetros ele tem?",
    texto: <><p className="g4-conta">1,35 m</p><p>1 metro = 100 centímetros</p></>, p: "Quantos centímetros Pedro tem?", op: ["135 cm", "1 350 cm", "13,5 cm", "35 cm"], certa: "135 cm",
    explica: "1 metro = 100 cm e 0,35 m = 35 cm: 135 cm." },
  { id: "cofrinho", e: "🐷", titulo: "O cofrinho", lido: "No cofrinho há 250 centavos. Quanto é isso em reais?",
    texto: <><p className="g4-conta">250 centavos</p></>, p: "Quanto é em reais?", op: ["R$ 2,50", "R$ 25,00", "R$ 0,25", "R$ 250,00"], certa: "R$ 2,50",
    explica: "100 centavos = 1 real. 250 centavos = 2 reais e 50 centavos." },
];
export function NoMundo() {
  return <MundoGen titulo="No mundo: encarte, quilo, metro e cofrinho" sub="Os números com vírgula estão nos preços e nas medidas. Leia e responda. Acertar de primeira vale 3 estrelas." situs={SITUS}
    maoNaMassa="Com um encarte de mercado, escolham 3 produtos e somem os preços. Se pagassem com uma nota de R$ 20, qual seria o troco? Depois, meçam a altura de cada pessoa da casa em metros." />;
}
