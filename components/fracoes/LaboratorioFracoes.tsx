"use client";

import { useId, useRef, useState, type PointerEvent } from "react";
import { contar } from "@/lib/contagem";
import { AMPLIADAS, DIVISOES, PECAS, VOLTA, comparar, escrita, encaixar, ocupacao, setorVolta, type Fracao, type Peca } from "@/lib/matematica-fracoes";
import { corDe, DiagramaFracao, FracaoTipografica } from "./Diagramas";
import styles from "./fracoes.module.css";

const MODOS = [
  ["explorar", "Exploração livre"], ["comparar", "Compare as frações"],
  ["inteiro", "Complete o inteiro"], ["equivalentes", "Frações equivalentes"], ["reta", "Reta numérica"],
] as const;
type Modo = typeof MODOS[number][0];
const PARES: [Fracao, Fracao][] = [[[1, 2], [1, 3]], [[1, 3], [1, 5]], [[2, 4], [3, 6]], [[3, 4], [5, 6]]];
const EQUIVALENCIAS: [Fracao, number][] = [[[1, 2], 4], [[1, 2], 6], [[1, 3], 6], [[2, 3], 6], [[3, 4], 12], [[2, 5], 10]];
const ALVOS_RETA: { alvo: Fracao; divisao: number; ate: number }[] = [
  { alvo: [1, 3], divisao: 3, ate: 1 }, { alvo: [3, 4], divisao: 4, ate: 1 },
  { alvo: [1, 2], divisao: 6, ate: 1 }, { alvo: [5, 4], divisao: 4, ate: 2 }, { alvo: [7, 6], divisao: 6, ate: 2 },
];
const TAREFAS_INTEIRO: { permitidas: readonly Peca[]; texto: string }[] = [
  { permitidas: [2], texto: "Use somente metades." }, { permitidas: [4], texto: "Use somente quartos." },
  { permitidas: [6], texto: "Use somente sextos." }, { permitidas: [2, 4], texto: "Use pelo menos uma metade e pelo menos um quarto." },
  { permitidas: [3, 6], texto: "Use pelo menos um terço e pelo menos um sexto." },
  { permitidas: [2, 6], texto: "Use pelo menos uma metade e pelo menos um sexto." },
];

function SeletorFracao({ valor: [n, d], mudar, titulo }: { valor: Fracao; mudar: (fracao: Fracao) => void; titulo: string }) {
  const id = useId();
  return <fieldset className={styles.controles}>
    <legend>{titulo}</legend>
    <label htmlFor={id+"n"}>Numerador</label>
    <select id={id+"n"} value={n} onChange={e=>mudar([Number(e.target.value),d])}>
      {Array.from({length:d+1},(_,i)=><option key={i}>{i}</option>)}
    </select>
    <label htmlFor={id+"d"}>Denominador</label>
    <select id={id+"d"} value={d} onChange={e=>{const v=Number(e.target.value);mudar([Math.min(n,v),v]);}}>
      {[...DIVISOES,...AMPLIADAS].map(v=><option key={v}>{v}</option>)}
    </select>
  </fieldset>;
}

function Explorar({ iniciar }: { iniciar: () => void }) {
  const [[n,d], set] = useState<Fracao>([1, 2]);
  const [ampliar,setAmpliar]=useState(false);
  const [visual,setVisual]=useState(true);
  function mudar(num:number,den:number) { iniciar();set([num,den]); }
  return <div className={styles.duasColunas}>
    <div className={styles.expositor}>
      {visual ? <DiagramaFracao valor={[n,d]} selecionar={v=>mudar(v===n?v-1:v,d)} /> : <FracaoTipografica valor={[n,d]} />}
      <p className={styles.medida} aria-live="polite">{escrita([n,d])} · {n} de {d} partes iguais</p>
    </div>
    <div>
      <h3>Divida seu círculo</h3>
      <div className={styles.botoes} aria-label="Denominador">
        {[...DIVISOES,...(ampliar?AMPLIADAS:[])].map(v=><button type="button" key={v} aria-pressed={d===v} onClick={()=>mudar(Math.min(n,v),v)}>{v}</button>)}
      </div>
      <label className={styles.opcao}><input type="checkbox" checked={ampliar} onChange={e=>{
        iniciar();setAmpliar(e.target.checked);if(!e.target.checked && d>6)set([Math.min(n,6),6]);
      }} /> Divisões extras do laboratório (8, 10 e 12)</label>
      <p>O tabuleiro físico tem círculos do inteiro aos sextos.</p>
      <label className={styles.opcao}>Partes tomadas (numerador)
        <input type="range" min={0} max={d} step={1} value={n} onChange={e=>mudar(Number(e.target.value),d)} />
      </label>
      <p>Toque na parte até a qual quer pintar. Toque outra vez na última parte pintada para voltar uma posição.</p>
      <button className="btn small ghost" type="button" onClick={()=>{iniciar();setVisual(!visual);}}>{visual?"Mostrar só a fração":"Voltar ao círculo"}</button>
    </div>
  </div>;
}

