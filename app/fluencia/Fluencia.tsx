"use client";

import Link from "next/link";
import Image from "next/image";
import CapturaRelatorio from "@/components/CapturaRelatorio";
import { KITS } from "@/lib/apostilas";
import { contar } from "@/lib/contagem";
import { dadosDoTeste, montarRelatorio } from "@/lib/relatorioFluencia";
import { useEffect, useRef, useState } from "react";
import { useAtlas } from "@/components/Providers";
import { supabase } from "@/lib/supabase";
import { rastrear } from "@/lib/rastreio";
import {
  NIVEL_DO_ANO, PROSODIA, TIPOS_ERRO, corretas, nivelPorId, perfil, porMinuto, precisao, tokens,
  type Etapa, type Nivel, type Resultado,
} from "@/lib/fluencia";

// Um programa do catálogo para cada perfil. Kits sem checkout ficam fora do resultado.
const OFERTAS = {
  pre: {
    slug: "primeiras-leituras",
    titulo: "Primeiras Leituras",
    foco: "Juntar sons e ler as primeiras palavras",
    descricao: "Pratique os sons das letras e as sílabas com jogos, palavras e frases curtas. O guia mostra como o adulto pode ajudar em cada leitura.",
    ritmo: "15 minutos por dia",
  },
  iniciante: {
    slug: "leitor-30-dias",
    titulo: "Leitor em 30 Dias",
    foco: "Ganhar ritmo e segurança na leitura",
    descricao: "Façam três leituras do mesmo texto: primeiro o adulto lê, depois vocês leem juntos e por último a criança lê sozinha. Acompanhem o progresso num gráfico semanal.",
    ritmo: "15 minutos por dia",
  },
  fluente: {
    slug: "leitor-fluente",
    titulo: "Leitor Fluente",
    foco: "Ler com expressão e entender o texto",
    descricao: "Pratiquem com contos, poemas e teatro de leitura. O guia traz perguntas para conversar sobre o que o texto diz e o que dá para concluir.",
    ritmo: "15 a 20 minutos por dia",
  },
} as const;

type ParteId = "palavras" | "pseudo" | "texto";
const PARTES: { id: ParteId; nome: string; prep: string }[] = [
  { id: "palavras", nome: "Palavras", prep: "A criança lê as palavras em voz alta, da esquerda para a direita, linha por linha. Quando ela errar, toque na palavra. Não corrija e não ajude: se ela travar por 3 segundos, diga “pode passar para a próxima” e marque a palavra como erro." },
  { id: "pseudo", nome: "Palavras inventadas", prep: "Agora são palavras que não existem. Avise a criança: “estas palavras são inventadas, leia do jeito que está escrito”. Elas mostram se ela realmente junta as letras e os sons, sem adivinhar. Toque nas que ela errar." },
  { id: "texto", nome: "Texto", prep: "A criança lê o texto em voz alta, sem ler o título. Toque nas palavras que ela errar. Preste atenção também no jeito de ler: depois vamos perguntar sobre o ritmo e a expressão." },
];
const IDADES = ["5", "6", "7", "8", "9", "10", "11", "12"];
const ANOS: [string, string][] = [["1", "1º ano"], ["2", "2º ano"], ["3", "3º ano"], ["4", "4º ano"], ["5", "5º ano"]];
const CHAVE = "atlas-fluencia";
const vazio = (): Etapa => ({ lidas: 0, erros: {}, seg: 60 });

type Fase =
  | { f: "inicio" }
  | { f: "prep"; p: number }
  | { f: "lendo"; p: number }
  | { f: "parou"; p: number }
  | { f: "classificar"; p: number }
  | { f: "prosodia" }
  | { f: "comp" }
  | { f: "resultado"; r: Resultado };

