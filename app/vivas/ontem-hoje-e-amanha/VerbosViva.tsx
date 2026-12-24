"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { CasoTrem } from "@/components/viva/Trem3D";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const Trem3D = dynamic(() => import("@/components/viva/Trem3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando o trem 3D…</div> });

/* Oficina: a frase anda no trem; cada passo troca o verbo de tempo. */
const FRASES: { id: string; antes: string[]; verbo: string[]; depois: string[]; hist: string; perguntas: [string, string, string[], string][]; fim: string }[] = [
  { id: "brincar", antes: ["EU"], verbo: ["BRINCO", "BRINQUEI", "VOU BRINCAR"], depois: ["NO", "PARQUE"], hist: "A frase é: EU BRINCO NO PARQUE. Vamos mudar o tempo do verbo.",
    perguntas: [["Qual é o verbo da frase?", "BRINCO", ["EU", "PARQUE"], "BRINCO é a ação: o verbo."], ["Se foi ontem, fica…", "EU BRINQUEI", ["EU BRINCAREI ONTEM", "EU BRINCO ONTEM"], "Ontem → passado: BRINQUEI."], ["E se for amanhã?", "EU VOU BRINCAR", ["EU BRINQUEI", "EU BRINCAVA"], "Amanhã → futuro: VOU BRINCAR (ou BRINCAREI)."]], fim: "BRINCO (presente), BRINQUEI (passado), VOU BRINCAR (futuro)." },
  { id: "comer", antes: ["NÓS"], verbo: ["COMEMOS", "COMEREMOS"], depois: ["PIPOCA"], hist: "NÓS COMEMOS PIPOCA. O verbo COMER termina em -ER no infinitivo.",
    perguntas: [["Qual é o infinitivo de COMEMOS?", "COMER", ["COMIDA", "COMEU"], "O infinitivo é o nome do verbo: COMER."], ["COMER é de qual grupo?", "-ER", ["-AR", "-IR"], "COMER termina em -ER."], ["No futuro, NÓS…", "COMEREMOS", ["COMEMOS ONTEM", "COMIA"], "Futuro: COMEREMOS."]], fim: "O infinitivo (COMER) é como o verbo aparece no dicionário." },
  { id: "eles", antes: ["ELES"], verbo: ["CANTAM", "CANTARAM", "CANTARÃO"], depois: ["NA", "FESTA"], hist: "ELES CANTAM NA FESTA. Atenção ao -AM e ao -ÃO!",
    perguntas: [["Ontem, ELES…", "CANTARAM", ["CANTARÃO", "CANTA"], "Passado: CANTARAM, com -AM."], ["Amanhã, ELES…", "CANTARÃO", ["CANTARAM", "CANTOU"], "Futuro: CANTARÃO, com -ÃO."], ["Qual o truque?", "-ÃO é futuro, -AM é passado", ["-ÃO é passado", "tanto faz"], "Termina em -ÃO? É futuro. CANTARAM (passado), CANTARÃO (futuro)."]], fim: "-AM no passado (cantaram), -ÃO no futuro (cantarão)." },
  { id: "acordo", antes: ["A", "MENINA"], verbo: ["ACORDA", "ACORDAM"], depois: ["CEDO"], hist: "A MENINA ACORDA CEDO. E se forem várias meninas?",
    perguntas: [["Quem pratica a ação?", "A MENINA", ["CEDO", "ACORDA"], "Quem acorda é A MENINA."], ["AS MENINAS…", "ACORDAM", ["ACORDA", "ACORDO"], "Várias meninas: ACORDAM. O verbo combina com quem faz a ação."]], fim: "O verbo concorda com quem pratica a ação: a menina acorda, as meninas acordam." },
  { id: "chover", antes: [], verbo: ["CHOVEU"], depois: ["MUITO", "ONTEM"], hist: "CHOVEU MUITO ONTEM. Tem verbo que não é ação de gente.",
    perguntas: [["CHOVER é…", "fenômeno da natureza", ["ação de uma pessoa", "nome de lugar"], "Chover, ventar, trovejar: fenômenos da natureza."], ["CHOVEU está em que tempo?", "passado", ["presente", "futuro"], "ONTEM e CHOVEU: passado."]], fim: "Verbo pode ser ação, estado (ESTAR, SER) ou fenômeno da natureza (CHOVER)." },
];
const MISSOES: MissaoAlfa[] = FRASES.map((f) => ({
  id: `vb-${f.id}`, hist: f.hist, dica: "O verbo é a palavra que mostra a ação. Palavras como ONTEM e AMANHÃ ajudam a achar o tempo.", itens: [], marca: [],
  passos: f.perguntas.map(([p, certa, erradas, diz]) => ({ p, op: [certa, ...erradas].sort(), certa, diz })), fim: f.fim,
}));
const cena = (mi: number, pi: number, chave: string) => {
  const f = FRASES[mi];
  const v = f.verbo[Math.min(Math.max(pi - 1, 0), f.verbo.length - 1)];
  const sujeito = f.id === "acordo" && pi >= 2 ? ["AS", "MENINAS"] : f.antes;
  return <Trem3D silabas={[...sujeito, v, ...f.depois]} placa="🚂 a frase" chave={`${chave}-${mi}-${pi}`} partiu={pi >= f.perguntas.length} altura={380} />;
};