function Comparar({ iniciar }: { iniciar: () => void }) {
  const [[a,b],set]=useState<[Fracao,Fracao]>(PARES[0]);
  const resultado=comparar(a,b);
  return <>
    <div className={styles.duasColunas}>
      <div className={styles.expositor}><DiagramaFracao valor={a} /><SeletorFracao valor={a} titulo="Primeira fração" mudar={v=>{iniciar();set([v,b]);}} /></div>
      <div className={styles.expositor}><DiagramaFracao valor={b} /><SeletorFracao valor={b} titulo="Segunda fração" mudar={v=>{iniciar();set([a,v]);}} /></div>
    </div>
    <p className={styles.retorno} role="status"><strong>{escrita(a)} {resultado===0?"=":resultado>0?">":"<"} {escrita(b)}</strong>. Os inteiros têm o mesmo tamanho. {resultado===0?"As áreas destacadas são iguais.":`A área destacada no círculo da ${resultado>0?"esquerda":"direita"} é maior.`}</p>
    <div className={styles.botoes} aria-label="Exemplos de comparação">
      {PARES.map(([p,q],i)=><button key={i} type="button" onClick={()=>{iniciar();set([p,q]);}}>{escrita(p)} e {escrita(q)}</button>)}
    </div>
  </>;
}

type ModoComDesafio = { iniciar: () => void; concluir: (rodada:number) => void };

function Inteiro({ iniciar, concluir }: ModoComDesafio) {
  const [rodada,setRodada]=useState(0);
  const [pecas,setPecas]=useState<Peca[]>([]);
  const [msg,setMsg]=useState("Escolha uma peça da bandeja.");
  const [flutuante,setFlutuante]=useState<{x:number;y:number;d:Peca}|null>(null);
  const alvo=useRef<HTMLDivElement>(null);
  const gesto=useRef<{ id:number;x:number;y:number;movimento:boolean }|null>(null);
  const suprimirClique=useRef(false);
  const tarefa=TAREFAS_INTEIRO[rodada];
  const preenchido=ocupacao(pecas);
  const ganhou=preenchido===VOLTA && tarefa.permitidas.every(d=>pecas.includes(d));

  function colocar(d:Peca) {
    iniciar();
    if(!tarefa.permitidas.includes(d)) {setMsg("Para este desafio, escolha os tipos de peça indicados.");return;}
    const nova=encaixar(pecas,d);
    if(!nova) {setMsg("A peça não cabe no espaço livre. Tente uma peça menor ou desfaça a última.");return;}
    setPecas(nova);
    if(ocupacao(nova)<VOLTA) {setMsg(`Peça de 1/${d} encaixada. Ainda há espaço no círculo.`);return;}
    if(!tarefa.permitidas.every(p=>nova.includes(p))) {setMsg("O círculo ficou completo. Agora tente usar todos os tipos pedidos. Você pode desfazer a última peça.");return;}
    setMsg("Você completou uma unidade! As peças ocupam todo o círculo sem sobreposição.");
    concluir(rodada);
  }

  function iniciarGesto(e:PointerEvent<HTMLButtonElement>) {
    if(e.button!==0 || gesto.current) return;
    gesto.current={id:e.pointerId,x:e.clientX,y:e.clientY,movimento:false};
    suprimirClique.current=false;
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function mover(e:PointerEvent<HTMLButtonElement>, d:Peca) {
    const g=gesto.current;
    if(!g || g.id!==e.pointerId) return;
    if(Math.hypot(e.clientX-g.x,e.clientY-g.y)>6) g.movimento=true;
    if(g.movimento) setFlutuante({x:e.clientX,y:e.clientY,d});
  }
  function terminar(e:PointerEvent<HTMLButtonElement>, d:Peca) {
    const g=gesto.current;
    if(!g || g.id!==e.pointerId) return;
    suprimirClique.current=g.movimento;
    gesto.current=null;setFlutuante(null);
    if(!g.movimento || e.type==="pointercancel") return;
    const r=alvo.current?.getBoundingClientRect();
    if(r && Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2))<=r.width*.47) colocar(d);
    else setMsg("Solte a peça dentro da moldura circular.");
  }

  let inicio=0;
  return <div className={styles.duasColunas}>
    <div className={styles.expositor}>
      <div ref={alvo} className={styles.moldura}>
        <svg viewBox="0 0 200 200" role="img" aria-label={pecas.length?`Moldura com peças de ${pecas.map(p=>"1/"+p).join(", ")}`:"Moldura circular vazia"}>
          <circle cx="100" cy="100" r="83" fill="#fff9ec" stroke="#34516d" strokeWidth="3" strokeDasharray={preenchido<VOLTA?"5 5":undefined} />
          {pecas.map((p,i)=>{const de=inicio;inicio+=VOLTA/p;return <path key={i} d={setorVolta(de,inicio,VOLTA)} fill={corDe(p)} stroke="#27364a" strokeWidth="1.6" />;})}
        </svg>
      </div>
      <p>{pecas.length ? pecas.map(p=>"1/"+p).join(" + ") : "Nenhuma peça encaixada"}</p>
    </div>
    <div>
      <p>{tarefa.texto}</p><p>Arraste uma peça até a moldura ou pressione seu botão. Ela ocupa o próximo espaço livre.</p>
      <div className={styles.botoes}>
        {PECAS.filter(p=>tarefa.permitidas.includes(p)).map(d=><button className={styles.peca} type="button" key={d}
          aria-label={"Encaixar 1/"+d} style={{background:corDe(d)}} onPointerDown={iniciarGesto} onPointerMove={e=>mover(e,d)} onPointerUp={e=>terminar(e,d)} onPointerCancel={e=>terminar(e,d)}
          onClick={e=>{if(e.detail===0 || !suprimirClique.current) colocar(d);suprimirClique.current=false;}}>1/{d}</button>)}
      </div>
      {flutuante && <span aria-hidden="true" className={styles.flutuante} style={{left:flutuante.x,top:flutuante.y,background:corDe(flutuante.d)}}>1/{flutuante.d}</span>}
      <p className={styles.retorno} role="status">{msg}</p>
      <div className="row">
        <button type="button" className="btn ghost small" disabled={!pecas.length} onClick={()=>{setPecas(pecas.slice(0,-1));setMsg("Última peça retirada.");}}>Desfazer última</button>
        {ganhou && <button type="button" className="btn small" onClick={()=>{setRodada((rodada+1)%TAREFAS_INTEIRO.length);setPecas([]);setMsg("Escolha a primeira peça desta rodada.");}}>Próxima montagem</button>}
      </div>
    </div>
  </div>;
}

