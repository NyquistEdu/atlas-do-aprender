"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { nomeAtribuicao } from "@/lib/atribuicao";
import { supabase } from "@/lib/supabase";
import { nomeCanal, OPCOES_CANAIS } from "./canais";
import {
  analisarMes, CATEGORIAS, classificarEstrategia, dividir, evolucao,
  type Consolidado, type LinhaConversao, type MesConsolidado,
} from "./consolidado";
import { CampoValor, Medicoes, ReceitasExternas, type SalvarConsolidado } from "./LancamentosConsolidados";
import { moeda, rotuloMes } from "./dados";
import styles from "./negocios.module.css";

export type Vista = "consolidado" | "conversao" | "lancamentos" | "kiwify";
const porcentagem = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 1 });
const quantidade = new Intl.NumberFormat("pt-BR");
const pct = (n: number | null) => n === null ? "—" : porcentagem.format(n);
const contagem = (n: number | null) => n === null ? "—" : quantidade.format(n);
const valor = (n: number | null) => n === null ? "—" : moeda(n);
const rotuloCanal = (canal: LinhaConversao["canal"]) => canal ? nomeCanal(canal) : "Todos os canais";
type Analise = ReturnType<typeof analisarMes>;

function Indicadores({ itens }: { itens: [string, ReactNode][] }) {
  return <dl className={styles.indicadores}>{itens.map(([nome, conteudo]) =>
    <div key={nome}><dt>{nome}</dt><dd>{conteudo}</dd></div>,
  )}</dl>;
}

