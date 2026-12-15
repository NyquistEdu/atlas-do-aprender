"use client";

import { useState } from "react";
import { multiplicacao, paresDeFatores, questaoDaRodada } from "@/lib/laboratorios/matematica";
import { Contador, Resposta, Solucao, type Desafio } from "./Experiencia";
import s from "./laboratorios.module.css";

function Pontos({ grupos, itens, matriz = false }: { grupos: number; itens: number; matriz?: boolean }) {
  return <div className={matriz ? s.matrix : s.groups} role="img" aria-label={`${grupos} ${matriz ? "linhas" : "grupos"} com ${itens} frutas em cada`}>
    {Array.from({ length: grupos }, (_, grupo) => <div className={matriz ? s.matrixRow : s.tray} key={grupo} aria-hidden="true">
      {Array.from({ length: itens }, (_, item) => <span className={s.fruit} key={item} />)}
      {!itens && <span className={s.emptyTray}>Vazio</span>}
    </div>)}
    {!grupos && <span>Nenhum grupo</span>}
  </div>;
}

const FATORES = [[2, 5, 3, 4, 10], [3, 4, 6, 7, 8, 9], [6, 7, 8, 9, 11, 12]];

export default function Multiplicacao({ modo, nivel, rodada, indice, professor, verificar }: Desafio) {
  const [grupos, setGrupos] = useState(3);
  const [itens, setItens] = useState(7);
  const [tabuada, setTabuada] = useState(5);
  const [celula, setCelula] = useState(3);
  const { total, parcelas, porGrupo, numeroDeGrupos } = multiplicacao(grupos, itens);
  const q = questaoDaRodada(rodada, indice, nivel);
  const fatores = FATORES[nivel];
  const g = fatores[q % fatores.length];
  const i = fatores[(q * 3 + Math.floor(q / fatores.length) + 2) % fatores.length];
  const resposta = g * i;

  if (modo === "explorar") return <div className={s.twoPanels}>
    <div className={s.panel}>
      <h3>Cestos de frutas</h3>
      <div className={s.counters}><Contador nome="Grupos" valor={grupos} atualizar={setGrupos} /><Contador nome="Frutas por grupo" valor={itens} atualizar={setItens} /></div>
      <button type="button" className={s.secondary} onClick={() => { setGrupos(itens); setItens(grupos); }}>Inverter grupos e frutas</button>
      <Pontos grupos={grupos} itens={itens} />
    </div>
    <div className={s.panelAlt}>
      <h3>Linhas e colunas</h3>
      <Pontos grupos={grupos} itens={itens} matriz />
      <div className={s.equations} aria-live="polite">
        <span>{parcelas} = {total}</span><strong>{grupos} × {itens} = {total}</strong>
        {porGrupo !== null && <span>{total} ÷ {grupos} = {porGrupo} em cada grupo</span>}
        {numeroDeGrupos !== null && <span>{total} ÷ {itens} = {numeroDeGrupos} grupos</span>}
        {porGrupo === null && numeroDeGrupos === null && <span>Divisão por zero não está definida.</span>}
      </div>
    </div>
  </div>;

  if (modo === "padroes") return <div className={s.panel}>
    <h3>O que acontece ao acrescentar uma linha?</h3>
    <label>Tabuada do <select value={tabuada} onChange={(e) => setTabuada(Number(e.target.value))}>
      {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => <option key={n}>{n}</option>)}
    </select></label>
    <div className={s.series} role="group" aria-label="Resultados da tabuada">
      {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => <button type="button" className={s.chip} aria-pressed={n === celula}
        aria-label={`${n} vezes ${tabuada} é igual a ${n * tabuada}`} key={n} onClick={() => setCelula(n)}>{n * tabuada}</button>)}
    </div>
    <Pontos grupos={celula} itens={tabuada} matriz />
    <p><strong>{celula} × {tabuada} = {celula * tabuada}.</strong> Cada linha acrescenta {tabuada} frutas.</p>
    <p>{tabuada % 2 === 0 ? "Todos os resultados são pares: cada linha já pode ser separada em duplas." : "Os resultados alternam entre ímpar e par: duas linhas formam uma quantidade par."}</p>
  </div>;

  if (modo === "grupos") {
    const aceitaQualquer = nivel > 0;
    const respostaMontada = grupos > 0 && itens > 0 && (aceitaQualquer ? total === resposta : grupos === g && itens === i);
    return <div className={s.twoPanels}>
      <div className={s.panel}>
        <h3>{aceitaQualquer ? `Monte ${resposta} frutas usando grupos iguais.` : `Monte ${g} grupos de ${i} frutas.`}</h3>
        <div className={s.counters}><Contador nome="Grupos" valor={grupos} atualizar={setGrupos} /><Contador nome="Frutas por grupo" valor={itens} atualizar={setItens} /></div>
        <Pontos grupos={grupos} itens={itens} />
        <button type="button" className={s.primary} onClick={() => verificar(respostaMontada,
          `Isso! ${grupos} × ${itens} = ${total}.${aceitaQualquer && paresDeFatores(total).length > 1 ? " Você consegue montar o mesmo total de outro jeito?" : ""}`,
          aceitaQualquer ? "Some as quantidades dos cestos e ajuste um controle de cada vez." : "Confira quantos cestos há e conte as frutas de um único cesto.")}>Conferir os grupos</button>
        <Solucao professor={professor}>{g} grupos de {i} frutas fazem {resposta} frutas ao todo.</Solucao>
      </div>
      <div className={s.panelAlt}><h3>Sua montagem</h3><Pontos grupos={grupos} itens={itens} matriz /><p>{grupos} × {itens} = {total}</p></div>
    </div>;
  }

  const fatorEscondido = modo === "operacao" && nivel > 0;
  return <div className={s.panel}>
    <h3>{modo === "tabuada" ? "Calcule de cabeça quando estiver pronto." : "Complete a operação."}</h3>
    <p className={s.bigNumber}>{g} × {fatorEscondido ? "?" : i} = {fatorEscondido ? resposta : "?"}</p>
    {modo === "operacao" && !fatorEscondido && <Pontos grupos={g} itens={i} matriz />}
    <Resposta titulo={fatorEscondido ? "Fator que falta" : "Qual é o total?"} onAnswer={(valor) => verificar(
      /^\d+$/.test(valor.trim()) && Number(valor) === (fatorEscondido ? i : resposta),
      `Isso! ${g} × ${i} = ${resposta} e ${resposta} ÷ ${g} = ${i}.`,
      fatorEscondido ? `Reparta ${resposta} em ${g} grupos iguais para encontrar o número que falta.` : `Some ${i} a si mesmo ${g} vezes, ou imagine ${g} linhas de ${i} frutas.`)} />
    <Solucao professor={professor}>{g} × {i} = {resposta}.</Solucao>
  </div>;
}
