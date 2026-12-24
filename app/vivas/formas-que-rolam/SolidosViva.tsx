"use client";
import { Mesa3D, VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { CenaMesa, Solido } from "@/components/viva/mesa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const S = (l: [Solido, string?][], destaque: number[] = [], extra: { rampa?: boolean; rotulo?: string } = {}): CenaMesa => ({ tipo: "solidos", lista: l.map(([s, rot]) => ({ s, rot })), destaque, ...extra });
const nada = { itens: [], marca: [] };
const TODOS: [Solido, string?][] = [["cubo"], ["bloco"], ["piramide"], ["esfera"], ["cilindro"], ["cone"]];
const RAMPA = S([["cubo", "cubo"], ["esfera", "esfera"], ["bloco", "bloco"], ["cilindro", "cilindro"], ["piramide", "pirâmide"], ["cone", "cone"]], [], { rampa: true });
const CENAS: CenaMesa[][] = [
  [S([["cubo"], ["bloco"]]), S([["cubo", "cubo"], ["bloco"]], [0]), S([["cubo", "cubo"], ["bloco", "bloco"]], [0, 1]), S([["cubo", "6 faces"], ["bloco", "6 faces"]])],
  [S([["piramide"]]), S([["piramide"]]), S([["piramide", "pirâmide"]], [0])],
  [S([["esfera"], ["cilindro"], ["cone"]]), S([["esfera", "esfera"], ["cilindro"], ["cone"]], [0]), S([["esfera", "esfera"], ["cilindro", "cilindro"], ["cone"]], [1]), S([["esfera", "esfera"], ["cilindro", "cilindro"], ["cone", "cone"]], [2])],
  [S(TODOS), RAMPA, RAMPA, RAMPA],
  [S([["cubo"], ["cilindro"], ["piramide"]]), S([["cubo", "quadrado"], ["cilindro"], ["piramide"]], [0]), S([["cubo", "quadrado"], ["cilindro", "círculo"], ["piramide"]], [1]), S([["cubo", "quadrado"], ["cilindro", "círculo"], ["piramide", "triângulo"]], [2])],
];
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "fr-caixas", hist: "Na mesa há duas figuras que parecem caixas. Gire a cena para ver todos os lados.", dica: "No cubo, todas as faces são quadrados iguais.",
    passos: [{ p: "A vermelha tem todas as faces quadradas e iguais. Ela é um…", op: ["cubo", "cone", "cilindro"], certa: "cubo", diz: "Cubo, como um dado." }, { p: "A azul parece uma caixa de sapato. É um…", op: ["bloco retangular", "cubo", "cone"], certa: "bloco retangular", diz: "Bloco retangular." }, { p: "Quantas faces tem cada uma?", op: ["6", "4", "8"], certa: "6", diz: "Em cima, embaixo e 4 em volta: 6 faces." }], fim: "Cubo e bloco retangular têm 6 faces." },
  { ...nada, id: "fr-piramide", hist: "Esta figura tem ponta. Gire para ver os lados.", dica: "Conte os triângulos em volta e a base embaixo.",
    passos: [{ p: "As faces em volta têm a forma de…", op: ["triângulo", "quadrado", "círculo"], certa: "triângulo", diz: "Quatro triângulos que se juntam numa ponta." }, { p: "Contando a base quadrada, quantas faces ela tem?", op: ["5", "4", "6"], certa: "5", diz: "4 triângulos + 1 base = 5 faces." }], fim: "É a pirâmide de base quadrada." },
  { ...nada, id: "fr-redondas", hist: "Agora três figuras com partes redondas.", dica: "Pense em objetos da casa: bola, lata e casquinha de sorvete.",
    passos: [{ p: "A verde lembra uma bola. Ela é a…", op: ["esfera", "pirâmide", "cone"], certa: "esfera", diz: "Esfera." }, { p: "A roxa lembra uma lata. Ela é o…", op: ["cilindro", "cone", "cubo"], certa: "cilindro", diz: "Cilindro." }, { p: "A laranja lembra uma casquinha de sorvete. Ela é o…", op: ["cone", "cilindro", "esfera"], certa: "cone", diz: "Cone." }], fim: "Esfera, cilindro e cone têm partes arredondadas." },
  { ...nada, id: "fr-rampa", hist: "Teste da rampa! Vamos soltar todas as figuras lá do alto.", dica: "Quem tem parte arredondada pode rolar.",
    passos: [{ p: "Quais você acha que vão rolar?", op: ["as que têm parte redonda", "as que têm só faces planas", "todas"], certa: "as que têm parte redonda", diz: "Olhe a rampa: esfera, cilindro e cone rolam!" }, { p: "O cubo rola na rampa?", op: ["não, as faces são planas", "sim, sempre"], certa: "não, as faces são planas", diz: "Faces planas não rolam. O cubo pode até escorregar." }, { p: "Para fazer uma torre firme, é melhor usar…", op: ["cubos e blocos", "esferas", "cones"], certa: "cubos e blocos", diz: "Faces planas empilham bem." }], fim: "Parte redonda rola; face plana apoia e empilha." },
  { ...nada, id: "fr-carimbo", hist: "Vamos molhar as faces na tinta e carimbar no papel.", dica: "O carimbo mostra a figura plana que está na face.",
    passos: [{ p: "O cubo carimba um…", op: ["quadrado", "cubo", "círculo"], certa: "quadrado", diz: "A face do cubo é um quadrado." }, { p: "A base do cilindro carimba um…", op: ["círculo", "retângulo", "triângulo"], certa: "círculo", diz: "Em cima e embaixo: círculos." }, { p: "O lado da pirâmide carimba um…", op: ["triângulo", "círculo", "quadrado"], certa: "triângulo", diz: "As faces do lado são triângulos." }], fim: "Nas figuras espaciais há figuras planas escondidas." },
];

