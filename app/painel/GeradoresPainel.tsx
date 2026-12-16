import Link from "next/link";
import { nomeAtribuicao } from "@/lib/atribuicao";
import { geradorDaVenda } from "@/lib/geradores/atribuicao";
import { caminhoGerador, geradores } from "@/lib/geradores/catalogo";
import { CENTRAL_GERADORES } from "@/lib/geradores/nucleo";

type Detalhe = { e: string; k: string; n: number };
type Origem = { o: string; e: string; n: number };
type Venda = { o: string | null; s: string | null };
const confirmada = (v: Venda) => /^(paid|approved|order_approved|aprovado)$/i.test(v.s?.trim() || "");
const total = (itens: { n: number }[]) => itens.reduce((n, item) => n + item.n, 0);
const numero = new Intl.NumberFormat("pt-BR");
const taxa = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 1 });

export default function GeradoresPainel({ detalhes, origens, vendas }: { detalhes: Detalhe[]; origens: Origem[]; vendas: Venda[] | null }) {
  const medir = (evento: string, id: string) => total(detalhes.filter(({ e, k }) => e === "ger_" + evento && (k === id || k.startsWith(id + "/"))));
  const linhas = geradores.map(({ id, slug, nome }) => ({
    id, slug, nome, aberturas: medir("visualizacao", id), sessoes: medir("sessao", id), geracoes: medir("gerou", id),
    pdfs: medir("pdf", id), vendas: vendas?.filter((v) => confirmada(v) && geradorDaVenda(v.o) === id).length, cliques: ["laboratorio", "viva", "apostila", "produto", "trilha"].reduce((n, evento) => n + medir(evento, id), 0),
  })).sort((a, b) => b.geracoes - a.geracoes);
  const ranking = (evento: string) => detalhes.filter(({ e }) => e === "ger_" + evento).sort((a, b) => b.n - a.n).slice(0, 8);
  const fontes = origens.filter(({ e }) => e === "ger_visualizacao").sort((a, b) => b.n - a.n).slice(0, 8);
  return <section className="card" aria-labelledby="painel-geradores">
    <h3 id="painel-geradores">Central de Geradores</h3>
    <p><Link href={CENTRAL_GERADORES}>Aberturas da central</Link> <b>{numero.format(medir("visualizacao", "central"))}</b> · Sessões de aba {numero.format(medir("sessao", "central"))}</p>
    <div className="pn-table-wrap"><table className="pn-table">
      <thead><tr><th>Gerador</th><th>Aberturas</th><th>Sessões de aba</th><th>Gerações</th><th>PDFs</th><th>PDFs por geração</th><th>Cliques em recursos</th><th>Vendas confirmadas</th></tr></thead>
      <tbody>{linhas.map((linha) => <tr key={linha.id}>
        <td><Link href={caminhoGerador(linha.slug)}>{linha.nome}</Link></td>
        {[linha.aberturas, linha.sessoes, linha.geracoes, linha.pdfs].map((v, i) => <td key={i}>{numero.format(v)}</td>)}
        <td>{linha.geracoes ? taxa.format(linha.pdfs / linha.geracoes) : "—"}</td><td>{numero.format(linha.cliques)}</td><td>{linha.vendas === undefined ? "—" : numero.format(linha.vendas)}</td>
      </tr>)}</tbody>
    </table></div>
    <p className="meta">Cada aba conta uma sessão por gerador. As taxas usam totais de ações e podem incluir vários downloads da mesma atividade.</p>
    <details><summary>Conteúdos, anos e origens</summary>
      {[["conteudo", "Conteúdos selecionados"], ["ano", "Anos escolares"], ["apostila", "Apostilas"], ["laboratorio", "Laboratórios"], ["produto", "Produtos físicos"]].map(([evento, titulo]) => <div key={evento}>
        <strong>{titulo}</strong>
        {ranking(evento).length ? <ul>{ranking(evento).map(({ k, n }) => <li key={k}>{k.replace("/", " · ").replace(/-/g, " ")} · {numero.format(n)}</li>)}</ul> : <p className="meta">Sem ocorrências no período.</p>}
      </div>)}
      <strong>Origens das aberturas</strong>
      {fontes.length ? <ul>{fontes.map(({ o, n }) => <li key={o}>{nomeAtribuicao(o)} · {numero.format(n)}</li>)}</ul> : <p className="meta">Sem ocorrências no período.</p>}
    </details>
  </section>;
}
