"use client";

import Link from "next/link";
import DicasCard from "./DicasCard";
import PerguntasCard from "./PerguntasCard";
import ConquistasCard from "./ConquistasCard";
import Aquisicao from "./Aquisicao";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAtlas } from "@/components/Providers";
import { APOSTILAS, GRATUITOS, KITS, TODOS_MATERIAIS } from "@/lib/apostilas";
import { LOJA } from "@/lib/loja";
import { nomeAtribuicao } from "@/lib/atribuicao";
import { ADMIN_EMAIL } from "@/lib/admin";
import { VIVAS } from "@/lib/vivasLista";
import { FICHAS } from "@/lib/olharAtento";
import { ehInterno, marcarInterno } from "@/lib/contagem";
import GeradoresPainel from "./GeradoresPainel";
import { CENTRAL, novosPublicados } from "@/lib/laboratorios/catalogo";

type Linha = { d: string; e: string; n: number };
type Dados = {
  cadastro_origem_desde?: string | null;
  origens_desde?: string | null;
  hoje: string; inicio: string; dias: number; desde: string | null;
  serie: Linha[]; origens: { o: string; e: string; n: number }[]; detalhes: { e: string; k: string; n: number }[];
  contas: { total: number; entraram: number; com_crianca: number; ativas7: number; ativas30: number; por_dia: { d: string; n: number }[] };
  uso: { criancas: number; temas: number; temas_periodo: number; andamento: number; livros: number; registros: number; registros_periodo: number; minutos_periodo: number; planos_ativos: number };
  pedidos: { planejamento: Record<string, number>; apostila: Record<string, number> };
  historico?: { fluencia_testes: number; fluencia_criancas: number; chefao: Record<string, number> };
};

/** [id, rótulo, dias, quantos dias antes de hoje termina] */
const PERIODOS: [string, string, number, number][] = [
  ["hoje", "Hoje", 1, 0], ["ontem", "Ontem", 1, 1], ["7", "Últimos 7 dias", 7, 0], ["30", "Últimos 30 dias", 30, 0], ["90", "90 dias", 90, 0], ["365", "1 ano", 365, 0],
];
const METRICAS = [
  { k: "visita", nome: "Entradas por sessão", ajuda: "uma entrada por sessão da aba" },
  { k: "pagina", nome: "Páginas vistas", ajuda: "cada página aberta conta 1" },
  { k: "cadastros", nome: "Novos cadastros", ajuda: "contas criadas no site" },
  { k: "baixou", nome: "Cliques em PDF (histórico)", ajuda: "regra antiga, incluía cliques antes do login" },
  { k: "comprar", nome: "Cliques em Comprar", ajuda: "cliques que levam à Kiwify" },
  { k: "diag_fim", nome: "Diagnósticos concluídos", ajuda: "chegaram ao resultado" },
  { k: "loja", nome: "Cliques na Loja", ajuda: "idas ao Mercado Livre/Shopee" },
] as const;

const fmt = (n: number) => n.toLocaleString("pt-BR");
const pct = (a: number, b: number) => (b > 0 ? `${Math.round((a / b) * 100)}%` : "—");
const addDias = (d: string, k: number) => { const x = new Date(d + "T12:00:00Z"); x.setUTCDate(x.getUTCDate() + k); return x.toISOString().slice(0, 10); };
const ddmm = (d: string) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
const soma = (a: number[]) => a.reduce((x, y) => x + y, 0);

const NOMES: Record<string, string> = Object.fromEntries([
  ...APOSTILAS.map((a) => [a.slug, a.titulo]), ...KITS.map((k) => [k.slug, k.titulo]), ...TODOS_MATERIAIS.map((g) => [g.slug, g.titulo]),
  ...TODOS_MATERIAIS.map((g) => [g.arquivo, g.titulo]),
  ...APOSTILAS.map((a) => [`/apostilas-pdf/${a.slug}.pdf`, a.titulo]),
  ...APOSTILAS.filter((a) => a.arquivo).map((a) => [a.arquivo!, a.titulo]),
]);
const nomeDetalhe = (e: string, k: string) => {
  if (e === "loja") { const [slug, loja] = k.split("/"); const p = LOJA.find((x) => x.slug === slug); return `${p?.nome || slug}${loja ? ` · ${loja === "ml" || loja === "mercadolivre" ? "Mercado Livre" : loja[0].toUpperCase() + loja.slice(1)}` : ""}`; }
  if (NOMES[k]) return NOMES[k];
  if (k.endsWith(".pdf")) { const s = k.split("/").pop()!.replace(".pdf", ""); return NOMES[s] || s.replace(/-/g, " "); }
  if (e === "visita") return k === "/" ? "Página inicial" : k;
  return k;
};
const PAGINAS_FIXAS: Record<string, string> = {
  "/": "Página inicial", "/essencial": "Atlas Essencial", "/habilidades": "Atlas Habilidades", "/especial": "Atlas Especial", "/fluencia": "Teste de fluência", "/consciencia-fonologica": "Teste de consciência fonológica", "/olhar-atento": "Olhar Atento", "/vivas": "Laboratórios (lista)", "/diagnostico": "Diagnóstico",
  "/apostilas": "Apostilas (lista)", "/trilhas": "Trilhas (lista)", "/planejamento": "Planejamento", "/diario": "Diário", "/entrar": "Entrar",
  "/comunidade": "Comunidade", "/loja": "Loja", "/jogos": "Jogos", "/livros": "Livros", "/olimpiadas": "Olimpíadas", "/meu-plano": "Meu plano",
  "/mao-na-massa": "Mão na massa", "/guia": "Guia", "/duvidas": "Dúvidas", "/guia-dos-pais": "Guia dos Pais", "/comece": "Comece aqui", "/privacidade": "Privacidade", "/mural": "Mural", "/tematicas": "Temáticas",
};
const nomePagina = (k: string) => {
  if (PAGINAS_FIXAS[k]) return PAGINAS_FIXAS[k];
  const v = k.match(/^\/vivas\/([^/]+)/); if (v) return `Laboratório · ${VIVAS.find((x) => x.slug === v[1])?.titulo || v[1]}`;
  const ap = k.match(/^\/apostilas\/([^/]+)/); if (ap) return `Apostila · ${NOMES[ap[1]] || ap[1]}`;
  const tr = k.match(/^\/trilhas\/([^/]+)\/([^/]+)/); if (tr) return `Trilha · ${({ portugues: "Português", matematica: "Matemática", ciencias: "Ciências" } as Record<string, string>)[tr[1]] || tr[1]} · ${tr[2].replace("-ano", "º ano").replace("1º ano", "Alfabetização")}`;
  return k;
};
const nomeOrigem = (o: string) => ({ direto: "Direto / sem origem", "meta-organico": "Instagram/Facebook (orgânico)", meta: "Meta (classificação histórica)", google: "Google (busca)", "google-ads": "Google Ads", whatsapp: "WhatsApp", instagram: "Instagram (link com UTM)" } as Record<string, string>)[o] || o;

function useLargura<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [w, setW] = useState(600);
  useLayoutEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

