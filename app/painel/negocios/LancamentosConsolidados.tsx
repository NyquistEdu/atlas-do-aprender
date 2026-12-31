"use client";

import { useState, type FormEvent } from "react";
import { nomeCanal, OPCOES_CANAIS } from "./canais";
import {
  CATEGORIAS, PLATAFORMAS, codigoProduto, type Categoria, type Externa, type Medicao, type MesConsolidado, type Produto,
} from "./consolidado";
import { moeda } from "./dados";
import styles from "./negocios.module.css";

export type SalvarConsolidado = (acao: string, dados: Record<string, unknown>) => Promise<boolean>;
type Edicao = { salvar: SalvarConsolidado; gravando: boolean; fechado: boolean };

const fimDoMes = (mes: string) =>
  new Date(Date.UTC(Number(mes.slice(0, 4)), Number(mes.slice(5, 7)), 0)).toISOString().slice(0, 10);
const texto = (dados: FormData, chave: string) => String(dados.get(chave) ?? "").trim();
const numero = (dados: FormData, chave: string) => texto(dados, chave) === "" ? null : Number(dados.get(chave));

export function CampoValor({ nome, titulo, valor, contagem, positivo }: {
  nome: string; titulo: string; valor?: number | null; contagem?: boolean; positivo?: boolean;
}) {
  return <label>{titulo}<input name={nome} type="number" min={positivo ? "0.01" : "0"}
    max={contagem ? "2147483647" : "9999999999.99"} step={contagem ? "1" : "0.01"} defaultValue={valor ?? ""}
    placeholder="Indisponível" /></label>;
}

function CanaisOpcoes() {
  return <>{OPCOES_CANAIS.map((canal) => <option key={canal} value={canal}>{nomeCanal(canal)}</option>)}</>;
}

function ReceitaForm({ mes, produtos, atual, cancelar, salvar, gravando }: {
  mes: string; produtos: Produto[]; atual: Externa | null; cancelar: () => void; salvar: SalvarConsolidado; gravando: boolean;
}) {
  const [categoria, setCategoria] = useState<Categoria>(atual?.categoria ?? "fisico");
  const itens = produtos.filter((p) => p.categoria === categoria && !p.id.includes(":kiwify:"));
  const existente = atual ? itens.find((p) => p.id === `${categoria}:${atual.produto}`) : null;
  const [produto, setProduto] = useState(existente?.id ?? "");
  const [erro, setErro] = useState("");

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const form = evento.currentTarget;
    const dados = new FormData(form);
    const referencia = atual?.referencia ?? texto(dados, "referencia");
    const item = atual?.item ?? (texto(dados, "item") || "1");
    if (!/^[a-z0-9][a-z0-9._/-]{0,99}$/i.test(referencia) || !/^[a-z0-9][a-z0-9._-]{0,39}$/i.test(item)) {
      setErro("Use letras, números, pontos, hífens ou sublinhados na referência e no item. A referência também aceita barras.");
      return;
    }
    const catalogado = itens.find((p) => p.id === produto);
    const nome = catalogado?.nome ?? texto(dados, "nome");
    const codigo = catalogado?.id.split(":")[1] ?? codigoProduto(nome);
    if (!codigo) {
      setErro("Informe um nome de produto com letras ou números.");
      return;
    }

    const bruto = numero(dados, "bruto");
    const liquido = numero(dados, "liquido");
    const taxas = numero(dados, "taxas");
    if (bruto === null && liquido === null) {
      setErro("Informe pelo menos um valor de receita confirmado.");
      return;
    }
    if (bruto !== null && ((liquido !== null && liquido > bruto) || (taxas !== null && taxas > bruto))) {
      setErro("Confira se o líquido e as taxas cabem no valor bruto.");
      return;
    }
    if (bruto !== null && taxas !== null && liquido !== null &&
        Math.round(bruto * 100) - Math.round(taxas * 100) !== Math.round(liquido * 100)) {
      setErro("O líquido deve ser igual ao bruto menos as taxas informadas.");
      return;
    }
    setErro("");
    const gravou = await salvar("receita", {
      id: atual?.id ?? null, plataforma: atual?.plataforma ?? texto(dados, "plataforma"),
      referencia, item, dia: texto(dados, "dia"),
      categoria, produto: codigo, nome, canal: texto(dados, "canal"), bruto, liquido, taxas,
      mercadoria: numero(dados, "mercadoria"), embalagem: numero(dados, "embalagem"), frete: numero(dados, "frete"),
    });
    if (gravou) {
      form.reset();
      setProduto("");
      cancelar();
    }
  }

  return <form className={styles.lancamento} onSubmit={(e) => void enviar(e)}>
    <div className={styles.formulario}>
      <label>Plataforma<select name="plataforma" defaultValue={atual?.plataforma ?? "mercado-livre"} disabled={!!atual}>
        {Object.entries(PLATAFORMAS).map(([id, nome]) => <option key={id} value={id}>{nome}</option>)}
      </select></label>
      <label>Referência do pedido<input required name="referencia" maxLength={100}
        defaultValue={atual?.referencia} disabled={!!atual} /></label>
      <label>Item do pedido<input name="item" maxLength={40} defaultValue={atual?.item ?? "1"} disabled={!!atual} /></label>
      <label>Data<input required name="dia" type="date" min={mes} max={fimDoMes(mes)} defaultValue={atual?.dia ?? mes} /></label>
      <label>Categoria<select value={categoria} onChange={(e) => { setCategoria(e.target.value as Categoria); setProduto(""); }}>
        {Object.entries(CATEGORIAS).map(([id, nome]) => <option key={id} value={id}>{nome}</option>)}
      </select></label>
      <label>Produto<select value={produto} onChange={(e) => setProduto(e.target.value)}>
        <option value="">Informar outro produto</option>
        {itens.map((p) => <option key={p.id} value={p.id}>{p.nome}</option>)}
      </select></label>
      {!produto && <label>Nome do produto<input required name="nome" maxLength={120} defaultValue={atual?.nome} /></label>}
      <label>Canal de aquisição<select name="canal" defaultValue={atual?.canal ?? "desconhecido:indefinido"}><CanaisOpcoes /></select></label>
      <CampoValor nome="bruto" titulo="Receita bruta (R$)" valor={atual?.bruto} />
      <CampoValor nome="liquido" titulo="Receita líquida (R$)" valor={atual?.liquido} />
      <CampoValor nome="taxas" titulo="Taxas e descontos (R$)" valor={atual?.taxas} />
      {categoria === "fisico" && <>
        <CampoValor nome="mercadoria" titulo="Custo do produto (R$)" valor={atual?.mercadoria} />
        <CampoValor nome="embalagem" titulo="Embalagem (R$)" valor={atual?.embalagem} />
        <CampoValor nome="frete" titulo="Frete pago pelo Atlas (R$)" valor={atual?.frete} />
      </>}
    </div>
    {erro && <p className="warn" role="alert">{erro}</p>}
    <div className={styles.acoes}>
      <button className="btn small" disabled={gravando} type="submit">{atual ? "Salvar correção" : "Registrar receita externa"}</button>
      {atual && <button className="btn small ghost" type="button" onClick={cancelar}>Cancelar</button>}
    </div>
  </form>;
}

