"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, Vitrine3D, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const Ceu3D = dynamic(() => import("@/components/viva/Ceu3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando a cena 3D…</div> });
const Quintal3D = dynamic(() => import("@/components/viva/Quintal3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando o quintal 3D…</div> });

const ORIENTA: ItemVitrine[] = [{ e: "🧭", rot: "bússola" }, { e: "☀️", rot: "Sol nascente" }, { e: "🪵", rot: "gnômon (vareta)" }, { e: "✝️", rot: "Cruzeiro do Sul" }, { e: "🗺️", rot: "mapa com rosa dos ventos" }];
const NAO_ORIENTA: ItemVitrine[] = [{ e: "🎈", rot: "balão" }, { e: "🍎", rot: "maçã" }, { e: "🧸", rot: "ursinho" }, { e: "☁️", rot: "nuvem" }];
const ROTACAO: ItemVitrine[] = [{ e: "🌍", rot: "Terra girando" }, { e: "🌗", rot: "dia e noite" }, { e: "⏰", rot: "24 horas" }];
const TRANSLACAO: ItemVitrine[] = [{ e: "📅", rot: "1 ano" }, { e: "🎂", rot: "aniversário" }, { e: "🍂", rot: "estações do ano" }];
const LUA: ItemVitrine[] = [{ e: "🌑", rot: "Lua nova" }, { e: "🌓", rot: "quarto crescente" }, { e: "🌕", rot: "Lua cheia" }, { e: "🌗", rot: "quarto minguante" }];

const MISSOES: MissaoAlfa[] = [
  { id: "rn-sol", hist: "No quintal, Maya fica de manhã cedo com o braço direito apontado para onde o Sol nasce.", dica: "O Sol nasce do lado leste e se põe do lado oeste.",
    itens: [], marca: [],
    passos: [{ p: "O Sol nasce do lado…", op: ["leste", "oeste", "sul"], certa: "leste", diz: "O Sol nasce do lado leste (nascente)." },
      { p: "Então o braço esquerdo dela aponta para o…", op: ["oeste", "norte", "leste"], certa: "oeste", diz: "O braço esquerdo aponta para o oeste (poente)." },
      { p: "E a frente dela aponta para o…", op: ["norte", "sul", "leste"], certa: "norte", diz: "Com a direita no leste, a frente fica para o norte e as costas para o sul." }], fim: "Braço direito no nascente: frente norte, costas sul, esquerda oeste." },
  { id: "rn-sombra", hist: "Um cabo de vassoura em pé no quintal funciona como gnômon. Vamos observar a sombra ao longo do dia.", dica: "A sombra fica sempre do lado oposto ao Sol.",
    itens: [], marca: [],
    passos: [{ p: "De manhã, com o Sol no leste, a sombra aponta para o…", op: ["oeste", "leste"], certa: "oeste", diz: "De manhã a sombra aponta para o oeste." },
      { p: "Perto do meio-dia, a sombra fica…", op: ["a mais curta do dia", "a mais comprida do dia"], certa: "a mais curta do dia", diz: "O Sol está alto: a sombra é a mais curta." },
      { p: "À tarde, com o Sol no oeste, a sombra aponta para o…", op: ["leste", "oeste"], certa: "leste", diz: "À tarde a sombra vira para o leste." }], fim: "A sombra gira e muda de tamanho porque o Sol muda de posição no céu." },
  { id: "rn-gnomon", hist: "A sombra mais curta do dia, ao meio-dia, aponta sempre para a mesma direção. Assim o gnômon ajuda a achar os pontos cardeais.", dica: "Ligando a ponta da sombra da manhã à da tarde, a linha fica leste-oeste.",
    itens: [{ e: "🪵", rot: "gnômon" }, { e: "📍", rot: "marca da manhã" }, { e: "📍", rot: "marca da tarde" }, { e: "🧭", rot: "bússola" }], marca: [[0], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "O gnômon é…", op: ["uma vareta em pé que faz sombra", "um tipo de bússola elétrica", "um relógio de parede"], certa: "uma vareta em pé que faz sombra", diz: "O gnômon é uma vareta vertical." },
      { p: "A linha entre a marca da manhã e a da tarde aponta…", op: ["leste-oeste", "só para cima"], certa: "leste-oeste", diz: "Essa linha mostra a direção leste-oeste." },
      { p: "Para conferir, a agulha da bússola aponta para o…", op: ["norte", "leste", "sul"], certa: "norte", diz: "A agulha imantada aponta para o norte magnético." }], fim: "Com o gnômon e a bússola, achamos os pontos cardeais." },
  { id: "rn-terra", hist: "A Terra gira em torno de si mesma e também dá voltas ao redor do Sol.", dica: "Rotação: o pião girando. Translação: a volta completa ao redor do Sol.",
    itens: [], marca: [],
    passos: [{ p: "A rotação da Terra (girar em torno de si) causa…", op: ["o dia e a noite", "o ano", "as fases da Lua"], certa: "o dia e a noite", diz: "Rotação: uma volta em cerca de 24 horas, o dia e a noite." },
      { p: "A translação (volta ao redor do Sol) dura cerca de…", op: ["1 ano", "1 dia", "1 semana"], certa: "1 ano", diz: "Translação: cerca de 365 dias." },
      { p: "A Lua muda de forma ao longo de cerca de…", op: ["um mês", "um dia", "um ano"], certa: "um mês", diz: "As fases da Lua se repetem a cada cerca de 29 dias e meio: daí veio o mês." }], fim: "Dia, ano e mês: os calendários nasceram de olhar o céu." },
];

function cena(mi: number, pi: number, chave: string) {
  if (mi === 0) return <Quintal3D key={chave} hora={6.5} alvo={6.5} altura={380} />;
  if (mi === 1) { const h = [8, 12, 16, 16][Math.min(pi, 3)]; return <Quintal3D key={chave} hora={h} alvo={h} altura={380} />; }
  if (mi === 3) return <Ceu3D key={chave} hora={[12, 20, 21, 21][Math.min(pi, 3)]} fase={[0.25, 0.3, 0.5, 0.5][Math.min(pi, 3)]} altura={380} />;
  const m = MISSOES[mi];
  return <Vitrine3D key={chave} itens={m.itens} marcados={pi > 0 ? m.marca[Math.min(pi, m.marca.length) - 1] : []} chave={m.id} chao="grama" altura={380} />;
}

const RODADAS = [
  () => montarRodada("Toque no que ajuda a se orientar.", ORIENTA, NAO_ORIENTA, 3, 3, "Bússola, Sol, gnômon, Cruzeiro do Sul e mapa ajudam a achar as direções."),
  () => montarRodada("Toque no que tem a ver com a ROTAÇÃO da Terra.", ROTACAO, TRANSLACAO, 2, 3, "A rotação dura cerca de 24 horas e causa o dia e a noite."),
  () => montarRodada("Toque no que tem a ver com a TRANSLAÇÃO da Terra.", TRANSLACAO, ROTACAO, 2, 3, "A translação dura cerca de 1 ano."),
  () => montarRodada("Toque nas fases da Lua.", LUA, NAO_ORIENTA, 3, 3, "Nova, crescente, cheia e minguante."),
];

export const DADOS: DadosAlfa = {
  slug: "rumo-ao-norte", titulo: "Rumo ao Norte", kick: "Ciências · 4º ano · Fase 4", materia: "cie", serie: "4º ano",
  formula: "☀️ nasce no leste · sombra · gnômon · 🧭", mao: "pontos cardeais, o Sol e as sombras, gnômon, bússola, rotação, translação e Lua", chao: "grama",
  desc: { 2: "o quintal e a sombra em 3D", 3: "4 jogos relâmpago", 4: "achar o caminho", 5: "trilha, mapa, praia e calendário", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Achar o caminho", curto: "Caminho", icone: "🧭" },
  capa: [],
  capaCena: (setLeg) => <Ceu3D hora={6} fase={0.3} auto altura={420} onTempo={(h) => setLeg(h >= 6 && h < 18 ? "O Sol nasce do lado leste e se põe do lado oeste." : "À noite, a Lua e o Cruzeiro do Sul também ajudam a se orientar.")} />,
  oficina: { titulo: "Oficina: o quintal do explorador", sub: "Acompanhe o Sol, a sombra do gnômon e o movimento da Terra. A cena 3D muda a cada resposta.", missoes: MISSOES, aoVivo: "Quintal em 3D · ao vivo", cena },
  jogos: [
    { id: "cardeais", titulo: "Pontos cardeais", sub: "Norte, sul, leste e oeste.", icone: "🧭", hab: "cardeais", banco: [
      ["🧭", "Os quatro pontos cardeais são…", "norte, sul, leste e oeste", ["direita, esquerda, frente e trás", "cima, baixo, perto e longe"], "N, S, L e O."],
      ["↗️", "Entre o norte e o leste fica o…", "nordeste", ["sudoeste", "noroeste"], "Nordeste (NE) é um ponto colateral."],
      ["↙️", "Entre o sul e o oeste fica o…", "sudoeste", ["nordeste", "sudeste"], "Sudoeste (SO)."],
      ["🗺️", "Num mapa, a rosa dos ventos mostra…", "as direções", ["a temperatura", "as cidades grandes"], "A rosa dos ventos indica os pontos cardeais."],
    ] },
    { id: "sol", titulo: "O Sol e a sombra", sub: "Nascente e poente.", icone: "☀️", hab: "sol", banco: [
      ["🌅", "O Sol nasce do lado…", "leste", ["oeste", "sul"], "Nascente: leste."],
      ["🌇", "O Sol se põe do lado…", "oeste", ["leste", "norte"], "Poente: oeste."],
      ["🕛", "A sombra é mais curta…", "perto do meio-dia", ["de manhã cedo", "no fim da tarde"], "Com o Sol alto, a sombra encurta."],
      ["🌄", "De manhã, a sombra aponta para o…", "oeste", ["leste"], "A sombra fica do lado oposto ao Sol."],
    ] },
    { id: "instrum", titulo: "Gnômon e bússola", sub: "Instrumentos do explorador.", icone: "🪵", hab: "instrum", banco: [
      ["🪵", "O gnômon é…", "uma vareta em pé que faz sombra", ["uma pedra", "um tipo de mapa"], "Ele usa a sombra do Sol."],
      ["🧭", "A agulha da bússola aponta para o…", "norte", ["leste", "sul"], "A agulha imantada aponta para o norte magnético."],
      ["🧲", "A agulha da bússola é…", "imantada", ["de madeira", "de vidro"], "Ela funciona porque é um ímã."],
      ["🕰️", "O relógio de sol usa…", "a sombra de um gnômon", ["pilhas", "água"], "A sombra marca as horas."],
    ] },
    { id: "movim", titulo: "Terra e Lua", sub: "Rotação, translação e fases.", icone: "🌍", hab: "movim", banco: [
      ["🌍", "O dia e a noite acontecem por causa da…", "rotação da Terra", ["translação", "Lua"], "A Terra gira em torno de si."],
      ["📅", "Uma volta da Terra ao redor do Sol dura cerca de…", "1 ano", ["1 dia", "1 mês"], "Translação: cerca de 365 dias."],
      ["🌕", "A Lua redonda e toda iluminada é a…", "Lua cheia", ["Lua nova", "minguante"], "Lua cheia."],
      ["🌙", "As fases da Lua se repetem a cada cerca de…", "um mês", ["um ano", "uma semana"], "Cerca de 29 dias e meio."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: achar o caminho", sub: "Ouça o pedido e toque nos itens certos na cena 3D.", icone: "🧭", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Acampamento em 3D · toque nos itens", chao: "grama" },
  mundo: { titulo: "No mundo: trilha, mapa, praia e calendário", sub: "Saber se orientar serve para a vida toda. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Com um adulto, faça um relógio de sol: num prato de papel, espete um palito no centro e deixe ao sol. A cada hora, marque onde está a sombra e escreva a hora.",
    situs: [
      { id: "trilha", e: "🥾", titulo: "Na trilha", lido: "Perdidos na trilha de manhã cedo, Sofia e Pedro sabem que a cidade fica a oeste.", texto: <p>Cidade: a oeste. Hora: manhã.</p>, p: "Para que lado andar?", op: ["de costas para o Sol nascente", "na direção do Sol nascente", "para qualquer lado"], certa: "de costas para o Sol nascente", explica: "De manhã o Sol está no leste; de costas para ele, vamos para o oeste." },
      { id: "mapa", e: "🗺️", titulo: "O mapa", lido: "No mapa, a escola fica acima da casa, e a rosa dos ventos mostra o N para cima.", texto: <p>Escola acima da casa. N para cima.</p>, p: "A escola fica a que direção da casa?", op: ["norte", "sul", "oeste"], certa: "norte", explica: "Com o N para cima, acima é o norte." },
      { id: "praia", e: "🏖️", titulo: "Na praia", lido: "Em Aracaju, quem olha o mar ao amanhecer vê o Sol saindo da água.", texto: <p>Sol saindo do mar ao amanhecer</p>, p: "Para que lado fica o mar?", op: ["leste", "oeste", "sul"], certa: "leste", explica: "O Sol nasce do lado leste: o mar fica a leste." },
      { id: "calend", e: "📅", titulo: "O calendário", lido: "O aniversário de Lara volta depois que a Terra dá uma volta completa ao redor do Sol.", texto: <p>Uma volta ao redor do Sol</p>, p: "Quanto tempo passou?", op: ["cerca de 1 ano", "1 dia", "1 mês"], certa: "cerca de 1 ano", explica: "A translação dura cerca de 365 dias: um ano." },
    ] },
  desafio: { chefe: "o Desorientador", emoji: "🌪️", sub: "Ele embaralhou todas as direções! Use o Sol, a sombra e a bússola para colocar ordem.", questoes: [
    { cena: "🌅", texto: "O Sol nasce do lado…", op: ["leste", "oeste", "norte"], certa: 0, hab: "sol", passos: ["Nascente é onde o Sol aparece.", "Nascente = leste.", "Leste!"] },
    { cena: "🙋", texto: "Braço direito para o leste. Para onde fica a frente?", op: ["norte", "sul", "oeste"], certa: 0, hab: "cardeais", passos: ["Direita: leste.", "Esquerda: oeste.", "Frente: norte!"] },
    { cena: "🕛", texto: "Quando a sombra do gnômon é mais curta?", op: ["perto do meio-dia", "ao amanhecer", "ao entardecer"], certa: 0, hab: "instrum", passos: ["A sombra depende da altura do Sol.", "O Sol fica mais alto perto do meio-dia.", "Sombra mais curta!"] },
    { cena: "🧭", texto: "A agulha da bússola aponta para o…", op: ["norte", "leste", "oeste"], certa: 0, hab: "instrum", passos: ["A agulha é um ímã.", "Ela se alinha com o ímã da Terra.", "Aponta para o norte!"] },
    { cena: "🌍", texto: "O que causa o dia e a noite?", op: ["a rotação da Terra", "a translação da Terra", "as fases da Lua"], certa: 0, hab: "movim", passos: ["A Terra gira em torno de si.", "Um lado fica para o Sol, outro de costas.", "Rotação!"] },
  ] },
  resumo: {
    itens: [
      { t: "Pontos cardeais", f: "N, S, L, O", ex: "Colaterais: NE, SE, SO, NO." },
      { t: "O Sol", f: "nasce no leste, se põe no oeste", ex: "Braço direito no nascente: frente norte." },
      { t: "A sombra", f: "gira e muda de tamanho", ex: "Mais curta perto do meio-dia, oposta ao Sol." },
      { t: "Gnômon e bússola", f: "acham as direções", ex: "A agulha imantada aponta para o norte." },
      { t: "Rotação", f: "cerca de 24 horas", ex: "Causa o dia e a noite." },
      { t: "Translação e Lua", f: "ano e mês", ex: "Um ano: volta ao Sol. Um mês: ciclo das fases da Lua." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "O Sol nasce do lado leste, mas não exatamente no mesmo ponto o ano todo." },
      { cor: "#f4a6c0", d: "Quem se move é a Terra: o Sol parece andar no céu porque a Terra gira." },
      { cor: "#a9d3f5", d: "Ímãs e metais perto da bússola atrapalham a agulha." },
    ],
    habs: { cardeais: "Pontos cardeais", sol: "O Sol e a sombra", instrum: "Gnômon e bússola", movim: "Terra e Lua", estacao: "Achar o caminho", mundo: "Orientação no mundo", lab: "Oficina" },
    links: [["/apostilas/rumo-ao-norte", "📘 Apostila Rumo ao Norte, com o treino diário"], ["/trilhas/ciencias/4-ano#tema-4", "🗺️ A fase 4 na trilha de Ciências do 4º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function NorteViva() { return <VivaAlfa d={DADOS} />; }
