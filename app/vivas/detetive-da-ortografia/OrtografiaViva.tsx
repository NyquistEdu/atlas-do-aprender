"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoPecas, { type RodadaPecas } from "@/components/viva/EstacaoPecas";
import type { Bloco, CenaBlocos } from "@/components/viva/blocos";

const Blocos3D = dynamic(() => import("@/components/viva/Blocos3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando os blocos 3D…</div> });
/** Letras em blocos: vogal rosa, consoante azul, letra investigada (entre parênteses) amarela, "?" vazio. */
const W = (s: string): Bloco[] => s.split(" ").map((x) => (x === "?" ? { t: "?", vazio: true } : x.startsWith("(") ? { t: x.slice(1, -1), c: "amarelo" } : { t: x, c: /^[AEIOUÁÉÍÓÚÂÊÔÃÕ]/.test(x) ? "rosa" : "azul" }));
const C = (l: string[], rotulo?: string, legenda?: string): CenaBlocos => ({ linhas: l.map(W), rotulo, legenda });
const CENAS: CenaBlocos[][] = [
  [C(["C A ? O"]), C(["C A ? O"], "som forte"), C(["C A (RR) O"], "som forte"), C(["C A (RR) O", "C A (R) O"])],
  [C(["H O N ? A"]), C(["H O N ? A"], "som forte"), C(["H O N (R) A"], "depois de consoante: um R")],
  [C(["A ? A"], "o bolo no forno"), C(["A ? A"], "o bolo no forno"), C(["A (SS) A"], "som de S"), C(["A (SS) A", "A (S) A"])],
  [C(["P E N ? A R"]), C(["P E N ? A R"], "som de S"), C(["P E N (S) A R"], "depois de consoante: um S")],
  [C(["C A ? P O"]), C(["C A (M) P O"]), C(["C A (M) P O", "C A ? T O"]), C(["C A (M) P O", "C A (N) T O"])],
];
const nada = { itens: [], marca: [] };
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "do-rr", hist: "O nome do automóvel está sem uma pista. Fale a palavra em voz alta: ela raspa na garganta.", dica: "Olhe as letras vizinhas do lugar vazio.", passos: [
    { p: "O que há dos dois lados do lugar vazio?", op: ["vogais", "consoantes", "uma vogal e uma consoante"], certa: "vogais", diz: "A e O: duas vogais." }, { p: "Entre vogais, com som forte, escrevemos…", op: ["RR", "R"], certa: "RR", diz: "Som forte entre vogais: RR. CARRO!" }, { p: "E se ficasse um R só?", op: ["viraria CARO, de preço alto", "ficaria igual", "viraria CARTO"], certa: "viraria CARO, de preço alto", diz: "CARO: som fraco, outra palavra." }], fim: "Entre vogais: som forte, RR; som fraco, R." },
  { ...nada, id: "do-r", hist: "Quem cumpre o que promete tem honra. O som do R é forte. Será que leva RR?", dica: "RR só mora entre duas vogais.", passos: [
    { p: "Que letra vem antes do lugar vazio?", op: ["N, uma consoante", "O, uma vogal", "H"], certa: "N, uma consoante", diz: "N é consoante." }, { p: "Então escrevemos…", op: ["R", "RR"], certa: "R", diz: "Depois de consoante, um R só já é forte: HONRA." }], fim: "Começo da palavra ou depois de consoante: um R só." },
  { ...nada, id: "do-ss", hist: "O bolo está no forno. Ele a__a até ficar douradinho. Fale a palavra: que som você ouve?", dica: "Ponha a mão na garganta: o som de Z treme.", passos: [
    { p: "O som do meio é de S ou de Z?", op: ["de S", "de Z"], certa: "de S", diz: "Som de S, como em sapo." }, { p: "Som de S entre vogais se escreve com…", op: ["SS", "S"], certa: "SS", diz: "SS: o bolo ASSA." }, { p: "E com um S só, que palavra aparece?", op: ["ASA, da ave", "ASSO", "nenhuma"], certa: "ASA, da ave", diz: "ASA: um S entre vogais soa como Z." }], fim: "Entre vogais: som de S, SS; som de Z, S." },
  { ...nada, id: "do-s", hist: "Todo detetive precisa PENSAR. O som é de S, mas olhe bem os vizinhos.", dica: "SS também só mora entre duas vogais.", passos: [
    { p: "O lugar vazio está entre duas vogais?", op: ["não, antes dele há um N", "sim"], certa: "não, antes dele há um N", diz: "N é consoante." }, { p: "Então escrevemos…", op: ["S", "SS"], certa: "S", diz: "Depois de consoante, um S só: PENSAR." }], fim: "Depois de consoante: um S só." },
  { ...nada, id: "do-mn", hist: "O som é quase igual: CAMPO e CANTO. O detetive olha a letra que vem depois.", dica: "Antes de P e B, sempre M.", passos: [
    { p: "Depois do lugar vazio há um P. Escrevemos…", op: ["M", "N"], certa: "M", diz: "Antes de P: M. CAMPO!" }, { p: "Que outra letra também pede M antes dela?", op: ["B", "T", "D"], certa: "B", diz: "B: bomba, tambor." }, { p: "Agora, antes do T, usamos…", op: ["N", "M"], certa: "N", diz: "Antes das outras consoantes: N. CANTO!" }], fim: "Antes de P e B, M. Antes das outras, N." },
];
const R = (pedido: string, p: string, extra: string, explica: string): RodadaPecas => ({ pedido, certas: p.split("|"), extras: [extra], explica: `${p.replace(/\|/g, "")}: ${explica}`, dica: "Fale em voz alta e olhe as letras vizinhas." });
const RODADAS = [
  R("🚗 Automóvel. O R tem som forte.", "CA|RR|O", "R", "som forte entre vogais, RR."), R("🍐 Fruta. O R tem som fraco.", "PE|R|A", "RR", "som fraco entre vogais, um R."), R("🐦 Tem asas e bico. O som do meio é de S.", "PÁ|SS|ARO", "S", "som de S entre vogais, SS."),
  R("🏠 Lugar onde a gente mora. O som é de Z.", "CA|S|A", "SS", "som de Z entre vogais, um S."), R("🥁 Instrumento que se toca com as mãos ou baquetas.", "TA|M|BOR", "N", "antes de B, M."), R("🦷 Fica na boca e mastiga.", "DE|N|TE", "M", "antes de T, N."),
  R("🦒 Tem pescoço comprido. O R tem som fraco.", "GI|R|AFA", "RR", "som fraco entre vogais, um R."), R("🧻 Fazer um rolo com o papel. O som é forte.", "EN|R|OLAR", "RR", "depois de consoante, um R só."), R("🦴 O cachorro adora roer. O som é de S.", "O|SS|O", "S", "som de S entre vogais, SS."),
];
const Estacao = () => <EstacaoPecas titulo="Jogo de contexto: a agência de detetives" sub="Leia a pista, escolha a letra certa e monte a palavra. Sobra sempre uma letra suspeita!" icone="🕵️" aoVivo="Blocos em 3D · monte a palavra" rodadas={RODADAS} colunas={2} junta="" cena={(s, n) => <Blocos3D cena={{ linhas: [Array.from({ length: Math.max(s.length, n - 1) }, (_, i): Bloco => (s[i] ? { t: s[i], c: /^(RR?|SS?|M|N)$/.test(s[i]) ? "amarelo" : "azul" } : { t: "?", vazio: true }))] }} altura={380} />} />;
const CAPA = [C(["C A (RR) O"], undefined, "Som forte entre vogais: RR."), C(["C A (R) O"], undefined, "Som fraco: um R só. Virou outra palavra!"), C(["P Á (SS) A R O"], undefined, "Som de S entre vogais: SS."), C(["C A (M) P O"], undefined, "Antes de P e B: M.")];