function lerHist(): Resultado[] {
  try { const v = JSON.parse(localStorage.getItem(CHAVE) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; }
}
function gravarHist(h: Resultado[]) {
  try { localStorage.setItem(CHAVE, JSON.stringify(h)); } catch {}
}
const novoId = () => (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
const hojeISO = () => new Date().toISOString().slice(0, 10);
const dataBR = (d: string) => d.split("-").reverse().join("/");
/** Resultados cujo relatório já foi pedido neste navegador (para não pedir de novo ao recarregar). */
const CHAVE_LIBERADOS = "atlas-fluencia-relatorio";
function liberados(): string[] {
  try { const v = JSON.parse(localStorage.getItem(CHAVE_LIBERADOS) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; }
}
function liberar(id: string) {
  try { localStorage.setItem(CHAVE_LIBERADOS, JSON.stringify([...liberados().filter((x) => x !== id), id].slice(-30))); } catch {}
}

export default function Fluencia() {
  const { user, criancas, crianca: criancaAtual } = useAtlas();
  const [fase, setFase] = useState<Fase>({ f: "inicio" });
  const [nome, setNome] = useState("");
  const [ano, setAno] = useState("");
  const [idade, setIdade] = useState("");
  const [forma, setForma] = useState<"A" | "B">("A");
  const [et, setEt] = useState<Record<ParteId, Etapa>>({ palavras: vazio(), pseudo: vazio(), texto: vazio() });
  const [prosodia, setProsodia] = useState(0);
  const [comp, setComp] = useState<(boolean | null)[]>([]);
  const [hist, setHist] = useState<Resultado[]>([]);
  const [resta, setResta] = useState(60);
  const inicioRef = useRef(0);

  const nivel: Nivel = nivelPorId(NIVEL_DO_ANO[ano] || "1");
  const dados = nivel.formas[forma];

  // histórico: navegador + conta (quando a tabela existe)
  useEffect(() => { setHist(lerHist()); }, []);
  useEffect(() => {
    if (user && criancaAtual && !nome) setNome(criancaAtual);
    if (!supabase || !user) return;
    supabase.from("fluencia").select("id,dados").order("data").then(({ data, error }) => {
      if (error || !data) return;
      const daConta = data.map((x) => ({ ...(x.dados as Resultado), id: x.id as string }));
      setHist((h) => {
        const ids = new Set(daConta.map((r) => r.id));
        const junto = [...daConta, ...h.filter((r) => !ids.has(r.id))].sort((a, b) => a.data.localeCompare(b.data));
        gravarHist(junto);
        return junto;
      });
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, criancaAtual]);

  // sugere a versão que a criança ainda não fez por último
  useEffect(() => {
    const ult = [...hist].reverse().find((r) => r.crianca === nome.trim() && r.nivel === nivel.id);
    setForma(ult ? (ult.forma === "A" ? "B" : "A") : "A");
  }, [nome, nivel.id, hist]);

  // cronômetro
  const lendo = fase.f === "lendo";
  useEffect(() => {
    if (!lendo) return;
    inicioRef.current = Date.now();
    setResta(60);
    const t = setInterval(() => {
      const r = 60 - Math.floor((Date.now() - inicioRef.current) / 1000);
      setResta(Math.max(0, r));
      if (r <= 0) { clearInterval(t); parar(60); }
    }, 200);
    return () => clearInterval(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lendo]);

  const topo = () => {
    const teste = document.getElementById("flu");
    if (!teste) return;
    const cabecalho = document.querySelector("header.top");
    const baseCabecalho = Math.max(0, cabecalho?.getBoundingClientRect().bottom ?? 0);
    window.scrollTo({
      top: window.scrollY + teste.getBoundingClientRect().top - baseCabecalho - 12,
      behavior: "smooth",
    });
  };
  const parteAtual = "p" in fase ? PARTES[fase.p] : null;
  const itens = (id: ParteId): string[] => (id === "palavras" ? dados.palavras : id === "pseudo" ? dados.pseudo : tokens(dados.texto).filter((x) => x.w).map((x) => x.t));

  function parar(seg: number) {
    setFase((f) => {
      if (f.f !== "lendo") return f;
      const id = PARTES[f.p].id;
      setEt((e) => ({ ...e, [id]: { ...e[id], seg: Math.max(1, Math.min(60, seg)) } }));
      return { f: "parou", p: f.p };
    });
  }
  const terminouAntes = () => {
    if (fase.f !== "lendo") return;
    const p = fase.p, id = PARTES[p].id;
    const seg = Math.max(1, Math.round((Date.now() - inicioRef.current) / 1000));
    setEt((e) => ({ ...e, [id]: { ...e[id], lidas: itens(id).length, seg } }));
    if (Object.keys(et[id].erros).length) { setFase({ f: "classificar", p }); topo(); } else avancar(p);
  };
  const tocar = (i: number) => {
    if (!parteAtual) return;
    const id = parteAtual.id;
    if (fase.f === "lendo") {
      setEt((e) => {
        const erros = { ...e[id].erros };
        if (erros[i] !== undefined) delete erros[i]; else erros[i] = "erro";
        return { ...e, [id]: { ...e[id], erros } };
      });
    } else if (fase.f === "parou") {
      setEt((e) => {
        const erros = Object.fromEntries(Object.entries(e[id].erros).filter(([k]) => Number(k) <= i));
        return { ...e, [id]: { ...e[id], lidas: i + 1, erros } };
      });
    }
  };
  const confirmarParada = () => {
    if (fase.f !== "parou") return;
    const id = PARTES[fase.p].id;
    if (Object.keys(et[id].erros).length) { setFase({ f: "classificar", p: fase.p }); topo(); }
    else if (fase.p === 2 && et.texto.lidas === 0) finalizar(0, []);
    else avancar(fase.p);
  };
  function avancar(p: number) {
    if (p < 2) setFase({ f: "prep", p: p + 1 });
    else { setFase({ f: "prosodia" }); }
    topo();
  }
  const pular = (p: number) => {
    const id = PARTES[p].id;
    setEt((e) => ({ ...e, [id]: { lidas: 0, erros: {}, seg: 60 } }));
    if (p === 2) finalizar(0, [], { ...et, texto: { lidas: 0, erros: {}, seg: 60 } });
    else avancar(p);
  };

  function finalizar(pros: number, cp: (boolean | null)[], etapas = et) {
    const r: Resultado = {
      id: novoId(), crianca: nome.trim() || "Criança", data: hojeISO(), nivel: nivel.id, forma,
      palavras: etapas.palavras, pseudo: etapas.pseudo, texto: etapas.texto, prosodia: pros, comp: cp.map((x) => x === true),
      ano, ...(idade ? { idade } : {}),
    };
    const novo = [...hist, r];
    setHist(novo); gravarHist(novo);
    if (supabase && user) supabase.from("fluencia").insert({ id: r.id, crianca: r.crianca, data: r.data, nivel: r.nivel, forma: r.forma, dados: r }).then(() => {});
    rastrear("FluenciaConcluida", { tipo: `${r.nivel}${r.forma}-${perfil(r).id}-a${ano || "x"}-i${idade || "x"}` });
    setFase({ f: "resultado", r });
    topo();
  }

  const apagar = (id: string) => {
    if (!window.confirm("Apagar este teste do histórico? Não dá para desfazer.")) return;
    setHist((h) => { const n = h.filter((x) => x.id !== id); gravarHist(n); return n; });
    if (supabase && user) supabase.from("fluencia").delete().eq("id", id).then(() => {});
  };

  const recomecar = () => {
    setEt({ palavras: vazio(), pseudo: vazio(), texto: vazio() });
    setProsodia(0); setComp([]); setFase({ f: "inicio" }); topo();
  };

  // ------------------------------------------------------------- INÍCIO
  if (fase.f === "inicio") {
    const doNome = hist.filter((r) => r.crianca === nome.trim());
    return (
      <div style={{ display: "grid", gap: 16 }}>
        <section className="card diag">
          <h2 style={{ margin: 0 }}>Antes de começar</h2>
          <ul className="flu-lista">
            <li>Escolha um lugar calmo. A criança fica com o celular ou tablet na frente dela; você fica ao lado, vendo a mesma tela.</li>
            <li>São <b>3 leituras de 1 minuto</b>: palavras, palavras inventadas e um texto curto. No final, você faz algumas perguntas sobre o texto. Tudo leva uns 10 minutos.</li>
            <li>Você só toca nas palavras que ela errar. O site cronometra e faz as contas.</li>
            <li>Diga que não é prova: “quero ver como você está lendo, leia do seu jeito”.</li>
          </ul>
          {user && criancas.length > 0 ? (
            <div className="f" role="group" aria-label="Criança">
              <span>Quem vai ler?</span>
              <div className="seg">{criancas.map((c) => <button key={c} type="button" aria-pressed={nome === c} onClick={() => setNome(c)}>{c}</button>)}</div>
            </div>
          ) : (
            <label className="f">Nome ou apelido da criança<input maxLength={30} value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex.: Lia" /></label>
          )}
          <div className="f" role="group" aria-label="Ano escolar">
            <span>Em que ano escolar ela está?</span>
            <div className="seg">{ANOS.map(([k, l]) => <button key={k} type="button" aria-pressed={ano === k} onClick={() => setAno(k)}>{l}</button>)}</div>
          </div>
          <div className="f" role="group" aria-label="Idade">
            <span>Quantos anos ela tem? <span className="meta" style={{ fontWeight: 400 }}>(opcional)</span></span>
            <div className="seg">{IDADES.map((k) => <button key={k} type="button" aria-pressed={idade === k} onClick={() => setIdade(idade === k ? "" : k)}>{k === "12" ? "12 ou mais" : k === "5" ? "5 ou menos" : k}</button>)}</div>
          </div>
          {ano && (
            <div className="f" role="group" aria-label="Versão do teste">
              <span>Versão do texto ({nivel.nome}, {nivel.anos})</span>
              <div className="seg">{(["A", "B"] as const).map((v) => <button key={v} type="button" aria-pressed={forma === v} onClick={() => setForma(v)}>Versão {v}: {nivel.formas[v].titulo}</button>)}</div>
              <span className="meta" style={{ fontWeight: 400 }}>Para acompanhar a evolução, alterne as versões a cada 2 ou 3 meses. Já deixamos marcada a que ela não fez por último.</span>
            </div>
          )}
          <div className="row">
            <button className="btn" type="button" disabled={!ano || !nome.trim()} onClick={() => { rastrear("FluenciaIniciada", { tipo: `${nivel.id}${forma}` }); setFase({ f: "prep", p: 0 }); topo(); }}>Começar o teste</button>
          </div>
          <p className="note" style={{ margin: 0 }}>{user ? "O resultado fica salvo na sua conta, no histórico desta criança." : "O resultado fica guardado neste navegador. Com a conta gratuita, o histórico fica salvo em qualquer aparelho."}</p>
          <p className="meta" style={{ margin: 0 }}>O teste é gratuito e não precisa de conta. O resultado resumido aparece na hora, e o relatório detalhado pode ir para o seu e-mail, também de graça.</p>
        </section>
        {doNome.length > 0 && <Historico lista={doNome} nome={nome.trim()} apagar={apagar} />}
      </div>
    );
  }

  // ------------------------------------------------------------- PREPARO DE CADA ETAPA
  if (fase.f === "prep") {
    const P = PARTES[fase.p];
    return (
      <section className="card diag">
        <Barra p={fase.p} />
        <p className="eyebrow-i" style={{ margin: 0 }}>Etapa {fase.p + 1} de 3 · {P.nome}</p>
        <h2 style={{ margin: 0 }}>Para o adulto</h2>
        <p style={{ margin: 0 }}>{P.prep}</p>
        <p className="meta" style={{ margin: 0 }}>O cronômetro de 1 minuto começa quando você tocar no botão. Quando o tempo acabar, toque na última palavra que ela leu. Se ela ler tudo antes, toque em “Ela terminou”.</p>
        <div className="row" style={{ gap: 10 }}>
          <button className="btn" type="button" onClick={() => { setFase({ f: "lendo", p: fase.p }); topo(); }}>Começar: 1 minuto</button>
          {fase.p > 0 && <button className="btn ghost" type="button" onClick={() => pular(fase.p)}>Ela ainda não consegue: pular etapa</button>}
        </div>
      </section>
    );
  }

  // ------------------------------------------------------------- LEITURA / ONDE PAROU
  if (fase.f === "lendo" || fase.f === "parou") {
    const P = PARTES[fase.p];
    const e = et[P.id];
    const parou = fase.f === "parou";
    const marca = (i: number) => `flu-w${e.erros[i] !== undefined ? " err" : ""}${parou && i < e.lidas ? " lida" : ""}${parou && i === e.lidas - 1 ? " fim" : ""}`;
    let k = -1;
    return (
      <section className="card diag flu-tela">
        <p className="eyebrow-i" style={{ margin: 0 }}>{P.nome}</p>
        {P.id === "texto" ? (
          <div className="flu-texto">
            <h3>{dados.titulo}</h3>
            {dados.texto.split("\n").map((par, pi) => (
              <p key={pi}>{tokens(par).map((tk, ti) => {
                if (!tk.w) return <span key={ti}>{tk.t}</span>;
                k += 1; const i = k;
                return <button key={ti} type="button" className={marca(i)} onClick={() => tocar(i)}>{tk.t}</button>;
              })}</p>
            ))}
          </div>
        ) : (
          <div className={`flu-grade${P.id === "pseudo" ? " ps" : ""}${nivel.id === "3" ? " longas" : ""}`}>
            {itens(P.id).map((w, i) => <button key={i} type="button" className={marca(i)} onClick={() => tocar(i)}>{w}</button>)}
          </div>
        )}
        <div className={`flu-rodape${parou ? " tempo-encerrado" : ""}`}>
          <div className={`flu-relogio${resta <= 10 ? " fim" : ""}`} role="timer" aria-live="off">
            <span>Tempo restante</span>
            <b>{parou ? "0:00" : `${Math.floor(resta / 60)}:${String(resta % 60).padStart(2, "0")}`}</b>
          </div>
          <div className="flu-aviso" role="status">
            {parou ? (
              <>
                <span>Tempo encerrado</span>
                <b>Toque na última palavra que ela leu.</b>
                {e.lidas > 0 && <small>{e.lidas} lidas · {Object.keys(e.erros).length} erros</small>}
              </>
            ) : (
              <span>Toque nas palavras que ela errar. Toque de novo para desfazer.</span>
            )}
          </div>
          {parou ? (
            <button className="btn small" type="button" disabled={!e.lidas && Object.keys(e.erros).length > 0} onClick={confirmarParada}>{e.lidas ? "Confirmar" : "Ela não leu nenhuma"}</button>
          ) : (
            <button className="btn small ghost" type="button" onClick={terminouAntes}>Ela terminou</button>
          )}
        </div>
      </section>
    );
  }

  // ------------------------------------------------------------- TIPO DOS ERROS
  if (fase.f === "classificar") {
    const P = PARTES[fase.p];
    const e = et[P.id];
    const lista = itens(P.id);
    const setTipo = (i: number, t: string) => setEt((x) => ({ ...x, [P.id]: { ...x[P.id], erros: { ...x[P.id].erros, [i]: t } } }));
    return (
      <section className="card diag">
        <Barra p={fase.p} />
        <p className="eyebrow-i" style={{ margin: 0 }}>{P.nome} · {corretas(e)} corretas de {e.lidas} lidas</p>
        <h2 style={{ margin: 0 }}>Que tipo de erro foi?</h2>
        <p className="meta" style={{ margin: 0 }}>Opcional, mas é o que mostra onde está a lacuna. Se não lembrar, deixe em branco.</p>
        <div className="flu-erros">
          {Object.keys(e.erros).map(Number).sort((a, b) => a - b).map((i) => (
            <div key={i} className="flu-erro">
              <b>{lista[i]}</b>
              <div className="seg">{TIPOS_ERRO.map(([t, l]) => <button key={t} type="button" aria-pressed={e.erros[i] === t} onClick={() => setTipo(i, e.erros[i] === t ? "erro" : t)}>{l}</button>)}</div>
            </div>
          ))}
        </div>
        <div className="row"><button className="btn" type="button" onClick={() => avancar(fase.p)}>Continuar</button></div>
      </section>
    );
  }

  // ------------------------------------------------------------- PROSÓDIA
  if (fase.f === "prosodia") {
    return (
      <section className="card diag">
        <p className="eyebrow-i" style={{ margin: 0 }}>Depois do texto</p>
        <h2 style={{ margin: 0 }}>Como foi o jeito de ler?</h2>
        <p className="meta" style={{ margin: 0 }}>Pense no minuto de leitura do texto e escolha a frase mais parecida.</p>
        <div className="flu-opcoes">
          {PROSODIA.map(([n, l]) => <button key={n} type="button" aria-pressed={prosodia === n} onClick={() => setProsodia(n)}><b>{n}</b>{l}</button>)}
        </div>
        <div className="row"><button className="btn" type="button" disabled={!prosodia} onClick={() => { setComp(dados.perguntas.map(() => null)); setFase({ f: "comp" }); topo(); }}>Continuar</button></div>
      </section>
    );
  }

  // ------------------------------------------------------------- COMPREENSÃO
  if (fase.f === "comp") {
    return (
      <section className="card diag">
        <p className="eyebrow-i" style={{ margin: 0 }}>Compreensão</p>
        <h2 style={{ margin: 0 }}>Perguntas sobre o texto</h2>
        <p className="meta" style={{ margin: 0 }}>Leia cada pergunta em voz alta. A criança responde falando, sem olhar o texto. Marque se ela acertou: vale a ideia, não precisa ser com as mesmas palavras.</p>
        <div className="flu-erros">
          {dados.perguntas.map((q, i) => (
            <div key={i} className="flu-erro">
              <b>{i + 1}. {q.p}</b>
              <span className="meta">Resposta esperada: {q.r}</span>
              <div className="seg">
                <button type="button" aria-pressed={comp[i] === true} onClick={() => setComp((c) => c.map((x, j) => (j === i ? true : x)))}>✓ Acertou</button>
                <button type="button" aria-pressed={comp[i] === false} onClick={() => setComp((c) => c.map((x, j) => (j === i ? false : x)))}>✗ Não acertou</button>
              </div>
            </div>
          ))}
        </div>
        <div className="row"><button className="btn" type="button" disabled={comp.some((x) => x === null)} onClick={() => finalizar(prosodia, comp)}>Ver o resultado</button></div>
      </section>
    );
  }

  // ------------------------------------------------------------- RESULTADO
  return <TelaResultado r={fase.r} hist={hist} emailConta={user?.email || undefined} recomecar={recomecar} apagar={apagar} />;
}

/** Resultado: resumo na hora; relatório detalhado (tela e e-mail) depois do pedido. */
function TelaResultado({ r, hist, emailConta, recomecar, apagar }: { r: Resultado; hist: Resultado[]; emailConta?: string; recomecar: () => void; apagar: (id: string) => void }) {
  const pf = perfil(r);
  const rel = montarRelatorio(r);
  const oferta = OFERTAS[pf.id];
  const kit = KITS.find((k) => k.slug === oferta.slug && k.checkout);
  const doNome = hist.filter((x) => x.crianca === r.crianca);
  const nv = nivelPorId(r.nivel);
  const [aberto, setAberto] = useState(false);
  const [enviadoPara, setEnviadoPara] = useState("");
  const contouCompleto = useRef(false);

  useEffect(() => {
    contar("flu_resumo", pf.id);
    if (liberados().includes(r.id)) setAberto(true);
  }, [r.id]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (aberto && !contouCompleto.current) { contouCompleto.current = true; contar("flu_completo", pf.id); }
  }, [aberto, pf.id]);

  const pedir = async (email: string, marketing: boolean) => {
    const res = await fetch("/api/fluencia/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, marketing, dados: dadosDoTeste(r) }) });
    const j = await res.json().catch(() => ({}));
    return { ok: res.ok && j.ok === true, motivo: j.motivo };
  };

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <section className={`card diag flu-res ${pf.id}`}>
        <p className="eyebrow-i" style={{ margin: 0 }}>Resultado · {r.crianca} · {dataBR(r.data)} · {nv.nome} ({nv.anos}), versão {r.forma}</p>
        <h2 style={{ margin: 0 }}>{pf.nome}</h2>
        <div className="flu-nums">
          <Num v={rel.principal.valor} l={rel.principal.rotulo} destaque />
        </div>
        <p style={{ margin: 0 }}>{pf.desc}</p>
        {kit && <a className="flu-oferta-atalho" href="#material-recomendado">Ver o programa recomendado para este perfil ↓</a>}
      </section>

      {!aberto ? (
        <CapturaRelatorio
          titulo="Descubra como ajudar seu filho a desenvolver a leitura!"
          texto="Receba gratuitamente um relatório personalizado com orientações para desenvolver as habilidades de leitura do seu filho."
          beneficios={["Interpretação detalhada do resultado", "Habilidades que precisam ser desenvolvidas", "Orientações práticas para estudar em casa", "Sugestões de atividades adequadas ao perfil de leitura", "Recomendações de materiais educativos"]}
          botao="Receber meu relatório gratuito"
          emailInicial={emailConta}
          detalhe={pf.id}
          eventos={{ form: "flu_form", pedido: "flu_pedido", marketing: "flu_marketing" }}
          pedir={pedir}
          enviado={(email, marketing) => {
            liberar(r.id); setEnviadoPara(email); setAberto(true);
            try { (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "Lead", { content_name: `fluencia_${pf.id}${marketing ? "_mkt" : ""}` }); } catch {}
          }}
        />
      ) : (
        <>
          {enviadoPara && (
            <section className="card flu-ok" role="status">
              <b>Relatório enviado para {enviadoPara}.</b>
              <span className="meta">Se não aparecer em alguns minutos, olhe a caixa de promoções ou de spam. O relatório completo também está logo abaixo.</span>
            </section>
          )}

          <section className="card diag">
            <h2 style={{ margin: 0 }}>Relatório detalhado</h2>
            <ul className="flu-ind">
              {rel.indicadores.map((i) => <li key={i.nome}><b className="v">{i.valor}</b><div><b>{i.nome}</b><span>{i.leitura}</span></div></li>)}
            </ul>
            {rel.erros && <p className="meta" style={{ margin: 0 }}>Erros marcados: {rel.erros}.</p>}
            <p className="meta" style={{ margin: 0 }}>{rel.referencia}</p>
            <h3 style={{ margin: "8px 0 0" }}>O que vale estimular agora</h3>
            <ul style={{ margin: 0 }}>{rel.habilidades.map((h) => <li key={h}>{h}</li>)}</ul>
          </section>

          <section className="card diag">
            <h2 style={{ margin: 0 }}>Três atividades para fazer em casa</h2>
            <div className="flu-recs">
              {rel.atividades.map((d) => <div key={d.t} className="flu-rec"><b>{d.t}</b><p>{d.d}</p></div>)}
            </div>
            <h3 style={{ margin: "8px 0 0" }}>Materiais para continuar</h3>
            <ul className="flu-mats">
              {rel.materiais.map((m) => <li key={m.href}><Link href={m.href}>{m.titulo}</Link> {m.gratis ? <b>· grátis</b> : m.preco ? <span className="meta">· {m.preco}</span> : null}</li>)}
            </ul>
            <p className="note" style={{ margin: 0 }}>{rel.aviso}</p>
          </section>


          <section className="card diag">
            <h2 style={{ margin: 0 }}>Para acompanhar a evolução</h2>
            <p style={{ margin: 0 }}>{rel.repetir}</p>
          </section>
        </>
      )}

      {kit && (
        <section id="material-recomendado" className="card flu-oferta" aria-labelledby="flu-material-titulo">
          <div className="flu-oferta-titulo">
            <p>Programa completo para este perfil</p>
            <h2 id="flu-material-titulo">{oferta.titulo}</h2>
          </div>
          <figure className="flu-oferta-previa">
            <div className="flu-oferta-livro">
              {kit.amostras.slice(0, 2).map((legenda, i) => (
                <Image key={legenda} className="flu-oferta-pagina" src={`/apostilas/${kit.slug}/pagina-${i + 1}.webp`} alt={legenda} width={566} height={800} unoptimized />
              ))}
              <Image className="flu-oferta-capa" src={`/apostilas/${kit.slug}/capa.webp`} alt={`Capa de ${oferta.titulo}`} width={566} height={800} unoptimized />
            </div>
            <figcaption>Capa e páginas do PDF</figcaption>
          </figure>
          <div className="flu-oferta-texto">
            <p className="flu-oferta-foco">{oferta.foco}</p>
            <p>{oferta.descricao}</p>
            <p className="flu-oferta-formato">Programa de 30 dias · {oferta.ritmo} · PDF de {kit.paginas} páginas</p>
            <div className="flu-oferta-acoes">
              <strong>{kit.preco}</strong>
              <Link className="btn" href={`/apostilas/${kit.slug}`} data-rec={`fluencia ${pf.id}`} onClick={() => contar("flu_produto", pf.id)}>Ver material e amostras <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>
      )}

      <div className="row" style={{ gap: 10 }}>
        <button className="btn" type="button" onClick={recomecar}>Fazer outro teste</button>
        {aberto && <button className="btn ghost" type="button" onClick={() => window.print()}>Imprimir</button>}
      </div>

      {doNome.length > 0 && <Historico lista={doNome} nome={r.crianca} apagar={apagar} />}
    </div>
  );
}

function Barra({ p }: { p: number }) {
  return <div className="diag-barra" aria-hidden="true"><i style={{ width: `${Math.round(((p + 1) / 4) * 100)}%` }} /></div>;
}

function Num({ v, l, destaque }: { v: string | number; l: string; destaque?: boolean }) {
  return <div className={`flu-num${destaque ? " d" : ""}`}><b>{v}</b><span>{l}</span></div>;
}

function Historico({ lista, nome, apagar }: { lista: Resultado[]; nome: string; apagar: (id: string) => void }) {
  const pts = lista.map((r) => ({ d: r.data, v: porMinuto(r.texto), p: perfil(r).nome, r }));
  const max = Math.max(80, ...pts.map((p) => p.v)) * 1.1;
  const W = 600, H = 200, ml = 34, mb = 26, mt = 12;
  const x = (i: number) => (pts.length === 1 ? (W + ml) / 2 : ml + 14 + (i * (W - ml - 28)) / (pts.length - 1));
  const y = (v: number) => mt + (H - mt - mb) * (1 - v / max);
  return (
    <section className="card diag">
      <h2 style={{ margin: 0 }}>Evolução de {nome}</h2>
      <p className="meta" style={{ margin: 0 }}>Palavras corretas por minuto no texto, a cada teste. A linha tracejada marca 65, a referência de leitor fluente no 2º ano.</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="flu-graf" role="img" aria-label={`Evolução da leitura de ${nome}`}>
        <line x1={ml} x2={W} y1={y(65)} y2={y(65)} className="ref" />
        <text x={ml - 6} y={y(65) + 4} textAnchor="end" className="eixo">65</text>
        <text x={ml - 6} y={y(0) + 4} textAnchor="end" className="eixo">0</text>
        <line x1={ml} x2={W} y1={y(0)} y2={y(0)} className="base" />
        {pts.length > 1 && <polyline points={pts.map((p, i) => `${x(i)},${y(p.v)}`).join(" ")} className="lin" />}
        {pts.map((p, i) => (
          <g key={p.r.id}>
            <circle cx={x(i)} cy={y(p.v)} r={5} className="pt" />
            <text x={x(i)} y={y(p.v) - 10} textAnchor="middle" className="val">{p.v}</text>
            <text x={x(i)} y={H - 6} textAnchor="middle" className="eixo">{dataBR(p.d).slice(0, 5)}</text>
          </g>
        ))}
      </svg>
      <div className="flu-tabw"><table className="flu-tab">
        <thead><tr><th>Data</th><th>Versão</th><th>Texto/min</th><th>Precisão</th><th>Perguntas</th><th>Perfil</th><th></th></tr></thead>
        <tbody>{[...pts].reverse().map((p) => (
          <tr key={p.r.id}><td>{dataBR(p.d)}</td><td>{nivelPorId(p.r.nivel).nome} {p.r.forma}</td><td>{p.v}</td><td>{precisao(p.r.texto)}%</td><td>{p.r.comp.length ? `${p.r.comp.filter(Boolean).length}/${p.r.comp.length}` : "–"}</td><td>{p.p}</td><td><button type="button" className="link-btn" onClick={() => apagar(p.r.id)} aria-label={`Apagar o teste de ${dataBR(p.d)}`}>Apagar</button></td></tr>
        ))}</tbody>
      </table></div>
    </section>
  );
}