export function ReceitasExternas({ dados, produtos, fechado, salvar, gravando }: Edicao & {
  dados: MesConsolidado; produtos: Produto[];
}) {
  const [edicao, setEdicao] = useState<Externa | null>(null);
  return <section className="card">
    <h2>Vendas externas e comissões</h2>
    <p className="meta">Para pedidos com vários itens, use a mesma referência e o identificador de cada item no extrato. Informe os valores de cada item. Use apenas referências comerciais, sem dados de clientes.</p>
    {!fechado && <ReceitaForm key={edicao?.id ?? "nova"} mes={dados.mes} atual={edicao} produtos={produtos}
      cancelar={() => setEdicao(null)} salvar={salvar} gravando={gravando} />}
    {dados.externos.length ? <div className="pn-table-wrap" tabIndex={0} role="region" aria-label="Receitas externas registradas">
      <table className="pn-table">
        <thead><tr><th>Data</th><th>Plataforma e referência</th><th>Produto</th><th>Canal</th><th>Bruto</th><th>Líquido informado</th>{!fechado && <th>Ações</th>}</tr></thead>
        <tbody>{dados.externos.map((v) => <tr key={v.id}>
          <td>{v.dia.split("-").reverse().join("/")}</td>
          <td>{PLATAFORMAS[v.plataforma]} · {v.referencia} · Item {v.item}</td><td>{v.nome}</td><td>{nomeCanal(v.canal)}</td>
          <td>{moeda(v.bruto)}</td><td>{moeda(v.liquido)}</td>
          {!fechado && <td><button className="link-btn" type="button" disabled={gravando} onClick={() => setEdicao(v)}>Editar</button>{" · "}
            <button className="link-btn" type="button" disabled={gravando} onClick={() => {
              if (window.confirm("Remover esta receita externa?")) void salvar("remover_receita", { id: v.id })
                .then((ok) => { if (ok && edicao?.id === v.id) setEdicao(null); });
            }}>Remover</button></td>}
        </tr>)}</tbody>
      </table>
    </div> : <p className="meta">Nenhuma receita externa registrada no mês.</p>}
  </section>;
}

