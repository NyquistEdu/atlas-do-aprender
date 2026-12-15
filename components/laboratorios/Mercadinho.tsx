"use client";

import { useState } from "react";
import { DENOMINACOES, dinheiro, lerCentavos, pagamento, PRATELEIRA, questaoDaRodada, somarPecas, valorDoCarrinho } from "@/lib/laboratorios/matematica";
import { Resposta, Solucao, type Desafio } from "./Experiencia";
import s from "./laboratorios.module.css";

function Prateleira({ quantidades, alterar }: { quantidades: number[]; alterar: (i: number, delta: number) => void }) {
  return <div className={s.shelf}>
    {PRATELEIRA.map((p, i) => <div key={p.nome} className={s.shelfItem}>
      <span className={s.produce} aria-hidden="true">{p.figura}</span>
      <strong>{p.nome}</strong><span>{dinheiro(p.preco)}</span>
      <div className={s.itemButtons}>
        <button type="button" className={s.secondary} aria-label={`Retirar ${p.nome} do carrinho`} onClick={() => alterar(i, -1)} disabled={!quantidades[i]}>−</button>
        <output aria-label={`Quantidade de ${p.nome}`}>{quantidades[i]}</output>
        <button type="button" className={s.secondary} aria-label={`Adicionar ${p.nome} ao carrinho`} onClick={() => alterar(i, 1)} disabled={quantidades[i] >= 12}>+</button>
      </div>
    </div>)}
  </div>;
}

function Caixa({ pecas, adicionar, retirar }: { pecas: number[]; adicionar: (i: number) => void; retirar: (i: number) => void }) {
  return <>
    <div className={s.wallet} aria-label="Moedas e cédulas de brincadeira">
      {DENOMINACOES.map((valor, i) => <button type="button" className={valor <= 100 ? s.coin : s.note}
        key={valor} aria-label={`Adicionar ${dinheiro(valor)} ao pagamento`} onClick={() => adicionar(i)} disabled={pecas[i] >= 25}>
        <small>{valor <= 100 ? "Moeda" : "Cédula"}</small><strong>{dinheiro(valor)}</strong>
      </button>)}
    </div>
    <div className={s.actions} aria-label="Peças no caixa">
      {pecas.map((quantidade, i) => quantidade > 0 && <button type="button" className={s.secondary} key={i}
        aria-label={`Retirar uma peça de ${dinheiro(DENOMINACOES[i])}`} onClick={() => retirar(i)}>{quantidade} × {dinheiro(DENOMINACOES[i])} −</button>)}
    </div>
  </>;
}

function alterarQuantidade(itens: number[], index: number, delta: number) {
  return itens.map((n, i) => i === index ? n + delta : n);
}

