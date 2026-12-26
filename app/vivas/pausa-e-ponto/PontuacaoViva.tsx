"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoPecas, { type RodadaPecas } from "@/components/viva/EstacaoPecas";
import type { Bloco, CenaBlocos } from "@/components/viva/blocos";

const Blocos3D = dynamic(() => import("@/components/viva/Blocos3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando os blocos 3D…</div> });
const SINAL = /^[.,!?:—]$/;
/** Palavras em azul, sinais em amarelo, "_" vazio; "^" antes do texto faz o bloco subir. */
const L = (s: string, c: Bloco["c"] = "azul"): Bloco[] => s.split("|").map((x) => { const sobe = x.startsWith("^") ? 0.8 : 0, t = x.replace("^", ""); return t === "_" ? { t: " ", vazio: true } : { t, sobe, c: SINAL.test(t) ? "amarelo" : c }; });
const C = (l: Bloco[][], rotulo?: string, legenda?: string): CenaBlocos => ({ linhas: l, rotulo, legenda });
const P1 = "Pingo é meu cachorro.|Ele adora bola.", P2 = "No domingo, fomos à praia.";
const CENAS: CenaBlocos[][] = [
  [C([L("Choveu|_")]), C([L("Choveu|.")], "a voz desce"), C([L("Choveu|^?")], "a voz sobe"), C([L("Choveu|^!")], "com emoção")],
  [C([L("O gato subiu|ele miou")]), C([L("O gato subiu|.|_|")].map((l) => l.filter((b) => b.t))), C([L("O gato subiu|.|Ele miou|.")])],
  [C([L("Comprei pão|_|leite e uva|.")]), C([L("Comprei pão|,|leite e uva|.")]), C([L("Vamos comer|_|vovó|!")]), C([L("Vamos comer|,|vovó|!")], "chamando a vovó")],
  [C([L("A mãe respondeu|_"), L("_|Macarrão|.", "verde")]), C([L("A mãe respondeu|:"), L("_|Macarrão|.", "verde")]), C([L("A mãe respondeu|:"), L("—|Macarrão|.", "verde")])],
  [C([L(P1), L(P2, "verde")]), C([L(P1), L(P2, "verde")]), C([L(P1), L(P2, "verde")], "2 assuntos, 2 parágrafos")],
];
const nada = { itens: [], marca: [] };
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "pp-tres", hist: "A palavra é a mesma: choveu. O sinal do fim muda tudo!", dica: "Informar, perguntar ou se emocionar?", passos: [
    { p: "Para só contar que choveu, usamos…", op: [".", "?", "!"], certa: ".", diz: "Ponto final: Choveu." }, { p: "E para perguntar?", op: ["?", ".", ","], certa: "?", diz: "Interrogação: Choveu? A voz sobe." }, { p: "E para comemorar a chuva depois da seca?", op: ["!", "?", ":"], certa: "!", diz: "Exclamação: Choveu! Que alegria!" }], fim: "Um sinal muda o jeito de ler e o sentido." },
  { ...nada, id: "pp-ponto", hist: "Estas duas ideias estão grudadas: O gato subiu ele miou.", dica: "Terminou a ideia? Ponto!", passos: [
    { p: "Onde vai o primeiro ponto?", op: ["depois de subiu", "depois de gato", "depois de ele"], certa: "depois de subiu", diz: "O gato subiu. A primeira ideia acabou." }, { p: "Depois do ponto, a palavra ELE começa com…", op: ["letra maiúscula", "letra minúscula"], certa: "letra maiúscula", diz: "Frase nova, letra maiúscula: Ele miou." }], fim: "Acabou a ideia: ponto. Começou outra: maiúscula." },
  { ...nada, id: "pp-virgula", hist: "A vírgula é uma pausa curtinha. Ela separa os itens de uma lista e também quem a gente chama.", dica: "Leia em voz alta e sinta a pausinha.", passos: [
    { p: "Comprei pão ? leite e uva. Que sinal falta?", op: [",", ".", ":"], certa: ",", diz: "Comprei pão, leite e uva." }, { p: "Antes do E, no fim desta lista, precisa de vírgula?", op: ["não: o E já liga os dois", "sim, sempre"], certa: "não: o E já liga os dois", diz: "Leite e uva: o E faz a ligação." }, { p: "Caio está chamando a vovó para comer. Onde falta a vírgula?", op: ["entre comer e vovó", "depois de vamos", "não falta"], certa: "entre comer e vovó", diz: "Vamos comer, vovó! Sem a vírgula, coitada da vovó!" }], fim: "Vírgula na lista e no chamamento." },
  { ...nada, id: "pp-dialogo", hist: "Agora um personagem vai falar. São dois sinais, um depois do outro.", dica: "Um avisa que a fala vem. O outro mostra a fala.", passos: [
    { p: "Que sinal avisa: lá vem fala?", op: [":", ",", "!"], certa: ":", diz: "Dois-pontos: A mãe respondeu:" }, { p: "E que sinal começa a fala, na outra linha?", op: ["—", "?", "."], certa: "—", diz: "Travessão: — Macarrão." }], fim: "Dois-pontos, linha nova e travessão." },
  { ...nada, id: "pp-paragrafo", hist: "Leia as três frases. O texto está arrumado em blocos: os parágrafos.", dica: "Pergunte: de que fala cada bloco?", passos: [
    { p: "Do que fala o primeiro bloco?", op: ["do cachorro", "da praia", "da escola"], certa: "do cachorro", diz: "Pingo e o que ele adora." }, { p: "Por que a frase da praia está em outro bloco?", op: ["porque mudou o assunto", "porque é mais curta", "porque a linha acabou"], certa: "porque mudou o assunto", diz: "Assunto novo, parágrafo novo." }], fim: "Parágrafo: um bloco para cada assunto." },
];
const R = (pedido: string, p: string, extras: string[], explica: string, dica: string): RodadaPecas => ({ pedido, certas: p.split("|"), extras, explica, dica });
const RODADAS = [
  R("Lia pergunta se o amigo vem. Monte a fala.", "Lia perguntou|:|—|Você vem|?", ["!"], "Dois-pontos, travessão e interrogação.", "Primeiro quem fala, depois os dois-pontos."), R("Rui avisa do degrau. Monte a fala.", "Rui gritou|:|—|Cuidado com o degrau|!", ["?"], "Gritou: pede exclamação.", "Primeiro quem fala, depois os dois-pontos."),
  R("Monte a lista de compras em uma frase.", "Comprei pão|,|leite|e uva|.", ["?"], "Vírgula entre os itens e ponto final.", "O E vem antes do último item."), R("Caio pergunta à vovó. Comece chamando a vovó.", "Vovó|,|o almoço está pronto|?", [":"], "Chamou? Vírgula! Perguntou? Interrogação!", "Depois do nome de quem a gente chama, vem uma pausa."),
  R("Conte o que o galo fez. Comece pelo quando.", "De manhã|,|o galo cantou|.", ["?"], "Depois do quando, uma vírgula. No fim, ponto.", "Comece por DE MANHÃ."), R("Primeiro a alegria, depois o convite em pergunta.", "Que dia lindo|!|Vamos à praia|?", [","], "Emoção com exclamação, pergunta com interrogação.", "Comece pela alegria."),
];
const Estacao = () => <EstacaoPecas titulo="Jogo de contexto: a oficina dos sinais" sub="Os sinais se soltaram das frases! Monte tudo na ordem. Um dos sinais está sobrando." icone="🔧" aoVivo="Blocos em 3D · monte a frase" rodadas={RODADAS} colunas={2} junta=" "
  cena={(s, n) => { const b = Array.from({ length: Math.max(s.length, n - 1) }, (_, i): Bloco => (s[i] ? { t: s[i], c: SINAL.test(s[i]) ? "amarelo" : "azul" } : { t: " ", vazio: true })); return <Blocos3D cena={C(b.length > 4 ? [b.slice(0, 2), b.slice(2)] : [b])} altura={380} />; }} />;
