"use client";
import { Mesa3D, VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoMontar from "@/components/viva/EstacaoMontar";
import { erradas, ri, um, type CenaMesa } from "@/components/viva/mesa";

const H = (h: number, m = 0, rotulo?: string): CenaMesa => ({ tipo: "relogio", h, m, rotulo });
const nada = { itens: [], marca: [] };
const CENAS: CenaMesa[][] = [
  [H(3), H(3), H(3), H(3, 0, "3:00")],
  [H(3), H(3, 30), H(3, 30), H(3, 30, "3:30")],
  [H(2), H(2), H(8), H(8, 0, "20:00")],
  [H(2), H(3), H(4), H(4, 0, "durou 2 horas")],
  [H(7), H(7), H(12), H(12, 0, "12:00")],
];
const dig = (h: number, m: number) => `${h}:${String(m).padStart(2, "0")}`;
const fala = (h: number, m: number) => (h === 1 ? "1 hora" : `${h} horas`) + (m ? " e meia" : "");
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "qh-exata", hist: "O relógio da vovó tem dois ponteiros: um curto, vermelho, e um comprido, azul.", dica: "O ponteiro curto mostra as horas.",
    passos: [{ p: "Qual ponteiro mostra as horas?", op: ["o curto, vermelho", "o comprido, azul"], certa: "o curto, vermelho", diz: "O curto mostra as horas; o comprido, os minutos." }, { p: "O comprido está no 12. Isso quer dizer…", op: ["hora em ponto", "meia hora", "12 minutos"], certa: "hora em ponto", diz: "No 12: hora exata, em ponto." }, { p: "Que horas são?", op: ["3 horas", "12 horas", "12 e 3"], certa: "3 horas", diz: "O curto aponta para o 3: 3 horas." }], fim: "Ponteiro comprido no 12: hora em ponto." },
  { ...nada, id: "qh-meia", hist: "Agora o tempo passa. O ponteiro comprido vai girar.", dica: "Meia volta do ponteiro comprido são 30 minutos.",
    passos: [{ p: "Quando o comprido dá meia volta, ele para no…", op: ["6", "12", "3"], certa: "6", diz: "Meia volta: do 12 até o 6." }, { p: "Passaram quantos minutos?", op: ["30", "6", "60"], certa: "30", diz: "Meia hora são 30 minutos." }, { p: "O curto ficou entre o 3 e o 4. Que horas são?", op: ["3 e meia", "4 e meia", "6 e 3"], certa: "3 e meia", diz: "Já passou das 3 e ainda não chegou às 4." }], fim: "Ponteiro comprido no 6: hora e meia." },
  { ...nada, id: "qh-digital", hist: "O dia tem 24 horas, mas o relógio de ponteiros só tem 12 números. Ele dá duas voltas por dia.", dica: "Depois do meio-dia, some 12.",
    passos: [{ p: "2 da tarde, no relógio digital, é…", op: ["14:00", "2:00", "12:00"], certa: "14:00", diz: "2 + 12 = 14 horas." }, { p: "E 8 da noite?", op: ["20:00", "18:00", "8:00"], certa: "20:00", diz: "8 + 12 = 20 horas." }, { p: "20:00 no relógio de ponteiros fica com o curto no…", op: ["8", "12", "10"], certa: "8", diz: "20 − 12 = 8." }], fim: "Depois do meio-dia, some 12: 14:00 é 2 da tarde." },
  { ...nada, id: "qh-dura", hist: "O treino de Maya começa às 2 da tarde e termina às 4. Quanto tempo dura?", dica: "Conte quantas voltas o ponteiro comprido dá.",
    passos: [{ p: "Das 2 até as 3 passa…", op: ["1 hora", "3 horas", "30 minutos"], certa: "1 hora", diz: "Uma volta completa: 1 hora." }, { p: "Das 3 até as 4 passa mais…", op: ["1 hora", "4 horas", "meia hora"], certa: "1 hora", diz: "Mais 1 hora." }, { p: "Então o treino dura…", op: ["2 horas", "4 horas", "6 horas"], certa: "2 horas", diz: "1 + 1 = 2 horas." }], fim: "Duração: do começo até o fim." },
  { ...nada, id: "qh-dia", hist: "Vamos organizar o dia de Davi com o relógio e o calendário.", dica: "Pense na ordem: manhã, tarde e noite.",
    passos: [{ p: "7 da manhã é hora de…", op: ["acordar e tomar café", "jantar", "dormir"], certa: "acordar e tomar café", diz: "De manhã cedo." }, { p: "Meio-dia é quando o relógio marca…", op: ["12 horas", "6 horas", "1 hora"], certa: "12 horas", diz: "Meio-dia: 12 horas, os dois ponteiros no 12." }, { p: "Hoje é quarta-feira. Depois de amanhã será…", op: ["sexta-feira", "quinta-feira", "segunda-feira"], certa: "sexta-feira", diz: "Quarta, quinta, sexta." }], fim: "Relógio para as horas, calendário para os dias." },
];

