"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoPecas, { type RodadaPecas } from "@/components/viva/EstacaoPecas";
import type { Bloco, CenaBlocos } from "@/components/viva/blocos";

const Blocos3D = dynamic(() => import("@/components/viva/Blocos3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando os blocos 3D…</div> });
/* Frases e textos escritos para este Laboratório. */
const L = (t: string, c?: Bloco["c"]): Bloco[] => t.split("/").map((x) => ({ t: x.trim(), c }));
const C = (linhas: Bloco[][], rotulo?: string, legenda?: string): CenaBlocos => ({ linhas, rotulo, legenda });
const voz = (t: string, d: number[], c?: Bloco["c"]) => L(t, c).map((b, i) => ({ ...b, sobe: d[i] }));
const FALA: Bloco[][] = [[{ t: "— Quem comeu meu mingau?", e: "🐻", c: "amarelo" }, { t: "— Fui eu… desculpa.", e: "🐭", c: "azul" }]];
const TEXTO = [L("Ontem à tarde,", "roxo").concat(L("Bia plantou um feijão", "verde")), L("no quintal da avó.", "azul")];
const CENAS: CenaBlocos[][] = [
  [C([L("A / vovó / fez / um / bolo / de / cenoura.", "cinza")]), C([L("A vovó / fez um bolo / de cenoura.")]), C([L("A vovó / fez um bolo / de cenoura.")], "3 blocos")],
  [C([L("Você / vem?", "azul")]), C([voz("Você / vem?", [0, 0.8], "azul")], "a voz sobe"), C([voz("Você / vem.", [0.4, 0], "verde")], "a voz desce"), C([voz("Você / vem!", [0.4, 0.9], "rosa")], "com emoção")],
  [C(FALA), C(FALA), C(FALA), C(FALA, "cada um com a sua voz")],
  [C(TEXTO), C(TEXTO), C(TEXTO), C(TEXTO), C(TEXTO, "quem, o quê, onde e quando")],
  [C([L("O cão, / faminto,"), L("comeu tudo / num segundo.")]), C([L("O cão, / faminto,"), L("comeu tudo / num segundo.")]), C([L("O cão, / faminto,"), L("comeu tudo / num segundo.")], "faminto = com muita fome")],
];
const nada = { itens: [], marca: [] };
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "lb-blocos", hist: "Leia uma palavra de cada vez, parando em todas. Ficou parecendo um robô? Vamos juntar as palavras em blocos.", dica: "Junte as palavras que têm sentido juntas.", passos: [
    { p: "Que palavras andam juntas no começo?", op: ["A vovó", "vovó fez um", "A"], certa: "A vovó", diz: "A vovó: é quem fez." },
    { p: "Agora leia os três blocos. Onde dá para fazer uma pausa pequenininha?", op: ["entre um bloco e outro", "no meio de um bloco", "depois de cada letra"], certa: "entre um bloco e outro", diz: "A vovó / fez um bolo / de cenoura." }], fim: "Palavras que andam juntas são lidas juntas." },
  { ...nada, id: "lb-voz", hist: "O ponto do fim muda a voz. Leia esta frase em voz alta.", dica: "Pergunta: a voz sobe. Ponto final: a voz desce.", passos: [
    { p: "Termina em ponto de interrogação. No fim, a voz…", op: ["sobe", "desce", "some"], certa: "sobe", diz: "É uma pergunta: Você vem?" },
    { p: "Agora vamos trocar por ponto final. A voz vai…", op: ["descer", "subir", "gritar"], certa: "descer", diz: "Você vem. A frase acabou, a voz desce." },
    { p: "E com ponto de exclamação, a gente lê…", op: ["com emoção", "sem vontade", "como pergunta"], certa: "com emoção", diz: "Você vem! Que alegria!" }], fim: "As mesmas palavras, três jeitos de ler." },
  { ...nada, id: "lb-personagem", hist: "Um urso grandão e um ratinho com vergonha estão conversando. Dê uma voz para cada um!", dica: "O travessão mostra que alguém vai falar.", passos: [
    { p: "Que sinal mostra que alguém começou a falar?", op: ["o travessão —", "a vírgula", "o ponto final"], certa: "o travessão —", diz: "O travessão avisa: agora é fala!" },
    { p: "Como fica bem a voz do urso grandão?", op: ["grossa e forte", "fininha e baixinha"], certa: "grossa e forte", diz: "Voz grossa: — Quem comeu meu mingau?" },
    { p: "O ratinho está com vergonha. A voz dele fica…", op: ["baixinha", "muito alta", "brava"], certa: "baixinha", diz: "Baixinha: — Fui eu… desculpa." }], fim: "Ler com a voz do personagem faz a história ganhar vida." },
  { ...nada, id: "lb-entender", hist: "Leia o texto inteiro, em blocos. Depois responda sem pressa.", dica: "Pode voltar ao texto e procurar.", passos: [
    { p: "Quem plantou?", op: ["Bia", "a avó", "o feijão"], certa: "Bia", diz: "Bia plantou." }, { p: "O que ela plantou?", op: ["um feijão", "uma flor", "um quintal"], certa: "um feijão", diz: "Um feijão." }, { p: "Onde?", op: ["no quintal da avó", "na escola", "no vaso da sala"], certa: "no quintal da avó", diz: "No quintal da avó." }, { p: "Quando?", op: ["ontem à tarde", "hoje cedo", "amanhã"], certa: "ontem à tarde", diz: "Ontem à tarde." }], fim: "Leu e entendeu: isso é ler de verdade." },
  { ...nada, id: "lb-nova", hist: "Apareceu uma palavra nova: FAMINTO. Não pule! Leia a frase toda e procure pistas.", dica: "O que o cão fez com a comida?", passos: [
    { p: "Que pista ajuda a entender?", op: ["comeu tudo num segundo", "o cão", "a vírgula"], certa: "comeu tudo num segundo", diz: "Quem come tudo tão rápido está com…" }, { p: "FAMINTO quer dizer…", op: ["com muita fome", "com muito sono", "muito famoso"], certa: "com muita fome", diz: "Faminto vem de fome." }], fim: "Palavra nova? Leia devagar, procure pistas e leia a frase de novo." },
];
const R = (pedido: string, f: string, dica: string): RodadaPecas => { const p = f.split("/").map((x) => x.trim()); return { pedido, certas: p, explica: `Agora leia bonito, em blocos: ${p.join(" / ")}`, dica }; };
const RODADAS = [
  R("Monte: quem / o que fez / onde.", "O menino / jogou bola / na praça.", "Comece por quem fez."), R("Monte: quem / o que fez / com quê.", "A vovó / fez uma torta / com morangos.", "Comece por quem fez."), R("Monte: quando / quem / o que fez.", "Depois da chuva, / as crianças / pularam nas poças.", "Comece pelo quando."),
  R("Monte: quem / o que fez / quando.", "Meu gato / subiu no telhado / ontem à noite.", "O último bloco tem o ponto final."), R("Monte a pergunta: quem / vai fazer o quê / quando.", "Você / vai à biblioteca / amanhã?", "O bloco do fim tem o ponto de interrogação."), R("Monte: onde / quem / o que fez.", "No fundo do mar, / o polvo / arrumou a casa.", "Comece pelo lugar."),
];
const Estacao = () => <EstacaoPecas titulo="Jogo de contexto: o palco da leitura" sub="As frases da peça caíram no chão! Monte os blocos na ordem e leia em voz alta para a plateia." icone="🎭" aoVivo="Blocos em 3D · monte a frase" rodadas={RODADAS} colunas={1} junta=" / " cena={(s) => <Blocos3D cena={C([[0, 1, 2].map((i) => (s[i] ? { t: s[i] } : { t: "?", vazio: true }))])} altura={380} />} />;
const CAPA: CenaBlocos[] = [C([L("A vovó / fez um bolo / de cenoura.")], undefined, "Leia em blocos, sem parar no meio."), C([voz("Você / vem?", [0, 0.8], "azul")], undefined, "Na pergunta, a voz sobe."), C(FALA, undefined, "Uma voz para cada personagem."), C(TEXTO, undefined, "Quem? O quê? Onde? Quando?")];

