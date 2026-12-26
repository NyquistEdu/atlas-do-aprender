"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoPecas, { type RodadaPecas } from "@/components/viva/EstacaoPecas";
import type { Bloco, CenaBlocos } from "@/components/viva/blocos";
import type { CasoPapel, FolhaP } from "@/components/viva/Papel3D";

const Papel3D = dynamic(() => import("@/components/viva/Papel3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 400 }}>carregando a folha 3D…</div> });
const Blocos3D = dynamic(() => import("@/components/viva/Blocos3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 400 }}>carregando os blocos 3D…</div> });
/* Todos os poemas foram escritos para este Laboratório. */
const F = (titulo: string, versos: string[], feitas = 99): FolhaP => { const partes = [{ id: "titulo", nome: "título", txt: titulo }, ...versos.map((v, i) => ({ id: i === 4 ? "e" : `v${i}`, nome: "verso", txt: v }))]; return { genero: "poema", partes, feitas: Math.min(feitas, partes.length), destaque: false }; };
const BOLSO = ["No bolso da minha blusa", "mora um verso cantador;", "acorda quando eu o leio", "e pula no cobertor."];
const BOLSO2 = ["De noite ele fica quieto,", "dobrado, sem se mexer;", "de dia pede baixinho:", "— Você pode me ler?"];
const L = (s: string, c?: Bloco["c"]): Bloco[] => s.split("|").map((x) => ({ t: x.replace("^", ""), sobe: x.startsWith("^") ? 0.7 : 0, c: x.startsWith("^") ? "amarelo" : c ?? "azul" }));
const C = (linhas: Bloco[][], rotulo?: string): CenaBlocos => ({ linhas, rotulo });
const E = (e: string, t: string, c: Bloco["c"]): Bloco => ({ e, t, c });
type Cena = FolhaP | CenaBlocos;
const CENAS: Cena[][] = [
  [F("O verso do bolso", BOLSO), F("O verso do bolso", BOLSO), F("O verso do bolso", [...BOLSO, ...BOLSO2]), F("O verso do bolso", [...BOLSO, ...BOLSO2])],
  [C([[E("🐱", "gato", "azul"), E("🦆", "pato", "azul")]]), C([[E("🏠", "casa", "rosa"), E("🪑", "mesa", "verde")]]), C([[E("🍯", "mel", "azul"), E("🎩", "chapéu", "azul")]]), C([[E("🍯", "mel", "azul"), E("🎩", "chapéu", "azul")]], "rima de ouvido")],
  [C([L("Pinga|pinga|pinga|a chuva")]), C([L("^PIN|ga|^PIN|ga")]), C([L("^PIN|ga|^PIN|ga"), L("^PIN|ga a|^CHU|va")])],
  [C([L("O sapo|sabido|só sabe|sambar", "verde")]), C([L("O sapo|sabido|só sabe|sambar", "verde")], "aliteração"), C([[E("⏰", "tique-taque", "amarelo"), E("🚪", "toc, toc", "roxo")]], "onomatopeia")],
  [C([[E("🌕", "A lua parece um queijo.", "amarelo")]]), C([[E("🌕", "A lua parece um queijo.", "amarelo"), E("🧀", "A lua é um queijo.", "rosa")]]), C([[E("🌬️", "O vento assobia para a flor.", "verde")]]), C([[E("🌬️", "O vento assobia para a flor.", "verde")]], "o vento virou gente")],
];
const nada = { itens: [], marca: [] };
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "vb-verso", hist: "Leia este poema em voz alta, com gosto. Ele foi feito para ouvir!", dica: "Verso é cada linha. Estrofe é um grupinho de versos.", passos: [
    { p: "Sem contar o título, quantos versos aparecem?", op: ["4", "1", "8"], certa: "4", diz: "4 linhas, 4 versos." }, { p: "Onde mora o verso cantador?", op: ["no bolso da blusa", "no cobertor", "no livro"], certa: "no bolso da blusa", diz: "No bolso da minha blusa." }, { p: "Chegou mais um grupinho de versos. Quantas estrofes há agora?", op: ["2", "4", "8"], certa: "2", diz: "2 estrofes, com 4 versos cada." }], fim: "Versos formam estrofes. Estrofes formam o poema." },
  { ...nada, id: "vb-rima", hist: "Fale em voz alta: gato, pato. O final soa igual!", dica: "Feche os olhos e escute o final.", passos: [
    { p: "Gato e pato rimam?", op: ["sim, terminam com o mesmo som", "não"], certa: "sim, terminam com o mesmo som", diz: "ga-ATO, pa-ATO." }, { p: "E casa e mesa?", op: ["não: ASA e ESA soam diferente", "sim, porque terminam em A"], certa: "não: ASA e ESA soam diferente", diz: "A última letra é igual, mas o som não." }, { p: "Mel e chapéu se escrevem diferente. Rimam?", op: ["sim, de ouvido", "não, porque a escrita é outra"], certa: "sim, de ouvido", diz: "Fale: mel, chapéu. Na fala da maioria de nós, o final soa igual." }], fim: "A rima é de ouvido, não de olho." },
  { ...nada, id: "vb-ritmo", hist: "Leia batendo palmas: Pinga, pinga, pinga a chuva.", dica: "A palma cai na sílaba mais forte.", passos: [
    { p: "Em PINGA, qual pedaço é mais forte?", op: ["PIN", "GA"], certa: "PIN", diz: "PIN-ga: a palma cai no PIN." }, { p: "E em CHUVA?", op: ["CHU", "VA"], certa: "CHU", diz: "PIN-ga, PIN-ga, PIN-ga a CHU-va: quatro palmas." }], fim: "As batidas que se repetem fazem o ritmo." },
  { ...nada, id: "vb-sons", hist: "Fale rápido: O sapo sabido só sabe sambar. O que seu ouvido percebeu?", dica: "Escute o começo de cada palavra.", passos: [
    { p: "Que som se repete?", op: ["o som do S", "o som do B", "o som do R"], certa: "o som do S", diz: "Sapo, sabido, só, sabe, sambar: isso é aliteração." }, { p: "E palavras que imitam barulhos, como tique-taque, são…", op: ["onomatopeias", "rimas", "títulos"], certa: "onomatopeias", diz: "Tique-taque, toc-toc: a palavra faz o barulho." }], fim: "Aliteração repete um som. Onomatopeia imita um barulho." },
  { ...nada, id: "vb-imagem", hist: "O poeta desenha com palavras. Feche os olhos: A lua parece um queijo.", dica: "Tem PARECE ou COMO? É comparação.", passos: [
    { p: "Que palavra mostra a comparação?", op: ["parece", "lua", "queijo"], certa: "parece", diz: "PARECE e COMO avisam: é comparação." }, { p: "A lua é um queijo. Agora o poeta…", op: ["diz que uma coisa é a outra", "conta um fato da ciência", "faz uma pergunta"], certa: "diz que uma coisa é a outra", diz: "Sem PARECE nem COMO: é metáfora." }, { p: "O vento assobia para a flor. O vento está agindo como…", op: ["uma pessoa", "uma flor", "uma pedra"], certa: "uma pessoa", diz: "Isso se chama personificação." }], fim: "Imagem: a palavra que faz a gente ver." },
];
type Rod = RodadaPecas & { tit: string; v: string[] };
const R = (tit: string, v: string[], certas: string[], extras: string[], explica: string): Rod => ({ tit, v, certas, extras, explica, pedido: `Complete o poema “${tit}” com as palavras que rimam e fazem sentido.`, dica: "Leia em voz alta: o som precisa voltar e a ideia precisa combinar." });
const RODADAS: Rod[] = [
  R("O verso fujão", ["Guardei um verso no bolso", "para levar à _;", "ele fugiu pela rua", "e foi brincar com a _."], ["ESCOLA", "BOLA"], ["PRAIA"], "ESCOLA rima com BOLA."),
  R("O chapéu do vento", ["O vento perdeu o _", "correndo pela _;", "foi procurar lá no céu", "e achou numa _."], ["CHAPÉU", "LADEIRA", "BANANEIRA"], ["GAVETA"], "CHAPÉU rima com CÉU, e LADEIRA com BANANEIRA."),
  R("Visita da lua", ["A lua desceu no _,", "molhou a ponta do _;", "o sapo fez um afago", "e lhe serviu um _."], ["LAGO", "PÉ", "CAFÉ"], ["SOFÁ"], "LAGO rima com AFAGO, e PÉ com CAFÉ."),
  R("Meia furada", ["Minha meia tem um _", "por onde espia o _;", "ele tem medo do escuro", "e só dorme com _."], ["FURO", "DEDÃO", "CLARÃO"], ["BOTÕES"], "FURO rima com ESCURO, e DEDÃO com CLARÃO."),
];
const preenche = (q: Rod, s: string[]) => { let k = 0; return F(q.tit, q.v.map((v) => v.replace("_", () => s[k++] ?? "……"))); };
const Estacao = () => <EstacaoPecas titulo="Jogo de contexto: a oficina do poeta" sub="O vento levou algumas palavras do poema. Encaixe-as na ordem dos espaços e leia em voz alta." icone="🖋️" aoVivo="Folha em 3D · complete o poema" rodadas={RODADAS} colunas={2} junta=" · " cena={(s, _t, i) => <Papel3D folha={preenche(RODADAS[i % RODADAS.length], s)} altura={400} />} />;
const CAPA: CasoPapel[] = [{ folha: F("O verso do bolso", BOLSO), legenda: "Cantador rima com cobertor." }, { folha: preenche(RODADAS[1], RODADAS[1].certas), legenda: "Chapéu rima com céu: é de ouvido!" }, { folha: preenche(RODADAS[2], RODADAS[2].certas), legenda: "A lua de visita: isso é uma imagem." }];
const ver = (c: Cena) => ("genero" in c ? <Papel3D key="p" folha={c} altura={400} /> : <Blocos3D key="b" cena={c} altura={380} />);

const DADOS: DadosAlfa = {
  slug: "versos-de-bolso", titulo: "Versos de Bolso", kick: "Português · 3º ano · Fase 4", materia: "por", serie: "3º ano",
  formula: "🎵 rima + ritmo + imagem", mao: "poesia: versos, estrofes, sons que voltam e palavras que viram desenho",
  desc: { 2: "poemas e sons em 3D", 3: "4 jogos relâmpago", 4: "a oficina do poeta", 5: "sarau, canção, propaganda e bilhete", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Oficina do poeta", curto: "Poeta", icone: "🖋️" }, capa: [], capaCena: (leg) => <Papel3D folha={CAPA[0].folha} casos={CAPA} onCaso={(c) => leg(c.legenda || "")} altura={420} />,
  oficina: { titulo: "Oficina: o ouvido do poeta", sub: "Leia em voz alta, bata palmas e feche os olhos para imaginar.", missoes: MISSOES, aoVivo: "Poemas em 3D · leia em voz alta", cena: (mi, pi) => ver(CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]) },
  jogos: [
    { id: "rima", titulo: "O que rima?", sub: "Fale em voz alta.", icone: "🎵", hab: "rima", banco: [
      ["⭐", "ESTRELA rima com…", "janela", ["estrada", "lua"], "-ELA e -ELA."], ["🐝", "ABELHA rima com…", "orelha", ["abacate", "mel"], "-ELHA e -ELHA."], ["❤️", "CORAÇÃO rima com…", "avião", ["corrida", "amor"], "-ÃO e -ÃO."], ["🧀", "QUEIJO rima com…", "beijo", ["queixo", "leite"], "-EIJO e -EIJO. QUEIXO engana!"], ["🔨", "MARTELO rima com…", "chinelo", ["martela", "prego"], "-ELO e -ELO."], ["🥭", "MANGA rima com…", "pitanga", ["mango", "fruta"], "-ANGA e -ANGA."]] },
    { id: "verso", titulo: "Verso e estrofe", sub: "Por dentro do poema.", icone: "🧱", hab: "verso", banco: [
      ["➖", "Cada linha do poema é…", "um verso", ["uma estrofe", "um parágrafo"], "Linha do poema: verso."], ["🧱", "Um grupo de versos é…", "uma estrofe", ["um título", "uma rima"], "Grupo de versos: estrofe."], ["🔢", "Um poema tem 3 estrofes de 4 versos. Quantos versos?", "12", ["7", "4"], "3 × 4 = 12."], ["📄", "O texto que vai até o fim da linha, sem versos, é…", "prosa", ["poema", "rima"], "Conto e notícia são prosa."], ["🎶", "Todo poema precisa rimar?", "não, há versos livres", ["sim, sempre"], "Poema sem rima também é poema."]] },
    { id: "som", titulo: "Sons que brincam", sub: "Repetição ou barulho?", icone: "🔊", hab: "som", banco: [
      ["🐤", "Piu, piu! é…", "onomatopeia", ["aliteração", "rima"], "Imita o som do pintinho."], ["🐘", "Pato pequeno pulou na poça é…", "aliteração", ["onomatopeia", "título"], "O som do P se repete."], ["💦", "Que palavra imita a água caindo?", "chuá", ["cadeira", "seco"], "Chuá é barulho de água."], ["🐍", "Que frase repete o som do V?", "A vaca viu o vento voar.", ["O gato bebeu leite.", "A chuva parou."], "Vaca, viu, vento, voar."]] },
    { id: "imagem", titulo: "Que imagem é essa?", sub: "Compara, transforma ou dá vida.", icone: "🌈", hab: "imagem", banco: [
      ["☁️", "A nuvem é como um algodão. Isto é…", "comparação", ["metáfora", "rima"], "Tem COMO."], ["⭐", "Seus olhos são estrelas. Isto é…", "metáfora", ["comparação", "barulho"], "Diz que uma coisa é a outra."], ["🌞", "O sol abriu um bocejo. O sol parece…", "uma pessoa", ["uma lâmpada", "uma bola"], "Bocejar é coisa de gente: personificação."], ["🌊", "O mar canta para a areia. Quem canta de verdade?", "ninguém: é uma imagem", ["o mar", "a areia"], "O poeta deu vida ao mar."]] },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: sarau, canção, propaganda e bilhete", sub: "A poesia está por toda parte. Acertar de primeira vale 3 estrelas.", selo: "poesia de verdade", mao: "Façam um varal de poesia: cada pessoa escreve quatro versos sobre algo do bolso ou da mochila, ilustra e pendura com prendedor. À noite, um sarau: cada um lê o seu.",
    situs: [
      { id: "sarau", e: "🎤", titulo: "O sarau", lido: "Maya vai declamar um poema para a turma.", texto: <p>declamar para a turma</p>, p: "O que ajuda quem escuta?", op: ["voz clara, pausas e emoção", "ler bem rápido", "ler olhando para o chão"], certa: "voz clara, pausas e emoção", explica: "Declamar é dizer o poema com voz, pausa e postura." },
      { id: "cancao", e: "🎸", titulo: "A canção", lido: "Téo inventou uma música. O primeiro verso termina em LIMÃO.", texto: <p className="g4-conta">… LIMÃO</p>, p: "Que palavra pode terminar o outro verso para rimar?", op: ["violão", "limonada", "lua"], certa: "violão", explica: "LIMÃO e VIOLÃO: -ÃO." },
      { id: "propaganda", e: "📣", titulo: "A propaganda", lido: "A placa da padaria diz: Pão quentinho, feito com carinho.", texto: <p className="g4-conta">Pão quentinho, feito com carinho!</p>, p: "Por que essa frase gruda na cabeça?", op: ["porque tem rima", "porque é comprida", "porque é uma pergunta"], certa: "porque tem rima", explica: "QUENTINHO e CARINHO." },
      { id: "bilhete", e: "💌", titulo: "O bilhete", lido: "Lia escreveu para a avó: Seu abraço é um cobertor.", texto: <p className="g4-conta">Seu abraço é um cobertor.</p>, p: "O que ela quis dizer?", op: ["que o abraço aquece e conforta", "que a avó vende cobertor", "que está com sono"], certa: "que o abraço aquece e conforta", explica: "É uma metáfora: a imagem mostra o sentimento." }] },
  desafio: { chefe: "o Ladrão de Rimas", emoji: "🦝", sub: "Ele roubou o final dos versos! Use o ouvido.", questoes: [
    { cena: "🎵", texto: "O macaco subiu na mangueira / e viu lá de cima a cidade ___", op: ["grande", "inteira", "bonita"], certa: 1, hab: "rima", passos: ["Escute o fim: manguEIRA.", "Procure outro -EIRA.", "INTEIRA!"] },
    { cena: "👂", texto: "Qual par NÃO rima?", op: ["pão e mão", "flor e tambor", "bolo e bala"], certa: 2, hab: "rima", passos: ["Fale cada par.", "-OLO e -ALA são diferentes.", "Bolo e bala!"] },
    { cena: "🧱", texto: "Poema com 2 estrofes de 4 versos. Quantos versos?", op: ["8", "6", "2"], certa: 0, hab: "verso", passos: ["4 em cada estrofe.", "2 × 4.", "8!"] },
    { cena: "🔊", texto: "O trem fez piuí! PIUÍ é…", op: ["uma rima", "uma onomatopeia", "uma estrofe"], certa: 1, hab: "som", passos: ["Que som faz o trem?", "A palavra imita o barulho.", "Onomatopeia!"] },
    { cena: "🌈", texto: "Qual é uma comparação?", op: ["O rio dorme.", "Tic-tac.", "Leve como uma pluma."], certa: 2, hab: "imagem", passos: ["Procure COMO ou PARECE.", "Leve COMO uma pluma.", "Achou!"] }] },
  resumo: { itens: [
    { t: "Verso", f: "cada linha do poema", ex: "No bolso da minha blusa" }, { t: "Estrofe", f: "grupo de versos", ex: "4 versos juntos: uma quadrinha." }, { t: "Rima", f: "sons iguais no final", ex: "Janela e panela." }, { t: "Ritmo", f: "as batidas do poema", ex: "PIN-ga, PIN-ga, PIN-ga a CHU-va." }, { t: "Sons", f: "aliteração e onomatopeia", ex: "O sapo sabido; tique-taque." }, { t: "Imagem", f: "comparação, metáfora, vida às coisas", ex: "A lua é um queijo." }],
    pegadinhas: [{ cor: "#f7d65a", d: "CASA e MESA terminam com a mesma letra, mas não rimam." }, { cor: "#f4a6c0", d: "Poema não precisa rimar: precisa de ritmo, imagem e versos." }, { cor: "#a9d3f5", d: "Tem COMO ou PARECE? Comparação. Não tem? Pode ser metáfora." }],
    habs: { rima: "Rima", verso: "Verso e estrofe", som: "Sons que brincam", imagem: "Imagens", estacao: "Oficina do poeta", mundo: "Poesia no mundo", lab: "Oficina" },
    links: [["/apostilas/versos-de-bolso", "📘 Apostila Versos de Bolso, com o treino diário"], ["/trilhas/portugues/3-ano#tema-4", "🗺️ A fase 4 na trilha de Português do 3º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function PoesiaViva() { return <VivaAlfa d={DADOS} />; }