type E = { t: number };
const ROT = [["O café da manhã é", 7, 0], ["A aula começa", 8, 0], ["O recreio é", 9, 30], ["O almoço é", 12, 0], ["A natação começa", 3, 30], ["O lanche é", 4, 0], ["O futebol começa", 5, 30], ["O jantar é", 7, 30], ["A hora da história é", 8, 30], ["O banho é", 6, 0], ["O desenho começa", 10, 30], ["A visita chega", 11, 0], ["A soneca é", 1, 30], ["O ônibus passa", 2, 30]] as const;
function Estacao() {
  return <EstacaoMontar<E> titulo="Jogo de contexto: acerte o relógio" icone="⏰" aoVivo="Relógio em 3D · gire os ponteiros" colunas={2}
    sub="Leia a hora da rotina e gire os ponteiros. Repare: o ponteiro das horas anda junto!"
    nova={(i) => { const [q, h, m] = ROT[(i * 5 + ri(0, 2)) % ROT.length], alvo = (h % 12) * 60 + m; return { pedido: `${q} ${h === 1 ? "à" : "às"} ${fala(h, m)}. Acerte o relógio!`, inicio: { t: 0 }, certo: (e) => e.t === alvo,
      ajuda: (e) => (e.t % 60 !== m ? (m ? "É hora e meia: o ponteiro comprido precisa ficar no 6." : "É hora em ponto: o ponteiro comprido precisa ficar no 12.") : `Agora olhe o ponteiro curto: ele deve ${m ? "ter passado do" : "ficar no"} ${h}.`),
      explica: `${fala(h, m)}: no relógio digital, ${dig(h, m)}.` }; }}
    botoes={[{ rot: "+ 1 hora", f: (e) => ({ t: (e.t + 60) % 720 }) }, { rot: "+ meia hora", f: (e) => ({ t: (e.t + 30) % 720 }) }, { rot: "− 1 hora", f: (e) => ({ t: (e.t + 660) % 720 }) }, { rot: "− meia hora", f: (e) => ({ t: (e.t + 690) % 720 }) }]}
    cena={(e) => <Mesa3D cena={H(Math.floor(e.t / 60) || 12, e.t % 60)} altura={380} />} mostra={(e) => `ponteiro comprido no ${e.t % 60 ? 6 : 12}`} />;
}