const VERBOS: ItemVitrine[] = [{ e: "🏃", rot: "CORRER" }, { e: "🍽️", rot: "COMER" }, { e: "🎤", rot: "CANTAR" }, { e: "😴", rot: "DORMIR" }, { e: "📖", rot: "LER" }, { e: "🏊", rot: "NADAR" }];
const NAO_VERBOS: ItemVitrine[] = [{ e: "⚽", rot: "BOLA" }, { e: "🏠", rot: "CASA" }, { e: "😊", rot: "FELIZ" }, { e: "🌳", rot: "ÁRVORE" }, { e: "🔴", rot: "VERMELHO" }];
const PASSADO: ItemVitrine[] = [{ e: "⚽", rot: "JOGUEI" }, { e: "🎂", rot: "COMEMOS" }, { e: "🏃", rot: "CORRERAM" }, { e: "📞", rot: "LIGOU" }];
const FUTURO: ItemVitrine[] = [{ e: "✈️", rot: "VIAJAREMOS" }, { e: "🎨", rot: "VOU PINTAR" }, { e: "🎤", rot: "CANTARÃO" }, { e: "🧁", rot: "FAREI" }];
const PRESENTE: ItemVitrine[] = [{ e: "📚", rot: "ESTUDO" }, { e: "🐕", rot: "LATE" }, { e: "🌧️", rot: "CHOVE" }];
const RODADAS = [
  () => montarRodada("Toque nos verbos.", VERBOS, NAO_VERBOS, 3, 3, "Correr, comer, cantar, dormir: são verbos, palavras de ação."),
  () => montarRodada("Toque nos verbos no passado.", PASSADO, [...FUTURO, ...PRESENTE], 3, 3, "Joguei, comemos, correram: ações que já aconteceram."),
  () => montarRodada("Toque nos verbos no futuro.", FUTURO, [...PASSADO, ...PRESENTE], 3, 3, "Viajaremos, vou pintar, cantarão: ações que ainda vão acontecer."),
];