function Equivalentes({ iniciar, concluir }: ModoComDesafio) {
  const [rodada,setRodada]=useState(0);
  const [n,setN]=useState(0);
  const [tentativa,setTentativa]=useState<number|null>(null);
  const [alvo,d]=EQUIVALENCIAS[rodada];
  const acertou=tentativa!==null && comparar(alvo,[tentativa,d])===0;
  return <>
    <p>Represente <strong>{escrita(alvo)}</strong> usando um inteiro dividido em <strong>{d}</strong> partes iguais.</p>
    <div className={styles.duasColunas}>
      <div className={styles.expositor}><DiagramaFracao valor={alvo}/><p>Modelo: {escrita(alvo)}</p></div>
      <div className={styles.expositor}><DiagramaFracao valor={[n,d]} selecionar={v=>{iniciar();setN(v===n?v-1:v);setTentativa(null);}}/><p>Sua montagem: {escrita([n,d])}</p></div>
    </div>
    <label className={styles.opcao}>Quantas partes você quer pintar?
      <input type="range" min={0} max={d} value={n} onChange={e=>{iniciar();setN(Number(e.target.value));setTentativa(null);}} />
    </label>
    <div className="row">
      <button type="button" className="btn small" onClick={()=>{iniciar();setTentativa(n);if(comparar(alvo,[n,d])===0)concluir(rodada);}}>Conferir áreas</button>
      {acertou && <button type="button" className="btn ghost small" onClick={()=>{setRodada((rodada+1)%EQUIVALENCIAS.length);setN(0);setTentativa(null);}}>Próxima equivalência</button>}
    </div>
    <p role="status" className={styles.retorno}>{tentativa===null?"As duas áreas precisam ter o mesmo tamanho.":acertou?`Você encontrou ${escrita([tentativa,d])} = ${escrita(alvo)}. A divisão mudou e a área ficou igual.`:`A área da sua montagem é ${comparar([tentativa,d],alvo)<0?"menor":"maior"}. Ajuste quantas partes você pintou.`}</p>
  </>;
}