const DADOS: DadosAlfa = {
  slug: "ler-bonito", titulo: "Ler Bonito", kick: "Português · 2º ano · Fase 2", materia: "por", serie: "2º ano",
  formula: "O menino / jogou bola / na praça.", mao: "ler em blocos, com a voz certa, e entender o que leu",
  desc: { 2: "blocos de leitura em 3D", 3: "4 jogos relâmpago", 4: "o palco da leitura", 5: "história, regra, piada e aviso", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Palco da leitura", curto: "Palco", icone: "🎭" }, capa: [], capaCena: (leg) => <Blocos3D cena={CAPA[0]} casos={CAPA} onCaso={(c) => leg(c.legenda || "")} altura={420} />,
  oficina: { titulo: "Oficina: a voz que lê", sub: "Leia cada frase em voz alta. Os blocos mostram onde respirar e para onde a voz vai.", missoes: MISSOES, aoVivo: "Blocos em 3D · leia em voz alta", cena: (mi, pi) => <Blocos3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} altura={380} /> },
  jogos: [
    { id: "blocos", titulo: "Qual é o melhor bloco?", sub: "Palavras que andam juntas.", icone: "🧱", hab: "blocos", banco: [
      ["🚲", "O menino pegou a bicicleta. Qual divisão fica melhor?", "O menino / pegou a bicicleta.", ["O / menino pegou a / bicicleta.", "O menino pegou / a / bicicleta."], "Quem / o que fez."], ["🐶", "Meu cachorro late muito. Qual divisão fica melhor?", "Meu cachorro / late muito.", ["Meu / cachorro late / muito.", "Meu cachorro late / mui / to."], "Quem / o que faz."], ["🌙", "À noite, a coruja voa. Qual divisão fica melhor?", "À noite, / a coruja voa.", ["À / noite, a / coruja voa.", "À noite, a / coruja voa."], "A vírgula mostra a pausa."], ["🍎", "Lia comeu uma maçã vermelha. Qual divisão fica melhor?", "Lia comeu / uma maçã vermelha.", ["Lia comeu uma / maçã / vermelha.", "Lia / comeu uma / maçã vermelha."], "UMA MAÇÃ VERMELHA anda junto."]] },
    { id: "ponto", titulo: "O ponto manda na voz", sub: "Sobe, desce ou emoção.", icone: "🎢", hab: "ponto", banco: [
      ["❓", "Que horas são? No fim, a voz faz como?", "como pergunta", ["como quem terminou", "como susto"], "Ponto de interrogação: pergunta."], ["❗", "Cuidado, está quente! Como se lê?", "com emoção, avisando", ["com sono", "como pergunta"], "Ponto de exclamação: emoção."], ["🔵", "O sol já foi embora. No fim, a voz…", "desce", ["sobe", "grita"], "Ponto final: a voz desce."], ["〰️", "Comprei pão, leite e uva. Na vírgula, a gente…", "faz uma pausa curta", ["para de ler", "lê mais alto"], "Vírgula: pausa curtinha."], ["🤔", "Hum… acho que não sei. As reticências mostram que a voz…", "fica pensando", ["corre", "fica brava"], "Reticências: a ideia fica no ar."]] },
    { id: "personagem", titulo: "Que voz é essa?", sub: "Escolha a voz.", icone: "🎭", hab: "personagem", banco: [
      ["👶", "— Psiu! O bebê dormiu. Que voz combina?", "baixinha", ["muito alta", "brava"], "Para não acordar o bebê!"], ["🏆", "— Ganhamos! Ganhamos! Que voz combina?", "animada", ["triste", "com sono"], "Quem ganhou está feliz."], ["👻", "— Q-quem está aí? Que voz combina?", "com medo", ["feliz", "com preguiça"], "O Q repetido mostra a voz tremendo."], ["😴", "— Que soninho… boa noite. Que voz combina?", "lenta e calma", ["rápida", "assustada"], "Quem está com sono fala devagar."]] },
    { id: "entender", titulo: "Leu e entendeu?", sub: "Quem, onde, quando.", icone: "🔎", hab: "entender", banco: [
      ["🎣", "No domingo, Caio pescou com o tio no rio. Onde?", "no rio", ["no domingo", "com o tio"], "Onde = lugar."], ["🎣", "No domingo, Caio pescou com o tio no rio. Quando?", "no domingo", ["no rio", "com o tio"], "Quando = tempo."], ["🥁", "Hoje cedo, Maya tocou tambor na escola. Quem?", "Maya", ["o tambor", "a escola"], "Quem = a pessoa."], ["🐢", "A tartaruga andou devagar até a lagoa. Como ela andou?", "devagar", ["até a lagoa", "a tartaruga"], "Como = o jeito."], ["🌧️", "Téo levou o guarda-chuva porque ia chover. Por quê?", "porque ia chover", ["porque fazia sol", "porque era novo"], "O porquê está no texto."]] },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: história, regra, piada e aviso", sub: "Cada texto pede um jeito de ler. Acertar de primeira vale 3 estrelas.", selo: "leitura de verdade", mao: "Escolha um texto curto. O adulto lê, vocês leem juntos e depois você lê sozinho. Grave a primeira e a última leitura e ouça: o que ficou mais bonito?",
    situs: [
      { id: "historia", e: "🌙", titulo: "A história da noite", lido: "Pedro vai ler para a irmã pequena dormir.", texto: <p>uma história calma, na hora de dormir</p>, p: "Que jeito de ler combina?", op: ["devagar e com voz calma", "gritando", "correndo para acabar"], certa: "devagar e com voz calma", explica: "Ler bonito é pensar em quem está ouvindo." },
      { id: "regra", e: "🎲", titulo: "A regra do jogo", lido: "A regra diz: Quem tirar 6 joga de novo.", texto: <p className="g4-conta">Quem tirar 6 joga de novo.</p>, p: "Sofia tirou 6. O que ela faz?", op: ["joga de novo", "passa a vez", "sai do jogo"], certa: "joga de novo", explica: "Ler e entender para poder jogar." },
      { id: "piada", e: "🐔", titulo: "A piada", lido: "O que é, o que é: tem dentes, mas não morde?", texto: <p className="g4-conta">Tem dentes, mas não morde?</p>, p: "É uma pergunta. No fim, a voz deve…", op: ["subir", "descer", "sumir"], certa: "subir", explica: "Pergunta: a voz sobe. E a resposta é… o pente!" },
      { id: "aviso", e: "🐕", titulo: "O portão", lido: "No portão está escrito: Cuidado! Cão bravo.", texto: <p className="g4-conta">Cuidado! Cão bravo.</p>, p: "Quem leu e entendeu faz o quê?", op: ["não põe a mão no portão", "abre o portão", "chama o cão"], certa: "não põe a mão no portão", explica: "Entender o que leu também protege a gente." }] },
  desafio: { chefe: "o Robô Sem Pausa", emoji: "🤖", sub: "Ele lê tudo igual, sem respirar! Ensine-o a ler bonito.", questoes: [
    { cena: "🧱", texto: "Qual divisão é a melhor?", op: ["A / menina viu / um", "A menina / viu um gato.", "A menina viu um / gato."], certa: 1, hab: "blocos", passos: ["Quem? A menina.", "O que fez? Viu um gato.", "A menina / viu um gato."] },
    { cena: "🎢", texto: "Em qual frase a voz sobe no fim?", op: ["Vamos embora.", "O bolo acabou.", "Vamos embora?"], certa: 2, hab: "ponto", passos: ["Olhe o último sinal.", "Interrogação é pergunta.", "Vamos embora?"] },
    { cena: "🎭", texto: "— Socorro! Que voz combina?", op: ["assustada", "com sono", "calma"], certa: 0, hab: "personagem", passos: ["O personagem pede ajuda.", "Tem ponto de exclamação.", "Assustada!"] },
    { cena: "🔎", texto: "De manhã, Rui regou as plantas. Quando?", op: ["as plantas", "de manhã", "Rui"], certa: 1, hab: "entender", passos: ["Quando pede tempo.", "Procure o tempo na frase.", "De manhã!"] },
    { cena: "🏁", texto: "Ler bem é…", op: ["ler o mais rápido possível", "decorar o texto", "ler com ritmo e entender"], certa: 2, hab: "entender", passos: ["Correr atrapalha.", "Ritmo e voz ajudam a entender.", "Ler com ritmo e entender!"] }] },
  resumo: { itens: [
    { t: "Ler bem", f: "não é correr", ex: "É ler como quem conta uma história." }, { t: "Blocos", f: "palavras juntas", ex: "O menino / jogou bola / na praça." }, { t: "Pergunta", f: "a voz sobe", ex: "Você vem?" }, { t: "Ponto final", f: "a voz desce", ex: "Você vem." }, { t: "Personagens", f: "uma voz para cada um", ex: "O travessão mostra a fala." }, { t: "Entender", f: "quem, o quê, onde, quando", ex: "Volte ao texto e procure." }],
    pegadinhas: [{ cor: "#f7d65a", d: "Ler rápido sem entender não é ler bem." }, { cor: "#f4a6c0", d: "A vírgula é uma pausa curtinha: a frase ainda não acabou." }, { cor: "#a9d3f5", d: "Errou uma palavra? Volte ao começo do bloco e leia de novo." }],
    habs: { blocos: "Ler em blocos", ponto: "Pontuação e voz", personagem: "Voz dos personagens", entender: "Entender o texto", estacao: "Palco da leitura", mundo: "Leitura no mundo", lab: "Oficina" },
    links: [["/apostilas/ler-bonito", "📘 Apostila Ler Bonito, com o treino diário"], ["/trilhas/portugues/2-ano#tema-2", "🗺️ A fase 2 na trilha de Português do 2º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function FluenciaViva() { return <VivaAlfa d={DADOS} />; }
