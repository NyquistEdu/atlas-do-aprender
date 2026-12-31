"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useAtlas } from "@/components/Providers";
import { ADMIN_EMAIL } from "@/lib/admin";
import { supabase } from "@/lib/supabase";
import { DIMENSOES, faturamentoPor, gerarCsv, mesAtual, metaRealizada, moeda, rotuloMes, type DadosNegocios, type Lancamento } from "./dados";
import PainelConsolidado, { type Vista } from "./PainelConsolidado";
import styles from "./negocios.module.css";

type Acao = "meta" | "lancar" | "remover" | "fechar" | "reabrir" | "estornos";
type Edicao = { p_acao: Acao; p_valor?: number | null; p_dia?: string; p_tipo?: string; p_descricao?: string; p_id?: string };

const percentual = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 1 });
const dataLocal = (dia: string) => new Date(dia + "T12:00:00Z").toLocaleDateString("pt-BR", { timeZone: "UTC" });

function Evolucao({ dados }: { dados: DadosNegocios }) {
  const escala = Math.max(1, ...dados.serie.map((m) => Math.max(m.meta ?? 0, m.bruto ?? 0)));
  return (
    <section className="card">
      <h2>Evolução mensal</h2>
      <div className={styles.grafico} role="group" aria-label="Meta e faturamento bruto dos últimos 12 meses até o mês selecionado">
        {dados.serie.map((r) => (
          <div className={styles.mes} key={r.mes}>
            <span>{rotuloMes(r.mes)}</span>
            <div className={styles.barras}>
              <span title={moeda(r.bruto)}><i style={{ width: `${(r.bruto ?? 0) / escala * 100}%` }} />Bruto · {moeda(r.bruto)}</span>
              <span title={r.meta === null ? "Sem meta" : moeda(r.meta)}><i style={{ width: `${(r.meta ?? 0) / escala * 100}%` }} />Meta · {r.meta === null ? "Sem meta" : moeda(r.meta)}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Relatorio({ dados }: { dados: DadosNegocios }) {
  const r = dados.resumo;
  const m = metaRealizada(r);
  const cards = [
    ["Faturamento bruto aprovado", moeda(r.bruto)],
    ["Receita líquida Kiwify", moeda(r.liquido)],
    ["Pedidos aprovados", r.aprovados],
    ["Ticket médio bruto", moeda(m.ticket)],
    ["Atingimento da meta", m.atingimento === null ? "Indisponível" : percentual.format(m.atingimento)],
    ["Restante para a meta", moeda(m.restante)],
    ["Pedidos estimados para a meta", m.pedidos ?? "Indisponível"],
    ["Despesas operacionais", moeda(r.despesas)],
    ["Investimentos", moeda(r.investimentos)],
    ["Estornos líquidos", moeda(r.estornos_liquidos ?? null)],
    ["Resultado antes dos estornos", moeda(r.resultado_antes_estornos ?? null)],
    ["Resultado operacional", moeda(r.resultado_operacional)],
    ["Saldo após investimentos", moeda(r.saldo_apos_investimentos)],
  ];
  return (
    <>
      <section className="card">
        <h2>Resumo do mês</h2>
        <dl className={styles.indicadores}>
          {cards.map(([nome, valor]) => <div key={nome}><dt>{nome}</dt><dd>{valor}</dd></div>)}
        </dl>
        {r.registros === 0 && <p className="meta">Sem pedidos recebidos pelo webhook no mês. Não há vendas aprovadas registradas.</p>}
        {r.sem_bruto > 0 && <p className="meta">{r.sem_bruto} pedido(s) aprovado(s) sem valor bruto. Valor conhecido: {moeda(r.bruto_parcial)}.</p>}
        {r.sem_liquido > 0 && <p className="meta">{r.sem_liquido} pedido(s) aprovado(s) sem receita líquida. Valor conhecido: {moeda(r.liquido_parcial)}.</p>}
        {r.outros > 0 && <p className="meta">{r.outros} pedido(s) com status sem classificação ficaram fora dos totais de vendas aprovadas.</p>}
        <p className="meta">A estimativa usa o ticket médio do mês. O resultado operacional deduz da receita líquida os estornos conciliados e as despesas operacionais. O saldo também deduz os investimentos.</p>
      </section>
      <div className={styles.duas}>
        <section className="card">
          <h2>Pedidos e estornos</h2>
          <dl className={styles.indicadores}>
            <div><dt>Pendentes</dt><dd>{r.pendentes}</dd></div>
            <div><dt>Reembolsados</dt><dd>{r.reembolsos}</dd></div>
            <div><dt>Chargebacks</dt><dd>{r.chargebacks}</dd></div>
          </dl>
          <p className="meta">Estornos seguem a data do evento ou a data de recebimento do webhook quando o evento vem sem data. O mês da aprovação conserva a venda.</p>
          {r.estornos_por_recebimento ? <p className="meta">{r.estornos_por_recebimento} estorno(s) datado(s) pelo recebimento. Confira a data no extrato.</p> : null}
          {r.estornos_sem_data ? <p className="meta">{r.estornos_sem_data} estorno(s) histórico(s) sem data do evento. Eles ficam pendentes de conciliação.</p> : null}
          {r.estornos_liquidos === null && <p className="meta">Informe os estornos líquidos do extrato para calcular o resultado operacional.</p>}
        </section>
        <section className="card">
          <h2>Recompra</h2>
          <dl className={styles.indicadores}>
            <div><dt>Compradoras identificadas</dt><dd>{dados.recompra.compradoras}</dd></div>
            <div><dt>Recorrentes</dt><dd>{dados.recompra.recorrentes}</dd></div>
            <div><dt>Com compra em mês anterior</dt><dd>{dados.recompra.com_compra_anterior}</dd></div>
          </dl>
          <p className="meta">Recorrência inclui duas compras aprovadas no próprio mês ou compra aprovada anterior. {dados.recompra.sem_identificador} pedido(s) sem código de compradora ficam fora da análise de recompra.</p>
        </section>
      </div>
      <Evolucao dados={dados} />
      {DIMENSOES.map((dimensao) => {
        const linhas = faturamentoPor(dados.grupos, dimensao);
        return (
          <section className="card" key={dimensao}>
            <h2>Faturamento por {dimensao.toLowerCase()}</h2>
            {dimensao === "Linha do Atlas" && <p className="meta">A classificação exige correspondência única pelo nome no catálogo de produtos pagos.</p>}
            {dimensao === "Origem comercial" && <p className="meta">Origem recebida da Kiwify. Para compras pelo Atlas, o checkout usa a última aquisição identificada em até 30 dias.</p>}
            {linhas.length ? (
              <div className="pn-table-wrap">
                <table className="pn-table"><thead><tr><th>{dimensao}</th><th>Pedidos</th><th>Bruto conhecido</th></tr></thead>
                  <tbody>{linhas.map(({ nome, pedidos, incompletos, bruto }, i) => <tr key={`${nome}-${i}`}><td>{nome}</td><td>{pedidos}</td>
                    <td>{moeda(bruto)}{incompletos > 0 && <small> · {incompletos} sem valor</small>}</td></tr>)}</tbody>
                </table>
              </div>
            ) : <p className="meta">Nenhum pedido aprovado registrado neste mês.</p>}
          </section>
        );
      })}
    </>
  );
}

function Despesas({ dados, gravando, salvar }: { dados: DadosNegocios; gravando: boolean; salvar: (edicao: Edicao) => Promise<boolean> }) {
  const [editando, setEditando] = useState<Lancamento | null>(null);
  const mes = dados.resumo.mes;
  const fim = new Date(Date.UTC(Number(mes.slice(0, 4)), Number(mes.slice(5, 7)), 0)).toISOString().slice(0, 10);
  const lancar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const campos = new FormData(form);
    const ok = await salvar({ p_acao: "lancar", p_dia: String(campos.get("dia")), p_tipo: String(campos.get("tipo")),
      p_descricao: String(campos.get("descricao")), p_valor: Number(campos.get("valor")), p_id: editando?.id });
    if (ok) { form.reset(); setEditando(null); }
  };
  return (
    <section className="card">
      <h2>Despesas e investimentos</h2>
      {!dados.fechado_em && (
        <form key={editando?.id ?? "novo"} className={styles.formulario} onSubmit={(e) => void lancar(e)}>
          <label>Data<input required type="date" name="dia" min={mes} max={fim} defaultValue={editando?.dia ?? mes} /></label>
          <label>Tipo<select name="tipo" defaultValue={editando?.tipo ?? "despesa"}>
            <option value="despesa">Despesa operacional</option><option value="investimento">Investimento</option>
          </select></label>
          <label>Descrição<input required maxLength={160} name="descricao" defaultValue={editando?.descricao} /></label>
          <label>Valor em R$<input required type="number" name="valor" min="0.01" max="9999999999.99" step="0.01" defaultValue={editando?.valor} /></label>
          <button type="submit" className="btn small" disabled={gravando}>{editando ? "Salvar lançamento" : "Registrar lançamento"}</button>
          {editando && <button type="button" className="btn small ghost" onClick={() => setEditando(null)}>Cancelar edição</button>}
        </form>
      )}
      {dados.lancamentos.length ? (
        <div className="pn-table-wrap">
          <table className="pn-table">
            <thead><tr><th>Data</th><th>Tipo</th><th>Descrição</th><th>Valor</th>{!dados.fechado_em && <th>Ações</th>}</tr></thead>
            <tbody>{dados.lancamentos.map((item) => (
              <tr key={item.id}>
                <td>{dataLocal(item.dia)}</td><td>{item.tipo === "despesa" ? "Despesa" : "Investimento"}</td><td>{item.descricao}</td><td>{moeda(item.valor)}</td>
                {!dados.fechado_em && <td>
                  <button type="button" className="link-btn" disabled={gravando} onClick={() => setEditando(item)}>Editar</button>{" · "}
                  <button type="button" className="link-btn" disabled={gravando} onClick={() => {
                    if (window.confirm("Remover este lançamento?")) void salvar({ p_acao: "remover", p_id: item.id }).then((ok) => {
                      if (ok && editando?.id === item.id) setEditando(null);
                    });
                  }}>Remover</button>
                </td>}
              </tr>
            ))}</tbody>
          </table>
        </div>
      ) : <p className="meta">Nenhum lançamento registrado neste mês.</p>}
    </section>
  );
}

export default function Negocios() {
  const { user, carregando } = useAtlas();
  const admin = user?.email?.toLowerCase() === ADMIN_EMAIL;
  const atual = mesAtual();
  const [mes, setMes] = useState(atual);
  const [vista, setVista] = useState<Vista>("consolidado");
  const [dados, setDados] = useState<DadosNegocios | null>(null);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [gravando, setGravando] = useState(false);
  const [versao, setVersao] = useState(0);
  const [meta, setMeta] = useState("");
  const [estornos, setEstornos] = useState("");

  useEffect(() => {
    if (!admin || !supabase) return;
    let ativo = true;
    void supabase.rpc("painel_negocios", { p_mes: mes + "-01" }).then(({ data, error }) => {
      if (!ativo) return;
      const relatorio = error ? null : data as DadosNegocios;
      setDados(relatorio);
      setMeta(relatorio?.resumo.meta?.toString() ?? "");
      setEstornos(relatorio?.resumo.estornos_extrato?.toString() ?? "");
      if (error) setErro(error.code === "PGRST202" ? "Gestão e Negócios indisponível. Verifique a migração negocios.sql." : error.message);
    });
    return () => { ativo = false; };
  }, [admin, mes, versao]);

  const salvar = async (edicao: Edicao) => {
    if (!supabase || gravando || !dados || !admin) return false;
    setGravando(true);
    setErro("");
    setSucesso("");
    try {
      const { error } = await supabase.rpc("painel_negocios_editar", { p_mes: mes + "-01", ...edicao });
      if (error) { setErro(error.message); return false; }
      setSucesso(edicao.p_acao === "fechar" ? "Mês fechado." : edicao.p_acao === "reabrir" ? "Mês reaberto." : "Alteração salva.");
      setDados(null);
      setVersao((v) => v + 1);
      return true;
    } catch {
      setErro("Não foi possível salvar. Atualize a página e tente novamente.");
      return false;
    } finally { setGravando(false); }
  };

  const exportar = (relatorio: DadosNegocios) => {
    const url = URL.createObjectURL(new Blob([gerarCsv(relatorio)], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `atlas-negocios-${mes}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className={`wrap pn ${styles.pagina}`}>
      <header className="pn-head">
        <div><Link href="/painel">← Painel do Atlas</Link><h1>Gestão e Negócios</h1></div>
        {admin && <div className={styles.acoes}>
          <label>Mês de referência<input type="month" value={mes} min="2000-01" disabled={gravando} onChange={(e) => {
            if (!e.target.value || e.target.value === mes) return;
            setDados(null); setErro(""); setSucesso(""); setMes(e.target.value);
          }} /></label>
          <button className="btn small ghost" type="button" disabled={gravando} onClick={() => {
            setDados(null); setErro(""); setSucesso(""); setVersao((v) => v + 1);
          }}>Atualizar</button>
          {dados && vista === "kiwify" && <button className="btn small" type="button" onClick={() => exportar(dados)}>Exportar CSV</button>}
        </div>}
      </header>
      {carregando ? <p role="status">Verificando acesso…</p> : !admin ? (
        <p className="card">Área restrita à administradora. <Link href="/entrar">Entrar no Atlas</Link></p>
      ) : (
        <>
          {erro && <p className="warn" role="alert">{erro}</p>}
          {sucesso && <p role="status">{sucesso}</p>}
          {!dados ? !erro && <p role="status">Carregando o mês…</p> : (
            <>
              <nav aria-label="Seções de Gestão e Negócios" className={styles.secoes}>
                {([
                  ["consolidado", "Desempenho"],
                  ["conversao", "Conversão e canais"],
                  ["lancamentos", "Lançamentos"],
                  ["kiwify", "Kiwify e fechamento"],
                ] as [Vista, string][]).map(([id, nome]) => (
                  <button key={id} type="button" className={`btn small${vista === id ? "" : " ghost"}`}
                    disabled={gravando} aria-pressed={vista === id} onClick={() => setVista(id)}>{nome}</button>
                ))}
              </nav>
              {vista !== "kiwify" ? <PainelConsolidado key={dados.resumo.mes} mes={dados.resumo.mes} fechado={!!dados.fechado_em} vista={vista} /> : <>
              <section className="card">
                <h2>Meta e fechamento</h2>
                {dados.fechado_em ? (
                  <div className={styles.acoes}>
                  <p>Fechado em {new Date(dados.fechado_em).toLocaleString("pt-BR", { timeZone: "America/Fortaleza" })}. Meta: {dados.resumo.meta === null ? "Sem meta" : moeda(dados.resumo.meta)}.</p>
                  <button type="button" className="btn small ghost" disabled={gravando} onClick={() => {
                    if (window.confirm("Reabrir o mês? A versão fechada será preservada no histórico.")) void salvar({ p_acao: "reabrir" });
                  }}>Reabrir mês</button>
                  </div>
                ) : (
                  <div className={styles.acoes}>
                    <form className={styles.acoes} onSubmit={(e) => {
                      e.preventDefault();
                      void salvar({ p_acao: "meta", p_valor: meta === "" ? null : Number(meta) });
                    }}>
                      <label>Meta de faturamento em R$<input type="number" min="0.01" max="9999999999.99" step="0.01"
                        value={meta} placeholder="Sem meta" onChange={(e) => setMeta(e.target.value)} /></label>
                      <button className="btn small" type="submit" disabled={gravando}>Salvar meta</button>
                    </form>
                    {mes < atual && <button className="btn small ghost" type="button" disabled={gravando} onClick={() => {
                      if (window.confirm("Fechar o mês com os valores atuais? O fechamento preserva os dados exibidos e bloqueia novas edições.")) {
                        void salvar({ p_acao: "fechar" });
                      }
                    }}>Fechar mês</button>}
                  </div>
                )}
                {dados.fechado_em && !!dados.estornos_posteriores && <p role="status">{dados.estornos_posteriores} estorno(s) deste mês registrado(s) ou atualizado(s) após o fechamento. Reabra para conciliar.</p>}
                {!!dados.fechamentos_anteriores && <p className="meta">{dados.fechamentos_anteriores} versão(ões) fechada(s) anteriormente preservada(s).</p>}
                <p className="meta">O fechamento preserva os valores daquele momento. A reabertura recupera a visão atual e mantém a versão anterior no histórico.</p>
              </section>
              {!dados.fechado_em && (
                <section className="card">
                  <h2>Conciliação de estornos</h2>
                  <p className="meta">Informe o total líquido debitado no extrato da Kiwify para este mês. Deixe em branco enquanto aguarda a conferência.</p>
                  <form className={styles.acoes} onSubmit={(e) => {
                    e.preventDefault();
                    void salvar({ p_acao: "estornos", p_valor: estornos === "" ? null : Number(estornos) });
                  }}>
                    <label>Estornos líquidos do extrato em R$<input type="number" min="0" max="9999999999.99" step="0.01"
                      value={estornos} onChange={(e) => setEstornos(e.target.value)} /></label>
                    <button className="btn small" type="submit" disabled={gravando}>Salvar conciliação</button>
                  </form>
                </section>
              )}
              <Relatorio dados={dados} />
              <Despesas key={dados.resumo.mes} dados={dados} gravando={gravando} salvar={salvar} />
              </>}
            </>
          )}
        </>
      )}
    </div>
  );
}
