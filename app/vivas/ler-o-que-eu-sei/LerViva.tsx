"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { CasoTrem } from "@/components/viva/Trem3D";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const Trem3D = dynamic(() => import("@/components/viva/Trem3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando o trem 3D…</div> });

/* Parlendas e cantigas da tradição oral (domínio público). */
const VERSOS: { id: string; placa: string; palavras: string[]; hist: string; perguntas: [string, string, string[]][]; fim: string }[] = [
  { id: "feijao", placa: "🍚 parlenda", palavras: ["UM", "DOIS", "FEIJÃO", "COM", "ARROZ"], hist: "Você sabe de cor: um, dois, feijão com arroz. Vamos achar cada palavra escrita.",
    perguntas: [["Qual palavra vem primeiro?", "UM", ["DOIS", "ARROZ"]], ["Depois de DOIS vem…", "FEIJÃO", ["ARROZ", "UM"]], ["E a última palavra é…", "ARROZ", ["COM", "FEIJÃO"]]], fim: "UM, DOIS, FEIJÃO COM ARROZ: você leu o que sabe de cor!" },
  { id: "batatinha", placa: "🥔 parlenda", palavras: ["BATATINHA", "QUANDO", "NASCE"], hist: "Batatinha quando nasce… Qual será a palavra mais comprida?",
    perguntas: [["Qual palavra começa com B?", "BATATINHA", ["QUANDO", "NASCE"]], ["Qual é a palavra mais comprida?", "BATATINHA", ["NASCE", "QUANDO"]], ["Qual palavra começa com N?", "NASCE", ["QUANDO", "BATATINHA"]]], fim: "Pela primeira letra e pelo tamanho, você achou as palavras." },
  { id: "sapo", placa: "🐸 cantiga", palavras: ["O", "SAPO", "NÃO", "LAVA", "O", "PÉ"], hist: "Cante junto: o sapo não lava o pé… Vamos achar as palavras.",
    perguntas: [["Onde está escrito SAPO?", "SAPO", ["LAVA", "NÃO"]], ["Que palavra vem depois de NÃO?", "LAVA", ["PÉ", "SAPO"]], ["E a última?", "PÉ", ["O", "LAVA"]]], fim: "O SAPO NÃO LAVA O PÉ: cada palavra no seu lugar." },
  { id: "ciranda", placa: "💃 cantiga", palavras: ["CIRANDA", "CIRANDINHA"], hist: "Ciranda, cirandinha, vamos todos cirandar… Duas palavras muito parecidas!",
    perguntas: [["As duas começam com a mesma letra?", "sim, com C", ["não"]], ["Qual é a mais comprida?", "CIRANDINHA", ["CIRANDA"]], ["CIRANDINHA é uma ciranda…", "pequena", ["grande"]]], fim: "CIRANDA e CIRANDINHA: o INHA no final quer dizer pequenininho." },
  { id: "lista", placa: "📝 lista", palavras: ["BOLO", "SUCO", "PIPOCA"], hist: "Esta é a lista do piquenique. Vamos ler cada item.",
    perguntas: [["Qual palavra começa com S?", "SUCO", ["BOLO", "PIPOCA"]], ["Qual palavra começa com P?", "PIPOCA", ["BOLO", "SUCO"]], ["Quantos itens tem a lista?", "3", ["2", "5"]]], fim: "BOLO, SUCO, PIPOCA: você leu a lista inteira." },
];

const MISSOES: MissaoAlfa[] = VERSOS.map((v) => ({
  id: `lr-${v.id}`, hist: v.hist, dica: "Aponte com o dedo cada palavra enquanto fala. Olhe a primeira letra e o tamanho.", itens: [], marca: [],
  passos: v.perguntas.map(([p, certa, erradas]) => ({ p, op: [certa, ...erradas].sort(), certa, diz: `${certa}!` })),
  fim: v.fim,
}));
const cena = (mi: number, pi: number, chave: string) => {
  const v = VERSOS[mi];
  return <Trem3D silabas={v.palavras} placa={v.placa} chave={`${chave}-${mi}`} partiu={pi >= v.perguntas.length} altura={380} />;
};