/** Gráfico de barras por dia (ou por semana em períodos longos), com tooltip ao passar o mouse ou tocar. */
function Barras({ valores, datas, nome, semanal }: { valores: number[]; datas: string[]; nome: string; semanal: boolean }) {
  const [ref, w] = useLargura<HTMLDivElement>();
  const [hov, setHov] = useState<number | null>(null);
  const H = 240, padL = 40, padB = 26, padT = 12;
  const max = Math.max(1, ...valores);
  const passo = Math.pow(10, Math.floor(Math.log10(max)));
  const topo = [1, 2, 2.5, 5, 10].map((m) => m * passo).find((v) => v >= max) || max;
  const ticks = [0, topo / 2, topo];
  const n = valores.length, iw = Math.max(10, w - padL - 4), bw = iw / n, gap = Math.min(2, bw * .25);
  const y = (v: number) => padT + (H - padT - padB) * (1 - v / topo);
  const onMove = (ev: React.PointerEvent<SVGSVGElement>) => {
    const r = ev.currentTarget.getBoundingClientRect();
    const i = Math.floor((ev.clientX - r.left - padL) / bw);
    setHov(i >= 0 && i < n ? i : null);
  };
  const rotulo = (i: number) => (semanal ? `semana de ${ddmm(datas[i])}` : new Date(datas[i] + "T12:00:00Z").toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit", timeZone: "UTC" }));
  const marcas = n <= 1 ? [0] : [0, Math.floor((n - 1) / 2), n - 1];
  return (
    <div className="pn-chart" ref={ref}>
      <svg width={w} height={H} onPointerMove={onMove} onPointerLeave={() => setHov(null)} role="img" aria-label={`${nome} por ${semanal ? "semana" : "dia"}`}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={padL} x2={w} y1={y(t)} y2={y(t)} className="pn-grid" />
            <text x={padL - 8} y={y(t) + 4} textAnchor="end" className="pn-ax">{fmt(Math.round(t))}</text>
          </g>
        ))}
        {valores.map((v, i) => {
          const x = padL + i * bw + gap / 2, bh = Math.max(v > 0 ? 2 : 0, y(0) - y(v)), ww = Math.max(1, bw - gap), r = Math.min(4, ww / 2, bh);
          return v > 0 ? (
            <path key={i} className={`pn-bar${hov === i ? " on" : ""}`}
              d={`M${x},${y(0)} V${y(0) - bh + r} Q${x},${y(0) - bh} ${x + r},${y(0) - bh} H${x + ww - r} Q${x + ww},${y(0) - bh} ${x + ww},${y(0) - bh + r} V${y(0)} Z`} />
          ) : null;
        })}
        {marcas.map((i) => <text key={i} x={padL + i * bw + bw / 2} y={H - 6} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} className="pn-ax">{ddmm(datas[i])}</text>)}
        {hov !== null && <line x1={padL + hov * bw + bw / 2} x2={padL + hov * bw + bw / 2} y1={padT} y2={y(0)} className="pn-cross" />}
      </svg>
      {hov !== null && (
        <div className="pn-tip" style={{ left: Math.min(Math.max(padL + hov * bw + bw / 2, 70), w - 70), top: Math.max(0, y(valores[hov]) - 58) }}>
          <b>{fmt(valores[hov])}</b> {nome.toLowerCase()}<br /><span>{rotulo(hov)}</span>
        </div>
      )}
    </div>
  );
}

function Spark({ v }: { v: number[] }) {
  const w = 120, h = 34, max = Math.max(1, ...v);
  const pts = v.map((x, i) => `${(i / Math.max(1, v.length - 1)) * w},${h - 3 - (x / max) * (h - 6)}`).join(" ");
  return <svg width={w} height={h} className="pn-spark" aria-hidden="true"><polyline points={pts} /></svg>;
}

function Ranking({ itens, total, vazio }: { itens: [string, number, string?][]; total?: number; vazio: string }) {
  if (!itens.length) return <p className="meta" style={{ margin: 0 }}>{vazio}</p>;
  const max = Math.max(...itens.map((i) => i[1]));
  return (
    <ol className="pn-rank">
      {itens.map(([nome, n, extra]) => (
        <li key={nome}>
          <div className="pn-rank-t"><span>{nome}</span><b>{fmt(n)}{extra ? <small> {extra}</small> : total ? <small> {pct(n, total)}</small> : null}</b></div>
          <div className="pn-track"><i style={{ width: `${(n / max) * 100}%` }} /></div>
        </li>
      ))}
    </ol>
  );
}

function EventosAgregados({ eventos }: { eventos: [string, number][] }) {
  const maximo = Math.max(1, ...eventos.map(([, total]) => total));
  return (
    <ol className="pn-funil">
      {eventos.map(([nome, n]) => (
        <li key={nome}>
          <div className="pn-rank-t"><span>{nome}</span><b>{fmt(n)}</b></div>
          <div className="pn-track big"><i style={{ width: `${(n / maximo) * 100}%` }} /></div>
        </li>
      ))}
    </ol>
  );
}

function Acessos({ paginas, total }: { paginas: [string, number][]; total: number }) {
  const [todas, setTodas] = useState(false);
  const [busca, setBusca] = useState("");
  const q = busca.trim().toLowerCase();
  const lista = paginas.filter(([k]) => !q || k.includes(q) || nomePagina(k).toLowerCase().includes(q));
  const vis = todas || q ? lista : lista.slice(0, 15);
  return (
    <section className="card">
      <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
        <h3 style={{ margin: 0 }}>Acessos por página</h3>
        <span className="meta">{fmt(total)} páginas vistas · {fmt(paginas.length)} páginas diferentes</span>
      </div>
      {paginas.length ? (
        <>
          <input className="pn-busca" type="search" placeholder="Buscar página (ex.: vivas, fluencia, apostila)" value={busca} onChange={(e) => setBusca(e.target.value)} aria-label="Buscar página" />
          <Ranking itens={vis.map(([k, n]) => [nomePagina(k), n] as [string, number])} total={total} vazio="Nenhuma página com esse nome." />
          {!q && lista.length > 15 && <button type="button" className="link-btn" onClick={() => setTodas(!todas)}>{todas ? "Mostrar menos" : `Ver todas as ${lista.length} páginas`}</button>}
        </>
      ) : <p className="meta" style={{ margin: 0 }}>A contagem por página começa a aparecer depois que o arquivo <code>supabase/acessos.sql</code> for rodado no Supabase.</p>}
    </section>
  );
}

type Venda = { d: string; p: string | null; s: string | null; v: number | null; l: number | null; m: string | null; o: string | null };
const brl = (n: number | null) => n === null ? "Indisponível" : n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const chaveNome = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[:·]/)[0].trim();

/** Vendas que a Kiwify avisou pelo webhook, cruzadas com os cliques em Comprar do site. */
function VendasCard({ vendas, falta, cliques }: { vendas: Venda[] | null; falta: boolean; cliques: Map<string, number> }) {
  const pagas = (vendas || []).filter((x) => /^(paid|approved|order_approved|aprovado)$/i.test(x.s?.trim() || ""));
  const totalBruto = pagas.every((x) => x.v !== null) ? soma(pagas.map((x) => x.v!)) : null;
  const totalLiquido = pagas.every((x) => x.l !== null) ? soma(pagas.map((x) => x.l!)) : null;
  const reemb = (vendas || []).filter((x) => /refund|reembols|chargeback/i.test(x.s || ""));
  const pend = (vendas || []).filter((x) => /waiting|pending|pix_created|boleto/i.test(x.s || ""));
  const nomeSlug = new Map([...APOSTILAS, ...KITS].map((a) => [chaveNome(a.titulo), a.slug]));
  const porProduto = new Map<string, { n: number; v: number | null; slug?: string }>();
  pagas.forEach((venda) => {
    const nome = venda.p || "Produto não informado";
    const grupo = porProduto.get(nome) ?? { n: 0, v: 0, slug: nomeSlug.get(chaveNome(nome)) };
    grupo.n++;
    grupo.v = grupo.v === null || venda.v === null ? null : grupo.v + venda.v;
    porProduto.set(nome, grupo);
  });
  const porOrigem = new Map<string, number>();
  pagas.forEach(({ o }) => {
    const nome = o ? nomeAtribuicao(o) : "Origem não informada";
    porOrigem.set(nome, (porOrigem.get(nome) ?? 0) + 1);
  });
  return (
    <section className="card">
      <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
        <h3 style={{ margin: 0 }}>Vendas (Kiwify)</h3>
        {pagas.length > 0 && <span className="meta">{pagas.length} {pagas.length === 1 ? "venda" : "vendas"} · Bruto {brl(totalBruto)} · Líquido Kiwify {brl(totalLiquido)}</span>}
      </div>
      {falta ? (
        <p className="meta" style={{ margin: 0 }}>Para ver as vendas aqui, rode uma vez no Supabase o arquivo <code>supabase/periodo-painel.sql</code> após instalar a tabela de vendas e ligue o webhook da Kiwify.</p>
      ) : !pagas.length ? (
        <p className="meta" style={{ margin: 0 }}>Nenhuma venda aprovada no período.{pend.length ? ` ${pend.length} aguardando pagamento.` : ""}</p>
      ) : (
        <>
          <div className="pn-table-wrap"><table className="pn-table"><thead><tr><th>Produto</th><th>Vendas</th><th>Valor</th><th>Cliques em Comprar</th></tr></thead><tbody>
            {[...porProduto.entries()].sort((a, b) => b[1].n - a[1].n).map(([k, o]) => (
              <tr key={k}><td>{k}</td><td>{o.n}</td><td>{brl(o.v)}</td><td>{o.slug ? (cliques.get(o.slug) || 0) : "—"}</td></tr>
            ))}
          </tbody></table></div>
          <p className="meta" style={{ margin: 0 }}>De onde vieram: {[...porOrigem.entries()].sort((a, b) => b[1] - a[1]).map(([o, n]) => `${o} (${n})`).join(" · ")}</p>
          {(pend.length > 0 || reemb.length > 0) && <p className="meta" style={{ margin: 0 }}>{pend.length ? `${pend.length} aguardando pagamento` : ""}{pend.length && reemb.length ? " · " : ""}{reemb.length ? `${reemb.length} reembolsadas` : ""}</p>}
        </>
      )}
    </section>
  );
}

