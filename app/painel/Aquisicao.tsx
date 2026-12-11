"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import { GRUPOS, canalDe, vendaAprovada, type Canal, type GrupoCanal } from "@/lib/canais";

type Linha = { e: string; o: string; k: string; n: number };
type Venda = { p: string | null; s: string | null; v: number | null; o: string | null };
type Bloco = { canal: Canal; entradas: number; comprar: number; vendas: number; bruto: number | null; paginas: Map<string, number> };

const ORDEM: GrupoCanal[] = ["busca", "ia", "social", "email", "outros", "direto", "sem-dado"];
const fmt = (n: number) => n.toLocaleString("pt-BR");
const brl = (n: number | null) => n === null ? "Indisponível" : n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const taxa = (a: number, b: number) => b > 0 ? (a / b * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + "%" : "–";

/**
 * Aquisição por canal: entradas (primeira página da sessão), cliques em Comprar, vendas e faturamento,
 * separados entre Google, assistentes de IA, redes, e-mail e direto. Lê as contagens anônimas que já existem
 * (função painel_aquisicao, em supabase/aquisicao.sql) e as vendas do webhook da Kiwify.
 */
export default function Aquisicao({ dias, ate, origens, vendas }: {
  dias: number; ate: number;
  /** Fallback: totais por origem de painel_dados, se painel_aquisicao ainda não foi instalada. */
  origens: { o: string; e: string; n: number }[];
  vendas: Venda[] | null;
}) {
  const [linhas, setLinhas] = useState<Linha[] | null>(null);
  const [falta, setFalta] = useState(false);
  const [aberto, setAberto] = useState<string | null>(null);

  useEffect(() => {
    let vivo = true;
    (async () => {
      if (!supabase) return;
      const { data, error } = await supabase.rpc("painel_aquisicao", { p_dias: dias, p_ate: ate });
      if (!vivo) return;
      setFalta(!!error);
      setLinhas(error ? null : ((data as { linhas: Linha[] })?.linhas ?? []));
    })();
    return () => { vivo = false; };
  }, [dias, ate]);

  const blocos = useMemo(() => {
    const mapa = new Map<string, Bloco>();
    const bloco = (rotulo: string | null) => {
      const canal = canalDe(rotulo);
      const b = mapa.get(canal.id) ?? { canal, entradas: 0, comprar: 0, vendas: 0, bruto: 0, paginas: new Map() };
      mapa.set(canal.id, b);
      return b;
    };
    const fonte: Linha[] = linhas ?? origens.filter((x) => x.e === "visita" || x.e === "comprar").map((x) => ({ e: x.e, o: x.o, k: "", n: x.n }));
    for (const l of fonte) {
      if (l.o.startsWith("c1|")) continue;
      const b = bloco(l.o);
      if (l.e === "visita") { b.entradas += l.n; if (l.k) b.paginas.set(l.k, (b.paginas.get(l.k) ?? 0) + l.n); }
      else b.comprar += l.n;
    }
    for (const v of (vendas ?? []).filter((x) => vendaAprovada(x.s))) {
      const b = bloco(v.o);
      b.vendas += 1;
      b.bruto = b.bruto === null || v.v === null ? null : b.bruto + v.v;
    }
    return [...mapa.values()].sort((a, b) => ORDEM.indexOf(a.canal.grupo) - ORDEM.indexOf(b.canal.grupo) || b.entradas - a.entradas || b.vendas - a.vendas);
  }, [linhas, origens, vendas]);

  const ia = blocos.filter((b) => b.canal.grupo === "ia");
  const somaIa = { entradas: ia.reduce((a, b) => a + b.entradas, 0), comprar: ia.reduce((a, b) => a + b.comprar, 0), vendas: ia.reduce((a, b) => a + b.vendas, 0), bruto: ia.some((b) => b.bruto === null) ? null : ia.reduce((a, b) => a + (b.bruto ?? 0), 0) };

  return (
    <section className="card">
      <h3 style={{ margin: 0 }}>Aquisição por canal</h3>
      <p className="meta" style={{ margin: 0 }}>Google orgânico separado dos assistentes de IA (ChatGPT, Gemini, Perplexity, Copilot, Claude) quando a origem informa. {ia.length > 0 && <>IA no período: <b>{fmt(somaIa.entradas)}</b> entradas, <b>{fmt(somaIa.comprar)}</b> cliques em Comprar, <b>{fmt(somaIa.vendas)}</b> vendas ({brl(somaIa.bruto)}).</>}</p>
      {blocos.length ? (
        <div className="pn-table-wrap">
          <table className="pn-table">
            <thead><tr><th>Canal</th><th>Entradas</th><th>Cliques em Comprar</th><th>Comprar / entrada</th><th>Vendas aprovadas</th><th>Faturamento bruto</th></tr></thead>
            <tbody>
              {blocos.map((b) => {
                const pags = [...b.paginas.entries()].sort((x, y) => y[1] - x[1]).slice(0, 8);
                const id = b.canal.id;
                return (
                  <tr key={id}>
                    <td>
                      <b>{b.canal.nome}</b><br /><small className="meta">{GRUPOS[b.canal.grupo]}</small>
                      {pags.length > 0 && (
                        <>
                          <br /><button type="button" className="btn small ghost" onClick={() => setAberto(aberto === id ? null : id)} aria-expanded={aberto === id}>{aberto === id ? "Esconder páginas" : "Páginas de entrada"}</button>
                          {aberto === id && <ol className="meta" style={{ margin: "6px 0 0", paddingLeft: 18 }}>{pags.map(([k, n]) => <li key={k}><code>{k}</code> · {fmt(n)}</li>)}</ol>}
                        </>
                      )}
                    </td>
                    <td>{fmt(b.entradas)}</td><td>{fmt(b.comprar)}</td><td>{taxa(b.comprar, b.entradas)}</td><td>{fmt(b.vendas)}</td><td>{b.vendas ? brl(b.bruto) : "–"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : <p className="meta" style={{ margin: 0 }}>Ainda sem entradas nem vendas no período.</p>}
      {falta && <p className="meta" style={{ margin: 0 }}>Para ver as páginas de entrada de cada canal, rode uma vez no Supabase o arquivo <code>supabase/aquisicao.sql</code>. Até lá, os totais por canal vêm do resumo geral.</p>}
      <p className="meta" style={{ margin: 0 }}>Como ler: entrada é a primeira página de cada sessão; o canal vem da referência do navegador ou das UTMs. Venda usa a origem que chega à Kiwify pelo link de compra (última origem identificada em até 30 dias), por isso pode não bater com as entradas do mesmo canal. Quem abre o site vindo de um aplicativo de IA sem enviar referência aparece como Direto: não dá para saber de onde veio, e o painel não estima. Vendas sem origem ficam em &quot;Sem origem informada&quot;.</p>
    </section>
  );
}
