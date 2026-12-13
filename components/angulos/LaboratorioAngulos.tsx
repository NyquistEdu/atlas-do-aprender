"use client";

import { useId, useRef, useState, type PointerEvent } from "react";
import { PECAS_ANGULOS, TIPOS_ANGULOS, tipoDeAngulo } from "@/lib/angulos";
import { contar } from "@/lib/contagem";
import Transferidor from "./Transferidor";
import styles from "./angulos.module.css";

const VOLTAS = [300, 270, 240, 90];
const CLASSIFICAR = [45, 90, 135, 180, 285, 360, 0];

function posicao(e: PointerEvent<SVGSVGElement>) {
  const matriz = e.currentTarget.getScreenCTM();
  if (!matriz) return null;
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matriz.inverse());
  if (Math.hypot(p.x - 160, p.y - 160) < 12) return null;
  return (Math.atan2(160 - p.y, p.x - 160) * 180 / Math.PI + 360) % 360;
}

export default function LaboratorioAngulos() {
  const id = useId();
  const [graus, setGraus] = useState(90);
  const [volta, setVolta] = useState(0);
  const [classe, setClasse] = useState(0);
  const [tentativaVolta, setTentativaVolta] = useState<number | null>(null);
  const [tentativaClasse, setTentativaClasse] = useState<string | null>(null);
  const usado = useRef(false);
  const arrasto = useRef<{ id: number; anterior: number; valor: number } | null>(null);

  function medirUso() {
    if (usado.current) return;
    usado.current = true;
    contar("VivaJogou", "angulos");
  }

  function ajustar(valor: number) {
    medirUso();
    setGraus(Math.max(0, Math.min(360, Math.round(valor))));
  }

  function iniciar(e: PointerEvent<SVGSVGElement>) {
    if (e.button !== 0 || arrasto.current) return;
    const anterior = posicao(e);
    if (anterior === null) return;
    e.preventDefault();
    const pegouHaste = (e.target as SVGElement).dataset.haste === "movel";
    const valor = pegouHaste ? graus : anterior;
    arrasto.current = { id: e.pointerId, anterior, valor };
    e.currentTarget.setPointerCapture(e.pointerId);
    ajustar(valor);
  }

  function mover(e: PointerEvent<SVGSVGElement>) {
    const atual = arrasto.current;
    if (!atual || atual.id !== e.pointerId) return;
    const pos = posicao(e);
    if (pos === null) return;
    const delta = ((pos - atual.anterior + 540) % 360) - 180;
    atual.valor = Math.max(0, Math.min(360, atual.valor + delta));
    atual.anterior = pos;
    ajustar(atual.valor);
  }

  const tipo = tipoDeAngulo(graus);
  const base = VOLTAS[volta];
  const medida = CLASSIFICAR[classe];
  const resposta = tipoDeAngulo(medida);

  return (
    <>
      <section className={styles.bancada} aria-labelledby={id + "-explore"}>
        <div className={styles.mostrador}>
          <Transferidor graus={graus} circular rotulo={`Transferidor de 0 a 360 graus com abertura de ${graus} graus`}
            onPointerDown={iniciar} onPointerMove={mover}
            onPointerEnd={(e) => { if (arrasto.current?.id === e.pointerId) arrasto.current = null; }} />
        </div>
        <div>
          <h2 id={id + "-explore"}>Gire a haste e observe a abertura</h2>
          <p>Arraste a ponta azul ou ajuste a medida com o controle. A área amarela acompanha o giro no sentido anti-horário.</p>
          <p className={styles.leitura}><strong>{graus}°</strong> <span>Ângulo {tipo.nome}</span></p>
          <p>{tipo.explicacao}</p>
          <label htmlFor={id + "-graus"}>Abertura em graus</label>
          <input className={styles.slider} id={id + "-graus"} type="range" min={0} max={360} value={graus}
            aria-valuetext={`${graus} graus, ângulo ${tipo.nome}`} onChange={(e) => ajustar(Number(e.target.value))} />
          <div className={styles.extremos}><span>0°</span><span>180°</span><span>360°</span></div>
          <h3>Medidas das peças do kit</h3>
          <div className={styles.opcoes}>
            {PECAS_ANGULOS.map(({ graus: valor }) => <button key={valor} type="button" aria-pressed={graus === valor} onClick={() => ajustar(valor)}>{valor}°</button>)}
          </div>
        </div>
      </section>
      <div className={styles.desafios}>
        <section className="card">
          <h2>Qual peça completa 360°?</h2>
          <p>Você já tem <strong>{base}°</strong>. Escolha a medida da peça que fecha a volta.</p>
          <div className={styles.opcoes} aria-label="Opções para completar a volta">
            {PECAS_ANGULOS.map(({ graus: valor }) => <button key={valor} type="button" aria-pressed={tentativaVolta === valor}
              onClick={() => { medirUso(); setTentativaVolta(valor); }}>{valor}°</button>)}
          </div>
          <p role="status" className={styles.retorno}>{tentativaVolta === null ? "Dica. Pense em quanto falta para 360°." :
            base + tentativaVolta === 360 ? `Acertou! ${base}° + ${tentativaVolta}° = 360°. As peças completam uma volta.` :
              `${base}° + ${tentativaVolta}° = ${base + tentativaVolta}°. ${base + tentativaVolta < 360 ? "Ainda falta um pedaço. Tente uma peça maior." : "Passou de uma volta. Tente uma peça menor."}`}</p>
          {tentativaVolta !== null && base + tentativaVolta === 360 && <button className="btn small" type="button"
            onClick={() => { setVolta((volta + 1) % VOLTAS.length); setTentativaVolta(null); }}>Próxima volta</button>}
        </section>
        <section className="card">
          <h2>Classifique o ângulo</h2>
          <div className={styles.perguntaFigura}><Transferidor graus={medida} rotulo={`Abertura de ${medida} graus`} /><strong>{medida}°</strong></div>
          <div className={styles.opcoes} aria-label="Tipos de ângulo">
            {TIPOS_ANGULOS.map(({ nome }) => <button key={nome} type="button" aria-pressed={tentativaClasse === nome}
              onClick={() => { medirUso(); setTentativaClasse(nome); }}>{nome}</button>)}
          </div>
          <p role="status" className={styles.retorno}>{tentativaClasse === null ? "Observe a abertura antes de escolher." :
            tentativaClasse === resposta.nome ? `Acertou! ${medida}° é um ângulo ${resposta.nome}. ${resposta.explicacao}` :
              `Tente outra vez. Um ângulo ${tentativaClasse} obedece a esta regra: ${TIPOS_ANGULOS.find(({ nome }) => nome === tentativaClasse)?.explicacao}`}</p>
          {tentativaClasse === resposta.nome && <button className="btn small" type="button"
            onClick={() => { setClasse((classe + 1) % CLASSIFICAR.length); setTentativaClasse(null); }}>Próximo ângulo</button>}
        </section>
      </div>
    </>
  );
}