export const DADOS: DadosAlfa = {
  slug: "ontem-hoje-e-amanha", titulo: "Ontem, Hoje e Amanhã", kick: "Português · 4º ano · Fase 2", materia: "por", serie: "4º ano",
  formula: "⏪ passado · ⏺ presente · ⏩ futuro", mao: "verbos e tempos verbais para contar o que foi, o que é e o que será",
  desc: { 2: "o trem da frase", 3: "4 jogos relâmpago", 4: "o caça-verbos", 5: "diário, convite, receita e notícia", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "O caça-verbos", curto: "Caça-verbos", icone: "🎯" },
  capa: [],
  capaCena: (setLeg) => <Trem3D silabas={[]} chave="capa" altura={420} onCaso={(c) => setLeg(c.legenda || "")} casos={[
    { silabas: ["EU", "BRINCO"], placa: "⏺ hoje", legenda: "Hoje: EU BRINCO. Presente.", partiu: true },
    { silabas: ["EU", "BRINQUEI"], placa: "⏪ ontem", legenda: "Ontem: EU BRINQUEI. Passado.", partiu: true },
    { silabas: ["EU", "VOU", "BRINCAR"], placa: "⏩ amanhã", legenda: "Amanhã: EU VOU BRINCAR. Futuro.", partiu: true },
    { silabas: ["ELES", "CANTARAM"], placa: "⏪ -AM", legenda: "CANTARAM, com -AM: passado.", partiu: true },
    { silabas: ["ELES", "CANTARÃO"], placa: "⏩ -ÃO", legenda: "CANTARÃO, com -ÃO: futuro.", partiu: true },
  ] as CasoTrem[]} />,
  oficina: { titulo: "Oficina: o trem da frase", sub: "Cada vagão leva uma palavra da frase. Responda e veja o verbo mudar de tempo, ou de pessoa, no trem.", missoes: MISSOES, aoVivo: "Trem em 3D · a frase muda", cena },
  jogos: [
    { id: "tempo", titulo: "Que tempo é?", sub: "Passado, presente ou futuro.", icone: "⏱️", hab: "tempo", banco: [
      ["⚽", "ONTEM EU JOGUEI BOLA. O verbo está no…", "passado", ["presente", "futuro"], "JOGUEI: a ação já aconteceu."],
      ["📚", "AGORA EU ESTUDO. O verbo está no…", "presente", ["passado", "futuro"], "ESTUDO: acontece agora."],
      ["✈️", "NAS FÉRIAS NÓS VIAJAREMOS. O verbo está no…", "futuro", ["passado", "presente"], "VIAJAREMOS: ainda vai acontecer."],
      ["🎂", "ELA FARÁ UM BOLO. O verbo está no…", "futuro", ["passado", "presente"], "FARÁ: futuro do verbo FAZER."],
      ["🐕", "O CACHORRO LATIU A NOITE TODA. O verbo está no…", "passado", ["futuro", "presente"], "LATIU: passado de LATIR."],
    ] },
    { id: "infinitivo", titulo: "Infinitivo", sub: "O nome do verbo.", icone: "📕", hab: "infinitivo", banco: [
      ["🏃", "Qual é o infinitivo de CORRERAM?", "CORRER", ["CORRIDA", "CORREU"], "O infinitivo termina em -AR, -ER ou -IR: CORRER."],
      ["🎤", "Qual é o infinitivo de CANTAVA?", "CANTAR", ["CANTO", "CANÇÃO"], "CANTAVA vem de CANTAR."],
      ["😴", "Qual é o infinitivo de DORMIMOS?", "DORMIR", ["DORMIDA", "SONO"], "DORMIMOS vem de DORMIR."],
      ["📖", "PARTIR é de qual grupo?", "-IR", ["-AR", "-ER"], "PARTIR termina em -IR."],
      ["🧹", "VARRER é de qual grupo?", "-ER", ["-AR", "-IR"], "VARRER termina em -ER."],
    ] },
    { id: "concorda", titulo: "Quem faz a ação?", sub: "O verbo combina com a pessoa.", icone: "🤝", hab: "concorda", banco: [
      ["👧", "AS MENINAS ___ NO RECREIO.", "BRINCAM", ["BRINCA", "BRINCO"], "Várias meninas: BRINCAM."],
      ["🧑", "EU ___ SUCO.", "BEBO", ["BEBE", "BEBEM"], "EU: BEBO."],
      ["👫", "NÓS ___ A LIÇÃO.", "FIZEMOS", ["FIZERAM", "FEZ"], "NÓS: FIZEMOS."],
      ["👦", "O MENINO ___ CEDO.", "ACORDA", ["ACORDAM", "ACORDAMOS"], "O MENINO (um só): ACORDA."],
      ["🐦", "OS PÁSSAROS ___ ALTO.", "VOAM", ["VOA", "VOAMOS"], "Vários pássaros: VOAM."],
    ] },
    { id: "amao", titulo: "-AM ou -ÃO?", sub: "O truque do passado e do futuro.", icone: "🎯", hab: "amao", banco: [
      ["⏪", "ONTEM ELES ___ (FALAR).", "FALARAM", ["FALARÃO"], "Ontem → passado → -AM: FALARAM."],
      ["⏩", "AMANHÃ ELES ___ (FALAR).", "FALARÃO", ["FALARAM"], "Amanhã → futuro → -ÃO: FALARÃO."],
      ["⏪", "SEMANA PASSADA ELAS ___ (VIAJAR).", "VIAJARAM", ["VIAJARÃO"], "Passado: VIAJARAM."],
      ["⏩", "NO ANO QUE VEM ELES ___ (ESTUDAR).", "ESTUDARÃO", ["ESTUDARAM"], "Futuro: ESTUDARÃO."],
      ["⏪", "ELES JÁ ___ (CHEGAR).", "CHEGARAM", ["CHEGARÃO"], "JÁ indica passado: CHEGARAM."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: o caça-verbos", sub: "As palavras estão espalhadas na mesa 3D. Ouça o pedido e toque nas certas.", icone: "🎯", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Mesa em 3D · toque nas palavras" },
  mundo: { titulo: "No mundo: diário, convite, receita e notícia", sub: "Cada texto usa um tempo do verbo. Acertar de primeira vale 3 estrelas.", selo: "português de verdade", mao: "Escreva três frases sobre você: uma sobre ontem, uma sobre hoje e uma sobre amanhã. Circule os verbos e confira se o tempo combina com a palavra de tempo.",
    situs: [
      { id: "diario", e: "📔", titulo: "O diário", lido: "No diário, Lia escreveu: Hoje fui à praia e nadei muito.", texto: <p className="g4-conta">Hoje fui à praia e nadei muito.</p>, p: "Os verbos FUI e NADEI estão em que tempo?", op: ["passado", "futuro", "presente"], certa: "passado", explica: "No diário contamos o que já aconteceu: passado." },
      { id: "convite", e: "🎈", titulo: "O convite", lido: "O convite diz: No sábado faremos uma festa. Venha!", texto: <p className="g4-conta">No sábado faremos uma festa. Venha!</p>, p: "FAREMOS está em que tempo?", op: ["futuro", "passado", "presente"], certa: "futuro", explica: "O convite fala de algo que ainda vai acontecer: futuro." },
      { id: "receita", e: "🥣", titulo: "A receita", lido: "A receita diz: Misture a farinha e asse por 30 minutos.", texto: <p className="g4-conta">Misture a farinha e asse por 30 minutos.</p>, p: "Por que a receita usa MISTURE e ASSE?", op: ["porque dá ordens e instruções", "porque conta o passado", "porque descreve um lugar"], certa: "porque dá ordens e instruções", explica: "Receitas usam verbos que dão instruções: misture, asse, sirva." },
      { id: "noticia", e: "📰", titulo: "A notícia", lido: "A notícia diz: Os alunos plantaram vinte árvores na praça ontem.", texto: <p className="g4-conta">Os alunos plantaram vinte árvores na praça ontem.</p>, p: "Qual é o verbo?", op: ["PLANTARAM", "ÁRVORES", "PRAÇA"], certa: "PLANTARAM", explica: "PLANTARAM é a ação, no passado, com -AM." },
    ] },
  desafio: { chefe: "o Relógio Doido", emoji: "⏰", sub: "Ele bagunçou o tempo das frases! Ponha cada verbo no tempo certo.", questoes: [
    { cena: "⏪", texto: "ONTEM NÓS ___ BOLO.", op: ["COMEMOS", "COMEREMOS", "COMEM"], certa: 0, hab: "tempo", passos: ["ONTEM indica passado.", "NÓS + passado de COMER.", "COMEMOS!"] },
    { cena: "⏩", texto: "AMANHÃ ELES ___ AO CINEMA.", op: ["FORAM", "IRÃO", "VÃO ONTEM"], certa: 1, hab: "amao", passos: ["AMANHÃ é futuro.", "Futuro com ELES termina em -ÃO.", "IRÃO!"] },
    { cena: "📕", texto: "Qual é o infinitivo de SAÍMOS?", op: ["SAIR", "SAÍDA", "SAIU"], certa: 0, hab: "infinitivo", passos: ["O infinitivo termina em -AR, -ER ou -IR.", "SAÍMOS vem de…", "SAIR!"] },
    { cena: "🐟", texto: "OS PEIXES ___ NO RIO.", op: ["NADA", "NADAM", "NADO"], certa: 1, hab: "concorda", passos: ["Quem nada? Os peixes, vários.", "Vários: o verbo vai para o plural.", "NADAM!"] },
    { cena: "🌧️", texto: "Em CHOVEU A NOITE TODA, o verbo indica…", op: ["fenômeno da natureza", "ação de uma pessoa", "nome de um lugar"], certa: 0, hab: "tempo", passos: ["Quem choveu? Ninguém, foi a natureza.", "Chover, ventar, trovejar…", "Fenômeno da natureza!"] },
  ] },
  resumo: {
    itens: [
      { t: "Verbo", f: "ação, estado ou fenômeno", ex: "Correr, ser, estar, chover." },
      { t: "Infinitivo", f: "-AR, -ER, -IR", ex: "CANTAR, COMER, PARTIR: como o verbo aparece no dicionário." },
      { t: "Passado", f: "já aconteceu", ex: "Ontem eu brinquei. Quando era pequeno, eu brincava." },
      { t: "Presente", f: "acontece agora", ex: "Hoje eu brinco." },
      { t: "Futuro", f: "ainda vai acontecer", ex: "Amanhã eu brincarei (ou vou brincar)." },
      { t: "-AM e -ÃO", f: "passado e futuro", ex: "Cantaram (passado), cantarão (futuro)." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "BRINQUEI e BRINCAVA são passado: um é uma vez, o outro é costume." },
      { cor: "#f4a6c0", d: "O verbo combina com quem faz: a menina corre, as meninas correm." },
      { cor: "#a9d3f5", d: "Não misture os tempos no mesmo texto sem motivo: comece no passado, continue no passado." },
    ],
    habs: { tempo: "Tempos verbais", infinitivo: "Infinitivo", concorda: "Concordância", amao: "-AM ou -ÃO", estacao: "Caça-verbos", mundo: "Verbos no mundo", lab: "Oficina" },
    links: [["/apostilas/ontem-hoje-e-amanha", "📘 Apostila Ontem, Hoje e Amanhã, com o treino diário"], ["/trilhas/portugues/4-ano#tema-2", "🗺️ A fase 2 na trilha de Português do 4º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function VerbosViva() { return <VivaAlfa d={DADOS} />; }