export function Medicoes({ dados, produtos, fechado, gravando, salvar }: Edicao & {
  dados: MesConsolidado; produtos: Produto[];
}) {
  const [produto, setProduto] = useState("");
  const [canal, setCanal] = useState("");
  const [erro, setErro] = useState("");
  const atual = dados.medicoes.find((m) => m.produto === produto && m.canal === canal);
  const nomes = new Map(produtos.map((p) => [p.id, p.nome]));
  const escopo = (m: Medicao) => [
    m.produto ? nomes.get(m.produto) ?? m.produto : "Todos os produtos",
    m.canal ? nomeCanal(m.canal) : "Todos os canais",
  ].join(" · ");

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const campos = new FormData(evento.currentTarget);
    const valores = {
      visitantes: numero(campos, "visitantes"), cliques: numero(campos, "cliques"),
      novos_clientes: numero(campos, "novos_clientes"), publicidade: numero(campos, "publicidade"),
    };
    if (Object.values(valores).every((valor) => valor === null)) {
      setErro("Informe ao menos uma métrica conferida.");
      return;
    }
    if (valores.visitantes !== null && !campos.has("escopo_confirmado")) {
      setErro("Confirme que o relatório usa o mesmo período, escopo e atribuição dos pedidos.");
      return;
    }
    setErro("");
    await salvar("medicao", { produto, canal, ...valores, fonte: texto(campos, "fonte") });
  }

  return <section className="card">
    <h2>Medições e publicidade</h2>
    <p className="meta">Use relatórios do mês com visitantes deduplicados no escopo escolhido. Registre os valores consolidados em “Todos os produtos” e “Todos os canais”. Use zero somente quando confirmado e registre investimentos em anúncios uma única vez na contabilidade.</p>
    {!fechado && <>
      <div className={styles.acoes}>
        <label>Produto<select value={produto} onChange={(e) => { setProduto(e.target.value); setErro(""); }}>
          <option value="">Todos os produtos</option>
          {produtos.map((p) => <option key={p.id} value={p.id}>{p.nome} · {CATEGORIAS[p.categoria]}</option>)}
        </select></label>
        <label>Canal<select value={canal} onChange={(e) => { setCanal(e.target.value); setErro(""); }}>
          <option value="">Todos os canais</option><CanaisOpcoes />
        </select></label>
      </div>
      <form className={styles.lancamento} key={JSON.stringify([produto, canal, atual])} onSubmit={(e) => void enviar(e)}>
        <div className={styles.formulario}>
          <CampoValor nome="visitantes" titulo="Visitantes únicos da página de venda" valor={atual?.visitantes} contagem />
          <CampoValor nome="cliques" titulo="Cliques no checkout" valor={atual?.cliques} contagem />
          <CampoValor nome="novos_clientes" titulo="Novos clientes" valor={atual?.novos_clientes} contagem />
          <CampoValor nome="publicidade" titulo="Publicidade (R$)" valor={atual?.publicidade} />
          <label>Fonte dos dados<input name="fonte" required maxLength={120} placeholder="Ex. relatório mensal do GA4" defaultValue={atual?.fonte} /></label>
        </div>
        <label className={styles.confirmacao}><input name="escopo_confirmado" type="checkbox" defaultChecked={atual?.visitantes != null} />
          Os visitantes informados são comparáveis aos pedidos aprovados deste escopo e período.
        </label>
        {erro && <p className="warn" role="alert">{erro}</p>}
        <div className={styles.acoes}><button className="btn small" type="submit" disabled={gravando}>Salvar medição</button>
          {atual && <button className="btn small ghost" type="button" disabled={gravando} onClick={() => {
            if (window.confirm("Remover a medição deste escopo?")) void salvar("remover_medicao", { produto, canal });
          }}>Remover medição</button>}
        </div>
      </form>
    </>}
    {dados.medicoes.length > 0 && <div className="pn-table-wrap" tabIndex={0} role="region" aria-label="Medições informadas">
      <table className="pn-table"><thead><tr><th>Escopo</th><th>Fonte</th><th>Visitantes</th><th>Cliques</th><th>Novos clientes</th><th>Publicidade</th></tr></thead>
        <tbody>{dados.medicoes.map((m) => <tr key={m.produto + "|" + m.canal}>
          <td>{fechado ? escopo(m) : <button className="link-btn" type="button" onClick={() => {
            setProduto(m.produto); setCanal(m.canal); setErro("");
          }}>{escopo(m)}</button>}</td>
          <td>{m.fonte}</td><td>{m.visitantes ?? "—"}</td><td>{m.cliques ?? "—"}</td>
          <td>{m.novos_clientes ?? "—"}</td><td>{moeda(m.publicidade)}</td>
        </tr>)}</tbody>
      </table>
    </div>}
  </section>;
}