const RIMA_PE: ItemVitrine[] = [{ e: "☕", rot: "CAFÉ" }, { e: "🐊", rot: "JACARÉ" }, { e: "👦", rot: "JOSÉ" }];
const RODADAS = [
  () => montarRodada("Toque nas palavras que rimam com PÉ.", RIMA_PE.slice(0, 3), [{ e: "🐱", rot: "GATO" }, { e: "🌙", rot: "LUA" }, { e: "🍞", rot: "PÃO" }], 3, 3, "PÉ, CAFÉ, JACARÉ, JOSÉ: todas terminam com É."),
  () => montarRodada("Toque nas palavras que começam com B.", [{ e: "⚽", rot: "BOLA" }, { e: "🎂", rot: "BOLO" }, { e: "🍌", rot: "BANANA" }, { e: "👢", rot: "BOTA" }], [{ e: "🦆", rot: "PATO" }, { e: "🎲", rot: "DADO" }, { e: "🐒", rot: "MACACO" }], 3, 3, "BOLA, BOLO, BANANA, BOTA: todas começam com B."),
  () => montarRodada("A lista do piquenique tem BOLO, SUCO e UVA. Toque nos itens da lista.", [{ e: "🎂", rot: "BOLO" }, { e: "🧃", rot: "SUCO" }, { e: "🍇", rot: "UVA" }], [{ e: "🍕", rot: "PIZZA" }, { e: "🍦", rot: "SORVETE" }, { e: "🥕", rot: "CENOURA" }], 3, 3, "BOLO, SUCO e UVA: lemos a lista e achamos tudo."),
  () => montarRodada("Toque nas palavras que rimam com SAPO.", [{ e: "🧽", rot: "TRAPO" }, { e: "🧻", rot: "GUARDANAPO" }], [{ e: "🐸", rot: "RÃ" }, { e: "🐟", rot: "PEIXE" }, { e: "🦋", rot: "BORBOLETA" }, { e: "🌳", rot: "ÁRVORE" }], 2, 3, "SAPO, TRAPO e GUARDANAPO terminam com APO."),
];