function Reta({ iniciar, concluir }: ModoComDesafio) {
  const [rodada,setRodada]=useState(0);
  const {alvo,divisao,ate}=ALVOS_RETA[rodada];
  const [d,setD]=useState(divisao);
  const [n,setN]=useState<number|null>(null);
  const [compararPonto,setCompararPonto]=useState<Fracao|null>(null);
  const acertou=n!==null && comparar([n,d],alvo)===0;
  function posicionar(ponto:number) {
    iniciar();
    setN(ponto);
    if(comparar([ponto,d],alvo)===0) concluir(rodada);
  }
  return <>
    <p>Onde fica <strong>{escrita(alvo)}</strong>? Divida cada intervalo unitário em partes iguais. Depois, escolha um ponto.</p>
    <div className={styles.botoes} aria-label="Divisões por unidade">
      {DIVISOES.map(v=><button type="button" key={v} aria-pressed={v===d} onClick={()=>{iniciar();setD(v);setN(null);}}>{v} {v===1?"parte":"partes"}</button>)}
    </div>
    <div className={styles.reta} aria-label="Pontos da reta numérica">
      {Array.from({length:d*ate+1},(_,i)=><button key={i} type="button" aria-label={"Ponto "+escrita([i,d])} aria-pressed={i===n}
        onClick={()=>posicionar(i)}>{i%d===0 && <span>{i/d}</span>}</button>)}
      {compararPonto && <span className={styles.marcaReta} aria-hidden="true" style={{left:(compararPonto[0]/(compararPonto[1]*ate))*100+"%"}} />}
    </div>
    <label className={styles.opcao}>Mover o marcador na reta
      <input type="range" min={0} max={d*ate} value={n??0} aria-valuetext={escrita([n??0,d])} onChange={e=>posicionar(Number(e.target.value))} />
    </label>
    <div className={styles.faixaReta}>
      {n===null ? <p>Conte os passos a partir de 0.</p> : <>
        <DiagramaFracao valor={[n,d]}/>
        <p role="status">{acertou?`${escrita([n,d])} e ${escrita(alvo)} ocupam o mesmo ponto.`:`${escrita([n,d])} fica ${comparar([n,d],alvo)<0?"à esquerda":"à direita"} de ${escrita(alvo)}.`}
        {compararPonto && ` Sua marca de comparação é ${escrita(compararPonto)}; o ponto atual está ${comparar([n,d],compararPonto)===0?"na mesma posição":comparar([n,d],compararPonto)<0?"à esquerda dela":"à direita dela"}.`}</p>
      </>}
    </div>
    <div className="row">
      {n!==null && <button type="button" className="btn ghost small" onClick={()=>setCompararPonto([n,d])}>Guardar ponto para comparar</button>}
      {acertou && <button type="button" className="btn small" onClick={()=>{const proxima=(rodada+1)%ALVOS_RETA.length;setRodada(proxima);setD(ALVOS_RETA[proxima].divisao);setN(null);setCompararPonto(null);}}>Próximo ponto</button>}
    </div>
  </>;
}

export default function LaboratorioFracoes(){
  const [modo,setModo]=useState<Modo>("explorar");
  const [reinicios,setReinicios]=useState<Partial<Record<Modo,number>>>({});
  const iniciados=useRef(new Set<Modo>());
  const completos=useRef(new Set<string>());
  const id=useId();

  function iniciar(){
    if(iniciados.current.has(modo))return;
    if(!iniciados.current.size)contar("VivaJogou","fracoes");
    iniciados.current.add(modo);
    contar("VivaTreino","fracoes/"+modo);
  }

  function concluir(rodada:number){
    const evento=modo+"/"+(rodada+1);
    if(completos.current.has(evento))return;
    completos.current.add(evento);
    contar("VivaChefao","fracoes/"+evento);
  }

  return <section className={styles.lab} aria-labelledby={id}>
    <h2 id={id}>Escolha o que explorar</h2>
    <div className={styles.modos} role="group" aria-label="Modos de frações">
      {MODOS.map(([v,t])=><button type="button" key={v} aria-pressed={modo===v} onClick={()=>setModo(v)}>{t}</button>)}
    </div>
    {MODOS.map(([v,titulo])=><div className={styles.modo} key={v+":"+(reinicios[v]??0)} hidden={v!==modo}>
      <div className={styles.topoModo}><h3>{titulo}</h3><button type="button" className="btn ghost small" onClick={()=>setReinicios(atual=>({...atual,[v]:(atual[v]??0)+1}))}>Reiniciar modo</button></div>
      {v==="explorar" && <Explorar iniciar={iniciar}/>}
      {v==="comparar" && <Comparar iniciar={iniciar}/>}
      {v==="inteiro" && <Inteiro iniciar={iniciar} concluir={concluir}/>}
      {v==="equivalentes" && <Equivalentes iniciar={iniciar} concluir={concluir}/>}
      {v==="reta" && <Reta iniciar={iniciar} concluir={concluir}/>}
    </div>)}
  </section>;
}
