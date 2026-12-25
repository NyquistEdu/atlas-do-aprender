"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoPecas, { type RodadaPecas } from "@/components/viva/EstacaoPecas";
import type { CasoTrem } from "@/components/viva/Trem3D";

const Trem3D = dynamic(() => import("@/components/viva/Trem3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando o trem 3D…</div> });
const PAL: { p: string; e: string; s: string[]; k: number }[] = [
  { p: "PRATO", e: "🍽️", s: ["PRA", "TO"], k: 0 }, { p: "BICICLETA", e: "🚲", s: ["BI", "CI", "CLE", "TA"], k: 2 }, { p: "GALINHA", e: "🐔", s: ["GA", "LI", "NHA"], k: 2 }, { p: "TAMBOR", e: "🥁", s: ["TAM", "BOR"], k: 0 }, { p: "CARRO", e: "🚗", s: ["CAR", "RO"], k: 0 },
];
const base = (i: number, hist: string, dica: string, passos: MissaoAlfa["passos"], fim: string): MissaoAlfa => ({ id: `bb-${PAL[i].p.toLowerCase()}`, itens: [], marca: [], hist, dica, passos, fim });
const MISSOES: MissaoAlfa[] = [
  base(0, "Fale PRATO batendo palmas. Cada palma é uma sílaba, e cada sílaba vai em um vagão.", "Fale devagar: PRA… TO.", [
    { p: "Quantas palmas tem PRATO?", op: ["2", "1", "3"], certa: "2", diz: "PRA-TO: 2 sílabas." },
    { p: "Qual sílaba tem duas consoantes juntas?", op: ["PRA", "TO"], certa: "PRA", diz: "PRA: P e R ficam juntos antes do A." },
    { p: "Se o R sumir de PRATO, que palavra fica?", op: ["PATO", "PARTO", "RATO"], certa: "PATO", diz: "PATO! Uma letra muda tudo." }], "PRA: duas consoantes antes da vogal."),
  base(1, "BICICLETA é comprida! Bata palmas e ouça o L escondido.", "Fale bem devagar: BI… CI… CLE… TA.", [
    { p: "Quantas sílabas tem BICICLETA?", op: ["4", "3", "5"], certa: "4", diz: "BI-CI-CLE-TA: 4 sílabas." },
    { p: "Qual sílaba tem encontro com L?", op: ["CLE", "CI", "TA"], certa: "CLE", diz: "CLE: C e L juntos." },
    { p: "Que outra palavra tem encontro com L?", op: ["FLOR", "FRUTA", "FOCA"], certa: "FLOR", diz: "FLOR: F e L juntos. FRUTA tem R." }], "Nos encontros com L, a língua encosta atrás dos dentes."),
  base(2, "Na palavra GALINHA, duas letras fazem um som só.", "Fale o finalzinho: NHA.", [
    { p: "Quantas sílabas tem GALINHA?", op: ["3", "2", "4"], certa: "3", diz: "GA-LI-NHA: 3 sílabas." },
    { p: "Em qual sílaba duas letras fazem um som só?", op: ["NHA", "GA", "LI"], certa: "NHA", diz: "N e H juntos: um som só, NH." },
    { p: "Qual palavra também tem NH?", op: ["NINHO", "FOLHA", "CHUVA"], certa: "NINHO", diz: "NINHO tem NH. FOLHA tem LH e CHUVA tem CH." }], "NH, LH e CH: duas letras, um som."),
  base(3, "Em TAMBOR, as sílabas terminam em consoante. Escute o fim de cada uma.", "Olhe a letra que vem depois do M.", [
    { p: "Quantas sílabas tem TAMBOR?", op: ["2", "3", "1"], certa: "2", diz: "TAM-BOR: 2 sílabas." },
    { p: "Com que letra termina a sílaba TAM?", op: ["M", "A", "B"], certa: "M", diz: "TAM termina em M." },
    { p: "Por que é M, e não N?", op: ["porque vem antes do B", "porque é a primeira sílaba", "tanto faz"], certa: "porque vem antes do B", diz: "Antes de P e B, sempre M." }], "Antes de P e B, use M: tambor, campo, bomba."),
  base(4, "O som forte no meio de CARRO pede uma letra repetida.", "Compare: CARRO e CARO.", [
    { p: "Quantas sílabas tem CARRO?", op: ["2", "3", "1"], certa: "2", diz: "Falando, são 2 palmas: CAR-RO." },
    { p: "O som forte entre vogais se escreve com…", op: ["RR", "R", "H"], certa: "RR", diz: "Entre vogais, som forte é RR." },
    { p: "Se tirar um R, a palavra vira…", op: ["CARO", "CORO", "CARA"], certa: "CARO", diz: "CARO: que custa muito dinheiro." }], "CARRO e CARO: um R a mais muda o som e o sentido."),
];
const cena = (mi: number, pi: number, chave: string) => { const w = PAL[mi]; return <Trem3D silabas={pi >= 1 ? w.s.map((x, i) => (pi >= 2 && i === w.k ? `★${x}` : x)) : []} placa={`${w.e} ${w.p}`} chave={`${chave}-${mi}`} partiu={pi >= 3} altura={380} />; };

const R = (pedido: string, p: string, extras: string[]): RodadaPecas => ({ pedido, certas: p.split("-"), extras, explica: `${p}: ${p.replace(/-/g, "")}!`, dica: "Fale a palavra devagar, batendo palmas." });
const RODADAS = [
  R("🐉 Solta fogo nas histórias. Monte o nome dele!", "DRA-GÃO", ["DA", "GRÃ"]), R("🌧️ Cai do céu e molha a rua. Monte!", "CHU-VA", ["XU", "FA"]), R("🍃 Nasce no galho da árvore e é verde. Monte!", "FO-LHA", ["LIA", "FLO"]),
  R("🚪 A gente abre para entrar em casa. Monte!", "POR-TA", ["PO", "TRA"]), R("🦋 Tem asas coloridas e já foi lagarta. Monte!", "BOR-BO-LE-TA", ["BRO", "LHE"]), R("🎶 Instrumento de sopro, comprido e fininho. Monte!", "FLAU-TA", ["FAU", "FRAU"]),
  R("🦓 Tem listras pretas e brancas. Monte!", "ZE-BRA", ["BA", "BAR"]), R("🐇 Tem orelhas compridas e pula. Monte!", "CO-E-LHO", ["LIO", "NHO"]),
];
const Estacao = () => <EstacaoPecas titulo="Jogo de contexto: a fábrica de palavras" sub="Leia a pista, descubra a palavra e engate os vagões na ordem. Cuidado: há sílabas sobrando!" icone="🏭" aoVivo="Trem em 3D · monte a palavra" rodadas={RODADAS} colunas={2} junta="-" cena={(s) => <Trem3D silabas={s} chave="fabrica" altura={380} />} />;

const DADOS: DadosAlfa = {
  slug: "alem-do-ba-be-bi", titulo: "Além do Ba-Be-Bi", kick: "Português · 2º ano · Fase 1", materia: "por", serie: "2º ano",
  formula: "PRA-TO · GA-LI-NHA · POR-TA", mao: "sílabas complexas: encontros com R e L, NH, LH, CH e as primeiras regras",
  desc: { 2: "o trem das sílabas", 3: "4 jogos relâmpago", 4: "a fábrica de palavras", 5: "placa, lista, recado e etiqueta", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Fábrica de palavras", curto: "Fábrica", icone: "🏭" }, capa: [],
  capaCena: (leg) => <Trem3D silabas={[]} chave="capa" altura={420} onCaso={(c) => leg(c.legenda || "")} casos={[
    { silabas: ["★PRA", "TO"], placa: "🍽️", legenda: "PRA: duas consoantes juntas.", partiu: true }, { silabas: ["GA", "LI", "★NHA"], placa: "🐔", legenda: "NHA: duas letras, um som.", partiu: true }, { silabas: ["★POR", "TA"], placa: "🚪", legenda: "POR: termina em consoante.", partiu: true }, { silabas: ["BI", "CI", "★CLE", "TA"], placa: "🚲", legenda: "CLE: encontro com L.", partiu: true }] as CasoTrem[]} />,
  oficina: { titulo: "Oficina: o trem das sílabas", sub: "Uma palma, um vagão. A sílaba especial ganha uma estrela.", missoes: MISSOES, aoVivo: "Trem em 3D · uma sílaba, um vagão", cena },
  jogos: [
    { id: "encontro", titulo: "Que encontro é?", sub: "Com R ou com L.", icone: "🤝", hab: "encontro", banco: [
      ["🍓", "___UTA. O que falta?", "FR", ["FL", "F"], "FRUTA: F e R."], ["🚂", "___EM. O que falta?", "TR", ["T", "PR"], "TREM: T e R."], ["🌎", "___OBO. O que falta?", "GL", ["GR", "G"], "GLOBO: G e L."], ["🌱", "___ANTA. O que falta?", "PL", ["PR", "P"], "PLANTA: P e L."], ["🐯", "TI___E. O que falta?", "GR", ["GL", "G"], "TIGRE: G e R."], ["👚", "___USA. O que falta?", "BL", ["BR", "B"], "BLUSA: B e L."]] },
    { id: "digrafo", titulo: "NH, LH ou CH?", sub: "Duas letras, um som.", icone: "👯", hab: "digrafo", banco: [
      ["🪺", "NI___O. O que falta?", "NH", ["LH", "CH"], "NINHO, com NH."], ["🔑", "___AVE. O que falta?", "CH", ["LH", "NH"], "CHAVE, com CH."], ["🐝", "ABE___A. O que falta?", "LH", ["NH", "CH"], "ABELHA, com LH."], ["👒", "___APÉU. O que falta?", "CH", ["NH", "LH"], "CHAPÉU, com CH."], ["🌽", "MI___O. O que falta?", "LH", ["CH", "NH"], "MILHO, com LH."], ["🕷️", "ARA___A. O que falta?", "NH", ["LH", "CH"], "ARANHA, com NH."]] },
    { id: "fim", titulo: "A letra do fim da sílaba", sub: "M, N, R, L ou S.", icone: "🚪", hab: "fim", banco: [
      ["💣", "BO___BA. M ou N?", "M", ["N"], "Antes de B, use M: BOMBA."], ["🦷", "DE___TE. M ou N?", "N", ["M"], "Antes de T, use N: DENTE."], ["👖", "CA___ÇA. O que falta?", "L", ["R", "S"], "CALÇA: a sílaba CAL termina em L."], ["🐌", "LE___MA. O que falta?", "S", ["R", "L"], "LESMA: a sílaba LES termina em S."], ["🌳", "Á___VORE. O que falta?", "R", ["L", "S"], "ÁRVORE: a sílaba ÁR termina em R."], ["🏕️", "ACA___PAR. M ou N?", "M", ["N"], "Antes de P, use M: ACAMPAR."]] },
    { id: "regra", titulo: "Qual é o certo?", sub: "RR, SS, QU e GU.", icone: "✏️", hab: "regra", banco: [
      ["🐦", "Como se escreve?", "PÁSSARO", ["PÁSARO", "PÁÇARO"], "Som de S entre vogais: SS."], ["🧀", "Como se escreve?", "QUEIJO", ["CEIJO", "KEIJO"], "Som de K antes de E: QU."], ["🎸", "Como se escreve?", "GUITARRA", ["GITARRA", "GUITARA"], "GUI para o som de G, e RR para o som forte."], ["🐭", "Como se escreve?", "RATO", ["RRATO", "HATO"], "No começo da palavra, um R só já é forte."], ["🌹", "Como se escreve?", "ROSA", ["ROSSA", "RROSA"], "Um S entre vogais tem som de Z: ROSA."], ["⛰️", "Como se escreve?", "SERRA", ["SERA", "SSERRA"], "Som forte entre vogais: RR."]] },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: placa, lista, recado e etiqueta", sub: "Uma letrinha fora do lugar confunde. Acertar de primeira vale 3 estrelas.", selo: "escrita de verdade", mao: "Façam uma caça às sílabas: em 5 minutos, encontrem em casa 6 coisas com encontro ou com NH, LH e CH (prato, blusa, toalha…). Escreva cada uma e circule a sílaba especial.",
    situs: [
      { id: "placa", e: "🪧", titulo: "A placa da feira", lido: "Na banca de frutas está escrito FUTAS.", texto: <p className="g4-conta">FUTAS</p>, p: "Que letra faltou?", op: ["R", "L", "H"], certa: "R", explica: "FRUTAS: F e R juntos." },
      { id: "lista", e: "📝", titulo: "A lista", lido: "Nina escreveu na lista: canpainha nova.", texto: <p className="g4-conta">canpainha</p>, p: "O que precisa mudar?", op: ["o primeiro N vira M", "o P vira B", "nada"], certa: "o primeiro N vira M", explica: "Antes de P, use M: campainha." },
      { id: "recado", e: "📌", titulo: "O recado", lido: "O recado diz: A galina fugiu!", texto: <p className="g4-conta">A galina fugiu!</p>, p: "Como se escreve o nome do bicho?", op: ["galinha", "galilha", "galina"], certa: "galinha", explica: "GALINHA, com NH." },
      { id: "etiqueta", e: "🏷️", titulo: "A etiqueta", lido: "Na loja, a etiqueta do brinquedo diz: caro de corrida.", texto: <p className="g4-conta">caro de corrida</p>, p: "O que a loja queria escrever?", op: ["carro de corrida", "cara de corrida", "caro mesmo"], certa: "carro de corrida", explica: "Som forte entre vogais: CARRO, com RR." }] },
  desafio: { chefe: "o Comedor de Letras", emoji: "👾", sub: "Ele engole uma letra de cada palavra! Descubra o que falta.", questoes: [
    { cena: "🐉", texto: "Ele deixou DAGÃO. Que letra comeu?", op: ["L", "R", "N"], certa: 1, hab: "encontro", passos: ["Fale devagar: DRA-GÃO.", "Escute o R tremendo.", "Faltou o R!"] },
    { cena: "🐰", texto: "Qual está certa?", op: ["COELIO", "COENHO", "COELHO"], certa: 2, hab: "digrafo", passos: ["Fale o fim: LHO.", "Duas letras, um som: LH.", "COELHO!"] },
    { cena: "🥁", texto: "Em TA__BOR, use…", op: ["M", "N"], certa: 0, hab: "fim", passos: ["Olhe a letra que vem depois.", "É um B.", "Antes de P e B, M!"] },
    { cena: "🧀", texto: "Qual está certa?", op: ["CEIJO", "QUEIJO", "QEIJO"], certa: 1, hab: "regra", passos: ["O som é de K antes do E.", "O Q anda com o U.", "QUEIJO!"] },
    { cena: "👏", texto: "Quantas sílabas tem CHOCOLATE?", op: ["3", "5", "4"], certa: 2, hab: "encontro", passos: ["CHO, CO, LA, TE.", "Uma palma para cada.", "4!"] }] },
  resumo: { itens: [
    { t: "Sílaba", f: "uma palma, uma sílaba", ex: "Toda sílaba tem vogal." }, { t: "Encontros", f: "PRA, FLO, TRE", ex: "Prato, flor, trem." }, { t: "NH, LH, CH", f: "duas letras, um som", ex: "Ninho, folha, chave." }, { t: "Consoante no fim", f: "POR, CAL, LES", ex: "Porta, calça, lesma." }, { t: "M antes de P e B", f: "campo, bomba", ex: "Antes das outras, N: dente." }, { t: "RR e SS", f: "som forte entre vogais", ex: "Carro e pássaro." }],
    pegadinhas: [{ cor: "#f7d65a", d: "RATO começa com um R só: no começo da palavra, ele já é forte." }, { cor: "#f4a6c0", d: "PATO e PRATO são quase iguais: fale devagar para ouvir o R." }, { cor: "#a9d3f5", d: "ROSA tem um S só, com som de Z." }],
    habs: { encontro: "Encontros com R e L", digrafo: "NH, LH e CH", fim: "Consoante no fim", regra: "Primeiras regras", estacao: "Fábrica de palavras", mundo: "Escrita no mundo", lab: "Oficina" },
    links: [["/apostilas/alem-do-ba-be-bi", "📘 Apostila grátis Além do Ba-Be-Bi"], ["/trilhas/portugues/2-ano#tema-1", "🗺️ A fase 1 na trilha de Português do 2º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function SilabasViva() { return <VivaAlfa d={DADOS} />; }