function Tabela({ nome, colunas, linhas }: { nome: string; colunas: string[]; linhas: { id: string; dados: ReactNode[] }[] }) {
  return linhas.length ? <div className="pn-table-wrap" tabIndex={0} role="region" aria-label={nome}>
    <table className="pn-table">
      <thead><tr>{colunas.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>{linhas.map(({ id, dados }) => <tr key={id}>
        <th scope="row">{dados[0]}</th>{dados.slice(1).map((v, i) => <td key={i}>{v}</td>)}
      </tr>)}</tbody>
    </table>
  </div> : <p className="meta">Nenhum registro para exibir.</p>;
}

const colunasReceita = ["Escopo", "Pedidos", "Comissões", "Faturamento bruto", "Faturamento líquido"];
const categoriaLabel = (analise: Analise, categoria: keyof typeof CATEGORIAS) =>
  analise.frentes.find((frente) => frente.categoria === categoria)?.bruto ?? null;

function Resumo({ dados, atual, anterior }: { dados: Consolidado; atual: Analise; anterior: Analise }) {
  const { totais, frentes, estornos, resultado, saldo } = atual;
  return <>
    <section className="card">
      <h2>Faturamento consolidado</h2>
      <p className="meta">Valores em reais das fontes registradas no mês. O faturamento segue a data da aprovação. O líquido já considera as taxas descontadas na origem.</p>
      <Indicadores itens={[
        ["Faturamento bruto", valor(totais.bruto)], ["Faturamento líquido", valor(totais.liquido)],
        ["Resultado operacional", valor(resultado)], ["Saldo após investimentos", valor(saldo)],
      ]} />
      {totais.bruto === null && totais.brutoConhecido !== null && <p className="meta">Bruto dos registros com valor {moeda(totais.brutoConhecido)}.</p>}
      {totais.liquido === null && totais.liquidoConhecido !== null && <p className="meta">Líquido dos registros com valor {moeda(totais.liquidoConhecido)}.</p>}
      <Tabela nome="Faturamento por frente" colunas={colunasReceita} linhas={frentes.map((f) => ({
        id: f.categoria, dados: [CATEGORIAS[f.categoria], contagem(f.pedidos), contagem(f.comissoes), valor(f.bruto), valor(f.liquido)],
      }))} />
      <h3>Custos e ajustes do mês</h3>
      <Indicadores itens={[
        ["Mercadoria", valor(totais.mercadoria)], ["Embalagens", valor(totais.embalagem)],
        ["Fretes", valor(totais.frete)], ["Taxas informadas", valor(totais.taxas)], ["Publicidade", valor(totais.publicidade)],
        ["Estornos líquidos", valor(estornos)], ["Despesas operacionais", moeda(dados.atual.financas.despesas)],
        ["Investimentos", moeda(dados.atual.financas.investimentos)],
      ]} />
      <p className="meta">— indica informação indisponível. O resultado exige receita líquida, custos, publicidade e estornos conciliados. Estornos e despesas gerais entram no resultado do mês.</p>
    </section>
    <section className="card">
      <h2>Comparação mensal</h2>
      {dados.anterior.legado && <p className="meta">O mês anterior foi fechado antes desta análise. A comparação usa os registros consultáveis desse mês.</p>}
      <Tabela nome="Comparação entre meses" colunas={[
        "Indicador", rotuloMes(dados.atual.mes), rotuloMes(dados.anterior.mes), "Variação",
      ]} linhas={[
        ["Bruto consolidado", totais.bruto, anterior.totais.bruto],
        ["Líquido consolidado", totais.liquido, anterior.totais.liquido],
        ["Bruto digital", categoriaLabel(atual, "digital"), categoriaLabel(anterior, "digital")],
        ["Bruto físico", categoriaLabel(atual, "fisico"), categoriaLabel(anterior, "fisico")],
        ["Bruto de afiliados", categoriaLabel(atual, "afiliado"), categoriaLabel(anterior, "afiliado")],
        ["Pedidos aprovados", totais.pedidos, anterior.totais.pedidos],
      ].map(([nome, a, b]) => {
        const x = a as number | null;
        const y = b as number | null;
        const formatar = nome === "Pedidos aprovados" ? contagem : valor;
        return { id: String(nome), dados: [nome, formatar(x), formatar(y), x === null || y === null ? "—" : pct(dividir(x - y, y))] };
      })} />
      <p className="meta">Um mês em andamento inclui os dados recebidos até o momento. A variação percentual exige uma base anterior positiva.</p>
    </section>
  </>;
}

function Evolucao({ dados, atual }: { dados: Consolidado; atual: Analise }) {
  const [granularidade, setGranularidade] = useState<"dia" | "semana" | "mes">("semana");
  const pontos = evolucao(dados, atual.vendas, granularidade);
  const maximo = Math.max(1, ...pontos.flatMap((p) => [p.digital ?? 0, p.fisico ?? 0]));
  const barra = (valorBruto: number | null, classe: string) => <div className={`${styles.barras} ${classe}`}>
    <span><i aria-hidden="true" style={{ width: `${Math.max(0, valorBruto ?? 0) / maximo * 100}%` }} />
      {valor(valorBruto)}</span>
  </div>;
  return <section className="card">
    <div className={styles.cabecalhoSecao}><h2>Evolução do faturamento</h2>
      <label>Agrupar por<select value={granularidade} onChange={(e) => setGranularidade(e.target.value as typeof granularidade)}>
        <option value="dia">Dia</option><option value="semana">Semana</option><option value="mes">Mês</option>
      </select></label>
    </div>
    <Tabela nome="Evolução de faturamento físico e digital" colunas={["Período", "Bruto consolidado", "Líquido consolidado", "Bruto digital", "Bruto físico"]}
      linhas={pontos.map((p) => ({
        id: p.data, dados: [
          <>{granularidade === "mes" ? rotuloMes(p.data) : p.data.split("-").reverse().join("/")}{("legado" in p && p.legado) ? " · Kiwify histórico" : ""}</>,
          valor(p.bruto), valor(p.liquido), barra(p.digital, ""), barra(p.fisico, styles.barraFisica),
        ],
      }))} />
    {granularidade === "semana" && <p className="meta">Semanas começam na segunda-feira. Os valores incluem apenas os dias do mês selecionado.</p>}
  </section>;
}

function Metas({ dados, atual, fechado, gravando, salvar }: {
  dados: MesConsolidado; atual: Analise; fechado: boolean; gravando: boolean; salvar: SalvarConsolidado;
}) {
  const metas = atual.frentes.map<{ id: string; nome: string; bruto: number | null; meta: number | null }>((f) => ({
    id: f.categoria, nome: CATEGORIAS[f.categoria],
    bruto: f.bruto, meta: dados.metas[f.categoria] ?? null }));
  metas.push({ id: "consolidado", nome: "Consolidada", bruto: atual.totais.bruto, meta: dados.meta_consolidada });
  return <section className="card">
    <h2>Metas comerciais</h2>
    <Tabela nome="Metas comerciais por categoria" colunas={["Meta", "Faturamento bruto", "Progresso", "Editar meta (R$)"]}
      linhas={metas.map((m) => ({
        id: m.id, dados: [m.nome, valor(m.bruto), pct(dividir(m.bruto, m.meta)), fechado ? valor(m.meta) :
          <form className={styles.acoes} key={`${m.id}:${m.meta}`} onSubmit={(e) => {
            e.preventDefault();
            const entrada = new FormData(e.currentTarget).get("meta");
            void salvar(m.id === "consolidado" ? "meta_consolidada" : "meta_categoria",
              { categoria: m.id, meta: entrada === "" ? null : Number(entrada) });
          }}>
            <input type="number" aria-label={`Meta ${m.nome}`} name="meta" defaultValue={m.meta ?? ""} placeholder="Sem meta"
              min="0.01" step="0.01" max="9999999999.99" />
            <button type="submit" className="btn small ghost" disabled={gravando}>Salvar</button>
          </form>],
      }))} />
  </section>;
}

function ranking(linhas: LinhaConversao[], coluna: "bruto" | "margem" | "pedidos" | "conversao") {
  return linhas.filter((l) => l[coluna] !== null && (coluna !== "pedidos" || l.pedidos > 0))
    .sort((a, b) => b[coluna]! - a[coluna]!).slice(0, 10);
}

function Rankings({ atual, canais }: { atual: Analise; canais?: boolean }) {
  const [colunaProduto, setProduto] = useState<"bruto" | "margem">("bruto");
  const [colunaCanal, setCanal] = useState<"pedidos" | "conversao">("pedidos");
  const nome = canais ? "Ranking dos canais" : "Ranking dos produtos";
  const itens = canais ? ranking(atual.rankingCanais, colunaCanal) : ranking(atual.rankingProdutos, colunaProduto);
  return <section className="card">
    <div className={styles.cabecalhoSecao}>
      <h2>{nome}</h2>
      {canais ? <label>Classificar por<select value={colunaCanal} onChange={(e) => setCanal(e.target.value as typeof colunaCanal)}>
        <option value="pedidos">Vendas</option><option value="conversao">Conversão</option>
      </select></label> : <label>Classificar por<select value={colunaProduto} onChange={(e) => setProduto(e.target.value as typeof colunaProduto)}>
        <option value="bruto">Faturamento</option><option value="margem">Margem de contribuição</option>
      </select></label>}
    </div>
    <Tabela nome={nome} colunas={canais ? ["Canal", "Pedidos", "Conversão", "Líquido"] : ["Produto", "Bruto", "Líquido", "Margem", "Margem (%)"]}
      linhas={itens.map((l) => ({
        id: l.produto?.id ?? l.canal,
        dados: canais ? [rotuloCanal(l.canal), contagem(l.pedidos), pct(l.conversao), valor(l.liquido)] :
          [l.produto?.nome, valor(l.bruto), valor(l.liquido), valor(l.margem), pct(l.margemPercentual)],
      }))} />
  </section>;
}

function Conversao({ atual }: { atual: Analise }) {
  const [canal, setCanal] = useState("");
  const [categoria, setCategoria] = useState("");
  const linhas = atual.cruzadas.filter((l) => (!canal || l.canal === canal) && (!categoria || l.produto?.categoria === categoria))
    .sort((a, b) => b.pedidos - a.pedidos || (a.produto?.nome ?? "").localeCompare(b.produto?.nome ?? "", "pt-BR"));
  return <>
    <section className="card">
      <h2>Funil de conversão</h2>
      <ol className={styles.funil}>
        <li><span>Visitantes únicos</span><strong>{contagem(atual.totais.visitantes)}</strong></li>
        <li><span>Cliques no checkout</span><strong>{contagem(atual.totais.cliques)}</strong></li>
        <li><span>Pedidos aprovados</span><strong>{contagem(atual.totais.pedidos)}</strong></li>
      </ol>
      <p className="meta">Conversão de visita em pedido {pct(atual.totais.conversao)}. Os estágios são totais do período. {atual.totais.cliquesImportados
        ? "Cliques vieram da medição informada." : "Cliques disponíveis vêm dos botões de compra rastreados no Atlas."}</p>
    </section>
    <section className="card">
      <div className={styles.cabecalhoSecao}>
        <h2>Conversão por produto e canal</h2>
        <div className={styles.acoes}>
          <label>Categoria<select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            <option value="">Todas</option>{Object.entries(CATEGORIAS).map(([id, nome]) => <option key={id} value={id}>{nome}</option>)}
          </select></label>
          <label>Canal<select value={canal} onChange={(e) => setCanal(e.target.value)}>
            <option value="">Todos</option>{OPCOES_CANAIS.map((id) => <option key={id} value={id}>{nomeCanal(id)}</option>)}
          </select></label>
        </div>
      </div>
      <p className="meta">Os cliques do Atlas usam origem de sessão. Pedidos da Kiwify usam a atribuição comercial registrada. Visitantes únicos e novos clientes dependem de medições conferidas no mesmo escopo. Saídas para marketplaces são registradas à parte.</p>
      <Tabela nome="Conversão por produto, categoria e canal" colunas={[
        "Produto", "Categoria", "Canal", "Visitantes únicos", "Cliques no checkout", "Saídas para lojas", "Pedidos aprovados",
        "Conversão", "Bruto", "Líquido", "Ticket médio", "Custo de aquisição", "Margem de contribuição",
      ]} linhas={linhas.map((l) => ({
        id: `${l.produto!.id}|${l.canal}`,
        dados: [
          <>{l.produto!.nome}{l.origens.length > 0 && <details className={styles.origens}><summary>UTMs e origem</summary>
            <ul>{l.origens.map((o) => <li key={o}>{nomeAtribuicao(o)}</li>)}</ul></details>}</>,
          CATEGORIAS[l.produto!.categoria], rotuloCanal(l.canal), contagem(l.visitantes), contagem(l.cliques),
          contagem(l.saidasLoja), contagem(l.pedidos), pct(l.conversao), valor(l.bruto), valor(l.liquido),
          valor(l.ticket), valor(l.cac), valor(l.margem),
        ],
      }))} />
    </section>
    <Rankings atual={atual} canais />
  </>;
}

function Estrategia({ atual }: { atual: Analise }) {
  return <section className="card">
    <h2>Análise estratégica</h2>
    <p className="meta">Os sinais de tráfego comparam produtos com pelo menos 20 visitantes únicos pelas medianas de visitas e conversão. Margem alta começa em 50%. O potencial combina boa conversão, poucas visitas e margem positiva. CAC alto supera a mediana dos produtos avaliáveis.</p>
    <div className={styles.estrategia}>
      {classificarEstrategia(atual.rankingProdutos).map(({ titulo, linhas }) => <article key={titulo}>
        <h3>{titulo}</h3>
        {linhas.length ? <ul>{linhas.map((l) => <li key={l.produto!.id}>
          <strong>{l.produto!.nome}</strong><small>Visitas {contagem(l.visitantes)} · Conversão {pct(l.conversao)} · Margem {pct(l.margemPercentual)} · CAC {valor(l.cac)}</small>
        </li>)}</ul> : <p className="meta">Nenhum produto sinalizado com os dados disponíveis.</p>}
      </article>)}
    </div>
  </section>;
}

export default function PainelConsolidado({ mes, fechado, vista }: { mes: string; fechado: boolean; vista: Vista }) {
  const [dados, definirDados] = useState<Consolidado | null>(null);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [gravando, setGravando] = useState(false);
  const [versao, setVersao] = useState(0);

  useEffect(() => {
    const db = supabase;
    if (!db) return;
    let ativo = true;
    void db.rpc("painel_negocios_consolidado", { p_mes: mes }).then(({ data, error }) => {
      if (!ativo) return;
      if (error) setErro(error.code === "PGRST202"
        ? "A análise consolidada ficará disponível após aplicar a migração negocios-consolidado.sql."
        : error.message);
      else definirDados(data as Consolidado);
    }, () => { if (ativo) setErro("Não foi possível carregar os dados consolidados."); });
    return () => { ativo = false; };
  }, [mes, versao]);

  const salvar: SalvarConsolidado = async (acao, p_dados) => {
    if (!supabase || gravando || fechado) return false;
    setErro("");
    setSucesso("");
    setGravando(true);
    try {
      const { error } = await supabase.rpc("painel_negocios_consolidado_editar", { p_mes: mes, p_acao: acao, p_dados });
      if (error) {
        setErro(error.code === "23514" ? "Confira os valores e os campos do lançamento." : error.message);
        return false;
      }
      setVersao((v) => v + 1);
      setSucesso("Alteração salva.");
      return true;
    } catch {
      setErro("Não foi possível salvar a alteração.");
      return false;
    } finally {
      setGravando(false);
    }
  };

  const atual = useMemo(() => dados && analisarMes(dados.atual), [dados]);
  const anterior = useMemo(() => dados && analisarMes(dados.anterior), [dados]);
  return <>
    {erro && <p role="alert" className="warn">{erro}</p>}
    {sucesso && <p role="status">{sucesso}</p>}
    {dados && atual && anterior ? <>
      {dados.atual.legado && <p className="card">Este mês foi fechado antes da análise consolidada. A análise usa os dados consultáveis. O fechamento original está em Kiwify e fechamento.</p>}
      {vista === "consolidado" && <>
        <Resumo dados={dados} atual={atual} anterior={anterior} />
        <Evolucao dados={dados} atual={atual} />
        <Metas dados={dados.atual} atual={atual} fechado={fechado} gravando={gravando} salvar={salvar} />
        <Rankings atual={atual} />
      </>}
      {vista === "conversao" && <><Conversao atual={atual} /><Estrategia atual={atual} /></>}
      {vista === "lancamentos" && <>
        <ReceitasExternas dados={dados.atual} produtos={atual.produtos} fechado={fechado} gravando={gravando} salvar={salvar} />
        <Medicoes dados={dados.atual} produtos={atual.produtos} fechado={fechado} gravando={gravando} salvar={salvar} />
        <section className="card">
          <h2>Estornos externos</h2>
          <p className="meta">Informe o total líquido debitado nos extratos externos do mês. Use zero após conferir que não houve estornos. A conciliação da Kiwify fica na aba de fechamento.</p>
          {fechado ? <p>{moeda(dados.atual.estornos_externos)}</p> : <form className={styles.acoes}
            key={dados.atual.estornos_externos} onSubmit={(e) => {
              e.preventDefault();
              const entrada = new FormData(e.currentTarget).get("estornos");
              void salvar("estornos_externos", { meta: entrada === "" ? null : Number(entrada) });
            }}>
            <CampoValor nome="estornos" titulo="Estornos externos (R$)" valor={dados.atual.estornos_externos} />
            <button className="btn small" type="submit" disabled={gravando}>Salvar conciliação</button>
          </form>}
        </section>
      </>}
    </> : !erro && <p role="status">Carregando análise consolidada…</p>}
  </>;
}