const CAPA: CenaMesa[] = [{ ...H(7, 0, "7:00"), legenda: "7 horas: hora do café." }, { ...H(9, 30, "9:30"), legenda: "9 e meia: recreio!" }, { ...H(12, 0, "12:00"), legenda: "Meio-dia: os dois ponteiros no 12." }, { ...H(8, 0, "20:00"), legenda: "8 da noite é 20:00 no relógio digital." }];
const SEM = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"], MES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const DADOS: DadosAlfa = {
  slug: "que-horas-sao", titulo: "Que Horas São?", kick: "Matemática · 2º ano · Fase 4", materia: "mat", serie: "2º ano",
  formula: "curto = horas · comprido = minutos", mao: "relógio de ponteiros e digital, calendário e quanto tempo dura cada coisa",
  desc: { 2: "relógio de ponteiros em 3D", 3: "4 jogos relâmpago", 4: "acerte o relógio", 5: "ônibus, filme, bolo e calendário", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Acerte o relógio", curto: "Relógio", icone: "⏰" }, capa: [],
  capaCena: (leg) => <Mesa3D cena={CAPA[0]} altura={420} onCaso={(c) => leg(c.legenda || "")} casos={CAPA} />,
  oficina: { titulo: "Oficina: o relógio da vovó", sub: "Veja os ponteiros andarem no relógio 3D e descubra o que cada um conta.", missoes: MISSOES, aoVivo: "Relógio em 3D",
    cena: (mi, pi) => <Mesa3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} altura={380} /> },
  jogos: [
    { id: "ponteiros", titulo: "Leia os ponteiros", sub: "Hora em ponto e meia.", icone: "🕒", hab: "ponteiros", banco: () => {
      const h = ri(1, 12), m = um([0, 30]), fig = String.fromCodePoint((m ? 0x1f55c : 0x1f550) + h - 1), c = fala(h, m), ant = h === 1 ? 12 : h - 1, dep = h === 12 ? 1 : h + 1;
      return [fig, "Que horas o relógio marca?", c, erradas(c, [fala(dep, m), fala(ant, m), fala(h, m ? 0 : 30)]), m ? `O comprido está no 6: ${c}.` : `O comprido está no 12 e o curto no ${h}: ${c}.`]; } },
    { id: "digital", titulo: "Relógio digital", sub: "Depois do meio-dia, + 12.", icone: "📟", hab: "digital", banco: () => {
      const h = ri(1, 11), m = um([0, 30]), per = h < 6 ? "da tarde" : h === 6 ? "da tarde" : "da noite", c = dig(h + 12, m);
      return ["📟", `${fala(h, m)} ${per}, no relógio digital, é…`, c, erradas(c, [dig(h, m), dig(h + 10, m), dig(h + 11, m), dig(h + 12, m ? 0 : 30)]), `${h} + 12 = ${h + 12}: ${c}.`]; } },
    { id: "calendario", titulo: "Calendário", sub: "Dias e meses.", icone: "📅", hab: "calendario", banco: () => {
      if (Math.random() < 0.5) { const i = ri(0, 6), a = um([1, 2, -1]), c = SEM[(i + a + 7) % 7]; return ["📅", `Hoje é ${SEM[i]}. ${a === 1 ? "Amanhã será" : a === 2 ? "Depois de amanhã será" : "Ontem foi"}…`, c, erradas(c, SEM), `A semana tem 7 dias e volta sempre ao começo: ${c}.`]; }
      const i = ri(0, 11), c = MES[(i + 1) % 12]; return ["🗓️", `Depois de ${MES[i]} vem…`, c, erradas(c, MES), `${MES[i]}, ${c}…`]; } },
    { id: "duracao", titulo: "Quanto tempo dura?", sub: "Do começo ao fim.", icone: "⏳", hab: "duracao", banco: () => {
      const a = ri(1, 7), d = ri(1, 4), m = um([0, 30]), c = d === 1 ? "1 hora" : `${d} horas`; return ["⏳", `Começa às ${dig(a + 12, m)} e termina às ${dig(a + 12 + d, m)}. Quanto dura?`, c, erradas(c, [`${d + 1} horas`, d === 2 ? "1 hora" : `${d + 2} horas`, "30 minutos"]), `Das ${a + 12} até as ${a + 12 + d}: ${c}.`]; } },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: ônibus, filme, bolo e calendário", sub: "O tempo organiza o dia. Acertar de primeira vale 3 estrelas.", mao: "Faça um relógio de prato de papel: escreva os números, prenda dois ponteiros de cartolina com um colchete e marque a hora de acordar, almoçar, brincar e dormir.", selo: "matemática de verdade",
    situs: [
      { id: "onibus", e: "🚌", titulo: "O ônibus", lido: "O painel mostra que o ônibus sai às 15:00.", texto: <p className="g4-conta">15:00</p>, p: "Que horas são da tarde?", op: ["3 horas", "5 horas", "15 da manhã"], certa: "3 horas", explica: "15 − 12 = 3 da tarde." },
      { id: "filme", e: "🎬", titulo: "O filme", lido: "O filme começa às 2 horas e termina às 3 e meia.", texto: <p className="g4-conta">2:00 → 3:30</p>, p: "Quanto tempo dura?", op: ["1 hora e meia", "2 horas", "3 horas e meia"], certa: "1 hora e meia", explica: "Das 2 às 3 é 1 hora; mais meia hora." },
      { id: "bolo", e: "🎂", titulo: "O bolo", lido: "O bolo entrou no forno às 4 horas. Ele fica 30 minutos.", texto: <p className="g4-conta">4:00 + 30 min</p>, p: "A que horas ele sai?", op: ["4 e meia", "5 horas", "3 e meia"], certa: "4 e meia", explica: "30 minutos é meia hora: 4 e meia." },
      { id: "festa", e: "📅", titulo: "A festa", lido: "Hoje é dia 8. A festa de Lara é no dia 15.", texto: <p className="g4-conta">dia 8 → dia 15</p>, p: "Quanto tempo falta?", op: ["1 semana", "1 mês", "2 dias"], certa: "1 semana", explica: "15 − 8 = 7 dias: uma semana." },
    ] },
  desafio: { chefe: "o Relógio Atrasado", emoji: "🐌", sub: "Ele quer que todo mundo perca a hora! Leia o tempo certo.", questoes: [
    { cena: "🕔", texto: "Que horas são?", op: ["12 horas", "5 horas", "6 horas"], certa: 1, hab: "ponteiros", passos: ["O comprido está no 12.", "O curto está no 5.", "5 horas!"] },
    { cena: "🕢", texto: "Que horas são?", op: ["8 e meia", "6 e 7", "7 e meia"], certa: 2, hab: "ponteiros", passos: ["O comprido está no 6: meia.", "O curto passou do 7.", "7 e meia!"] },
    { cena: "📟", texto: "9 da noite, no relógio digital, é…", op: ["21:00", "19:00", "9:00"], certa: 0, hab: "digital", passos: ["Já passou do meio-dia.", "9 + 12 = 21.", "21:00!"] },
    { cena: "⏳", texto: "A aula vai das 8 às 11. Dura…", op: ["2 horas", "3 horas", "11 horas"], certa: 1, hab: "duracao", passos: ["8 a 9, 9 a 10, 10 a 11.", "Três voltas.", "3 horas!"] },
    { cena: "📅", texto: "Quantos meses tem um ano?", op: ["7", "10", "12"], certa: 2, hab: "calendario", passos: ["7 são os dias da semana.", "De janeiro a dezembro.", "12 meses!"] },
  ] },
  resumo: { itens: [
    { t: "Ponteiro curto", f: "mostra as horas", ex: "Aponta para o 3: 3 horas." }, { t: "Ponteiro comprido", f: "mostra os minutos", ex: "No 12, em ponto; no 6, meia hora." }, { t: "Meia hora", f: "30 minutos", ex: "3 e meia = 3:30." },
    { t: "Depois do meio-dia", f: "some 12", ex: "2 da tarde = 14:00." }, { t: "Duração", f: "do começo ao fim", ex: "Das 14:00 às 16:00: 2 horas." }, { t: "Calendário", f: "7 dias, 12 meses", ex: "Ontem, hoje, amanhã." }],
    pegadinhas: [{ cor: "#f7d65a", d: "Às 3 e meia, o ponteiro curto não fica no 3: fica entre o 3 e o 4." }, { cor: "#f4a6c0", d: "Ponteiro comprido no 6 não são 6 minutos: são 30." }, { cor: "#a9d3f5", d: "Meia hora são 30 minutos, e não 50." }],
    habs: { ponteiros: "Ler os ponteiros", digital: "Relógio digital", calendario: "Calendário", duracao: "Duração", estacao: "Acerte o relógio", mundo: "O tempo no mundo", lab: "Oficina" },
    links: [["/apostilas/que-horas-sao", "📘 Apostila Que Horas São?, com o treino diário"], ["/laboratorios/relogio-interativo", "🕒 Relógio interativo"], ["/trilhas/matematica/2-ano#tema-4", "🗺️ A fase 4 na trilha de Matemática do 2º ano"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function HorasViva() { return <VivaAlfa d={DADOS} />; }