const DADOS: DadosAlfa = {
  slug: "detetive-da-ortografia", titulo: "Detetive da Ortografia", kick: "Português · 3º ano · Fase 1", materia: "por", serie: "3º ano",
  formula: "CARO ≠ CARRO", mao: "R ou RR, S ou SS, M ou N: o som e as letras vizinhas dão a pista",
  desc: { 2: "letras em blocos 3D", 3: "4 jogos relâmpago", 4: "a agência de detetives", 5: "cardápio, placa, mensagem e cartaz", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Agência de detetives", curto: "Agência", icone: "🕵️" }, capa: [], capaCena: (leg) => <Blocos3D cena={CAPA[0]} casos={CAPA} onCaso={(c) => leg(c.legenda || "")} altura={420} />,
  oficina: { titulo: "Oficina: a letra desaparecida", sub: "Vogais em rosa, consoantes em azul. Escute o som e olhe os vizinhos.", missoes: MISSOES, aoVivo: "Letras em 3D · investigue os vizinhos", cena: (mi, pi) => <Blocos3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} altura={380} /> },
  jogos: [
    { id: "r", titulo: "R ou RR?", sub: "Forte ou fraco.", icone: "🚗", hab: "r", banco: [
      ["🐕", "CACHO__O", "RR", ["R"], "Som forte entre vogais: CACHORRO."], ["🪳", "BA__ATA", "R", ["RR"], "Som fraco: BARATA."], ["🍚", "A__OZ", "RR", ["R"], "Som forte entre vogais: ARROZ."], ["⌚", "__ELÓGIO", "R", ["RR"], "Nenhuma palavra começa com RR."], ["🦉", "CO__UJA", "R", ["RR"], "Som fraco: CORUJA."], ["🗼", "TO__E", "RR", ["R"], "Som forte entre vogais: TORRE."], ["🎁", "EN__OLADO", "R", ["RR"], "Depois de consoante, um R só."]] },
    { id: "s", titulo: "S ou SS?", sub: "Som de S ou de Z.", icone: "🐍", hab: "s", banco: [
      ["🐎", "PA__EIO", "SS", ["S"], "Som de S entre vogais: PASSEIO."], ["👚", "BLU__A", "S", ["SS"], "Som de Z: BLUSA."], ["🍝", "MA__A", "SS", ["S"], "Som de S entre vogais: MASSA."], ["🎶", "MÚ__ICA", "S", ["SS"], "Som de Z: MÚSICA."], ["🧦", "__APATO", "S", ["SS"], "Nenhuma palavra começa com SS."], ["📺", "AN__IOSO", "S", ["SS"], "Depois de consoante, um S só."], ["🪑", "ME__A", "S", ["SS"], "Som de Z: MESA."]] },
    { id: "m", titulo: "M ou N?", sub: "Olhe a letra seguinte.", icone: "🔍", hab: "m", banco: [
      ["☂️", "SO__BRA", "M", ["N"], "Antes de B: M."], ["🌉", "PO__TE", "N", ["M"], "Antes de T: N."], ["💡", "LÂ__PADA", "M", ["N"], "Antes de P: M."], ["🐘", "ELEFA__TE", "N", ["M"], "Antes de T: N."], ["🧼", "LI__PO", "M", ["N"], "Antes de P: M."], ["🥪", "LA__CHE", "N", ["M"], "Antes de C: N."]] },
    { id: "revisar", titulo: "Cace o erro", sub: "Uma regra de cada vez.", icone: "🚨", hab: "revisar", banco: [
      ["📄", "O caro do papai é azul. O certo é…", "carro", ["caro", "karro"], "Automóvel: CARRO."], ["📄", "Vi um pasarinho na janela. O certo é…", "passarinho", ["pazarinho", "pasarinho"], "Som de S entre vogais: SS."], ["📄", "Acanpamos na serra. O certo é…", "Acampamos", ["Acanpamos", "Akampamos"], "Antes de P: M."], ["📄", "O rrato fugiu. O certo é…", "rato", ["rrato", "hato"], "No começo, um R só."], ["📄", "Fiz uma perguta. O certo é…", "pergunta", ["pergumta", "perguta"], "Antes de T: N."]] },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: cardápio, placa, mensagem e cartaz", sub: "Uma letra muda tudo. Acertar de primeira vale 3 estrelas.", selo: "escrita de verdade", mao: "Pegue um texto que você escreveu. Escolha uma regra só e releia caçando esse erro com uma lupa ou um copo transparente. Depois troque de regra.",
    situs: [
      { id: "cardapio", e: "🍽️", titulo: "O cardápio", lido: "No cardápio está escrito: frango asado.", texto: <p className="g4-conta">frango asado</p>, p: "Como se corrige?", op: ["assado", "azado", "está certo"], certa: "assado", explica: "Som de S entre vogais: ASSADO." },
      { id: "placa", e: "🧱", titulo: "A placa da obra", lido: "A placa diz: Não encoste no murro, tinta fresca.", texto: <p className="g4-conta">Não encoste no murro</p>, p: "O que a placa queria dizer?", op: ["muro, a parede", "murro, o soco", "tanto faz"], certa: "muro, a parede", explica: "MURO tem som fraco. MURRO é soco!" },
      { id: "mensagem", e: "📱", titulo: "A mensagem", lido: "Caio escreveu: Tamben vou!", texto: <p className="g4-conta">Tamben vou!</p>, p: "Como se escreve?", op: ["Também", "Tanbém", "Tamben"], certa: "Também", explica: "Antes de B, M. E no fim, também M." },
      { id: "cartaz", e: "🎪", titulo: "O cartaz da festa", lido: "O cartaz diz: Corida do saco, às 3 horas. Uma criança corrigiu para CORRIDA.", texto: <p className="g4-conta">Corida → Corrida</p>, p: "Ela acertou?", op: ["sim, o som é forte entre vogais", "não, é um R só"], certa: "sim, o som é forte entre vogais", explica: "CORRIDA, com RR." }] },
  desafio: { chefe: "o Trocador de Letras", emoji: "🥸", sub: "Ele troca letras para confundir! Siga as pistas.", questoes: [
    { cena: "🔎", texto: "Onde o RR pode aparecer?", op: ["no começo da palavra", "entre duas vogais", "depois de N"], certa: 1, hab: "r", passos: ["Pense em carro e terra.", "Olhe os vizinhos do RR.", "Entre duas vogais!"] },
    { cena: "🐍", texto: "Em qual palavra o S tem som de Z?", op: ["rosa", "osso", "sapo"], certa: 0, hab: "s", passos: ["Fale as três.", "Um S entre vogais treme na garganta.", "ROSA!"] },
    { cena: "🔍", texto: "Qual está certa?", op: ["enbora", "enborra", "embora"], certa: 2, hab: "m", passos: ["O que vem depois? B.", "Antes de B, M.", "EMBORA!"] },
    { cena: "🏃", texto: "Eu ___ no parque todo dia.", op: ["coro", "corro"], certa: 1, hab: "r", passos: ["CORO é um grupo que canta.", "A frase fala de correr.", "CORRO!"] },
    { cena: "🚨", texto: "Qual frase não tem erro?", op: ["O tanbor é grande.", "A girrafa comeu.", "O pássaro voou."], certa: 2, hab: "revisar", passos: ["TAMBOR: antes de B, M.", "GIRAFA: som fraco, um R.", "O pássaro voou!"] }] },
  resumo: { itens: [
    { t: "RR", f: "som forte entre vogais", ex: "carro, terra, arroz" }, { t: "Um R só", f: "começo, depois de consoante, som fraco", ex: "rato, honra, caro" }, { t: "SS", f: "som de S entre vogais", ex: "osso, pássaro" }, { t: "Um S só", f: "começo, depois de consoante, som de Z", ex: "sapo, pensar, casa" }, { t: "M", f: "antes de P e B", ex: "campo, bomba" }, { t: "N", f: "antes das outras consoantes", ex: "dente, lanche" }],
    pegadinhas: [{ cor: "#f7d65a", d: "Honra e enrolar têm som forte, mas um R só: antes dele há consoante." }, { cor: "#f4a6c0", d: "CASA tem som de Z, mas se escreve com S." }, { cor: "#a9d3f5", d: "Nenhuma palavra começa com RR ou SS." }],
    habs: { r: "R ou RR", s: "S ou SS", m: "M ou N", revisar: "Revisar o texto", estacao: "Agência de detetives", mundo: "Ortografia no mundo", lab: "Oficina" },
    links: [["/apostilas/detetive-da-ortografia", "📘 Apostila grátis Detetive da Ortografia"], ["/trilhas/portugues/3-ano#tema-1", "🗺️ A fase 1 na trilha de Português do 3º ano"], ["/vivas/alem-do-ba-be-bi", "🚂 Laboratório Além do Ba-Be-Bi (2º ano)"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function OrtografiaViva() { return <VivaAlfa d={DADOS} />; }
