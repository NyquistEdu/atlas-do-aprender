"use client";

import { useRef, useState, type PointerEvent } from "react";
import { deslocarPonteiro, digital, horario, intervalo, periodoDoDia, ponteiros, questaoDaRodada } from "@/lib/laboratorios/matematica";
import { Resposta, Solucao, type Desafio } from "./Experiencia";
import s from "./laboratorios.module.css";

function Mostrador({ tempo, mudar }: { tempo: number; mudar?: (tempo: number) => void }) {
  const hands = ponteiros(tempo);
  const hora = Math.floor(tempo / 60) % 12 || 12;
  const tracos = tempo % 60;
  const perto = Math.floor(tracos / 5) || 12;
  const proxima = hora % 12 + 1;
  const arrasto = useRef<{ id: number; mao: "hora" | "minuto"; tempo: number } | null>(null);
  function mover(e: PointerEvent<SVGSVGElement>) {
    const atual = arrasto.current;
    if (!mudar || !atual || atual.id !== e.pointerId) return;
    const caixa = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - caixa.left - caixa.width / 2;
    const y = e.clientY - caixa.top - caixa.height / 2;
    if (Math.hypot(x, y) < 8) return;
    const angulo = (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360;
    atual.tempo = deslocarPonteiro(atual.tempo, angulo, atual.mao);
    mudar(atual.tempo);
  }
  function iniciar(e: PointerEvent<SVGSVGElement>) {
    if (!mudar || arrasto.current || e.button !== 0) return;
    const mao = (e.target as Element).getAttribute("data-mao") === "hora" ? "hora" : "minuto";
    arrasto.current = { id: e.pointerId, mao, tempo };
    e.currentTarget.setPointerCapture(e.pointerId);
    mover(e);
  }

  const descricao = mudar ? "Relógio analógico com ponteiros móveis" :
    `Ponteiro curto ${tracos ? `entre ${hora} e ${proxima}` : `no ${hora}`}. Ponteiro longo ${tracos % 5 ? `${tracos % 5} marcas depois do ${perto}` : `no ${perto}`}.`;
  return <svg viewBox="0 0 300 300" role="img" aria-label={descricao}
    className={s.clock} data-manipular={mudar ? "" : undefined} onPointerDown={iniciar} onPointerMove={mover}
    onLostPointerCapture={() => { arrasto.current = null; }}>
    <circle cx="150" cy="150" r="140" fill="#e9af52" />
    <circle cx="150" cy="150" r="128" fill="#fffbef" stroke="#b56a32" strokeWidth="2" />
    {Array.from({ length: 60 }, (_, n) => <line key={n} x1="150" y1={n % 5 ? "27" : "25"} x2="150" y2={n % 5 ? "31" : "34"}
      transform={`rotate(${n * 6} 150 150)`} stroke={n % 5 ? "#a79783" : "#25443d"} strokeWidth={n % 5 ? 1 : 2} />)}
    {Array.from({ length: 12 }, (_, n) => <text key={n} x={150 + 101 * Math.sin(n * Math.PI / 6)}
      y={150 - 101 * Math.cos(n * Math.PI / 6)} dominantBaseline="central" textAnchor="middle" fontSize="19" fontWeight="800" fill="#25443d">{n || 12}</text>)}
    <line x1="150" y1="153" x2="150" y2="81" transform={`rotate(${hands.horas} 150 150)`} stroke="#244e44" strokeWidth="11" strokeLinecap="round" />
    <line x1="150" y1="153" x2="150" y2="58" transform={`rotate(${hands.minutos} 150 150)`} stroke="#b04432" strokeWidth="7" strokeLinecap="round" />
    <circle cx="150" cy="150" r="8" fill="#25443d" />
    {mudar && <>
      <line data-mao="hora" x1="150" y1="133" x2="150" y2="81" transform={`rotate(${hands.horas} 150 150)`} stroke="transparent" strokeWidth="25" strokeLinecap="round" />
      <line data-mao="minuto" x1="150" y1="76" x2="150" y2="57" transform={`rotate(${hands.minutos} 150 150)`} stroke="transparent" strokeWidth="25" strokeLinecap="round" />
    </>}
  </svg>;
}

const ATIVIDADES = ["Lanche", "Leitura", "Aula de arte", "Treino de futebol", "Visita à biblioteca", "Passeio"];

function HoraDigitada({ responder }: { responder: (hora: number) => void }) {
  const [valor, setValor] = useState("");
  return <form className={s.answer} onSubmit={(e) => {
    e.preventDefault();
    if (valor) { const [h, m] = valor.split(":").map(Number); responder(h * 60 + m); }
  }}>
    <label>Horário <input type="time" required value={valor} onChange={(e) => setValor(e.target.value)} /></label>
    <button type="submit" className={s.primary}>Conferir</button>
  </form>;
}

export default function Relogio({ modo, nivel, indice, rodada, professor, verificar }: Desafio) {
  const [tempo, setTempo] = useState(8 * 60);
  const [ordem, setOrdem] = useState<number[]>([]);
  const q = questaoDaRodada(rodada, indice, nivel);
  const inicio = [480, 570, 630, 790, 930, 1080, 1385][q % 7] + (nivel ? q % 13 : 0);
  const duracao = [[45, 30, 15, 20, 25], [35, 45, 50, 25, 65], [70, 55, 125, 85, 95]][nivel][q % 5];
  const fim = horario(inicio + duracao);
  const leitura = horario((7 + q % 11) * 60 + (nivel === 0 ? (q * 15) % 60 : (q * 7) % 60));
  const tarefa = ATIVIDADES[q % ATIVIDADES.length];
  const horas = Math.floor(tempo / 60);
  const minutos = tempo % 60;

  if (modo === "explorar" || modo === "acerte") return <div className={s.twoPanels}>
    <div className={s.clockFace}><Mostrador tempo={tempo} mudar={setTempo} /></div>
    <div className={s.panel}>
      <h3>{modo === "acerte" ? `Ajuste o relógio para ${digital(leitura)}.` : "Que horas são agora?"}</h3>
      <p className={s.digital}>{digital(tempo)}</p><p>{periodoDoDia(tempo)} · {horas < 12 ? "Antes do meio-dia" : "A partir do meio-dia"}</p>
      <div className={s.counters}>
        <label>Horas <input type="range" min={0} max={23} value={horas} onChange={(e) => setTempo(Number(e.target.value) * 60 + minutos)} /></label>
        <label>Minutos <input type="range" min={0} max={59} value={minutos} onChange={(e) => setTempo(horas * 60 + Number(e.target.value))} /></label>
      </div>
      <div className={s.actions}>
        <button type="button" className={s.secondary} onClick={() => setTempo(horario(tempo - 1))}>−1 min</button>
        <button type="button" className={s.secondary} onClick={() => setTempo(horario(tempo + 1))}>+1 min</button>
        <button type="button" className={s.secondary} onClick={() => setTempo(horario(tempo + 60))}>+1 h</button>
        <button type="button" className={s.secondary} onClick={() => setTempo(horario(tempo + 720))}>Trocar período de 12 h</button>
      </div>
      {modo === "acerte" && <button type="button" className={s.primary} onClick={() => verificar(tempo === leitura,
        `Você ajustou para ${digital(leitura)}. Compare a posição dos dois ponteiros.`, "Ajuste a hora e depois mova o ponteiro longo até os minutos pedidos.")}>Conferir horário</button>}
      {modo === "acerte" && <Solucao professor={professor}>Ajuste o visor para {digital(leitura)}. Observe a posição do ponteiro curto.</Solucao>}
    </div>
  </div>;

  if (modo === "leitura") return <div className={s.twoPanels}>
    <div className={s.clockFace}><Mostrador tempo={leitura} /></div>
    <div className={s.panel}><h3>Que horas o relógio mostra?</h3>
      <p>{periodoDoDia(leitura)}. {leitura < 720 ? "Use um horário antes de 12h." : "Use um horário a partir de 12h."}</p>
      <HoraDigitada responder={(valor) => verificar(valor === leitura, `Isso! O relógio marca ${digital(leitura)}.`, "Leia a hora pelo ponteiro curto. Depois conte de cinco em cinco até chegar perto do ponteiro longo.")} />
      <Solucao professor={professor}>O relógio marca {digital(leitura)}.</Solucao>
    </div>
  </div>;

  if (modo === "rotina") {
    const rotina = [
      { nome: "Café da manhã", hora: 420 + q % 6 * 5 },
      { nome: "Almoço", hora: 690 + q % 5 * 10 },
      { nome: "Brincar", hora: 900 + q % 4 * 15 },
      { nome: "Jantar", hora: 1080 + q % 6 * 10 },
    ].slice(0, nivel === 0 ? 3 : 4);
    const embaralhada = rotina.map((_, i) => (i + 1 + q % (rotina.length - 1)) % rotina.length);
    return <div className={s.panel}>
      <h3>Organize as atividades do dia, da primeira à última.</h3>
      <div className={s.actions}>{embaralhada.map((i) => <button key={i} type="button" className={s.secondary} disabled={ordem.includes(i)} onClick={() => setOrdem([...ordem, i])}>{digital(rotina[i].hora)} · {rotina[i].nome}</button>)}</div>
      <ol aria-label="Minha rotina">{ordem.map((i) => <li key={i}>{digital(rotina[i].hora)} · {rotina[i].nome}</li>)}</ol>
      <div className={s.actions}><button type="button" className={s.secondary} disabled={!ordem.length} onClick={() => setOrdem(ordem.slice(0, -1))}>Retirar última</button>
        <button type="button" className={s.primary} disabled={ordem.length !== rotina.length} onClick={() => verificar(
          ordem.every((n, i) => n === i), "A rotina está em ordem cronológica.", "Compare primeiro as horas. Se forem iguais, compare os minutos.")}>Conferir rotina</button></div>
      <Solucao professor={professor}>{rotina.map((item) => `${digital(item.hora)} · ${item.nome}`).join(" → ")}</Solucao>
    </div>;
  }

  if (modo === "duracao") return <div className={s.panel}>
    <h3>{tarefa}: início às {digital(inicio)} e fim às {digital(fim)}.</h3>
    {fim < inicio && <p>A atividade terminou depois da meia-noite, já no dia seguinte.</p>}
    <Resposta titulo="Quantos minutos se passaram?" onAnswer={(valor) => verificar(/^\d+$/.test(valor.trim()) && Number(valor) === intervalo(inicio, fim),
      `Passaram ${duracao} minutos de ${digital(inicio)} a ${digital(fim)}.`, "Você pode contar até a próxima hora cheia e depois somar o que falta.")} />
    <Solucao professor={professor}>De {digital(inicio)} a {digital(fim)} passaram {duracao} minutos.</Solucao>
  </div>;

  return <div className={s.panel}>
    <h3>Saí às {digital(inicio)} para {tarefa.toLowerCase()}.</h3><p>O caminho durou {duracao} minutos. A que horas cheguei?</p>
    <HoraDigitada responder={(valor) => verificar(valor === fim, `Você chegou às ${digital(fim)}. Você acrescentou ${duracao} minutos a ${digital(inicio)}.`,
      "Some a duração ao horário de saída. A cada 60 minutos, avance uma hora.")} />
    <Solucao professor={professor}>A chegada foi às {digital(fim)}, {duracao} minutos depois de {digital(inicio)}.</Solucao>
  </div>;
}