/** O que foi baixado em cada dia: um dia por linha, abrindo a lista de materiais daquele dia. */
type DownloadDia = { d: string; k: string; n: number };
type SerieDownloads = { inicio: string | null; linhas: DownloadDia[] };

function DownloadsPorDia({ linhas, falta = false, iniciados = false }: {
  linhas: DownloadDia[] | null; falta?: boolean; iniciados?: boolean;
}) {
  const [todos, setTodos] = useState(false);
  const dias = useMemo(() => {
    const m = new Map<string, Map<string, number>>();
    (linhas || []).forEach(({ d, k, n }) => {
      const nome = k ? nomeDetalhe("baixou", k) : "Material não identificado";
      const dia = m.get(d) || new Map<string, number>();
      dia.set(nome, (dia.get(nome) || 0) + n);
      m.set(d, dia);
    });
    return [...m.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1))
      .map(([d, it]) => ({ d, itens: [...it.entries()].sort((a, b) => b[1] - a[1]), total: soma([...it.values()]) }));
  }, [linhas]);
  const vis = todos ? dias : dias.slice(0, 10);
  const dia = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit", timeZone: "UTC" });
  return (
    <section className="card">
      <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
        <h3 style={{ margin: 0 }}>{iniciados ? "O que foi baixado por dia" : "Cliques em PDF por dia (histórico)"}</h3>
        {dias.length > 0 && <span className="meta">{fmt(soma(dias.map((x) => x.total)))} {iniciados ? "downloads iniciados" : "cliques"} em {fmt(dias.length)} {dias.length === 1 ? "dia" : "dias"}</span>}
      </div>
      {falta ? (
        <p className="meta" style={{ margin: 0 }}>Para ver esta lista, rode uma vez no Supabase (SQL Editor › New query › Run) o arquivo <code>supabase/periodo-painel.sql</code> e clique em Atualizar.</p>
      ) : !dias.length ? (
        <p className="meta" style={{ margin: 0 }}>{iniciados ? "Nenhum download iniciado no período." : "Nenhum clique histórico no período."}</p>
      ) : (
        <>
          <div className="pn-dias">
            {vis.map((x, i) => (
              <details key={x.d} className="pn-dia" open={i === 0}>
                <summary><span>{dia(x.d)}</span><b>{fmt(x.total)} <small>{iniciados ? (x.total === 1 ? "download iniciado" : "downloads iniciados") : (x.total === 1 ? "clique" : "cliques")}</small></b></summary>
                <Ranking itens={x.itens} total={x.total} vazio="" />
              </details>
            ))}
          </div>
          {dias.length > 10 && <button type="button" className="link-btn" onClick={() => setTodos(!todos)}>{todos ? "Mostrar menos" : `Ver todos os ${dias.length} dias`}</button>}
        </>
      )}
    </section>
  );
}

type Familias = {
  limiar_engajada: number; cadastradas: number; cadastradas_periodo: number; ativadas: number; ativadas_periodo: number;
  ativas: number; recorrentes: number; engajadas: number; ativas7: number; ativas30: number; visitaram: number;
  compradoras: number; compradoras_periodo: number; compradoras_recorrentes: number; pedidos_sem_comprador: number;
  por_tipo: Record<string, number>; semanas: { s: string; n: number }[];
};
const USO_NOME: Record<string, string> = {
  download: "baixaram materiais", impressao: "imprimiram fichas de mão na massa", teste_fluencia: "fizeram o teste de fluência",
  teste_cf: "fizeram o teste de consciência fonológica", diagnostico: "fizeram o diagnóstico", olhar_atento: "usaram o Olhar Atento",
  laboratorio: "jogaram um Laboratório", diario: "usaram o diário ou marcaram temas", plano: "pediram ou criaram um plano", comunidade: "participaram da Comunidade",
};

/** Famílias por estágio: do cadastro à compra recorrente. */
function FunilFamilias({ f, periodo }: { f: Familias; periodo: string }) {
  const pct = (n: number) => (f.cadastradas ? ` · ${Math.round((100 * n) / f.cadastradas)}%` : "");
  const etapas: [string, number, string, string][] = [
    ["Cadastradas", f.cadastradas, `criaram uma conta (${fmt(f.cadastradas_periodo)} no período)`, "total"],
    ["Ativadas", f.ativadas, `já fizeram a primeira atividade relevante (${fmt(f.ativadas_periodo)} pela primeira vez no período)`, "total"],
    ["Ativas", f.ativas, "usaram pelo menos um recurso pedagógico no período", "período"],
    ["Recorrentes", f.recorrentes, "usaram recursos em pelo menos 2 dias diferentes no período", "período"],
    ["Engajadas", f.engajadas, `usaram recursos em ${f.limiar_engajada} dias diferentes ou mais no período (1 por semana, em média)`, "período"],
    ["Compradoras", f.compradoras, `fizeram uma compra aprovada (${fmt(f.compradoras_periodo)} no período)`, "total"],
    ["Compradoras recorrentes", f.compradoras_recorrentes, "fizeram mais de uma compra aprovada", "total"],
  ];
  return (
    <section className="card">
      <h3 style={{ margin: 0 }}>Famílias por estágio</h3>
      <div className="pn-funil">
        {etapas.map(([nome, n, desc, quando]) => (
          <div key={nome}>
            <span className="pn-funil-b" style={{ width: `${f.cadastradas ? Math.max(2, (100 * n) / f.cadastradas) : 0}%` }} />
            <b>{fmt(n)}</b>
            <span><strong>{nome}</strong>{pct(n)} · {desc} <small>({quando === "total" ? "desde o início" : periodo})</small></span>
          </div>
        ))}
      </div>
      <div className="pn-uso">
        <div><b>{fmt(f.ativas7)}</b><span>ativas nos últimos 7 dias</span></div>
        <div><b>{fmt(f.ativas30)}</b><span>ativas nos últimos 30 dias</span></div>
        <div><b>{fmt(f.visitaram)}</b><span>entraram no site com a conta no período</span></div>
      </div>
      {Object.keys(f.por_tipo).length > 0 && (<>
        <h4 style={{ margin: "8px 0 0" }}>O que as famílias ativas usaram no período</h4>
        <div className="pn-uso">
          {Object.entries(f.por_tipo).sort((a, b) => b[1] - a[1]).map(([t, n]) => (
            <div key={t}><b>{fmt(n)}</b><span>{USO_NOME[t] || t}</span></div>
          ))}
        </div>
      </>)}
      <p className="meta" style={{ margin: 0 }}>Famílias ativas por semana (da mais antiga para a atual): {f.semanas.map((s) => fmt(s.n)).join(" · ")}</p>
      <p className="meta" style={{ margin: 0 }}>
        Recurso pedagógico = com a conta aberta, baixar material, imprimir uma ficha, fazer um teste (fluência, consciência
        fonológica ou diagnóstico), usar o Olhar Atento, jogar um Laboratório, registrar no diário, marcar um tema, pedir ou
        criar um plano ou participar da Comunidade. Só visitar não conta, e a sua conta fica de fora. Downloads, testes e
        impressões passam a ser ligados à família a partir de 30/11/2026 (o teste de fluência tem histórico desde antes).
        Quem usa sem entrar na conta aparece só nos totais anônimos. Compradoras são contadas pelo e-mail da compra (embaralhado),
        tenham ou não conta no site{f.pedidos_sem_comprador ? `; ${fmt(f.pedidos_sem_comprador)} venda(s) antigas sem esse código ficam fora` : ""}.
      </p>
    </section>
  );
}

