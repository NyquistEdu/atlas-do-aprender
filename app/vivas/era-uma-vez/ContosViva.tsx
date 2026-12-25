"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoPecas, { type RodadaPecas } from "@/components/viva/EstacaoPecas";
import type { Bloco, CenaBlocos } from "@/components/viva/blocos";

const Blocos3D = dynamic(() => import("@/components/viva/Blocos3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando os blocos 3D…</div> });
/* Contos tradicionais em domínio público, recontados com palavras próprias. */
const B = (e: string, t: string, c?: Bloco["c"]): Bloco => ({ e, t, c });
const V: Bloco = { t: "?", vazio: true };
const C = (linhas: Bloco[][], rotulo?: string, legenda?: string): CenaBlocos => ({ linhas, rotulo, legenda });
const QUEM = [["👧", "Chapeuzinho"], ["🐺", "Lobo"], ["🪓", "Caçador"]], PAPEL = ["heroína", "vilão", "ajudante"];
const quem = (n: number) => C([QUEM.map(([e, t], i) => B(e, i < n ? `${t}: ${PAPEL[i]}` : t))]);
const PORCOS = [B("🌾", "casa de palha"), B("🪵", "casa de madeira"), B("🧱", "casa de tijolos"), B("🏃", "o lobo foge")];
const fila = (n: number, r?: string) => C([[0, 1], [2, 3]].map((l) => l.map((i) => (i < n ? PORCOS[i] : V))), r);
const CENAS: CenaBlocos[][] = [
  [C([[B("📖", "Era uma vez…", "roxo")]]), C([[B("📖", "Era uma vez…", "roxo"), B("👠", "sapatinho de cristal", "azul")]]), C([[B("📖", "Era uma vez…", "roxo"), B("👠", "sapatinho de cristal", "azul"), B("🕛", "o feitiço acaba", "rosa")]], "conto de fadas")],
  [quem(0), quem(1), quem(2), quem(3)],
  [C([[V, V, V]]), C([[B("🏡", "começo", "verde"), V, V]]), C([[B("🏡", "começo", "verde"), B("🍬", "meio", "rosa"), V]]), C([[B("🏡", "começo", "verde"), B("🍬", "meio", "rosa"), B("💎", "fim", "azul")]])],
  [fila(1), fila(2), fila(3), fila(4, "na ordem certa")],
  [C([[B("🐺", "O lobo é mau.", "rosa")]]), C([[B("🐺", "O lobo é mau.", "rosa"), B("🐺", "O lobo só queria açúcar.", "verde")]]), C([[B("🐺", "O lobo é mau.", "rosa"), B("🐺", "O lobo só queria açúcar.", "verde")]], "duas versões")],
];
const nada = { itens: [], marca: [] };
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "ev-conto", hist: "Abra o livro. A primeira frase já avisa que tipo de história vem aí: Era uma vez…", dica: "Pense nas histórias de fadas, bruxas e castelos.", passos: [
    { p: "Um texto que começa com Era uma vez deve ser…", op: ["um conto de fadas", "uma receita", "um bilhete"], certa: "um conto de fadas", diz: "Contos de fadas gostam de começar assim." }, { p: "No conto da Cinderela aparece um sapatinho de cristal. À meia-noite, algo mágico termina. O quê?", op: ["o feitiço da fada", "a aula", "o jogo"], certa: "o feitiço da fada", diz: "Magia: marca dos contos de fadas." }], fim: "Era uma vez, magia e um problema para resolver: é conto de fadas." },
  { ...nada, id: "ev-quem", hist: "Em Chapeuzinho Vermelho, uma menina leva bolo para a avó, um lobo a engana e um caçador salva as duas.", dica: "Herói: o principal. Vilão: atrapalha. Ajudante: ajuda.", passos: [
    { p: "Quem é a heroína, a personagem principal?", op: ["Chapeuzinho", "o lobo", "o caçador"], certa: "Chapeuzinho", diz: "A história é sobre ela." }, { p: "Quem atrapalha?", op: ["o lobo", "a avó", "o caçador"], certa: "o lobo", diz: "O lobo é o vilão." }, { p: "E o caçador é o…", op: ["ajudante", "vilão", "herói principal"], certa: "ajudante", diz: "Ele ajuda a resolver o problema." }], fim: "Heroína, vilão e ajudante: cada um tem um papel." },
  { ...nada, id: "ev-partes", hist: "João e Maria moram perto da floresta. Perdidos, acham uma casa de doces, e a bruxa prende João. Os irmãos escapam e voltam para casa com um tesouro.", dica: "Começo: quem e onde. Meio: o problema. Fim: a solução.", passos: [
    { p: "Qual é o começo?", op: ["moram perto da floresta", "a bruxa prende João", "voltam com um tesouro"], certa: "moram perto da floresta", diz: "O começo mostra quem são e onde estão." }, { p: "Qual é o problema, no meio?", op: ["a bruxa prende João", "moram perto da floresta", "voltam com um tesouro"], certa: "a bruxa prende João", diz: "No meio, tudo se complica." }, { p: "Como termina?", op: ["voltam com um tesouro", "ficam presos", "comem a casa toda"], certa: "voltam com um tesouro", diz: "No fim, o problema se resolve." }], fim: "Começo, meio e fim: três partes de toda história." },
  { ...nada, id: "ev-ordem", hist: "Vamos recontar Os Três Porquinhos na ordem. O primeiro porquinho já fez a casa de palha.", dica: "Conte nos dedos: primeiro, segundo, terceiro.", passos: [
    { p: "Depois, o segundo porquinho fez a casa de…", op: ["madeira", "tijolos", "palha"], certa: "madeira", diz: "Depois, a casa de madeira." }, { p: "Mais tarde, o terceiro fez a casa de…", op: ["tijolos", "madeira", "doces"], certa: "tijolos", diz: "A casa mais forte: tijolos." }, { p: "No fim, o que o lobo faz?", op: ["foge", "derruba a de tijolos", "vira amigo da fada"], certa: "foge", diz: "No fim, ele não consegue e foge." }], fim: "Primeiro, depois, mais tarde, no fim: as palavras que ligam a história." },
  { ...nada, id: "ev-versao", hist: "Nesta versão, o lobo é o vilão dos três porquinhos. Mas e se o lobo contasse a história?", dica: "Quem conta escolhe o jeito de contar.", passos: [
    { p: "O que o lobo poderia dizer para se defender?", op: ["Eu só queria açúcar!", "Eu sou um porquinho.", "Era uma receita."], certa: "Eu só queria açúcar!", diz: "Pelo lado dele, tudo muda!" }, { p: "O que continua igual nas duas versões?", op: ["os personagens", "quem conta", "o motivo do lobo"], certa: "os personagens", diz: "Lobo e porquinhos aparecem nas duas." }], fim: "A mesma história pode ser contada de muitos jeitos: são as versões." },
];
const EMO: Record<string, string> = {
  "A mãe dá a cesta à menina.": "🧺", "O lobo aparece na floresta.": "🌳", "O lobo se deita na cama da avó.": "🛏️", "O caçador salva as duas.": "🪓",
  "João troca a vaca por feijões.": "🐄", "Nasce um pé de feijão gigante.": "🌱", "João sobe até o castelo.": "🏰", "João foge e corta o pé de feijão.": "🪓",
  "Cinderela quer ir ao baile.": "🧹", "A fada faz a carruagem.": "🎃", "Ela perde o sapatinho.": "👠", "O príncipe acha a dona do sapato.": "🤴",
  "Um viajante chega com fome.": "🚶", "Ele põe uma pedra na panela.": "🪨", "Cada vizinho traz um ingrediente.": "🥕", "Todos tomam a sopa juntos.": "🍲",
};
const T = Object.keys(EMO);
const R = (nome: string, i: number, explica: string): RodadaPecas => ({ pedido: `Ponha em ordem: ${nome}.`, certas: T.slice(i, i + 4), explica, dica: "Pense: o que precisa acontecer antes?" });
const RODADAS = [R("Chapeuzinho Vermelho", 0, "Primeiro a cesta, depois o lobo, então a cama da avó e, no fim, o caçador."), R("João e o Pé de Feijão", 4, "Feijões, planta gigante, castelo e fuga: na ordem!"), R("Cinderela", 8, "O sonho, a magia, o sapatinho perdido e o reencontro."), R("A Sopa de Pedra", 12, "A fome, a pedra, os ingredientes e a sopa para todos.")];
const Estacao = () => <EstacaoPecas titulo="Jogo de contexto: o livro desmontado" sub="As páginas do conto se soltaram! Coloque as cenas na ordem e reconte a história em voz alta." icone="📖" aoVivo="Cenas em 3D · ponha em ordem" rodadas={RODADAS} colunas={1} mostra={(s) => `${s.length} de 4 cenas`}
  cena={(s) => <Blocos3D cena={C([[0, 1], [2, 3]].map((l) => l.map((i) => (s[i] ? B(EMO[s[i]], `${i + 1}. ${s[i]}`) : V))))} altura={380} />} />;