const CAPA = [C([L("Choveu|.")], undefined, "Ponto final: só informa."), C([L("Choveu|^?")], undefined, "Interrogação: a voz sobe."), C([L("Choveu|^!")], undefined, "Exclamação: emoção!"), C([L("Vamos comer|,|vovó|!")], undefined, "A vírgula salva a vovó.")];

const DADOS: DadosAlfa = {
  slug: "pausa-e-ponto", titulo: "Pausa e Ponto", kick: "Português · 3º ano · Fase 2", materia: "por", serie: "3º ano",
  formula: "Choveu. Choveu? Choveu!", mao: "pontuação e parágrafo: os sinais que fazem o texto falar",
  desc: { 2: "frases e sinais em 3D", 3: "4 jogos relâmpago", 4: "a oficina dos sinais", 5: "bilhete, gibi, placa e redação", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Oficina dos sinais", curto: "Sinais", icone: "🔧" }, capa: [], capaCena: (leg) => <Blocos3D cena={CAPA[0]} casos={CAPA} onCaso={(c) => leg(c.legenda || "")} altura={420} />,
  oficina: { titulo: "Oficina: o sinal que falta", sub: "Ponha o sinal no lugar e leia em voz alta: a frase muda!", missoes: MISSOES, aoVivo: "Blocos em 3D · sinais em amarelo", cena: (mi, pi) => <Blocos3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} altura={380} /> },
  jogos: [
    { id: "fim", titulo: "Como termina?", sub: "Ponto, ? ou !", icone: "🏁", hab: "fim", banco: [
      ["⏰", "Que horas são", "?", [".", "!"], "QUE HORAS pergunta."], ["🔥", "Cuidado, está pegando fogo", "!", ["?", ","], "Alerta: exclamação."], ["🗺️", "Onde fica a biblioteca", "?", [".", "!"], "ONDE pergunta."], ["🐄", "A vaca come capim", ".", ["?", ","], "Só informa: ponto final."], ["🎉", "Oba, ganhei um livro", "!", ["?", ":"], "OBA mostra alegria."], ["🧒", "Quem quebrou o vaso", "?", ["!", "."], "QUEM pergunta."]] },
    { id: "virgula", titulo: "Onde vai a vírgula?", sub: "Lista, chamamento e tempo.", icone: "✂️", hab: "virgula", banco: [
      ["🍎", "Qual está certa?", "Quero maçã, uva e pera.", ["Quero, maçã uva e pera.", "Quero maçã uva, e, pera."], "Vírgula entre os itens."], ["📣", "Qual está certa?", "Pedro, venha cá!", ["Pedro venha, cá!", "Pedro venha cá,"], "Vírgula depois de quem chamamos."], ["🌙", "Qual está certa?", "À noite, o morcego voa.", ["À, noite o morcego voa.", "À noite o, morcego voa."], "Vírgula depois do quando."], ["🏞️", "Qual está certa?", "No sítio, vimos patos.", ["No, sítio vimos patos.", "No sítio vimos, patos."], "Vírgula depois do onde, no começo."]] },
    { id: "dialogo", titulo: "Quem está falando?", sub: "Dois-pontos e travessão.", icone: "💬", hab: "dialogo", banco: [
      ["💬", "O sinal que mostra a fala do personagem é…", "—", [":", "?"], "Travessão."], ["💬", "O sinal que avisa que a fala vem é…", ":", ["—", "."], "Dois-pontos."], ["🐸", "— Coaxei a noite toda — disse o sapo. Quem fala?", "o sapo", ["a noite", "o leitor"], "DISSE O SAPO mostra quem falou."], ["👵", "A avó pediu: / — Feche a porta. O que ela falou?", "Feche a porta.", ["A avó pediu", "nada"], "A fala vem depois do travessão."]] },
    { id: "sentido", titulo: "O sinal muda o sentido", sub: "Leia com atenção.", icone: "🔀", hab: "sentido", banco: [
      ["🍰", "Você comeu o bolo? Quem diz isso…", "quer saber", ["está informando", "está bravo"], "É pergunta."], ["🙅", "Não, espere! Quem diz isso pede para…", "esperar", ["não esperar", "ir embora"], "NÃO, pausa, ESPERE: é para esperar."], ["🙅", "Não espere! Quem diz isso pede para…", "não esperar", ["esperar", "sentar"], "Sem a pausa, o NÃO se junta ao ESPERE."], ["👶", "Vamos brincar, Bia! Com quem a pessoa fala?", "com a Bia", ["com ninguém", "com o brinquedo"], "A vírgula mostra que ela chama a Bia."]] },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: bilhete, gibi, placa e redação", sub: "Pontuar bem evita confusão. Acertar de primeira vale 3 estrelas.", selo: "escrita de verdade", mao: "Joguem Leitura Maluca: escreva uma frase curta num papel e faça cartões com . ? e ! Sorteie um sinal e leia a frase do jeito que ele manda. Quem adivinha o sinal?",
    situs: [
      { id: "bilhete", e: "📌", titulo: "O bilhete", lido: "O bilhete diz: Não pode deixar o portão aberto. O irmão queria escrever: Não, pode deixar o portão aberto.", texto: <p className="g4-conta">Não, pode deixar aberto.</p>, p: "O que a vírgula mudou?", op: ["agora pode deixar aberto", "nada", "agora é uma pergunta"], certa: "agora pode deixar aberto", explica: "Com a pausa, o NÃO responde sozinho, e depois vem a permissão." },
      { id: "gibi", e: "💥", titulo: "No gibi", lido: "No balão está escrito: Socorro! O dragão acordou!", texto: <p className="g4-conta">Socorro! O dragão acordou!</p>, p: "Como a personagem está?", op: ["assustada", "com sono", "em dúvida"], certa: "assustada", explica: "As exclamações mostram emoção forte." },
      { id: "placa", e: "🪧", titulo: "A placa", lido: "Na loja: Temos bola boneca e pipa.", texto: <p className="g4-conta">Temos bola boneca e pipa.</p>, p: "Onde falta a vírgula?", op: ["depois de bola", "depois de Temos", "depois de pipa"], certa: "depois de bola", explica: "Bola, boneca e pipa: três brinquedos." },
      { id: "redacao", e: "📝", titulo: "A redação", lido: "Nina escreveu sobre as férias: três frases sobre a viagem e duas sobre a volta às aulas, tudo num bloco só.", texto: <p>viagem + volta às aulas</p>, p: "Como arrumar?", op: ["fazer dois parágrafos", "tirar os pontos", "pôr tudo em maiúsculas"], certa: "fazer dois parágrafos", explica: "Dois assuntos, dois parágrafos." }] },
  desafio: { chefe: "o Engolidor de Pontos", emoji: "🐊", sub: "Ele comeu os sinais do texto! Devolva cada um.", questoes: [
    { cena: "🏁", texto: "Quando começa a festa", op: [".", "?", "!"], certa: 1, hab: "fim", passos: ["QUANDO pede uma informação.", "É uma pergunta.", "Interrogação!"] },
    { cena: "✂️", texto: "Qual chama a Lara?", op: ["Lara, corre!", "Lara corre.", "Lara corre?"], certa: 0, hab: "virgula", passos: ["Quem chama faz uma pausa.", "Procure a vírgula depois do nome.", "Lara, corre!"] },
    { cena: "💬", texto: "O menino disse ___", op: [",", "!", ":"], certa: 2, hab: "dialogo", passos: ["Depois de DISSE vem a fala.", "Que sinal anuncia?", "Dois-pontos!"] },
    { cena: "🔠", texto: "Qual está certa?", op: ["Fui a Aracaju. gostei muito.", "Fui a Aracaju. Gostei muito.", "fui a aracaju. Gostei muito."], certa: 1, hab: "fim", passos: ["Começo de frase: maiúscula.", "Nome de cidade: maiúscula.", "Fui a Aracaju. Gostei muito."] },
    { cena: "🧱", texto: "Quando começamos outro parágrafo?", op: ["a cada linha", "a cada ponto", "quando muda o assunto"], certa: 2, hab: "sentido", passos: ["Um parágrafo pode ter várias frases.", "Ele junta frases da mesma ideia.", "Mudou o assunto, novo parágrafo!"] }] },
  resumo: { itens: [
    { t: "Ponto final .", f: "a ideia acabou", ex: "Depois dele, letra maiúscula." }, { t: "Interrogação ?", f: "pergunta", ex: "Que horas são?" }, { t: "Exclamação !", f: "emoção ou ordem", ex: "Que dia lindo!" }, { t: "Vírgula ,", f: "pausa curtinha", ex: "Lista, chamamento e quando no começo." }, { t: "Dois-pontos e travessão", f: ": e —", ex: "Ela disse: / — Oi!" }, { t: "Parágrafo", f: "um assunto, um bloco", ex: "Mudou o assunto? Novo parágrafo." }],
    pegadinhas: [{ cor: "#f7d65a", d: "“Vamos comer vovó” e “Vamos comer, vovó” dizem coisas bem diferentes!" }, { cor: "#f4a6c0", d: "Vírgula não termina frase: quem termina é o ponto." }, { cor: "#a9d3f5", d: "Nome próprio tem maiúscula em qualquer lugar da frase." }],
    habs: { fim: "Ponto, ? e !", virgula: "Vírgula", dialogo: "Diálogo", sentido: "Sinal e sentido", estacao: "Oficina dos sinais", mundo: "Pontuação no mundo", lab: "Oficina" },
    links: [["/apostilas/pausa-e-ponto", "📘 Apostila Pausa e Ponto, com o treino diário"], ["/trilhas/portugues/3-ano#tema-2", "🗺️ A fase 2 na trilha de Português do 3º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function PontuacaoViva() { return <VivaAlfa d={DADOS} />; }