const RolaEm: ItemVitrine[] = [{ e: "⚽", rot: "bola" }, { e: "🥫", rot: "lata" }, { e: "🧻", rot: "rolo de papel" }, { e: "🏀", rot: "bola de basquete" }, { e: "🔋", rot: "pilha" }];
const Planos: ItemVitrine[] = [{ e: "🎲", rot: "dado" }, { e: "📦", rot: "caixa" }, { e: "📚", rot: "livros" }, { e: "🧱", rot: "tijolo" }, { e: "🎁", rot: "presente" }];
const Esferas: ItemVitrine[] = [{ e: "⚽", rot: "bola" }, { e: "🌍", rot: "globo" }, { e: "🏀", rot: "bola de basquete" }, { e: "🎾", rot: "bola de tênis" }];
const Cilindros: ItemVitrine[] = [{ e: "🥫", rot: "lata" }, { e: "🧻", rot: "rolo de papel" }, { e: "🔋", rot: "pilha" }, { e: "🥁", rot: "tambor" }];
const RODADAS = [
  () => montarRodada("Toque no que pode rolar.", RolaEm, Planos, 3, 3, "Bola, lata, rolo e pilha têm parte arredondada."),
  () => montarRodada("Toque no que parece uma esfera.", Esferas, [...Cilindros, ...Planos], 3, 3, "Esfera é redonda para todos os lados."),
  () => montarRodada("Toque no que parece um cilindro.", Cilindros, [...Esferas, ...Planos], 3, 3, "O cilindro tem dois círculos iguais e um lado que rola."),
  () => montarRodada("Toque no que empilha bem, porque só tem faces planas.", Planos, RolaEm, 3, 3, "Dado, caixa, livro e tijolo só têm faces planas."),
];
const CAPA: CenaMesa[] = [{ ...S([["cubo", "cubo"], ["bloco", "bloco"], ["piramide", "pirâmide"]]), legenda: "Só faces planas: apoiam e empilham." }, { ...S([["esfera", "esfera"], ["cilindro", "cilindro"], ["cone", "cone"]]), legenda: "Partes arredondadas: podem rolar." }, { ...RAMPA, legenda: "Quem rola na rampa?" }];