export default function Painel() {
  const { user, carregando } = useAtlas();
  const [periodo, setPeriodo] = useState("30");
  const [, rotuloPeriodo, dias, ate] = PERIODOS.find((x) => x[0] === periodo) || PERIODOS[3];
  const [dados, setDados] = useState<Dados | null>(null);
  const [erro, setErro] = useState("");
  const [buscando, setBuscando] = useState(false);
  const [metrica, setMetrica] = useState<string>("visita");
  const [hora, setHora] = useState("");
  const [baixados, setBaixados] = useState<DownloadDia[] | null>(null);
  const [serieDownloads, setSerieDownloads] = useState<SerieDownloads | null>(null);
  const [faltaInicioDownloads, setFaltaInicioDownloads] = useState(false);
  const [faltaBaixados, setFaltaBaixados] = useState(false);
  const [vendas, setVendas] = useState<Venda[] | null>(null);
  const [faltaVendas, setFaltaVendas] = useState(false);
  const [interno, setInterno] = useState(false);
  const [familias, setFamilias] = useState<Familias | null>(null);
  const admin = !!user?.email && user.email.toLowerCase() === ADMIN_EMAIL;

  const buscar = useCallback(async () => {
    if (!supabase || !admin) return;
    setBuscando(true);
    const [{ data, error }, b, v, f, inicio] = await Promise.all([
      supabase.rpc("painel_dados", { p_dias: dias, p_ate: ate }),
      supabase.rpc("painel_downloads", { p_dias: dias, p_ate: ate }),
      supabase.rpc("painel_vendas", { p_dias: dias, p_ate: ate }),
      supabase.rpc("painel_familias", { p_dias: dias, p_ate: ate }),
      supabase.rpc("painel_downloads_iniciados", { p_dias: dias, p_ate: ate }),
    ]);
    setFaltaVendas(!!v.error);
    setVendas(v.error ? null : (v.data as Venda[]));
    setFamilias(f.error ? null : (f.data as Familias));
    setSerieDownloads(inicio.error ? null : (inicio.data as SerieDownloads));
    setFaltaInicioDownloads(!!inicio.error);
    setBuscando(false);
    setFaltaBaixados(!!b.error); setBaixados(b.error ? null : (b.data as DownloadDia[]));
    if (error) { setErro(error.message); return; }
    setErro(""); setDados(data as Dados); setHora(new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
  }, [admin, dias, ate]);
  useEffect(() => { void buscar(); }, [buscar]);
  // Quem abre o painel é a administradora: este aparelho deixa de contar nas estatísticas.
  useEffect(() => { if (!admin) return; if (!ehInterno()) marcarInterno(true); setInterno(ehInterno()); }, [admin]);
  // Depois de abrir (ou de trocar o período), só atualiza quando você clica em Atualizar.

  const calc = useMemo(() => {
    if (!dados) return null;
    const N = dados.dias, ini0 = addDias(dados.inicio, -N);
    const datas = Array.from({ length: 2 * N }, (_, i) => addDias(ini0, i));
    const idx = new Map(datas.map((d, i) => [d, i]));
    const serie: Record<string, number[]> = {};
    const add = (e: string, d: string, n: number) => { const i = idx.get(d); if (i === undefined) return; (serie[e] ||= Array(2 * N).fill(0))[i] += n; };
    dados.serie.forEach((l) => add(l.e, l.d, l.n));
    dados.contas.por_dia.forEach((l) => add("cadastros", l.d, l.n));
    const de = (e: string) => serie[e] || Array(2 * N).fill(0);
    const atual = (e: string) => de(e).slice(N), antes = (e: string) => de(e).slice(0, N);
    const tot = (e: string) => soma(atual(e));
    const det = (e: string) => dados.detalhes.filter((x) => x.e === e).map((x) => [nomeDetalhe(e, x.k), x.n] as [string, number]);
    const juntar = (l: [string, number][]) => { const m = new Map<string, number>(); l.forEach(([k, n]) => m.set(k, (m.get(k) || 0) + n)); return [...m.entries()].sort((a, b) => b[1] - a[1]); };
    // origens
    const ori = new Map<string, Record<string, number>>();
    dados.origens.forEach((x) => { const o = ori.get(x.o) || {}; o[x.e] = (o[x.e] || 0) + x.n; ori.set(x.o, o); });
    const origens = [...ori.entries()].map(([o, v]) => ({ o, v })).sort((a, b) => (b.v.visita || 0) - (a.v.visita || 0) || soma(Object.values(b.v)) - soma(Object.values(a.v)));
    // apostilas: vistas x cliques em comprar
    const vistas = new Map(dados.detalhes.filter((x) => x.e === "viu_apostila").map((x) => [x.k, x.n]));
    const compras = new Map(dados.detalhes.filter((x) => x.e === "comprar").map((x) => [x.k, x.n]));
    const slugs = [...new Set([...vistas.keys(), ...compras.keys()])].filter((s) => APOSTILAS.some((a) => a.slug === s) || KITS.some((k) => k.slug === s));
    const apostilas = slugs.map((s) => ({ s, nome: NOMES[s] || s, v: vistas.get(s) || 0, c: compras.get(s) || 0 })).sort((a, b) => b.c - a.c || b.v - a.v);
    const gratisVistos = [...vistas.entries()].filter(([s]) => GRATUITOS.some((g) => g.slug === s)).map(([s, n]) => [NOMES[s] || s, n] as [string, number]).sort((a, b) => b[1] - a[1]);
    const detMap = (e: string) => { const m = new Map<string, number>(); dados.detalhes.filter((x) => x.e === e).forEach((x) => m.set(x.k, (m.get(x.k) || 0) + x.n)); return m; };
    const paginas = [...detMap("pagina").entries()].sort((a, b) => b[1] - a[1]);
    const pg = detMap("pagina"), jog = detMap("viva_jogou"), tre = detMap("viva_treino"), che = detMap("viva_chefao");
    const vivas = VIVAS.filter((x) => x.slug).map((x) => ({ slug: x.slug, nome: x.titulo, e: x.e, tema: x.tema, ac: pg.get(`/vivas/${x.slug}`) || 0, jog: jog.get(x.slug) || 0, tre: tre.get(x.slug) || 0, che: che.get(x.slug) || 0, hist: dados.historico?.chefao?.[x.titulo] || 0 }))
      .sort((a, b) => b.ac - a.ac || b.jog - a.jog);
    const fichas = [...detMap("olhar_ficha").entries()].map(([k, n]) => [FICHAS.find((f) => f.id === k)?.titulo || k, n] as [string, number]).sort((a, b) => b[1] - a[1]);
    const detalheLab = (evento: string, slug: string) => soma(dados.detalhes
      .filter(({ e, k }) => e === evento && (k === slug || k.startsWith(slug + "/"))).map(({ n }) => n));
    const laboratorios = novosPublicados.map(({ slug, nome, href }) => ({
      slug, nome, href, acessos: detalheLab("lab_visualizacao", slug), interacoes: detalheLab("lab_inicio", slug),
      desafios: detalheLab("lab_desafio_inicio", slug), acertos: detalheLab("lab_desafio_fim", slug),
      compartilhamentos: detalheLab("lab_compartilhar", slug), produtos: detalheLab("lab_produto", slug),
    })).sort((a, b) => b.acessos - a.acessos || b.interacoes - a.interacoes);
    return { N, datas, atual, antes, tot, det, juntar, origens, apostilas, gratisVistos, paginas, vivas, fichas, pg, laboratorios, central: detalheLab("lab_visualizacao", "central") };
  }, [dados]);

  if (carregando) return <div className="wrap pn"><p className="status">Carregando…</p></div>;
  if (!user) return <div className="wrap pn"><h1>Painel do Atlas</h1><p>Área restrita. <Link href="/entrar?volta=/painel">Entrar</Link></p></div>;
  if (!admin) return <div className="wrap pn"><h1>Painel do Atlas</h1><p>Esta área é só da administradora do site.</p></div>;

  const semFuncao = /painel_dados|function/i.test(erro);
  const m = METRICAS.find((x) => x.k === metrica)!;
  let valores: number[] = [], datas: string[] = [], semanal = false;
  if (calc) {
    valores = calc.atual(metrica); datas = calc.datas.slice(calc.N);
    if (calc.N > 90) { semanal = true; const v: number[] = [], d: string[] = []; for (let i = valores.length; i > 0; i -= 7) { const a = Math.max(0, i - 7); v.unshift(soma(valores.slice(a, i))); d.unshift(datas[a]); } valores = v; datas = d; }
  }
  const inicioDownloads = serieDownloads?.inicio;
  const datasDownloads = inicioDownloads && calc
    ? calc.datas.slice(calc.N).filter((data) => data >= inicioDownloads)
    : [];
  const porDia = new Map<string, number>();
  const porMaterial: [string, number][] = [];
  for (const { d, k, n } of serieDownloads?.linhas ?? []) {
    porDia.set(d, (porDia.get(d) ?? 0) + n);
    porMaterial.push([k ? nomeDetalhe("baixou", k) : "Material não identificado", n]);
  }
  const totalDownloads = soma([...porDia.values()]);
  const pend = (r: Record<string, number> | undefined) => (r?.novo || 0);

  return (
    <div className="wrap pn">
      <header className="pn-head">
        <div>
          <p className="eyebrow-i" style={{ margin: 0 }}>Só você vê esta página</p>
          <h1>Painel do Atlas</h1>
          {dados && <p className="meta" style={{ margin: 0 }}><b>{rotuloPeriodo}</b> · {dados.inicio === dados.hoje ? ddmm(dados.hoje) : `${ddmm(dados.inicio)} a ${ddmm(dados.hoje)}`} · atualizado às {hora} · clique em Atualizar para ver os números novos</p>}
          <p className="meta" style={{ margin: 0 }}>{interno ? <>Este aparelho não entra nas estatísticas. <button type="button" className="link-btn" onClick={() => { marcarInterno(false); setInterno(false); }}>Voltar a contar</button></> : <>Este aparelho está contando nas estatísticas. <button type="button" className="link-btn" onClick={() => { marcarInterno(true); setInterno(true); }}>Não contar</button></>}</p>
        </div>
        <div className="pn-ctrl">
          <Link className="btn small ghost" href="/painel/clientes">Contas e PDFs</Link>
          <Link className="btn small ghost" href="/painel/emails">E-mails</Link>
          <Link className="btn small" href="/painel/negocios">Gestão e Negócios</Link>
          <div className="seg" role="group" aria-label="Período">
            {PERIODOS.map(([id, r]) => <button key={id} type="button" aria-pressed={periodo === id} onClick={() => setPeriodo(id)}>{r}</button>)}
          </div>
          <button type="button" className="btn small ghost" onClick={() => void buscar()} disabled={buscando}>{buscando ? "Atualizando…" : "Atualizar"}</button>
        </div>
      </header>

      {erro && (semFuncao ? (
        <div className="card warn-card">
          <h3 style={{ margin: 0 }}>Falta um passo no Supabase</h3>
          <p style={{ margin: 0 }}>O painel lê os números por uma função protegida que ainda não existe no banco. No Supabase, abra <b>SQL Editor › New query</b>, cole o conteúdo do arquivo <code>supabase/periodo-painel.sql</code> do projeto e clique em <b>Run</b>. Depois, clique em Atualizar aqui.</p>
          <p className="meta" style={{ margin: 0 }}>Detalhe técnico: {erro}</p>
        </div>
      ) : <p className="warn">{erro}</p>)}

      {calc && dados && (
        <>
          <section className="pn-hoje" aria-label="Hoje">
            <span className="pn-hoje-t">Hoje</span>
            {([["visita", "entradas por sessão"], ["pagina", "páginas vistas"], ["cadastros", "cadastros"], ["baixou", "cliques em PDF (histórico)"], ["comprar", "cliques em Comprar"], ["diag_fim", "diagnósticos"]] as [string, string][]).map(([k, nome]) => {
              const v = calc.atual(k), h = v[v.length - 1] || 0, o = v[v.length - 2] || 0;
              return <span key={k} className="pn-hoje-i"><b>{fmt(h)}</b> {nome}<small>{o ? ` · ontem ${fmt(o)}` : ""}</small></span>;
            })}
          </section>

          <section className="pn-kpis" aria-label="Resumo do período">
            {METRICAS.map((x) => {
              const a = calc.tot(x.k), b = soma(calc.antes(x.k));
              const historico = x.k === "baixou";
              const d = !historico && b ? Math.round(((a - b) / b) * 100) : null;
              return (
                <button key={x.k} type="button" className={`pn-kpi${metrica === x.k ? " on" : ""}`} onClick={() => setMetrica(x.k)} aria-pressed={metrica === x.k}>
                  <span className="pn-kpi-n">{x.nome}</span>
                  <b>{fmt(a)}</b>
                  <span className="pn-kpi-d">{historico ? "Série histórica" : d === null ? (a ? "novo no período" : "sem dados ainda") : `${d >= 0 ? "▲" : "▼"} ${Math.abs(d)}% vs. ${calc.N === 1 ? "o dia anterior" : `${calc.N} dias antes`}`}</span>
                  <Spark v={calc.atual(x.k)} />
                </button>
              );
            })}
          </section>

          <section className="card pn-main">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
              <h2>{m.nome} por {semanal ? "semana" : "dia"}</h2>
              <span className="meta">{m.ajuda} · total {fmt(soma(valores))}</span>
            </div>
            <Barras valores={valores} datas={datas} nome={m.nome} semanal={semanal} />
          </section>

          <section className="pn-grid2">
            <div className="card">
              <h3 style={{ margin: 0 }}>Eventos de interesse em produtos</h3>
              <EventosAgregados eventos={[["Entradas por sessão", calc.tot("visita")], ["Visualizações de apostilas ou kits", calc.tot("viu_apostila")], ["Cliques em Comprar", calc.tot("comprar")]]} />
              <p className="meta" style={{ margin: 0 }}>Totais independentes. Cada evento pode ocorrer em sessões diferentes.</p>
            </div>
            <div className="card">
              <h3 style={{ margin: 0 }}>Eventos de diagnóstico e cadastro</h3>
              <EventosAgregados eventos={[["Entradas por sessão", calc.tot("visita")], ["Inícios de diagnóstico", calc.tot("diag_inicio")], ["Conclusões de diagnóstico", calc.tot("diag_fim")], ["Cadastros", calc.tot("cadastros")]]} />
            </div>
          </section>

          <Aquisicao dias={dias} ate={ate} origens={dados.origens} vendas={vendas} />

          {([true, false] as const).map((sessao) => {
            const origens = calc.origens.filter(({ o }) => !o.startsWith("c1|") && o.startsWith("v2|") === sessao);
            return (
          <section className="card" key={String(sessao)}>
            <h3 style={{ margin: 0 }}>{sessao ? "Aquisição da sessão" : "Origens históricas"}</h3>
            {origens.length ? (
              <div className="pn-table-wrap">
                <table className="pn-table">
                  <thead><tr><th>Origem</th><th>Entradas por sessão</th>{!sessao && <th>Cadastros</th>}<th>{sessao ? "Downloads iniciados" : "Cliques em PDF (histórico)"}</th><th>Comprar</th></tr></thead>
                  <tbody>
                    {origens.slice(0, 12).map(({ o, v }) => {
                      const maxV = Math.max(1, ...origens.map((x) => x.v.visita || 0));
                      return (
                        <tr key={o}>
                          <td><span className="pn-ori">{sessao ? nomeAtribuicao(o) : nomeOrigem(o)}</span><span className="pn-track sm"><i style={{ width: `${((v.visita || 0) / maxV) * 100}%` }} /></span></td>
                          <td>{fmt(v.visita || 0)}</td>{!sessao && <td>{fmt(v.cadastro || 0)}</td>}<td>{fmt(v[sessao ? "download_iniciado" : "baixou"] || 0)}</td><td>{fmt(v.comprar || 0)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : <p className="meta" style={{ margin: 0 }}>Ainda sem eventos de origem no período.</p>}
            <p className="meta" style={{ margin: 0 }}>{sessao
              ? <>Origem da sessão da aba. Inclui fonte, meio, campanha e conteúdo quando informados. {dados.origens_desde && <>Primeiro registro em {new Date(dados.origens_desde + "T12:00:00Z").toLocaleDateString("pt-BR", { timeZone: "UTC" })}.</>}</>
              : "Regra anterior com última origem lembrada por até 30 dias. A série histórica usa uma definição diferente da aquisição da sessão."}</p>
          </section>
            );
          })}

          <section className="card">
            <h3>Origem dos cadastros</h3>
            <p className="meta">Recupera a aquisição guardada ao pedir o link de acesso no mesmo navegador. {dados.cadastro_origem_desde && <>Primeiro registro da nova regra em {ddmm(dados.cadastro_origem_desde)}.</>}</p>
            <Ranking itens={calc.origens.filter(({ o, v }) => o.startsWith("c1|") && v.cadastro > 0)
              .sort((a, b) => b.v.cadastro - a.v.cadastro).slice(0, 12)
              .map(({ o, v }) => [nomeAtribuicao(o), v.cadastro])} vazio="Nenhum cadastro com a nova regra no período." />
          </section>
          <Acessos paginas={calc.paginas} total={calc.tot("pagina")} />

          <section className="pn-grid2">
            <div className="card">
              <h3 style={{ margin: 0 }}>🎙️ Teste de fluência</h3>
              <EventosAgregados eventos={[["Abriram a página", calc.pg.get("/fluencia") || 0], ["Começaram o teste", calc.tot("fluencia_inicio")], ["Terminaram o teste", calc.tot("fluencia_fim")]]} />
              <FluenciaPerfis detalhes={dados.detalhes.filter((x) => x.e === "fluencia_fim")} />
              {dados.historico && <p className="pn-hist">Desde o início: <b>{fmt(dados.historico.fluencia_testes)}</b> testes salvos no histórico, de <b>{fmt(dados.historico.fluencia_criancas)}</b> crianças (só famílias com conta salvam).</p>}
            </div>
            <FunilFluencia origens={dados.origens} detalhes={dados.detalhes} acessos={calc.pg.get("/fluencia") || 0} vendas={vendas} />
            <div className="card">
              <h3 style={{ margin: 0 }}>👁️ Olhar Atento</h3>
              <EventosAgregados eventos={[["Abriram a página", calc.pg.get("/olhar-atento") || 0], ["Crianças com respostas", calc.tot("olhar_inicio")], ["Fichas terminadas", calc.tot("olhar_ficha")], ["Abriram o relatório", calc.tot("olhar_relatorio")]]} />
              {calc.fichas.length > 0 && <><p className="meta" style={{ margin: "6px 0 0" }}>Fichas mais terminadas</p><Ranking itens={calc.fichas.slice(0, 6)} vazio="" /></>}
              <p className="meta" style={{ margin: 0 }}>As respostas ficam só no navegador da família; aqui chega apenas a contagem.</p>
            </div>
          </section>

          <GeradoresPainel detalhes={dados.detalhes} origens={dados.origens} vendas={vendas} />

          <section className="card">
            <h3 style={{ margin: 0 }}>Central de Laboratórios</h3>
            <p><Link href={CENTRAL}>Aberturas da central</Link> <b>{fmt(calc.central)}</b></p>
            {calc.laboratorios.some((lab) => lab.acessos || lab.interacoes || lab.desafios) ? <div className="pn-table-wrap">
              <table className="pn-table">
                <thead><tr><th>Simulador</th><th>Aberturas</th><th>Interações iniciais</th><th>Início por abertura</th><th>Desafios iniciados</th><th>Acertos por início</th><th>Compartilhamentos</th><th>Cliques em materiais</th></tr></thead>
                <tbody>{calc.laboratorios.map((lab) => <tr key={lab.slug}>
                  <td><Link href={lab.href}>{lab.nome}</Link></td><td>{fmt(lab.acessos)}</td><td>{fmt(lab.interacoes)}</td>
                  <td>{pct(lab.interacoes, lab.acessos)}</td><td>{fmt(lab.desafios)}</td><td>{pct(lab.acertos, lab.desafios)}</td>
                  <td>{fmt(lab.compartilhamentos)}</td><td>{fmt(lab.produtos)}</td>
                </tr>)}</tbody>
              </table>
            </div> : <p className="meta">Ainda não há eventos dos simuladores no período.</p>}
            <p className="meta">As taxas usam os totais de eventos do período. A origem das visitas aparece no painel de aquisição e os PDFs nos downloads iniciados.</p>
          </section>

          <section className="card">
            <h3 style={{ margin: 0 }}>✨ Fases Vivas</h3>
            <div className="pn-table-wrap">
              <table className="pn-table">
                <thead><tr><th>Fase</th><th>Acessos</th><th>Começaram a jogar</th><th>Chegaram ao treino</th><th>Venceram o chefão</th><th>Chefão desde o início*</th></tr></thead>
                <tbody>
                  {calc.vivas.map((x) => (
                    <tr key={x.slug}><td><b>{x.e} {x.nome}</b><br /><small className="meta">{x.tema}</small></td><td>{fmt(x.ac)}</td><td>{fmt(x.jog)}</td><td>{fmt(x.tre)}</td><td>{fmt(x.che)}</td><td>{fmt(x.hist)}</td></tr>
                  ))}
                  <tr className="pn-total"><td>Total</td><td>{fmt(soma(calc.vivas.map((x) => x.ac)))}</td><td>{fmt(soma(calc.vivas.map((x) => x.jog)))}</td><td>{fmt(soma(calc.vivas.map((x) => x.tre)))}</td><td>{fmt(soma(calc.vivas.map((x) => x.che)))}</td><td>{fmt(soma(calc.vivas.map((x) => x.hist)))}</td></tr>
                </tbody>
              </table>
            </div>
            <p className="meta" style={{ margin: 0 }}>Começaram a jogar = passaram da capa; treino = entraram na tela 3 já com conta (1 vez por visita). *Vitórias registradas no diário por famílias com conta, contando antes de o painel medir.</p>
          </section>

          <section className="pn-grid2">
            <div className="card">
              <h3 style={{ margin: 0 }}>Apostilas e kits pagos</h3>
              {calc.apostilas.length ? (
                <div className="pn-table-wrap">
                  <table className="pn-table">
                    <thead><tr><th>Produto</th><th>Vistas</th><th>Comprar</th><th>Taxa</th></tr></thead>
                    <tbody>{calc.apostilas.slice(0, 12).map((a) => <tr key={a.s}><td>{a.nome}</td><td>{fmt(a.v)}</td><td>{fmt(a.c)}</td><td>{pct(a.c, a.v)}</td></tr>)}</tbody>
                  </table>
                </div>
              ) : <p className="meta" style={{ margin: 0 }}>Nenhuma apostila vista no período.</p>}
            </div>
            <div className="card">
              <h3 style={{ margin: 0 }}>Materiais com mais cliques (histórico)</h3>
              <Ranking itens={calc.juntar(calc.det("baixou")).slice(0, 8)} total={calc.tot("baixou")} vazio="Nenhum clique histórico no período." />
            </div>
          </section>

          <VendasCard vendas={vendas} falta={faltaVendas} cliques={new Map(dados.detalhes.filter((x) => x.e === "comprar").map((x) => [x.k, x.n]))} />
          <section className="card">
            <h3>Downloads iniciados</h3>
            {faltaInicioDownloads ? (
              <p className="meta">Medição indisponível. Verifique a migração <code>supabase/downloads-iniciados.sql</code>.</p>
            ) : !inicioDownloads ? (
              <p className="meta">A nova série ainda aguarda o primeiro download registrado.</p>
            ) : dados.hoje < inicioDownloads ? (
              <p className="meta">Período anterior ao primeiro registro da nova série.</p>
            ) : (
              <p><b>{fmt(totalDownloads)}</b> no período
                {dados.inicio < inicioDownloads && " · cobertura parcial"}</p>
            )}
            {inicioDownloads && <p className="meta">Primeiro registro em {new Date(inicioDownloads + "T12:00:00Z").toLocaleDateString("pt-BR", { timeZone: "UTC" })}.</p>}
            <p className="meta">A contagem registra o acionamento no navegador, sem confirmação de que o arquivo foi salvo.</p>
            <p>Formulários de acesso abertos para baixar: <b>{fmt(soma(dados.detalhes.filter((x) => x.e === "abriu_entrar" && x.k === "baixar-apostila").map((x) => x.n)))}</b></p>
          </section>
          {serieDownloads && datasDownloads.length > 0 && (
            <>
              <section className="card pn-main">
                <h3>Downloads iniciados por dia</h3>
                <Barras key={periodo} valores={datasDownloads.map((data) => porDia.get(data) ?? 0)}
                  datas={datasDownloads} nome="Downloads iniciados" semanal={false} />
              </section>
              <section className="card">
                <h3>Materiais com mais downloads iniciados</h3>
                <Ranking itens={calc.juntar(porMaterial).slice(0, 8)} total={totalDownloads} vazio="Nenhum download iniciado no período." />
              </section>
              <DownloadsPorDia linhas={serieDownloads.linhas} iniciados />
            </>
          )}
          <DownloadsPorDia linhas={baixados} falta={faltaBaixados} />
          <div className="grid2">
            <div className="card">
              <h3 style={{ margin: 0 }}>Recomendações clicadas</h3>
              <p className="meta" style={{ margin: 0 }}>Cliques em “Próximo passo”, guias para a família, ofertas e resultados dos testes (de onde › para onde).</p>
              <Ranking itens={calc.juntar(calc.det("recomendacao")).slice(0, 12)} total={calc.tot("recomendacao")} vazio="Nenhum clique em recomendação no período." />
            </div>
            <div className="card">
              <h3 style={{ margin: 0 }}>O que buscaram no site</h3>
              <Ranking itens={calc.juntar(calc.det("busca")).slice(0, 12)} total={calc.tot("busca")} vazio="Nenhuma busca no período." />
            </div>
          </div>

          <section className="pn-grid3">
            <div className="card">
              <h3 style={{ margin: 0 }}>Páginas de entrada</h3>
              <Ranking itens={calc.juntar(calc.det("visita")).slice(0, 8)} total={calc.tot("visita")} vazio="Sem entradas no período." />
            </div>
            <div className="card">
              <h3 style={{ margin: 0 }}>Gratuitos mais vistos</h3>
              <Ranking itens={calc.gratisVistos.slice(0, 8)} vazio="Nenhum gratuito visto no período." />
            </div>
            <div className="card">
              <h3 style={{ margin: 0 }}>Cliques na Loja</h3>
              <Ranking itens={calc.juntar(calc.det("loja")).slice(0, 8)} vazio="Nenhum clique na Loja no período." />
            </div>
          </section>

          {familias && <FunilFamilias f={familias} periodo={rotuloPeriodo.toLowerCase()} />}

          <section className="card">
            <h3 style={{ margin: 0 }}>Uso do diário e das trilhas</h3>
            <div className="pn-uso">
              <div><b>{fmt(dados.contas.entraram)}</b><span>já entraram pelo link</span></div>
              <div><b>{fmt(dados.contas.com_crianca)}</b><span>cadastraram criança</span></div>
              {!familias && <div><b>{fmt(dados.contas.ativas7)}</b><span>registraram no diário nos últimos 7 dias</span></div>}
              {!familias && <div><b>{fmt(dados.contas.ativas30)}</b><span>registraram no diário nos últimos 30 dias</span></div>}
              <div><b>{fmt(dados.uso.criancas)}</b><span>crianças cadastradas</span></div>
              <div><b>{fmt(dados.uso.temas_periodo)}</b><span>temas concluídos no período ({fmt(dados.uso.temas)} no total)</span></div>
              <div><b>{fmt(dados.uso.andamento)}</b><span>temas em andamento</span></div>
              <div><b>{fmt(dados.uso.livros)}</b><span>livros marcados como lidos</span></div>
              <div><b>{fmt(dados.uso.registros_periodo)}</b><span>registros no diário no período</span></div>
              <div><b>{fmt(Math.round(dados.uso.minutos_periodo / 60))} h</b><span>de estudo registradas no período</span></div>
              <div><b>{fmt(dados.uso.planos_ativos)}</b><span>planos de estudo ativos</span></div>
            </div>
            {!familias && <p className="meta" style={{ margin: 0 }}>Para ver as famílias por estágio (cadastrada, ativada, ativa, recorrente, engajada, compradora), rode o arquivo supabase/familias-ativas.sql.</p>}
          </section>

          <section className="pn-grid2">
            <Link href="/planejamento/pedidos" className="card pn-pend">
              <span className="pn-kpi-n">Pedidos de planejamento</span>
              <b>{fmt(pend(dados.pedidos.planejamento))} {pend(dados.pedidos.planejamento) === 1 ? "novo" : "novos"}</b>
              <span className="meta">{fmt(soma(Object.values(dados.pedidos.planejamento)))} no total · abrir a lista →</span>
            </Link>
            <Link href="/planejamento/montar" className="card pn-pend">
              <span className="pn-kpi-n">Montar planejamento</span>
              <b>Ficha, sugestão e publicar</b>
              <span className="meta">Ficha nova ou renovar um plano (inclusive o seu) · abrir →</span>
            </Link>
            <div className="card pn-pend">
              <span className="pn-kpi-n">Pedidos de apostila sob medida</span>
              <b>{fmt(pend(dados.pedidos.apostila))} {pend(dados.pedidos.apostila) === 1 ? "novo" : "novos"}</b>
              <span className="meta">{fmt(soma(Object.values(dados.pedidos.apostila)))} no total · chegam também por e-mail</span>
            </div>
            <DicasCard />
            <PerguntasCard />
            <ConquistasCard />
          </section>

          <p className="meta pn-nota">Contagem anônima, sem cookies, desde {dados.desde ? new Date(dados.desde + "T12:00:00Z").toLocaleDateString("pt-BR", { timeZone: "UTC" }) : "—"}. A entrada é registrada uma vez por sessão da aba. Os blocos de eventos mostram totais independentes. A série histórica de cliques em PDF fica separada dos downloads iniciados.</p>
        </>
      )}
    </div>
  );
}

/** Testes de fluência concluídos no período, por perfil, ano escolar e idade (detalhe "1a-iniciante-a2-i7"). */
/** Erros do formulário que dependem da pessoa (e não do sistema). */
const ERRO_DA_PESSOA = new Set(["email_invalido", "email", "limite"]);
const ERRO_NOME: Record<string, string> = {
  email_invalido: "e-mail incompleto (o navegador barrou)", email: "e-mail recusado pelo servidor", limite: "limite de envios do dia",
  envio: "falha no envio (Brevo)", banco: "falha no banco", indisponivel: "servidor sem configuração", rede: "sem conexão", dados: "dados do teste inválidos",
};

/**
 * Funil do teste de fluência: do acesso à venda, com filtro de origem (contagem anônima de eventos,
 * não de pessoas; aparelhos marcados como internos não entram). Separa abandono de falha técnica.
 */
function FunilFluencia({ origens, detalhes, acessos, vendas }: { origens: { o: string; e: string; n: number }[]; detalhes: { e: string; k: string; n: number }[]; acessos: number; vendas: Venda[] | null }) {
  const [origem, setOrigem] = useState("");
  const lista = [...new Set(origens.filter((x) => x.e === "fluencia_inicio").map((x) => x.o))].sort();
  const t = (e: string) => origens.filter((x) => x.e === e && (!origem || x.o === origem)).reduce((a, x) => a + x.n, 0);
  const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : "–");
  const ini = t("fluencia_inicio"), fim = t("fluencia_fim"), resumo = t("flu_resumo"), form = t("flu_form"), preench = t("flu_preench");
  const tent = t("flu_tentativa"), capt = t("flu_captura"), mkt = t("flu_marketing"), erros = t("flu_erro");
  const porMotivo = detalhes.filter((d) => d.e === "flu_erro");
  const errosPessoa = porMotivo.filter((d) => ERRO_DA_PESSOA.has(d.k)).reduce((a, d) => a + d.n, 0);
  const errosTecnicos = porMotivo.filter((d) => !ERRO_DA_PESSOA.has(d.k)).reduce((a, d) => a + d.n, 0);
  const enviados = origem ? null : t("flu_enviado");
  const vendasFunil = (vendas || []).filter((v) => /flu/i.test(v.o || "") && (!v.s || /(paid|approved|aprovad)/i.test(v.s)));
  const fat = vendasFunil.reduce((a, v) => (v.v === null || a === null ? null : a + v.v), 0 as number | null);
  const linhas: [string, string, string][] = [
    ["Abriram a página", origem ? "–" : fmt(acessos), ""],
    ["Começaram o teste", fmt(ini), ""],
    ["Terminaram o teste", fmt(fim), `conclusão ${pct(fim, ini)}`],
    ["Viram o resultado", fmt(resumo), ""],
    ["Clicaram no programa recomendado", fmt(t("flu_produto")), pct(t("flu_produto"), resumo)],
    ["Viram o formulário do plano (de fato na tela)", fmt(form), ""],
    ["Começaram a preencher", fmt(preench), pct(preench, form)],
    ["Tentaram enviar", fmt(tent), pct(tent, preench)],
    ["Planos enviados (e-mails captados)", fmt(capt), `captação ${pct(capt, fim)}`],
    ["Autorizaram marketing", fmt(mkt), `autorização ${pct(mkt, capt)}`],
  ];
  return (
    <div className="card">
      <h3 style={{ margin: 0 }}>🎯 Funil do teste de fluência</h3>
      {lista.length > 1 && (
        <label className="meta">Origem{" "}
          <select value={origem} onChange={(e) => setOrigem(e.target.value)}>
            <option value="">Todas</option>
            {lista.map((o) => <option key={o} value={o}>{o ? nomeAtribuicao(o) : "Direto / sem origem"}</option>)}
          </select>
        </label>
      )}
      <table className="pn-table"><tbody>
        {linhas.map(([l, v, x]) => <tr key={l}><td>{l}</td><td style={{ textAlign: "right" }}><b>{v}</b></td><td className="meta" style={{ textAlign: "right" }}>{x}</td></tr>)}
        <tr><td>Vendas atribuídas ao funil</td><td style={{ textAlign: "right" }}><b>{vendas ? fmt(vendasFunil.length) : "–"}</b></td><td className="meta" style={{ textAlign: "right" }}>{vendas ? brl(fat) : ""}</td></tr>
      </tbody></table>
      <h3 style={{ margin: "12px 0 4px", fontSize: "1rem" }}>Abandono ou falha?</h3>
      <ul className="dentro" style={{ margin: 0 }}>
        <li>Viram o formulário e não tocaram nele: <b>{fmt(Math.max(0, form - preench))}</b> (abandono)</li>
        <li>Começaram a preencher e não enviaram: <b>{fmt(Math.max(0, preench - tent))}</b> (abandono)</li>
        <li>Erros no envio: <b>{fmt(erros)}</b>{!origem && erros > 0 && <> · da pessoa: {fmt(errosPessoa)} · <b style={{ color: errosTecnicos ? "#b3302a" : undefined }}>técnicos: {fmt(errosTecnicos)}</b></>}</li>
        {!origem && enviados !== null && <li>Envios confirmados pelo servidor: <b>{fmt(enviados)}</b>{capt !== enviados ? " (diferença para os planos enviados: robôs barrados ou contagem do navegador bloqueada)" : ""}</li>}
      </ul>
      {!origem && porMotivo.length > 0 && <p className="meta" style={{ margin: 0 }}>Motivos: {porMotivo.map((d) => `${ERRO_NOME[d.k] || d.k} (${fmt(d.n)})`).join(" · ")}</p>}
      <p className="meta" style={{ margin: 0 }}>Contagem anônima de eventos, não de pessoas: quem faz o teste duas vezes conta duas. Aparelhos marcados como internos (o seu, depois de abrir o painel) não entram. Os passos do formulário começam a ser contados a partir da publicação do plano de 7 dias. Vendas atribuídas: compras na Kiwify que chegaram por um link dos e-mails do teste (campanha começando com “flu”).</p>
    </div>
  );
}

function FluenciaPerfis({ detalhes }: { detalhes: { k: string; n: number }[] }) {
  if (!detalhes.length) return null;
  const NOMES: Record<string, string> = { pre: "Pré-leitor", iniciante: "Leitor iniciante", fluente: "Leitor fluente" };
  const somar = (m: Map<string, number>, k: string, n: number) => m.set(k, (m.get(k) || 0) + n);
  const perfis = new Map<string, number>(), anos = new Map<string, number>(), idades = new Map<string, number>(), niveis = new Map<string, number>();
  const NIVEL: Record<string, string> = { "1": "1º e 2º ano", "2": "3º ano", "3": "4º e 5º ano" };
  for (const { k, n } of detalhes) {
    const [nf = "", pf = "", a = "", i = ""] = k.split("-");
    somar(niveis, NIVEL[nf.charAt(0)] || "outro", n);
    somar(perfis, NOMES[pf] || "Outro", n);
    const ano = a.startsWith("a") && a !== "ax" ? `${a.slice(1)}º ano` : "não registrado";
    somar(anos, ano, n);
    const idade = i.startsWith("i") && i !== "ix" ? (i === "i12" ? "12 anos ou mais" : i === "i5" ? "5 anos ou menos" : `${i.slice(1)} anos`) : (a ? "não informou" : "não registrado");
    somar(idades, idade, n);
  }
  const ord = (m: Map<string, number>) => [...m.entries()].sort((x, y) => y[1] - x[1]);
  const bloco = (t: string, m: Map<string, number>) => (
    <div><p className="meta" style={{ margin: "6px 0 2px" }}>{t}</p>
      <ul style={{ margin: 0, paddingLeft: 18, fontSize: ".9rem" }}>{ord(m).map(([k, n]) => <li key={k}>{k}: <b>{n}</b></li>)}</ul></div>
  );
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 8 }}>
      {bloco("Perfil", perfis)}{bloco("Texto usado", niveis)}{bloco("Ano escolar", anos)}{bloco("Idade", idades)}
    </div>
  );
}