export default function Mercadinho({ modo, nivel, rodada, indice, professor, verificar }: Desafio) {
  const [carrinho, setCarrinho] = useState<number[]>(() => PRATELEIRA.map(() => 0));
  const [pecas, setPecas] = useState<number[]>(() => DENOMINACOES.map(() => 0));
  const [orcamento, setOrcamento] = useState(1000);
  const [recibo, setRecibo] = useState("");
  const q = questaoDaRodada(rodada, indice, nivel);
  const primeiro = PRATELEIRA[q % PRATELEIRA.length];
  const segundo = PRATELEIRA[(q + 1 + q % 4) % PRATELEIRA.length];
  const boleto = primeiro.preco * (nivel === 2 ? 2 : 1) + (nivel ? segundo.preco : 0);
  const recebido = [200, 500, 1000, 2000, 5000].find((nota) => nota > boleto) ?? 5000;
  const alvo = pagamento(boleto, recebido).troco;
  const maisBarato = primeiro.preco < segundo.preco ? primeiro : segundo;
  const teto = [750, 1050, 1500][nivel] + q % 3 * 25;
  const numItens = [2, 3, 4][nivel];
  const total = valorDoCarrinho(carrinho);
  const entregue = somarPecas(DENOMINACOES, pecas);
  const caixas = <Caixa pecas={pecas}
    adicionar={(i) => { setPecas((p) => alterarQuantidade(p, i, 1)); setRecibo(""); }}
    retirar={(i) => { setPecas((p) => alterarQuantidade(p, i, -1)); setRecibo(""); }} />;
  const aviso = <p className={s.noteText}>Preços fictícios e dinheiro ilustrativo para brincar.</p>;

  if (modo === "explorar" || modo === "orcamento") {
    const explorando = modo === "explorar";
    const limite = explorando ? orcamento : teto;
    const qtd = carrinho.reduce((a, b) => a + b, 0);
    const variedade = carrinho.filter(Boolean).length;
    return <div className={s.twoPanels}>
      <div className={s.panel}>
        <h3>Prateleira do mercadinho</h3>{aviso}
        {!explorando && <p>Leve {numItens} itens no total, com pelo menos dois produtos diferentes. Gaste até <strong>{dinheiro(teto)}</strong>.</p>}
        <Prateleira quantidades={carrinho} alterar={(i, d) => {
          setCarrinho((c) => alterarQuantidade(c, i, d)); setRecibo(""); }} />
      </div>
      <div className={s.panelAlt}>
        <h3>Seu carrinho</h3>
        <p>{qtd ? PRATELEIRA.map(({ nome }, i) => carrinho[i] ? `${carrinho[i]} × ${nome}` : "").filter(Boolean).join(" · ") : "Escolha algo na prateleira."}</p>
        {explorando ? <label>Orçamento <select value={orcamento} onChange={(e) => { setOrcamento(Number(e.target.value)); setRecibo(""); }}>
          {[500, 1000, 2000, 5000].map((n) => <option value={n} key={n}>{dinheiro(n)}</option>)}
        </select></label> : <p>Orçamento: <strong>{dinheiro(teto)}</strong></p>}
        <p className={s.bigNumber} aria-live="polite">{dinheiro(total)}</p>
        <p>{total > limite ? `Acima do orçamento em ${dinheiro(total - limite)}` : `Ainda cabe no orçamento: ${dinheiro(limite - total)}`}</p>
        {explorando ? <>
          <h3>Caixa de pagamento</h3>
          {caixas}<p aria-live="polite">Entregue ao caixa: <strong>{dinheiro(entregue)}</strong></p>
          <button type="button" className={s.primary} disabled={!qtd} onClick={() => {
            const { falta, troco } = pagamento(total, entregue);
            if (total > orcamento) setRecibo("A compra ultrapassa o orçamento. Experimente retirar um item.");
            else if (falta) setRecibo(`Ainda faltam ${dinheiro(falta)}.`);
            else setRecibo(troco ? `Seu troco é ${dinheiro(troco)}. Some o troco ao total da compra para conferir.` : "Você pagou o valor exato!");
          }}>Pagar a compra</button>
          {recibo && <p role="status">{recibo}</p>}
        </> : <button type="button" className={s.primary} onClick={() => verificar(qtd === numItens && variedade >= 2 && total <= teto,
          `Você escolheu ${numItens} itens e gastou ${dinheiro(total)}. Sobram ${dinheiro(teto - total)}.`,
          qtd !== numItens ? `Confira a quantidade. A lista pede ${numItens} itens.` : variedade < 2 ? "Escolha pelo menos dois produtos diferentes." : "O total passou do orçamento. Troque um produto por outro mais barato.")}>Conferir a compra</button>}
        {!explorando && <Solucao professor={professor}>Uma compra possível é {numItens - 1} × banana e 1 × cenoura, por {dinheiro((numItens - 1) * PRATELEIRA[0].preco + PRATELEIRA[2].preco)}.</Solucao>}
      </div>
    </div>;
  }

  if (modo === "precos") return <div className={s.panel}>
    <h3>Qual produto custa menos?</h3>{aviso}
    <div className={s.comparison}>{[primeiro, segundo].map((p) => <button className={s.shelfItem} type="button" key={p.nome}
      onClick={() => verificar(p === maisBarato, `${p.nome} custa ${dinheiro(p.preco)}, ${dinheiro(Math.abs(primeiro.preco - segundo.preco))} a menos.`,
        "Compare a parte dos reais primeiro. Se os reais forem iguais, olhe os centavos.")}>
      <span className={s.produce} aria-hidden="true">{p.figura}</span><strong>{p.nome}</strong><span>{dinheiro(p.preco)}</span>
    </button>)}</div>
    <Solucao professor={professor}>{maisBarato.nome} custa menos. O preço é {dinheiro(maisBarato.preco)}.</Solucao>
  </div>;

  if (modo === "troco") return <div className={s.panel}>
    <h3>Você comprou por {dinheiro(boleto)} e pagou com {dinheiro(recebido)}.</h3>{aviso}
    <Resposta titulo="Qual é o troco em reais?" placeholder="Ex.: 2,50" tipo="decimal"
      onAnswer={(valor) => verificar(lerCentavos(valor) === alvo,
        `${dinheiro(recebido)} − ${dinheiro(boleto)} = ${dinheiro(alvo)}.`, "Subtraia o total da compra do valor entregue. Você também pode contar quanto falta até chegar ao valor pago.")} />
    <Solucao professor={professor}>{dinheiro(recebido)} − {dinheiro(boleto)} = {dinheiro(alvo)}.</Solucao>
  </div>;

  const exato = modo === "exato";
  const valor = exato ? boleto : alvo;
  return <div className={s.panel}>
    <h3>{exato ? `Separe ${dinheiro(boleto)} para pagar sem troco.` : `A compra custou ${dinheiro(boleto)}. Você recebeu ${dinheiro(recebido)}.`}</h3>
    {!exato && <p>Você é o caixa. Separe o troco usando as moedas e cédulas.</p>}{aviso}
    {caixas}<p aria-live="polite">Valor separado: <strong>{dinheiro(entregue)}</strong></p>
    <button type="button" className={s.primary} onClick={() => verificar(entregue === valor,
      exato ? `Pagamento exato: ${dinheiro(valor)}.` : `${dinheiro(valor)} de troco mais ${dinheiro(boleto)} da compra são ${dinheiro(recebido)}.`,
      exato ? (entregue < valor ? "O total ficou abaixo do preço. Acrescente uma peça." : "O total passou do preço. Retire uma peça ou troque por uma menor.") : "Confira somando o valor separado ao preço da compra. A soma deve dar o dinheiro recebido.")}>{exato ? "Conferir pagamento" : "Conferir troco"}</button>
    <Solucao professor={professor}>{exato ? "O pagamento exato" : "O troco"} é de {dinheiro(valor)}. Compare diferentes combinações de moedas e cédulas.</Solucao>
  </div>;
}