const CAPA: CenaBlocos[] = [C([[B("📖", "Era uma vez…", "roxo")]], undefined, "Assim começam muitos contos de fadas."), { ...quem(3), legenda: "Heroína, vilão e ajudante." }, { ...CENAS[2][3], legenda: "Toda história tem começo, meio e fim." }, { ...fila(4), legenda: "Recontar é contar de novo, na ordem." }];

const DADOS: DadosAlfa = {
  slug: "era-uma-vez", titulo: "Era Uma Vez", kick: "Português · 2º ano · Fase 3", materia: "por", serie: "2º ano",
  formula: "📖 começo → meio → fim", mao: "contos de fadas: personagens, partes da história, ordem e versões",
  desc: { 2: "as cenas do conto em 3D", 3: "4 jogos relâmpago", 4: "o livro desmontado", 5: "teatro, filme, biblioteca e casa", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Livro desmontado", curto: "Livro", icone: "📖" }, capa: [], capaCena: (leg) => <Blocos3D cena={CAPA[0]} casos={CAPA} onCaso={(c) => leg(c.legenda || "")} altura={420} />,
  oficina: { titulo: "Oficina: por dentro do conto", sub: "Descubra quem é quem, ache o problema e reconte na ordem.", missoes: MISSOES, aoVivo: "Cenas em 3D", cena: (mi, pi) => <Blocos3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} altura={380} /> },
  jogos: [
    { id: "conto", titulo: "É conto de fadas?", sub: "Descubra pelo começo.", icone: "🧚", hab: "conto", banco: [
      ["📜", "Num reino distante, vivia um dragão. Isto é…", "conto de fadas", ["receita", "notícia"], "Reino distante e dragão: conto de fadas."], ["🥣", "Misture os ovos e o açúcar. Isto é…", "receita", ["conto de fadas", "convite"], "Ensina a fazer: receita."], ["👑", "Era uma vez um rei que tinha três filhas. Isto é…", "conto de fadas", ["bilhete", "lista"], "Começa com Era uma vez."], ["🫘", "Qual objeto é de João e o Pé de Feijão?", "feijões mágicos", ["sapatinho de cristal", "espelho que fala"], "Os feijões crescem até o céu."], ["🪞", "O espelho que fala é de que conto?", "Branca de Neve", ["Cinderela", "João e Maria"], "Espelho, espelho meu…"]] },
    { id: "papel", titulo: "Herói, vilão ou ajudante?", sub: "Quem é quem.", icone: "🦸", hab: "papel", banco: [
      ["🧚", "A fada madrinha da Cinderela é…", "ajudante", ["vilã", "heroína"], "Ela ajuda com magia."], ["🧙", "A bruxa de João e Maria é…", "vilã", ["ajudante", "heroína"], "Ela prende João."], ["🐺", "O lobo dos Três Porquinhos é…", "vilão", ["ajudante", "herói"], "Ele quer derrubar as casas."], ["🌱", "João, do pé de feijão, é…", "herói", ["vilão", "ajudante"], "A história é sobre ele."], ["⛏️", "Os sete anões, em Branca de Neve, são…", "ajudantes", ["vilões", "heróis principais"], "Eles acolhem a menina."]] },
    { id: "parte", titulo: "Começo, meio ou fim?", sub: "Em que parte está?", icone: "🧭", hab: "parte", banco: [
      ["🐷", "Três porquinhos saem de casa.", "começo", ["meio", "fim"], "Apresenta os personagens."], ["💨", "O lobo sopra e derruba a casa de palha.", "meio", ["começo", "fim"], "O problema aparece."], ["🎉", "E viveram felizes para sempre.", "fim", ["começo", "meio"], "Tudo se resolveu."], ["🍬", "A bruxa prende João na casa de doces.", "meio", ["começo", "fim"], "É o problema."], ["👠", "O sapatinho serve no pé de Cinderela.", "fim", ["começo", "meio"], "É a solução."]] },
    { id: "lugar", titulo: "Onde ou quando?", sub: "Lugar e tempo.", icone: "🏰", hab: "lugar", banco: [
      ["🌳", "NA FLORESTA mostra…", "onde", ["quando", "quem"], "É lugar."], ["🕛", "À MEIA-NOITE mostra…", "quando", ["onde", "quem"], "É tempo."], ["🗼", "Rapunzel vivia presa onde?", "numa torre", ["num poço", "numa padaria"], "Numa torre bem alta."], ["🌅", "NO DIA SEGUINTE mostra…", "quando", ["onde", "quem"], "O tempo passou."], ["🏰", "NUM REINO DISTANTE mostra…", "onde", ["quando", "como"], "É lugar."]] },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: teatro, filme, biblioteca e casa", sub: "Quem conhece as partes conta melhor. Acertar de primeira vale 3 estrelas.", selo: "histórias de verdade", mao: "Peça a alguém mais velho da família para contar uma história que ouvia quando criança. Depois reconte você: primeiro falando, depois em três desenhos (começo, meio e fim).",
    situs: [
      { id: "teatro", e: "🎭", titulo: "O teatro da turma", lido: "A turma vai encenar Chapeuzinho. Falta alguém para fazer o vilão.", texto: <p>Falta o vilão!</p>, p: "Que personagem falta?", op: ["o lobo", "a avó", "a mãe"], certa: "o lobo", explica: "O vilão é o lobo." },
      { id: "filme", e: "🎬", titulo: "O filme", lido: "Lucas chegou atrasado. No filme, a heroína já estava presa na torre.", texto: <p>A heroína está presa na torre.</p>, p: "Que parte ele perdeu?", op: ["o começo", "o meio", "o fim"], certa: "o começo", explica: "O problema já tinha aparecido: ele perdeu o começo." },
      { id: "biblioteca", e: "📚", titulo: "Na biblioteca", lido: "Lara achou dois livros de Cinderela. Em um, a festa é num castelo. No outro, é numa festa junina.", texto: <p>castelo · festa junina</p>, p: "O que são esses livros?", op: ["duas versões do mesmo conto", "dois contos sem relação", "um errado e um certo"], certa: "duas versões do mesmo conto", explica: "Mudou o lugar, mas a história é a mesma." },
      { id: "casa", e: "🏠", titulo: "Contando em casa", lido: "Ana recontou: No fim, a menina voltou para casa. Ah, e tinha um lobo!", texto: <p>No fim… Ah, e tinha um lobo!</p>, p: "O que faltou no reconto?", op: ["contar na ordem", "falar mais alto", "um desenho"], certa: "contar na ordem", explica: "O lobo vem antes do fim. A ordem ajuda quem ouve." }] },
  desafio: { chefe: "a Bruxa Embaralha-Tudo", emoji: "🧙", sub: "Ela misturou todos os contos! Ponha cada coisa no seu lugar.", questoes: [
    { cena: "📖", texto: "Qual começo é de conto de fadas?", op: ["Ontem fui ao mercado.", "Há muito tempo, num castelo…", "Lave bem as mãos."], certa: 1, hab: "conto", passos: ["Procure tempo antigo.", "Procure um lugar mágico.", "Há muito tempo, num castelo…"] },
    { cena: "🦸", texto: "Quem atrapalha o herói é o…", op: ["ajudante", "autor", "vilão"], certa: 2, hab: "papel", passos: ["O ajudante ajuda.", "Quem cria problema é outro.", "O vilão!"] },
    { cena: "🧭", texto: "O problema aparece no…", op: ["meio", "começo", "título"], certa: 0, hab: "parte", passos: ["No começo, tudo está calmo.", "Depois, tudo se complica.", "No meio!"] },
    { cena: "🔗", texto: "Que palavra usamos para terminar o reconto?", op: ["primeiro", "no fim", "de repente"], certa: 1, hab: "parte", passos: ["PRIMEIRO abre a história.", "DE REPENTE traz surpresa.", "NO FIM!"] },
    { cena: "🏰", texto: "Naquela noite, no castelo, houve um baile. Quando?", op: ["no castelo", "um baile", "naquela noite"], certa: 2, hab: "lugar", passos: ["Quando é tempo.", "Castelo é lugar.", "Naquela noite!"] }] },
  resumo: { itens: [
    { t: "Conto de fadas", f: "Era uma vez…", ex: "Tem magia e um problema para resolver." }, { t: "Personagens", f: "herói, vilão, ajudante", ex: "Chapeuzinho, lobo, caçador." }, { t: "Começo", f: "quem e onde", ex: "Três porquinhos saem de casa." }, { t: "Meio", f: "o problema", ex: "O lobo derruba as casas." }, { t: "Fim", f: "a solução", ex: "O lobo foge." }, { t: "Recontar", f: "na ordem, com as suas palavras", ex: "Primeiro, depois, de repente, no fim." }],
    pegadinhas: [{ cor: "#f7d65a", d: "Recontar não é decorar: use as suas palavras, mas mantenha a ordem." }, { cor: "#f4a6c0", d: "Uma versão diferente não está errada: é outro jeito de contar." }, { cor: "#a9d3f5", d: "ONDE é lugar; QUANDO é tempo. Não troque!" }],
    habs: { conto: "Reconhecer o conto", papel: "Personagens", parte: "Começo, meio e fim", lugar: "Lugar e tempo", estacao: "Livro desmontado", mundo: "Histórias no mundo", lab: "Oficina" },
    links: [["/apostilas/era-uma-vez", "📘 Apostila Era Uma Vez, com o treino diário"], ["/trilhas/portugues/2-ano#tema-3", "🗺️ A fase 3 na trilha de Português do 2º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function ContosViva() { return <VivaAlfa d={DADOS} />; }
