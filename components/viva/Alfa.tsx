"use client";
/** Peças dos Laboratórios da alfabetização: a estação de tocar nos objetos certos na vitrine 3D. */
import { useMemo, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Shell, { useViva, Cronometro, type Tela } from "@/components/viva/Shell";
import { Desafio, JogoTexto, Ouvir, Resumo, falar, type ItemResumo, type Pegadinha, type Questao, type RodadaTexto } from "@/components/viva/Comuns";
import { CapaGen, MundoGen, OficinaPassos, type MissaoPassos, type Situ } from "@/components/viva/Generico";
import type { CasoVitrine, ChaoVitrine, ItemVitrine } from "@/components/viva/Vitrine3D";

export const Mesa3D = dynamic(() => import("@/components/viva/Mesa3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando a cena 3D…</div> });
export const Vitrine3D = dynamic(() => import("@/components/viva/Vitrine3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando a cena 3D…</div> });

export type RodadaToque = { pedido: string; itens: ItemVitrine[]; certos: number[]; explica: string };

export function EstacaoToque({ titulo, sub, icone, gerar, chao = "mesa", aoVivo }: {
  titulo: string; sub: string; icone: string; gerar: (i: number) => RodadaToque; chao?: ChaoVitrine; aoVivo: string;
}) {
  const v = useViva();
  const [i, setI] = useState(0);
  const [r, setR] = useState(() => gerar(0));
  const [feitos, setFeitos] = useState<number[]>([]);
  const [errado, setErrado] = useState<{ i: number; n: number } | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; txt: string } | null>(null);
  const [placar, setPlacar] = useState({ certos: 0, seq: 0 });
  const [valendo, setValendo] = useState(false);
  const trav = useRef(false);
  const completo = feitos.length === r.certos.length;
  const tocar = (k: number) => {
    if (trav.current || feitos.includes(k)) return;
    if (r.certos.includes(k)) {
      const nf = [...feitos, k]; setFeitos(nf); falar(r.itens[k].rot || "Isso!");
      if (nf.length === r.certos.length) {
        trav.current = true; setValendo(false);
        setMsg({ ok: true, txt: r.explica }); setTimeout(() => falar(r.explica), 700);
        setPlacar((x) => ({ certos: x.certos + 1, seq: x.seq + 1 }));
        v.acertou("estacao", 15, r.explica);
        setTimeout(() => { const ni = i + 1; setI(ni); setR(gerar(ni)); setFeitos([]); setMsg(null); setErrado(null); trav.current = false; }, 4200);
      }
    } else {
      setErrado({ i: k, n: Date.now() }); setPlacar((x) => ({ ...x, seq: 0 }));
      const t = `${r.itens[k].rot || "Esse"} não. Olhe de novo.`;
      setMsg({ ok: false, txt: t }); falar(t); v.errou("estacao");
    }
  };
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 4 · jogo de contexto</p>
        <h2>{titulo}</h2>
        <p className="viva-sub">{sub}</p>
      </header>
      <div className="viva-van">
        <div className="viva-card escuro">
          <span className="viva-ao-vivo">● {aoVivo}</span>
          <Vitrine3D itens={r.itens} marcados={feitos} errado={errado} chave={i} chao={chao} onToque={tocar} altura={380} />
        </div>
        <div className="viva-card">
          <p className="viva-missao">{icone} {r.pedido} <Ouvir texto={r.pedido} /></p>
          <p className="viva-sub" style={{ margin: "0 0 6px" }}>Toque nos objetos na cena 3D ou nos botões. Faltam <b>{r.certos.length - feitos.length}</b>.</p>
          <div className="ol-teclas" role="group" aria-label="Objetos" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
            {r.itens.map((x, k) => (
              <button key={k} type="button" onClick={() => tocar(k)} disabled={completo}
                className={errado?.i === k ? "errada" : ""} style={{ fontSize: "1rem", padding: "6px 2px", background: feitos.includes(k) ? "#d8f3dc" : undefined }}>
                <span style={{ fontSize: "1.9rem", display: "block" }}>{x.e}</span>{x.rot}
              </button>
            ))}
          </div>
          {msg && <p className={`viva-feed ${msg.ok ? "ok" : "erro"}`}><b>{msg.ok ? "Isso!" : "Ih!"}</b> {msg.txt}</p>}
          <div className="viva-contadores">
            <span><b>{placar.certos}</b><small>acertos</small></span>
            <span><b>{placar.seq}</b><small>seguidos</small></span>
            {v.modo === "juntos" && !completo && (valendo
              ? <span><Cronometro segundos={30} rodando={valendo} chaveReinicio={i} onFim={() => { setValendo(false); v.errou("estacao", "Acabou o tempo!"); }} /><small>valendo</small></span>
              : <button type="button" className="viva-btn mini" onClick={() => setValendo(true)}>Valendo! (30 s)</button>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Rodada de "toque em todos os que…": escolhe certos e distratores de duas listas. */
export function montarRodada(pedido: string, sim: ItemVitrine[], nao: ItemVitrine[], nSim: number, nNao: number, explica: string): RodadaToque {
  const emb = <T,>(l: T[]) => { const a = [...l]; for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
  const s = emb(sim).slice(0, nSim), n = emb(nao).slice(0, nNao);
  const todos = emb([...s.map((x) => ({ x, ok: true })), ...n.map((x) => ({ x, ok: false }))]);
  return { pedido, itens: todos.map((y) => y.x), certos: todos.flatMap((y, k) => (y.ok ? [k] : [])), explica };
}

/* ---------------------------------------------------------------- Treino com bancos de perguntas */

/** [figura, pergunta, certa, erradas, explicação] */
export type PerguntaAlfa = [string, string, string, string[], string];
export type JogoAlfa = { id: string; titulo: string; sub: string; icone: string; hab: string; banco: PerguntaAlfa[] | (() => PerguntaAlfa) };

export function rodadaDe([fig, p, certa, erradas, explica]: PerguntaAlfa): RodadaTexto {
  const op = [certa, ...erradas].sort(() => Math.random() - 0.5);
  return {
    enunciado: <><div className="g4-texto"><span style={{ fontSize: "3.2rem", lineHeight: 1.1 }}>{fig}</span></div><p className="viva-pergunta">{p} <Ouvir texto={`${p} ${op.join(", ")}?`} /></p></>,
    opcoes: op, certa, explica,
  };
}

export function TreinoAlfa({ jogos, sub }: { jogos: JogoAlfa[]; sub?: string }) {
  const gens = useMemo(() => jogos.map((j) => () => rodadaDe(typeof j.banco === "function" ? j.banco() : j.banco[Math.floor(Math.random() * j.banco.length)])), [jogos]);
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 3 · {jogos.length} jogos relâmpago</p>
        <h2>Treino: {jogos.length} jogos, rodadas sem fim</h2>
        <p className="viva-sub">{sub ?? "Toque em 🔊 para ouvir a pergunta e as respostas. Um adulto pode ler junto. No modo juntos, aperte Valendo!"}</p>
      </header>
      <div className="viva-jogos">
        {jogos.map((j, k) => <JogoTexto key={j.id} id={j.id} titulo={j.titulo} sub={j.sub} icone={j.icone} hab={j.hab} gerar={gens[k]} />)}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- O Laboratório inteiro, a partir dos dados */

/** Missão da oficina: os passos e os objetos da vitrine; "marca" diz quais objetos brilham depois de cada passo. */
export type MissaoAlfa = MissaoPassos & { itens: ItemVitrine[]; marca: number[][] };

export type DadosAlfa = {
  slug: string; titulo: string; kick: string; formula: string; mao: string; materia: "por" | "mat" | "cie"; serie?: string;
  desc: Record<number, string>; telaEstacao: { nome: string; curto: string; icone: string };
  capa: CasoVitrine[]; chao?: ChaoVitrine; capaCena?: (setLeg: (s: string) => void) => ReactNode;
  oficina: { titulo: string; sub: string; missoes: MissaoAlfa[]; aoVivo: string; cena?: (mi: number, pi: number, chave: string) => ReactNode };
  jogos: JogoAlfa[];
  estacao: { titulo: string; sub: string; icone: string; gerar: (i: number) => RodadaToque; aoVivo: string; chao?: ChaoVitrine } | (() => ReactNode);
  mundo: { titulo: string; sub: string; situs: Situ[]; mao: string; selo: string };
  desafio: { chefe: string; emoji: string; sub: string; questoes: Questao[] };
  resumo: { itens: ItemResumo[]; pegadinhas: Pegadinha[]; habs: Record<string, string>; links: [string, string][] };
};

function CapaAlfa({ d, telas }: { d: DadosAlfa; telas: Tela[] }) {
  const [leg, setLeg] = useState("");
  return <CapaGen telas={telas} kick={d.kick} titulo={d.titulo} formula={d.formula} mao={d.mao} desc={d.desc} aoVivo="Ao vivo em 3D" legenda={leg}
    cena={d.capaCena ? d.capaCena(setLeg) : <Vitrine3D itens={[]} casos={d.capa} chao={d.chao} onCaso={(c) => setLeg(c.legenda || "")} altura={420} />} />;
}

function OficinaAlfa({ d }: { d: DadosAlfa }) {
  const o = d.oficina;
  const cena = o.cena ?? ((mi: number, pi: number) => {
    const m = o.missoes[mi];
    return <Vitrine3D itens={m.itens} marcados={pi > 0 ? m.marca[Math.min(pi, m.marca.length) - 1] : []} chave={m.id} chao={d.chao} altura={380} />;
  });
  return <OficinaPassos titulo={o.titulo} sub={o.sub} missoes={o.missoes} cena={cena} aoVivo={() => o.aoVivo} />;
}

export function VivaAlfa({ d }: { d: DadosAlfa }) {
  const telas: Tela[] = useMemo(() => [
    { n: 1, nome: "Capa", curto: "Capa", icone: "✨" },
    { n: 2, nome: "Oficina", curto: "Oficina", icone: "🧪" },
    { n: 3, nome: "Treino relâmpago", curto: "Treino", icone: "⚡" },
    { n: 4, ...d.telaEstacao },
    { n: 5, nome: "No mundo", curto: "No mundo", icone: "🌍" },
    { n: 6, nome: "Desafio do chefão", curto: "Desafio", icone: d.desafio.emoji },
    { n: 7, nome: "Resumo", curto: "Resumo", icone: "📌" },
  ], [d]);
  const nomeMat = d.materia === "por" ? "Português" : d.materia === "mat" ? "Matemática" : "Ciências";
  const est = d.estacao;
  return (
    <Shell chave={`viva-${d.slug}`} titulo={`${d.titulo} · ${nomeMat} · ${d.serie ?? "Alfabetização"}`} telas={telas} materia={d.materia} nomeFase={d.titulo}>
      {(t) => (
        <>
          {t === 1 && <CapaAlfa d={d} telas={telas} />}
          {t === 2 && <OficinaAlfa d={d} />}
          {t === 3 && <TreinoAlfa jogos={d.jogos} />}
          {t === 4 && (typeof est === "function" ? est() : <EstacaoToque titulo={est.titulo} sub={est.sub} icone={est.icone} gerar={est.gerar} aoVivo={est.aoVivo} chao={est.chao ?? d.chao} />)}
          {t === 5 && <MundoGen titulo={d.mundo.titulo} sub={d.mundo.sub} situs={d.mundo.situs} maoNaMassa={d.mundo.mao} selo={d.mundo.selo} />}
          {t === 6 && <Desafio chefe={d.desafio.chefe} emoji={d.desafio.emoji} sub={d.desafio.sub} questoes={d.desafio.questoes} ouvir />}
          {t === 7 && <Resumo titulo={d.titulo} itens={d.resumo.itens} pegadinhas={d.resumo.pegadinhas} habs={d.resumo.habs} totalMissoes={d.oficina.missoes.length + d.mundo.situs.length} links={d.resumo.links} />}
        </>
      )}
    </Shell>
  );
}
