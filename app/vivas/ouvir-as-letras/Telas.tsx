"use client";
import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useViva, Cronometro, type Tela } from "@/components/viva/Shell";
import { JogoTexto, Ouvir, falar, type RodadaTexto } from "@/components/viva/Comuns";
import { embaralhar, sorteio } from "@/lib/viva";
import type { CasoTrem } from "@/components/viva/Trem3D";
import { LETRAS, PALAVRAS, PARECIDAS, falaLetra, letra, rotulo, type Palavra } from "./letras";

const Trem3D = dynamic(() => import("@/components/viva/Trem3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando o trem 3D…</div> });

const DESC: Record<number, string> = { 2: "uma letra, um vagão", 3: "4 jogos para ouvir e ver", 4: "a estação das letras", 5: "placa, mochila e caixa de leite", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" };
const umaDe = <T,>(l: T[]) => l[sorteio(0, l.length - 1)];
const W = (p: string) => PALAVRAS.find((x) => x.p === p)!;

/* ---------------------------------------------------------------- 1. Capa */
export function Capa({ telas }: { telas: Tela[] }) {
  const v = useViva();
  const [leg, setLeg] = useState("");
  const casos = useMemo<CasoTrem[]>(() => [
    { silabas: ["A", "B", "C"], placa: "🔤 abc", legenda: "Cada vagão leva uma letra do alfabeto.", partiu: true },
    { silabas: ["S", "O", "L"], placa: "☀️ sol", legenda: "S de sapo, O de ovo, L de lua: SOL!", partiu: true },
    { silabas: ["U", "V", "A"], placa: "🍇 uva", legenda: "U-V-A: três letras, três vagões.", partiu: true },
    { silabas: ["M"], placa: "🐒 macaco", legenda: "M faz mmm, como em macaco.", partiu: true },
    { silabas: ["P", "A", "T", "O"], placa: "🦆 pato", legenda: "P de pato: o som do começo diz a primeira letra.", partiu: true },
    { silabas: ["H"], placa: "🦛 hipopótamo", legenda: "O H é diferente: sozinho, ele não tem som!", partiu: true },
  ], []);
  return (
    <div className="viva-capa">
      <div className="viva-capa-txt">
        <p className="viva-kick">Português · Alfabetização · Fase 2</p>
        <h1 className="viva-h1"><span className="viva-marca-txt">Ouvir as Letras</span></h1>
        <p className="viva-formula">cada letra 🔤 tem um nome e um som</p>
        <p className="viva-mao">o alfabeto para ouvir, ver e montar palavras</p>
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
      <div className="viva-capa-3d nd-capa">
        <span className="viva-ao-vivo">● Ao vivo em 3D</span>
        <Trem3D silabas={[]} chave="capa" casos={casos} onCaso={(c) => setLeg(c.legenda || "")} altura={380} />
        <div className="nd-capa-leg" style={{ minHeight: 60 }}><b>{leg || " "}</b></div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. Laboratório: o trem das letras */
const MISSOES = ["sol", "pato", "uva", "bola", "mala", "dado"].map(W);
const letrasDe = (x: Palavra) => x.p.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().split("");

function teclado(x: Palavra) {
  const certas = [...new Set(letrasDe(x))];
  const extras = embaralhar(LETRAS.map((l) => l.L).filter((L) => !certas.includes(L) && !"HKWYQX".includes(L))).slice(0, 8 - certas.length);
  return embaralhar([...certas, ...extras]);
}

export function Laboratorio() {
  const v = useViva();
  const primeira = Math.max(0, MISSOES.findIndex((m) => !v.e.missoes[`l-${m.p}`]));
  const [mi, setMi] = useState(primeira);
  const [livre, setLivre] = useState<Palavra | null>(null);
  const [k, setK] = useState(0);
  const [erros, setErros] = useState(0);
  const [partiu, setPartiu] = useState(false);
  const [rod, setRod] = useState(0);
  const [errada, setErrada] = useState<string | null>(null);
  const pal = livre ?? MISSOES[mi];
  const alvo = letrasDe(pal);
  const teclas = useMemo(() => teclado(pal), [pal, rod]); // eslint-disable-line react-hooks/exhaustive-deps
  const feitas = MISSOES.filter((m) => v.e.missoes[`l-${m.p}`]).length;
  const zerar = () => { setK(0); setErros(0); setPartiu(false); setErrada(null); setRod((r) => r + 1); };
  const ir = (i: number) => { setLivre(null); setMi(i); zerar(); };
  const tocar = (L: string) => {
    if (partiu) return;
    if (L === alvo[k]) {
      setErrada(null);
      const nk = k + 1; setK(nk); falar(falaLetra(L));
      if (nk === alvo.length) {
        setPartiu(true);
        setTimeout(() => falar(`${alvo.join(", ")}. ${pal.p}!`), 900);
        const est = erros === 0 ? 3 : erros <= 2 ? 2 : 1;
        if (!livre && !v.e.missoes[`l-${pal.p}`]) { v.missao(`l-${pal.p}`, est); v.acertou("lab", 20, `${pal.p}: ${alvo.length} letras! ${"⭐".repeat(est)}`); }
        else v.acertou("inicial", 5, "Piuí! Palavra montada!");
      }
    } else {
      setErros((e) => e + 1); setErrada(L);
      v.errou("lab", `Essa é a letra ${L}. Procure a letra ${alvo[k]}, ${falaLetra(alvo[k])}.`);
      falar(`Essa é a letra ${L}. Procure ${falaLetra(alvo[k])}.`);
    }
  };
  const surpresa = () => { setLivre(umaDe(PALAVRAS.filter((p) => p.p.length <= 5 && !/[^a-zçãõáéíóúâêô]/i.test(p.p)))); zerar(); };
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 2 · onde a mão aprende</p>
        <h2>Laboratório: o trem das letras</h2>
        <p className="viva-sub">Ouça a palavra e toque nas letras na ordem certa. Cada letra vira um vagão. A palavra clarinha ajuda: procure a letra igual.</p>
      </header>
      <div className="viva-lab">
        <div className="viva-col">
          <div className="viva-card">
            <div className="viva-bolinhas">
              {MISSOES.map((x, i) => <button key={x.p} type="button" className={`${v.e.missoes[`l-${x.p}`] ? "feita" : ""} ${!livre && i === mi ? "atual" : ""}`} onClick={() => ir(i)} aria-label={`Missão ${i + 1}: ${x.p}`}>{v.e.missoes[`l-${x.p}`] ? "★" : x.e}</button>)}
              <button type="button" className={livre ? "atual" : ""} onClick={surpresa} aria-label="Palavra surpresa">❓</button>
            </div>
            <div className="bp-palavra">
              <span className="bp-fig" aria-hidden="true">{pal.e}</span>
              <div>
                <b className="bp-nome ol-modelo">{alvo.map((L, i) => <span key={i} className={i < k ? "ok" : i === k && !partiu ? "agora" : ""}>{L}</span>)}</b>
                <div className="viva-row" style={{ gap: 6 }}>
                  <button type="button" className="viva-ouvir" onClick={() => falar(pal.p)}>🔊 ouvir</button>
                  {!partiu && <button type="button" className="viva-ouvir" onClick={() => falar(falaLetra(alvo[k]))}>💡 qual letra?</button>}
                </div>
              </div>
            </div>
            <div className="ol-teclas" role="group" aria-label="Letras">
              {teclas.map((L) => <button key={L} type="button" className={errada === L ? "errada" : ""} onClick={() => tocar(L)} disabled={partiu} aria-label={`Letra ${L}`}>{L}</button>)}
            </div>
            <div className="viva-row">
              {partiu && <button type="button" className="viva-btn" onClick={() => (livre ? surpresa() : ir((mi + 1) % MISSOES.length))}>Próxima palavra →</button>}
              <span className="viva-prog"><small>{feitas === MISSOES.length ? "Todas as missões! ⭐" : `${feitas} de ${MISSOES.length} missões`}</small><i style={{ width: `${(feitas / MISSOES.length) * 100}%` }} /></span>
            </div>
          </div>
        </div>
        <div className="viva-col">
          <div className="viva-card escuro">
            <span className="viva-ao-vivo">● Trem em 3D · uma letra, um vagão</span>
            <Trem3D silabas={alvo.slice(0, k)} placa={`${pal.e} ${pal.p}`} chave={`${pal.p}-${rod}`} partiu={partiu} altura={380} />
          </div>
          <div className="viva-raiox">
            <div><small>PALAVRA</small><b className="mini">{pal.e} {pal.p}</b></div>
            <div><small>LETRAS</small><b>{k}/{alvo.length}</b></div>
            <div><small>COMEÇA COM</small><b>{alvo[0]}</b></div>
            <div><small>ERROS</small><b>{erros}</b></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. Treino */
const CLARAS = PALAVRAS.filter((p) => !"HKWYQX".includes(p.l));
const gerar = {
  inicial: (): RodadaTexto => {
    const x = umaDe(CLARAS);
    const ops = embaralhar([x.l, ...embaralhar(LETRAS.map((l) => l.L).filter((L) => L !== x.l && !"HKWYQX".includes(L))).slice(0, 3)]);
    return {
      enunciado: <><p className="bp-grande">{x.e}</p><p className="viva-pergunta">{x.p} · começa com qual letra? <Ouvir texto={`${x.p}. Começa com qual letra?`} /></p></>,
      opcoes: ops, certa: x.l, explica: `${x.p} começa com ${falaLetra(x.l)}.`,
    };
  },
  figura: (): RodadaTexto => {
    const x = umaDe(CLARAS);
    const outros = embaralhar(CLARAS.filter((p) => p.l !== x.l)).slice(0, 2);
    const ops = embaralhar([x, ...outros]);
    return {
      enunciado: <><p className="bp-grande ol-letra">{x.l}</p><p className="viva-pergunta">Qual começa com a letra {x.l}? <Ouvir texto={`Qual começa com a letra ${x.l}? ${ops.map((o) => o.p).join("? ")}?`} /></p></>,
      opcoes: ops.map(rotulo), certa: rotulo(x), explica: `${x.p} começa com ${x.l}: ${letra(x.l).som}.`,
    };
  },
  minuscula: (): RodadaTexto => {
    const m = umaDe(Object.keys(PARECIDAS));
    const ops = embaralhar([m, ...PARECIDAS[m]]).map((x) => x.toUpperCase());
    return {
      enunciado: <><p className="bp-grande ol-letra minus">{m}</p><p className="viva-pergunta">Esta letra pequena é qual letra grande? <Ouvir texto="Esta letra pequena é qual letra grande?" /></p></>,
      opcoes: ops, certa: m.toUpperCase(), explica: `${m} é a minúscula de ${m.toUpperCase()}. ${"bdpq".includes(m) ? "Cuidado: b, d, p e q parecem iguais, mas a barriguinha muda de lado!" : ""}`,
    };
  },
  vogal: (): RodadaTexto => {
    const l = umaDe(LETRAS);
    return {
      enunciado: <><p className="bp-grande ol-letra">{l.L}</p><p className="viva-pergunta">{l.L} é vogal ou consoante? <Ouvir texto={`A letra ${l.L} é vogal ou consoante?`} /></p></>,
      opcoes: ["🎵 vogal", "🔤 consoante"], certa: l.vogal ? "🎵 vogal" : "🔤 consoante",
      explica: l.vogal ? `${l.L} é vogal. As vogais são A, E, I, O e U: a boca fica aberta e o som sai sozinho.` : `${l.L} é consoante. As vogais são só A, E, I, O e U.`,
    };
  },
};
export function Treino() {
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 3 · 4 jogos para ouvir e ver</p>
        <h2>Treino: quatro jogos, rodadas infinitas</h2>
        <p className="viva-sub">Toque em 🔊 e escute antes de responder. Um adulto pode ler as opções junto. No modo juntos, aperte <b>Valendo!</b></p>
      </header>
      <div className="viva-jogos">
        <JogoTexto id="inicial" titulo="Começa com qual letra?" sub="O som do começo." icone="🔊" hab="inicial" gerar={gerar.inicial} />
        <JogoTexto id="figura" titulo="Ache a figura" sub="Qual começa com esta letra?" icone="🖼️" hab="figura" gerar={gerar.figura} />
        <JogoTexto id="minuscula" titulo="Grande e pequena" sub="Maiúscula e minúscula." icone="🔠" hab="minuscula" gerar={gerar.minuscula} />
        <JogoTexto id="vogal" titulo="Vogal ou consoante" sub="A, E, I, O, U." icone="🎵" hab="vogal" gerar={gerar.vogal} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. A estação das letras */
function novaRodada(ant?: string) {
  let a = umaDe(CLARAS);
  while (a.l === ant) a = umaDe(CLARAS);
  const outros = embaralhar(CLARAS.filter((p) => p.l !== a.l)).slice(0, 2);
  const pax = embaralhar([a, ...outros]);
  return { L: a.l, a, pax, certo: pax.indexOf(a) };
}
export function Estacao() {
  const v = useViva();
  const [r, setR] = useState(() => novaRodada());
  const [rod, setRod] = useState(0);
  const [embarca, setEmbarca] = useState<number | null>(null);
  const [partiu, setPartiu] = useState(false);
  const [errado, setErrado] = useState<{ i: number; n: number } | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; txt: string } | null>(null);
  const [placar, setPlacar] = useState({ certas: 0, seq: 0 });
  const [valendo, setValendo] = useState(false);
  const travado = useRef(false);
  const pergunta = `Quem começa com ${falaLetra(r.L)}? ${r.pax.map((x) => x.p).join("? ")}?`;
  const tocar = (i: number) => {
    if (travado.current) return;
    setValendo(false);
    const x = r.pax[i];
    if (i === r.certo) {
      travado.current = true; setEmbarca(i); setMsg({ ok: true, txt: `${x.p} começa com ${r.L}!` }); falar(`${x.p}. Começa com ${r.L}!`);
      setPlacar((p) => ({ certas: p.certas + 1, seq: p.seq + 1 })); v.acertou("estacao", 20, placar.seq + 1 >= 3 ? `${placar.seq + 1} seguidas! 🔥` : "Pode embarcar!");
      setTimeout(() => setPartiu(true), 900);
      setTimeout(() => { setR((old) => novaRodada(old.L)); setRod((k) => k + 1); setEmbarca(null); setPartiu(false); setMsg(null); travado.current = false; }, 3200);
    } else {
      setErrado({ i, n: Date.now() }); setPlacar((p) => ({ ...p, seq: 0 })); setMsg({ ok: false, txt: `${x.p} começa com ${x.l}, não com ${r.L}. Escute o começo da palavra.` }); falar(`${x.p}. Começa com ${x.l}.`); v.errou("estacao");
    }
  };
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 4 · as letras num lugar de verdade</p>
        <h2>Jogo de contexto: a estação das letras</h2>
        <p className="viva-sub">A locomotiva leva uma letra. Só embarca quem tem o nome começando com ela! Toque no passageiro certo.</p>
      </header>
      <div className="viva-van">
        <div className="viva-card escuro">
          <span className="viva-ao-vivo">● Estação em 3D · toque no passageiro</span>
          <Trem3D silabas={[r.L]} chave={`e${rod}`} partiu={partiu} passageiros={r.pax.map(rotulo)} onToque={tocar} embarca={embarca} errado={errado} altura={400} />
        </div>
        <div className="viva-card">
          <div className="bp-palavra">
            <span className="bp-fig ol-letra" aria-hidden="true">{r.L}</span>
            <div><small className="viva-kick" style={{ color: "#56607a" }}>a locomotiva leva a letra</small><b className="bp-nome">{r.L} {r.L.toLowerCase()}</b><Ouvir texto={pergunta} /></div>
          </div>
          <div className="viva-opcoes txt peq">
            {r.pax.map((x, i) => <button key={x.p} type="button" onClick={() => tocar(i)}>{rotulo(x)}</button>)}
          </div>
          {msg && <p className={`viva-feed ${msg.ok ? "ok" : "erro"}`}><b>{msg.ok ? "Embarcou!" : "Ih!"}</b> {msg.txt}</p>}
          <div className="viva-contadores">
            <span><b>{placar.certas}</b><small>embarcaram</small></span>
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
const SITUS: Situ[] = [
  { id: "placa", e: "🛑", titulo: "Placa de trânsito", lido: "Na esquina, a placa vermelha diz: PARE.",
    texto: <div className="nd-papel" style={{ background: "#c8322b", color: "#fff", textAlign: "center", transform: "none" }}><b style={{ fontSize: "2.2rem", letterSpacing: ".12em" }}>PARE</b></div>,
    p: "Com que letra começa a palavra da placa?", op: ["P", "B", "R", "A"], certa: "P", explica: "PARE começa com P, de pato. Faça o som: p… pare!" },
  { id: "mochila", e: "🎒", titulo: "Nome na mochila", lido: "Na mochila da escola está escrito o nome da dona: BIA.",
    texto: <div className="nd-papel"><b>MOCHILA DA</b><p style={{ fontSize: "2rem", fontWeight: 900, letterSpacing: ".1em" }}>BIA</p></div>,
    p: "Quantas letras tem o nome BIA?", op: ["3", "2", "4", "5"], certa: "3", explica: "B, I, A: três letras. Duas delas são vogais: I e A." },
  { id: "leite", e: "🥛", titulo: "Caixa de leite", lido: "Na caixa está escrito: LEITE.",
    texto: <div className="nd-papel"><b>CAIXA</b><p style={{ fontSize: "2rem", fontWeight: 900, letterSpacing: ".1em" }}>🥛 LEITE</p></div>,
    p: "Qual letra aparece duas vezes em LEITE?", op: ["E", "L", "T", "I"], certa: "E", explica: "L-E-I-T-E: a letra E aparece duas vezes. Ela é uma vogal!" },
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
        <h2>No mundo: placa, mochila e caixa de leite</h2>
        <p className="viva-sub">As letras estão em todo lugar: nas ruas, nas coisas da escola e no mercado. Olhe, ouça e responda. Acertar de primeira vale 3 estrelas.</p>
      </header>
      <div className="viva-seg" role="group" aria-label="Situações" style={{ marginBottom: 12, flexWrap: "wrap" }}>
        {SITUS.map((x) => <button key={x.id} type="button" aria-pressed={aba === x.id} onClick={() => setAba(x.id)}>{x.e} {x.titulo}{v.e.missoes[`mundo-${x.id}`] ? " ★" : ""}</button>)}
      </div>
      <div className="viva-lab">
        <div className="viva-card">
          <div className="viva-jogo-topo"><span className="viva-jogo-ic">{s.e}</span><div><b>{s.titulo}</b><small>letras de verdade</small></div></div>
          {s.texto}
          <Ouvir texto={s.lido} />
        </div>
        <div className="viva-card">
          <p className="viva-missao">{s.p} <Ouvir texto={s.p} /></p>
          <div className="viva-opcoes txt peq">
            {s.op.map((o) => <button key={o} type="button" className={resp[s.id] === o ? (o === s.certa ? "certa" : "errada") : ""} onClick={() => responder(o)}>{o}</button>)}
          </div>
          {resp[s.id] && <p className={`viva-feed ${resp[s.id] === s.certa ? "ok" : "erro"}`}><b>{resp[s.id] === s.certa ? "Certo!" : "Tente de novo."}</b> {resp[s.id] === s.certa ? s.explica : "Olhe de novo, letra por letra."}</p>}
          <div className="viva-tracejado">
            <small>MÃO NA MASSA</small>
            <p style={{ margin: "4px 0 0", fontSize: ".92rem" }}>Caça às letras: escolham uma letra do dia e procurem pela casa, no mercado ou no caminho da escola. Quem achar mais coisas escritas com ela ganha!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