export const DADOS: DadosAlfa = {
  slug: "ler-o-que-eu-sei", titulo: "Ler o que Eu Sei", kick: "Português · Alfabetização · Fase 4", materia: "por",
  formula: "🎵 o que eu falo de cor está escrito", mao: "parlendas, cantigas e listas para as primeiras leituras",
  desc: { 2: "o trem dos versos", 3: "4 jogos para ouvir e ler", 4: "a feira das palavras", 5: "lista, placa, convite e embalagem", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "A feira das palavras", curto: "Feira", icone: "🧺" },
  capa: [],
  capaCena: (setLeg) => <Trem3D silabas={[]} chave="capa" altura={420} onCaso={(c) => setLeg(c.legenda || "")} casos={[
    { silabas: ["UM", "DOIS", "FEIJÃO", "COM", "ARROZ"], placa: "🍚 parlenda", legenda: "Um, dois, feijão com arroz: cada vagão, uma palavra.", partiu: true },
    { silabas: ["O", "SAPO", "NÃO", "LAVA", "O", "PÉ"], placa: "🐸 cantiga", legenda: "O sapo não lava o pé: aponte e cante junto.", partiu: true },
    { silabas: ["BOLO", "SUCO", "PIPOCA"], placa: "📝 lista", legenda: "Uma lista: cada palavra numa linha.", partiu: true },
    { silabas: ["PÉ", "CAFÉ", "JACARÉ"], placa: "🎵 rimas", legenda: "PÉ, CAFÉ, JACARÉ: as rimas ajudam a conferir a leitura.", partiu: true },
  ] as CasoTrem[]} />,
  oficina: { titulo: "Oficina: o trem dos versos", sub: "Cada vagão leva uma palavra de uma parlenda, cantiga ou lista. Fale o texto de cor e descubra onde está cada palavra.", missoes: MISSOES, aoVivo: "Trem em 3D · uma palavra, um vagão", cena },
  jogos: [
    { id: "rima", titulo: "Rima ou não?", sub: "O fim que soa igual.", icone: "🎵", hab: "rima", banco: [
      ["🦶", "PÉ rima com…", "CAFÉ", ["MESA", "SOL"], "PÉ e CAFÉ terminam com É."],
      ["🐱", "GATO rima com…", "PATO", ["LUA", "BOLA"], "GATO e PATO terminam com ATO."],
      ["🌙", "LUA rima com…", "RUA", ["CASA", "PÃO"], "LUA e RUA terminam com UA."],
      ["🍞", "PÃO rima com…", "MÃO", ["PÉ", "BOLO"], "PÃO e MÃO terminam com ÃO."],
      ["🥄", "COLHER rima com…", "MULHER", ["COPO", "FACA"], "COLHER e MULHER terminam com ER."],
    ] },
    { id: "inicial", titulo: "Qual está escrito?", sub: "Pista da primeira letra.", icone: "🔎", hab: "inicial", banco: [
      ["🎂", "Qual palavra é BOLO?", "BOLO", ["SUCO", "PIPOCA"], "BOLO começa com B."],
      ["🧃", "Qual palavra é SUCO?", "SUCO", ["BOLO", "UVA"], "SUCO começa com S."],
      ["🍇", "Qual palavra é UVA?", "UVA", ["OVO", "AVE"], "UVA começa com U."],
      ["🐸", "Qual palavra é SAPO?", "SAPO", ["PATO", "SOPA"], "SAPO começa com SA."],
      ["🥔", "Qual palavra é BATATA?", "BATATA", ["BOLA", "PATA"], "BATATA começa com BA e é comprida."],
    ] },
    { id: "tamanho", titulo: "Curta ou comprida?", sub: "Pista do tamanho.", icone: "📏", hab: "tamanho", banco: [
      ["🐜", "Qual palavra é mais comprida?", "FORMIGUINHA", ["BOI"], "FORMIGUINHA tem mais letras, mesmo sendo um bicho pequeno."],
      ["☀️", "Qual palavra é mais curta?", "SOL", ["GUARDA-CHUVA"], "SOL tem só 3 letras."],
      ["💃", "Qual é mais comprida?", "CIRANDINHA", ["CIRANDA"], "CIRANDINHA tem mais letras no fim."],
      ["🍞", "Qual é mais curta?", "PÃO", ["PIPOCA"], "PÃO tem 3 letras; PIPOCA tem 6."],
    ] },
    { id: "ordem", titulo: "O que vem depois?", sub: "A ordem do verso.", icone: "➡️", hab: "ordem", banco: [
      ["🍚", "UM, DOIS, FEIJÃO COM…", "ARROZ", ["MACARRÃO", "BOLO"], "Um, dois, feijão com arroz."],
      ["🐸", "O SAPO NÃO LAVA O…", "PÉ", ["CABELO", "PRATO"], "O sapo não lava o pé."],
      ["🥔", "BATATINHA QUANDO…", "NASCE", ["DORME", "CORRE"], "Batatinha quando nasce."],
      ["💃", "CIRANDA, CIRANDINHA, VAMOS TODOS…", "CIRANDAR", ["DORMIR", "COMER"], "Ciranda, cirandinha, vamos todos cirandar."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: a feira das palavras", sub: "Na feira cada coisa tem a sua plaquinha. Ouça o pedido e toque nas palavras certas na cena 3D.", icone: "🧺", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Feira em 3D · toque nas palavras", chao: "mesa" },
  mundo: { titulo: "No mundo: lista, placa, convite e embalagem", sub: "Já dá para ler muita coisa usando as pistas. Acertar de primeira vale 3 estrelas.", selo: "leitura de verdade", mao: "Escolha uma parlenda que a família sabe de cor, escreva em letras grandes numa folha e leia apontando com o dedo. Depois recorte as palavras e monte de novo, na ordem.",
    situs: [
      { id: "lista", e: "📝", titulo: "A lista", lido: "Na lista do mercado está escrito: ARROZ, FEIJÃO, BANANA.", texto: <p className="g4-conta">ARROZ · FEIJÃO · BANANA</p>, p: "Qual item é uma fruta?", op: ["BANANA", "ARROZ", "FEIJÃO"], certa: "BANANA", explica: "BANANA é fruta e começa com B." },
      { id: "placa", e: "🛑", titulo: "A placa", lido: "Na esquina tem uma placa vermelha escrito PARE.", texto: <p className="g4-conta">PARE</p>, p: "O que a placa manda o carro fazer?", op: ["parar", "correr", "buzinar"], certa: "parar", explica: "PARE: o carro precisa parar." },
      { id: "convite", e: "🎈", titulo: "O convite", lido: "O convite diz: FESTA DA LARA. DOMINGO.", texto: <p className="g4-conta">FESTA DA LARA · DOMINGO</p>, p: "Em que dia é a festa?", op: ["domingo", "segunda", "sábado"], certa: "domingo", explica: "Está escrito DOMINGO." },
      { id: "caixa", e: "🥛", titulo: "A embalagem", lido: "Na caixinha está escrito LEITE.", texto: <p className="g4-conta">LEITE</p>, p: "O que tem na caixa?", op: ["leite", "suco", "água"], certa: "leite", explica: "LEITE começa com L, de leite!" },
    ] },
  desafio: { chefe: "o Bagunça-Versos", emoji: "🌀", sub: "Ele embaralhou as parlendas! Mostre que você consegue ler e pôr tudo em ordem.", questoes: [
    { cena: "🍚", texto: "Complete: UM, DOIS, FEIJÃO COM…", op: ["ARROZ", "PÃO", "BOLO"], certa: 0, hab: "ordem", passos: ["Fale a parlenda de cor.", "Um, dois, feijão com…", "ARROZ!"] },
    { cena: "🦶", texto: "Qual palavra rima com PÉ?", op: ["JACARÉ", "GATO", "SOL"], certa: 0, hab: "rima", passos: ["Escute o fim de PÉ: é.", "Procure outra que termina com É.", "JACARÉ!"] },
    { cena: "🧃", texto: "Qual palavra é SUCO?", op: ["SAPO", "SUCO", "BOLO"], certa: 1, hab: "inicial", passos: ["SUCO começa com SU.", "SAPO começa com SA.", "SUCO!"] },
    { cena: "🐜", texto: "Qual palavra é mais comprida?", op: ["BOI", "FORMIGUINHA"], certa: 1, hab: "tamanho", passos: ["Conte as letras.", "BOI tem 3, FORMIGUINHA tem 11.", "FORMIGUINHA é mais comprida, mesmo o bicho sendo pequeno!"] },
    { cena: "🛑", texto: "Na placa está escrito PARE. Ela começa com…", op: ["P", "B", "D"], certa: 0, hab: "inicial", passos: ["Fale devagar: ppp-are.", "O som do começo é pê.", "Começa com P!"] },
  ] },
  resumo: {
    itens: [
      { t: "Ler o que sei de cor", f: "apontar e falar", ex: "Falamos a parlenda e o dedo vai mostrando cada palavra." },
      { t: "Pista da primeira letra", f: "o som do começo", ex: "SUCO começa com S; SAPO também, mas depois vem A." },
      { t: "Pista do tamanho", f: "palavras compridas e curtas", ex: "CIRANDINHA é mais comprida que CIRANDA." },
      { t: "As rimas", f: "o fim que soa igual", ex: "PÉ, CAFÉ e JACARÉ ajudam a conferir o que lemos." },
      { t: "A ordem", f: "cada palavra no seu lugar", ex: "Os versos têm uma ordem: UM, DOIS, FEIJÃO COM ARROZ." },
      { t: "Listas e placas", f: "textos curtinhos", ex: "Listas, placas, convites e embalagens são ótimos para as primeiras leituras." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "O tamanho da palavra não é o tamanho da coisa: BOI é curto e FORMIGUINHA é comprido." },
      { cor: "#f4a6c0", d: "Palavras que começam igual podem ser diferentes: SAPO e SOPA. Olhe a segunda letra." },
      { cor: "#a9d3f5", d: "Ler de cor apontando é leitura de verdade no começo: é assim que a criança descobre onde está escrito o que ela fala." },
    ],
    habs: { rima: "Rimas", inicial: "Primeira letra", tamanho: "Tamanho da palavra", ordem: "Ordem do verso", estacao: "Feira das palavras", mundo: "Leitura no mundo", lab: "Oficina" },
    links: [["/apostilas/ler-o-que-eu-sei", "📘 Apostila Ler o que Eu Sei, com o treino diário"], ["/trilhas/portugues/1-ano#tema-4", "🗺️ A fase 4 na trilha de Português da Alfabetização"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function LerViva() { return <VivaAlfa d={DADOS} />; }
