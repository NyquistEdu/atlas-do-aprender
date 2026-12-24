"use client";
import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useViva } from "@/components/viva/Shell";
import { Ouvir, falar } from "@/components/viva/Comuns";
import { VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { CasoTrem } from "@/components/viva/Trem3D";

const Trem3D = dynamic(() => import("@/components/viva/Trem3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando o trem 3D…</div> });

const L = (p: string) => p.split("");
const NOMES = ["BIA", "DAVI", "LUCAS", "NINA", "CAIO", "SOFIA", "TEO", "MAYA", "RUI", "LARA", "PEDRO", "ANA"];

/* ---------- Oficina: cada missão é um nome, e o trem vai mostrando o que já se sabe */
const nomeMissao = (nome: string, i: number): MissaoAlfa => {
  const n = nome.length, outros = NOMES.filter((x) => x !== nome);
  const ini = [...new Set([nome[0], ...outros.map((x) => x[0])])].slice(0, 3).sort();
  return {
    id: `nm-${i}`, itens: [], marca: [],
    hist: `Este é o crachá de ${nome[0] + nome.slice(1).toLowerCase()}. Vamos descobrir tudo sobre as letras desse nome.`,
    dica: "Olhe o crachá e conte as letras com o dedo, uma por uma.",
    passos: [
      { p: "Com que letra começa este nome?", op: ini, certa: nome[0], diz: `Começa com ${nome[0]}.` },
      { p: "Quantas letras ele tem?", op: [String(n), String(n + 1), String(n - 1)].sort(), certa: String(n), diz: `${n} letras: ${L(nome).join(" - ")}.` },
      { p: "Qual é a última letra?", op: [...new Set([nome[n - 1], nome[0], nome[1]])], certa: nome[n - 1], diz: `Termina com ${nome[n - 1]}.` },
    ],
    fim: `${nome}: ${n} letras, começa com ${nome[0]} e termina com ${nome[n - 1]}.`,
  };
};
const MISSOES = ["BIA", "DAVI", "LUCAS", "SOFIA", "PEDRO"].map(nomeMissao);
const cenaOficina = (mi: number, pi: number, chave: string) => {
  const nome = ["BIA", "DAVI", "LUCAS", "SOFIA", "PEDRO"][mi];
  const vis = pi === 0 ? [] : pi === 1 ? [nome[0]] : pi === 2 ? L(nome) : L(nome);
  return <Trem3D silabas={vis} placa={`🪪 ${nome}`} chave={`${chave}-${mi}`} partiu={pi >= 3} altura={380} />;
};

/* ---------- Estação: os crachás da turma (pôr as letras na ordem) */
function Cracha() {
  const v = useViva();
  const [i, setI] = useState(0);
  const nome = NOMES[i % NOMES.length];
  const [k, setK] = useState(0);
  const [erro, setErro] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; txt: string } | null>(null);
  const [placar, setPlacar] = useState({ certos: 0, seq: 0 });
  const trav = useRef(false);
  const teclas = useMemo(() => [...new Set(L(nome))].concat("MPOE".split("").filter((x) => !nome.includes(x)).slice(0, 2)).sort(() => Math.random() - 0.5), [nome]);
  const partiu = k >= nome.length;
  const tocar = (x: string) => {
    if (trav.current || partiu) return;
    if (x === nome[k]) {
      setErro(null); const nk = k + 1; setK(nk); falar(x);
      if (nk === nome.length) {
        trav.current = true; setPlacar((p) => ({ certos: p.certos + 1, seq: p.seq + 1 }));
        const t = `${L(nome).join(", ")}: ${nome[0] + nome.slice(1).toLowerCase()}! O nome começa com letra maiúscula.`;
        setMsg({ ok: true, txt: t }); setTimeout(() => falar(t), 900);
        v.acertou("estacao", 15, `Crachá de ${nome} pronto!`);
        setTimeout(() => { setI((n) => n + 1); setK(0); setMsg(null); trav.current = false; }, 4200);
      }
    } else {
      setErro(x); setPlacar((p) => ({ ...p, seq: 0 }));
      const t = `Essa é a letra ${x}. Agora vem a letra ${nome[k]}.`; setMsg({ ok: false, txt: t }); falar(t); v.errou("estacao");
    }
  };
  const pedido = `Monte o crachá de ${nome[0] + nome.slice(1).toLowerCase()}: toque nas letras na ordem certa.`;
  return (
    <div className="viva-tela">
      <header className="viva-th">
        <p className="viva-kick">Tela 4 · jogo de contexto</p>
        <h2>Jogo de contexto: os crachás da turma</h2>
        <p className="viva-sub">A professora precisa dos crachás da turma. Ouça o nome e toque nas letras na ordem certa: cada letra vira um vagão.</p>
      </header>
      <div className="viva-van">
        <div className="viva-card escuro">
          <span className="viva-ao-vivo">● Trem em 3D · uma letra, um vagão</span>
          <Trem3D silabas={L(nome).slice(0, k)} placa="🪪 crachá" chave={`cr-${i}`} partiu={partiu} altura={380} />
        </div>
        <div className="viva-card">
          <p className="viva-missao">🪪 {pedido} <Ouvir texto={pedido} /></p>
          <div className="bp-palavra"><span className="bp-fig" aria-hidden="true">🧒</span><b className="bp-nome ol-modelo">{L(nome).map((x, j) => <span key={j} className={j < k ? "ok" : j === k ? "agora" : ""}>{x}</span>)}</b></div>
          <div className="ol-teclas" role="group" aria-label="Letras">
            {teclas.map((x) => <button key={x} type="button" className={erro === x ? "errada" : ""} onClick={() => tocar(x)} disabled={partiu}>{x}</button>)}
          </div>
          {msg && <p className={`viva-feed ${msg.ok ? "ok" : "erro"}`}><b>{msg.ok ? "Isso!" : "Ih!"}</b> {msg.txt}</p>}
          <div className="viva-contadores"><span><b>{placar.certos}</b><small>crachás</small></span><span><b>{placar.seq}</b><small>seguidos</small></span></div>
        </div>
      </div>
    </div>
  );
}

export const DADOS: DadosAlfa = {
  slug: "escrever-o-nome", titulo: "Escrever o Nome", kick: "Português · Alfabetização · Fase 3", materia: "por",
  formula: "🪪 o nome é a primeira palavra", mao: "o próprio nome, as letras que ele tem e as primeiras palavras",
  desc: { 2: "descubra as letras do nome", 3: "4 jogos para ouvir e ver", 4: "os crachás da turma", 5: "lista, etiqueta e bilhete", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Os crachás da turma", curto: "Crachás", icone: "🪪" },
  capa: [],
  capaCena: (setLeg) => <Trem3D silabas={[]} chave="capa" altura={420} onCaso={(c) => setLeg(c.legenda || "")} casos={[
    { silabas: L("ANA"), placa: "🪪 Ana", legenda: "ANA: três letras. Começa e termina com A!", partiu: true },
    { silabas: L("DAVI"), placa: "🪪 Davi", legenda: "DAVI começa com D, de dado.", partiu: true },
    { silabas: ["BO", "LA"], placa: "⚽ bola", legenda: "BO-LA: escrevemos ouvindo os pedaços da palavra.", partiu: true },
    { silabas: L("SOL"), placa: "☀️ sol", legenda: "Escrever do meu jeito: S-O-L.", partiu: true },
  ] as CasoTrem[]} />,
  oficina: { titulo: "Oficina: as letras do nome", sub: "Cada missão é o crachá de uma criança. Descubra a primeira letra, conte as letras e ache a última. O trem mostra o que você descobriu.", missoes: MISSOES, aoVivo: "Trem em 3D · as letras do nome", cena: cenaOficina },
  jogos: [
    { id: "inicial", titulo: "Começa com qual?", sub: "A primeira letra do nome.", icone: "🔤", hab: "inicial", banco: [
      ["🧒", "Com que letra começa BIA?", "B", ["D", "P"], "BIA começa com B."],
      ["👦", "Com que letra começa DAVI?", "D", ["B", "T"], "DAVI começa com D."],
      ["👧", "Com que letra começa MAYA?", "M", ["N", "A"], "MAYA começa com M."],
      ["🧒", "Com que letra começa RUI?", "R", ["U", "L"], "RUI começa com R."],
      ["👧", "Com que letra começa LARA?", "L", ["R", "A"], "LARA começa com L."],
      ["👦", "Com que letra começa TEO?", "T", ["D", "O"], "TEO começa com T."],
    ] },
    { id: "contar", titulo: "Quantas letras?", sub: "Conte com o dedo.", icone: "🔢", hab: "contar", banco: [
      ["🪪", "Quantas letras tem ANA?", "3", ["2", "4"], "A - N - A: 3 letras."],
      ["🪪", "Quantas letras tem DAVI?", "4", ["3", "5"], "D - A - V - I: 4 letras."],
      ["🪪", "Quantas letras tem LUCAS?", "5", ["4", "6"], "L - U - C - A - S: 5 letras."],
      ["🪪", "Quantas letras tem SOL?", "3", ["2", "4"], "S - O - L: 3 letras."],
      ["🪪", "Quem tem mais letras: BIA ou SOFIA?", "SOFIA", ["BIA"], "SOFIA tem 5 letras; BIA tem 3."],
    ] },
    { id: "igual", titulo: "Começam igual?", sub: "Nomes e palavras parecidos.", icone: "👯", hab: "igual", banco: [
      ["🐮", "Qual palavra começa igual a MAYA?", "MACACO", ["PATO", "BOLA"], "MAYA e MACACO começam com MA."],
      ["⚽", "Qual palavra começa igual a BIA?", "BICO", ["DADO", "SAPO"], "BIA e BICO começam com BI."],
      ["🦆", "Qual palavra começa igual a PEDRO?", "PETECA", ["DEDO", "LATA"], "PEDRO e PETECA começam com PE."],
      ["🦁", "Qual palavra começa igual a LARA?", "LATA", ["RATO", "CASA"], "LARA e LATA começam com LA."],
      ["🎂", "Qual nome começa igual a BOLO?", "BONECA", ["DUDA", "TOM"], "BOLO e BONECA começam com BO."],
    ] },
    { id: "maiuscula", titulo: "Nome de gente", sub: "Letra maiúscula no começo.", icone: "🅰️", hab: "maiuscula", banco: [
      ["✍️", "Como escrevemos o nome de uma pessoa?", "com letra maiúscula no começo", ["tudo com letra pequena", "com números"], "Nome de pessoa começa com letra maiúscula: Ana, Davi."],
      ["✍️", "Qual está escrito do jeito certo?", "Nina", ["nina", "nINA"], "Nome começa com maiúscula: Nina."],
      ["🏙️", "E o nome de cidade, como Aracaju?", "começa com maiúscula", ["começa com minúscula"], "Nome de cidade também começa com maiúscula."],
      ["🐶", "O nome do cachorro Totó começa com…", "maiúscula", ["minúscula"], "Nome próprio, até de bicho, começa com maiúscula."],
    ] },
  ],
  estacao: () => <Cracha />,
  mundo: { titulo: "No mundo: lista, etiqueta, bilhete e convite", sub: "Escrever serve para lembrar, avisar e convidar. Acertar de primeira vale 3 estrelas.", selo: "escrita de verdade", mao: "Escreva o seu nome em letras grandes numa folha, recorte as letras e embaralhe. Depois monte de novo, na ordem. Tente também com o nome de alguém da família.",
    situs: [
      { id: "lista", e: "📝", titulo: "A lista do mercado", lido: "Na lista do mercado está escrito: PÃO, LEITE, OVO.", texto: <p className="g4-conta">PÃO · LEITE · OVO</p>, p: "Qual palavra da lista começa com O?", op: ["OVO", "PÃO", "LEITE"], certa: "OVO", explica: "OVO começa com O." },
      { id: "etiqueta", e: "🏷️", titulo: "A etiqueta", lido: "Na mochila tem uma etiqueta com o nome DAVI.", texto: <p className="g4-conta">🎒 DAVI</p>, p: "Para que serve a etiqueta com o nome?", op: ["para saber de quem é a mochila", "para enfeitar", "para nada"], certa: "para saber de quem é a mochila", explica: "O nome na etiqueta mostra de quem é." },
      { id: "bilhete", e: "💌", titulo: "O bilhete", lido: "Bia deixou um bilhete para a mãe: MÃE, FUI BRINCAR NA VIZINHA. BIA.", texto: <p className="g4-conta">MÃE, FUI BRINCAR NA VIZINHA. BIA</p>, p: "Quem escreveu o bilhete?", op: ["Bia", "a mãe", "a vizinha"], certa: "Bia", explica: "Quem assina no fim é quem escreveu: Bia." },
      { id: "convite", e: "🎉", titulo: "O convite", lido: "No convite está escrito: FESTA DO CAIO. SÁBADO.", texto: <p className="g4-conta">FESTA DO CAIO · SÁBADO</p>, p: "De quem é a festa?", op: ["do Caio", "da Lara", "do Rui"], certa: "do Caio", explica: "Está escrito: FESTA DO CAIO." },
    ] },
  desafio: { chefe: "o Apagador Maluco", emoji: "🧽", sub: "Ele apagou letras dos crachás! Mostre que você sabe escrever os nomes.", questoes: [
    { cena: "🪪 _IA", texto: "Que letra falta no começo de BIA?", op: ["B", "D", "M"], certa: 0, hab: "inicial", passos: ["Fale devagar: bbb-ia.", "O som do começo é bê.", "Falta o B: BIA!"] },
    { cena: "🪪 LUCAS", texto: "Quantas letras tem LUCAS?", op: ["4", "5", "6"], certa: 1, hab: "contar", passos: ["Aponte cada letra.", "L, U, C, A, S.", "5 letras!"] },
    { cena: "✍️", texto: "Qual nome está escrito certo?", op: ["pedro", "Pedro", "PEdro"], certa: 1, hab: "maiuscula", passos: ["Nome de gente é nome próprio.", "Começa com letra maiúscula.", "Pedro!"] },
    { cena: "🐮", texto: "Qual palavra começa igual a MARIA?", op: ["MALA", "BOLA", "SAPO"], certa: 0, hab: "igual", passos: ["MARIA começa com MA.", "Procure outra com MA.", "MALA!"] },
    { cena: "🪪 SOFIA", texto: "Qual é a última letra de SOFIA?", op: ["S", "I", "A"], certa: 2, hab: "contar", passos: ["Leia até o fim: S-O-F-I-A.", "A última é a do final.", "A!"] },
  ] },
  resumo: {
    itens: [
      { t: "O meu nome", f: "a primeira palavra", ex: "O nome é a palavra que a criança mais vê e mais quer escrever." },
      { t: "Primeira letra", f: "o som do começo", ex: "DAVI começa com D, de dado." },
      { t: "Quantas letras", f: "contar com o dedo", ex: "ANA tem 3 letras; LUCAS tem 5." },
      { t: "A ordem", f: "cada letra no seu lugar", ex: "Se trocar a ordem, vira outra coisa: AMOR e ROMA." },
      { t: "Maiúscula", f: "nome próprio", ex: "Nome de pessoa, de cidade e de bicho de estimação começa com letra maiúscula." },
      { t: "Escrever do meu jeito", f: "ouvindo os pedaços", ex: "BO-LA: falar devagar ajuda a achar as letras." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Nome comprido não é de gente grande: BIA é curto, SOFIA é maior." },
      { cor: "#f4a6c0", d: "Algumas letras aparecem duas vezes no mesmo nome: ANA tem dois A." },
      { cor: "#a9d3f5", d: "No começo a criança escreve do jeito dela. Esses erros são pistas, não motivo de bronca." },
    ],
    habs: { inicial: "Primeira letra", contar: "Contar letras", igual: "Começam igual", maiuscula: "Letra maiúscula", estacao: "Crachás da turma", mundo: "Escrita no mundo", lab: "Oficina" },
    links: [["/apostilas/escrever-o-nome", "📘 Apostila Escrever o Nome, com o treino diário"], ["/trilhas/portugues/1-ano#tema-3", "🗺️ A fase 3 na trilha de Português da Alfabetização"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function NomeViva() { return <VivaAlfa d={DADOS} />; }