const DADOS: DadosAlfa = {
  slug: "formas-que-rolam", titulo: "Formas que Rolam", kick: "Matemática · 2º ano · Fase 5", materia: "mat", serie: "2º ano",
  formula: "face plana apoia · parte redonda rola", mao: "cubo, bloco, pirâmide, esfera, cilindro e cone: faces, rampa e carimbos",
  desc: { 2: "sólidos e rampa em 3D", 3: "4 jogos relâmpago", 4: "a caça às formas", 5: "mercado, festa, obra e brinquedos", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Caça às formas", curto: "Caça", icone: "🔎" }, capa: [],
  capaCena: (leg) => <Mesa3D cena={CAPA[0]} altura={420} onCaso={(c) => leg(c.legenda || "")} casos={CAPA} />,
  oficina: { titulo: "Oficina: o laboratório das formas", sub: "Gire as figuras, solte na rampa e descubra o que há em cada face.", missoes: MISSOES, aoVivo: "Figuras espaciais em 3D",
    cena: (mi, pi) => <Mesa3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} altura={380} /> },
  jogos: [
    { id: "nome", titulo: "Que figura é?", sub: "Objetos e figuras.", icone: "🧊", hab: "nome", banco: [
      ["🎲", "O dado lembra um…", "cubo", ["cone", "cilindro"], "Seis faces quadradas: cubo."], ["⚽", "A bola lembra uma…", "esfera", ["pirâmide", "cubo"], "Esfera."], ["🥫", "A lata lembra um…", "cilindro", ["cone", "cubo"], "Cilindro."], ["🍦", "A casquinha do sorvete lembra um…", "cone", ["cilindro", "cubo"], "Cone."], ["📦", "A caixa de sapato lembra um…", "bloco retangular", ["cone", "esfera"], "Bloco retangular."], ["🧻", "O rolo de papel lembra um…", "cilindro", ["esfera", "cubo"], "Cilindro."]] },
    { id: "rola", titulo: "Rola ou não rola?", sub: "Teste da rampa.", icone: "🛝", hab: "rola", banco: [
      ["🟢", "A esfera…", "rola", ["não rola"], "É toda arredondada."], ["🟥", "O cubo…", "não rola", ["rola"], "Só tem faces planas."], ["🥫", "O cilindro deitado…", "rola", ["não rola"], "O lado dele é arredondado."], ["🥫", "O cilindro em pé, na mesa…", "fica parado", ["rola"], "Em pé, ele se apoia na face plana."], ["🔺", "A pirâmide…", "não rola", ["rola"], "Só tem faces planas."], ["🍦", "O cone deitado, na mesa, rola…", "em círculo, em volta da ponta", ["em linha reta", "para cima"], "A ponta quase não sai do lugar."]] },
    { id: "faces", titulo: "Conte as partes", sub: "Faces, pontas e arestas.", icone: "🔢", hab: "faces", banco: [
      ["🟥", "Quantas faces tem o cubo?", "6", ["4", "8"], "6 faces."], ["🟥", "Quantos vértices (pontas) tem o cubo?", "8", ["6", "4"], "4 em cima e 4 embaixo."], ["📦", "Quantas faces tem o bloco retangular?", "6", ["5", "4"], "6, como o cubo."], ["🔺", "Quantas faces tem a pirâmide de base quadrada?", "5", ["4", "6"], "4 triângulos e 1 quadrado."], ["🔺", "Quantos vértices tem a pirâmide de base quadrada?", "5", ["4", "8"], "4 na base e 1 em cima."], ["🟢", "Quantos vértices tem a esfera?", "0", ["1", "2"], "A esfera não tem pontas."]] },
    { id: "carimbo", titulo: "Que carimbo faz?", sub: "Planas dentro das espaciais.", icone: "🖍️", hab: "carimbo", banco: [
      ["🖍️", "A face do cubo carimba um…", "quadrado", ["triângulo", "círculo"], "Quadrado."], ["🖍️", "A base do cone carimba um…", "círculo", ["triângulo", "quadrado"], "A base do cone é um círculo."], ["🖍️", "A base do cilindro carimba um…", "círculo", ["quadrado", "retângulo"], "Círculo."], ["🖍️", "Quem carimba triângulo?", "a pirâmide", ["o cubo", "a esfera"], "Os lados da pirâmide são triângulos."], ["✂️", "Para montar um cubo de papel, preciso de quantos quadrados?", "6", ["4", "5"], "Um para cada face."], ["🟦", "O quadrado é uma figura…", "plana", ["espacial"], "O quadrado é plano; o cubo é espacial."]] },
  ],
  estacao: { titulo: "Jogo de contexto: caça às formas", sub: "Procure as figuras espaciais nos objetos de verdade.", icone: "🔎", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Objetos em 3D · toque nos certos" },
  mundo: { titulo: "No mundo: mercado, festa, obra e brinquedos", sub: "A forma ajuda no uso. Acertar de primeira vale 3 estrelas.", mao: "Junte embalagens limpas e uma tábua. Faça a rampa e teste uma por uma: rola, escorrega ou fica parada? Anote numa tabela.", selo: "matemática de verdade",
    situs: [
      { id: "mercado", e: "🛒", titulo: "No mercado", lido: "No mercado, as caixas de leite são guardadas umas em cima das outras.", texto: <p>caixas empilhadas</p>, p: "Por que dá para empilhar?", op: ["têm faces planas", "são redondas", "são leves"], certa: "têm faces planas", explica: "Face plana apoia em face plana." },
      { id: "festa", e: "🥳", titulo: "Na festa", lido: "O chapeuzinho da festa tem uma ponta em cima e a abertura redonda embaixo.", texto: <p>chapéu de festa</p>, p: "Ele lembra um…", op: ["cone", "cubo", "cilindro"], certa: "cone", explica: "Ponta em cima e círculo embaixo: cone." },
      { id: "obra", e: "🧱", titulo: "Na obra", lido: "O pedreiro usa tijolos para levantar a parede.", texto: <p>tijolos na parede</p>, p: "O tijolo lembra um…", op: ["bloco retangular", "cone", "esfera"], certa: "bloco retangular", explica: "Seis faces retangulares." },
      { id: "carrinho", e: "🚗", titulo: "O carrinho", lido: "Sofia vai montar um carrinho de sucata e precisa de rodas.", texto: <p>rodas do carrinho</p>, p: "O que serve melhor de roda?", op: ["tampinhas redondas", "dados", "caixinhas"], certa: "tampinhas redondas", explica: "A roda precisa rolar: use algo arredondado." },
    ] },
  desafio: { chefe: "o Rolador da Ladeira", emoji: "🛞", sub: "Ele solta tudo da ladeira! Diga o que rola e o que fica.", questoes: [
    { cena: "🎲", texto: "Seis faces quadradas e iguais. Quem é?", op: ["cubo", "pirâmide", "cilindro"], certa: 0, hab: "nome", passos: ["Todas as faces são quadradas.", "São 6.", "Cubo!"] },
    { cena: "🛝", texto: "Qual NÃO rola na rampa?", op: ["esfera", "bloco retangular", "cilindro"], certa: 1, hab: "rola", passos: ["Rola quem tem parte redonda.", "O bloco só tem faces planas.", "Bloco retangular!"] },
    { cena: "🔺", texto: "A pirâmide de base quadrada tem…", op: ["4 faces", "6 faces", "5 faces"], certa: 2, hab: "faces", passos: ["4 triângulos em volta.", "1 quadrado embaixo.", "5 faces!"] },
    { cena: "🖍️", texto: "Carimbei e saiu um círculo. Usei…", op: ["o cilindro", "o cubo", "a pirâmide"], certa: 0, hab: "carimbo", passos: ["Quem tem face redonda e plana?", "A base do cilindro.", "Cilindro!"] },
    { cena: "🏗️", texto: "Para uma torre alta e firme, escolho…", op: ["bolas", "cones", "cubos"], certa: 2, hab: "rola", passos: ["Precisa apoiar em cima e embaixo.", "Faces planas dos dois lados.", "Cubos!"] },
  ] },
  resumo: { itens: [
    { t: "Cubo", f: "6 faces quadradas", ex: "Dado." }, { t: "Bloco retangular", f: "6 faces", ex: "Caixa de sapato, tijolo." }, { t: "Pirâmide", f: "triângulos e uma base", ex: "Base quadrada: 5 faces." },
    { t: "Esfera", f: "toda arredondada", ex: "Bola. Rola para todo lado." }, { t: "Cilindro", f: "2 círculos e lado redondo", ex: "Lata. Rola deitada." }, { t: "Cone", f: "1 círculo e uma ponta", ex: "Casquinha de sorvete." }],
    pegadinhas: [{ cor: "#f7d65a", d: "Quadrado não é cubo: o quadrado é a face; o cubo é a figura inteira." }, { cor: "#f4a6c0", d: "O cilindro rola deitado, mas em pé fica parado." }, { cor: "#a9d3f5", d: "A esfera não tem faces planas nem pontas." }],
    habs: { nome: "Nomear figuras", rola: "Rola ou não rola", faces: "Faces e vértices", carimbo: "Figuras planas", estacao: "Caça às formas", mundo: "Formas no mundo", lab: "Oficina" },
    links: [["/apostilas/formas-que-rolam", "📘 Apostila Formas que Rolam, com o treino diário"], ["/trilhas/matematica/2-ano#tema-5", "🗺️ A fase 5 na trilha de Matemática do 2º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function SolidosViva() { return <VivaAlfa d={DADOS} />; }
