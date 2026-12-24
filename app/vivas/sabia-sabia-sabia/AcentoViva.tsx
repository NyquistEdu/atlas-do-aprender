"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { CasoTrem } from "@/components/viva/Trem3D";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const Trem3D = dynamic(() => import("@/components/viva/Trem3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando o trem 3D…</div> });

/* sílabas, índice da tônica, classificação */
const PAL: { id: string; p: string; s: string[]; t: number; cls: "oxítona" | "paroxítona" | "proparoxítona"; acento: string; porque: string }[] = [
  { id: "sabia", p: "SABIÁ", s: ["SA", "BI", "Á"], t: 2, cls: "oxítona", acento: "agudo", porque: "Oxítona terminada em A leva acento: sabiá, sofá, maracujá." },
  { id: "cafe", p: "CAFÉ", s: ["CA", "FÉ"], t: 1, cls: "oxítona", acento: "agudo", porque: "Oxítona terminada em E leva acento: café, você, jacaré." },
  { id: "lampada", p: "LÂMPADA", s: ["LÂM", "PA", "DA"], t: 0, cls: "proparoxítona", acento: "circunflexo", porque: "Toda proparoxítona leva acento: lâmpada, pássaro, música." },
  { id: "facil", p: "FÁCIL", s: ["FÁ", "CIL"], t: 0, cls: "paroxítona", acento: "agudo", porque: "Paroxítona terminada em L leva acento: fácil, móvel, difícil." },
  { id: "aviao", p: "AVIÃO", s: ["A", "VI", "ÃO"], t: 2, cls: "oxítona", acento: "til", porque: "O til marca o som nasal: avião, mãe, maçã." },
];
const SINAIS = ["agudo", "circunflexo", "til"];
const CLS = ["oxítona", "paroxítona", "proparoxítona"];
const MISSOES: MissaoAlfa[] = PAL.map((w) => ({
  id: `ac-${w.id}`, itens: [], marca: [],
  hist: `Vamos chamar a palavra ${w.p}: fale devagar, como se chamasse alguém de longe.`,
  dica: "A sílaba forte é a que a gente fala mais alto e mais demorado quando chama a palavra.",
  passos: [
    { p: `Quantas sílabas tem ${w.p}?`, op: ["1", "2", "3", "4"].filter((x) => Math.abs(Number(x) - w.s.length) <= 1 || x === String(w.s.length)).slice(0, 3), certa: String(w.s.length), diz: `${w.s.join("-")}: ${w.s.length} sílabas.` },
    { p: "Qual é a sílaba forte (tônica)?", op: [...w.s].sort(), certa: w.s[w.t], diz: `A tônica é ${w.s[w.t]}.` },
    { p: `Então ${w.p} é…`, op: CLS, certa: w.cls, diz: `${w.p} é ${w.cls}.` },
    { p: "Que sinal aparece na palavra?", op: SINAIS, certa: w.acento, diz: `É o ${w.acento === "til" ? "til" : "acento " + w.acento}. ${w.porque}` },
  ],
  fim: w.porque,
}));
const cena = (mi: number, pi: number, chave: string) => {
  const w = PAL[mi];
  const s = w.s.map((x, i) => (pi >= 2 && i === w.t ? `★${x}` : x));
  return <Trem3D silabas={pi >= 1 ? s : []} placa={`🔊 ${w.p}`} chave={`${chave}-${mi}`} partiu={pi >= 4} altura={380} />;
};

const OXI: ItemVitrine[] = [{ e: "☕", rot: "CAFÉ" }, { e: "🛋️", rot: "SOFÁ" }, { e: "🐊", rot: "JACARÉ" }, { e: "👴", rot: "AVÔ" }, { e: "🐦", rot: "SABIÁ" }];
const PROPAROXI: ItemVitrine[] = [{ e: "💡", rot: "LÂMPADA" }, { e: "🐦", rot: "PÁSSARO" }, { e: "🎵", rot: "MÚSICA" }, { e: "👓", rot: "ÓCULOS" }, { e: "🔢", rot: "NÚMERO" }];
const PAROXI_SEM: ItemVitrine[] = [{ e: "🏠", rot: "CASA" }, { e: "⚽", rot: "BOLA" }, { e: "🐱", rot: "GATO" }, { e: "🌳", rot: "FLORESTA" }];
const TIL: ItemVitrine[] = [{ e: "👩", rot: "MÃE" }, { e: "🍎", rot: "MAÇÃ" }, { e: "✈️", rot: "AVIÃO" }, { e: "🍞", rot: "PÃO" }];
const SEM_TIL: ItemVitrine[] = [{ e: "☕", rot: "CAFÉ" }, { e: "🐸", rot: "SAPO" }, { e: "💡", rot: "LÂMPADA" }];
const RODADAS = [
  () => montarRodada("Toque nas palavras oxítonas (sílaba forte no fim).", OXI, [...PROPAROXI, ...PAROXI_SEM], 3, 3, "Café, sofá, jacaré: a sílaba forte é a última."),
  () => montarRodada("Toque nas proparoxítonas (sílaba forte na antepenúltima).", PROPAROXI, [...OXI, ...PAROXI_SEM], 3, 3, "Lâmpada, pássaro, música: todas as proparoxítonas têm acento."),
  () => montarRodada("Toque nas palavras com til.", TIL, [...SEM_TIL, ...PAROXI_SEM], 3, 3, "Mãe, maçã, avião, pão: o til marca o som nasal."),
];

export const DADOS: DadosAlfa = {
  slug: "sabia-sabia-sabia", titulo: "Sabia, Sábia, Sabiá", kick: "Português · 4º ano · Fase 3", materia: "por", serie: "4º ano",
  formula: "sa-BI-a · SÁ-bia · sa-bi-Á", mao: "a sílaba forte, o acento agudo, o circunflexo e o til",
  desc: { 2: "o trem da sílaba forte", 3: "4 jogos relâmpago", 4: "o mercado dos acentos", 5: "placa, bilhete, cardápio e mensagem", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "O mercado dos acentos", curto: "Mercado", icone: "🛒" },
  capa: [],
  capaCena: (setLeg) => <Trem3D silabas={[]} chave="capa" altura={420} onCaso={(c) => setLeg(c.legenda || "")} casos={[
    { silabas: ["SA", "★BI", "A"], placa: "sabia", legenda: "SA-BI-A: eu sabia a resposta. A forte é BI.", partiu: true },
    { silabas: ["★SÁ", "BI", "A"], placa: "sábia", legenda: "SÁ-BI-A: a coruja sábia. A forte é SÁ.", partiu: true },
    { silabas: ["SA", "BI", "★Á"], placa: "sabiá", legenda: "SA-BI-Á: o passarinho. A forte é Á.", partiu: true },
    { silabas: ["A", "★VÓ"], placa: "avó", legenda: "AVÓ, com agudo: som aberto.", partiu: true },
    { silabas: ["A", "★VÔ"], placa: "avô", legenda: "AVÔ, com circunflexo: som fechado. O acento muda o sentido!", partiu: true },
  ] as CasoTrem[]} />,
  oficina: { titulo: "Oficina: o trem da sílaba forte", sub: "Separe as sílabas, ache a tônica (ela ganha uma estrela no trem), classifique a palavra e descubra o sinal.", missoes: MISSOES, aoVivo: "Trem em 3D · uma sílaba, um vagão", cena },
  jogos: [
    { id: "tonica", titulo: "Sílaba forte", sub: "Chame a palavra.", icone: "📣", hab: "tonica", banco: [
      ["⚽", "Qual é a sílaba forte de BOLA?", "BO", ["LA"], "BO-la: a forte é BO."],
      ["☕", "Qual é a sílaba forte de CAFÉ?", "FÉ", ["CA"], "ca-FÉ: a forte é FÉ."],
      ["🐦", "Qual é a sílaba forte de PÁSSARO?", "PÁS", ["SA", "RO"], "PÁS-sa-ro: a forte é PÁS."],
      ["🍫", "Qual é a sílaba forte de CHOCOLATE?", "LA", ["CHO", "TE"], "cho-co-LA-te: a forte é LA."],
      ["🧸", "Qual é a sílaba forte de BONECA?", "NE", ["BO", "CA"], "bo-NE-ca: a forte é NE."],
    ] },
    { id: "classe", titulo: "Oxítona, paroxítona ou proparoxítona?", sub: "Onde está a sílaba forte.", icone: "🏷️", hab: "classe", banco: [
      ["🛋️", "SOFÁ é…", "oxítona", ["paroxítona", "proparoxítona"], "so-FÁ: forte na última."],
      ["🏠", "CASA é…", "paroxítona", ["oxítona", "proparoxítona"], "CA-sa: forte na penúltima."],
      ["🎵", "MÚSICA é…", "proparoxítona", ["paroxítona", "oxítona"], "MÚ-si-ca: forte na antepenúltima."],
      ["🌺", "FLOR é…", "monossílaba", ["proparoxítona", "paroxítona"], "FLOR tem uma sílaba só."],
      ["🐊", "JACARÉ é…", "oxítona", ["paroxítona", "proparoxítona"], "ja-ca-RÉ: forte na última."],
    ] },
    { id: "sinal", titulo: "Qual sinal?", sub: "Agudo, circunflexo ou til.", icone: "´", hab: "sinal", banco: [
      ["👵", "AVÓ (a vovó) tem acento…", "agudo", ["circunflexo", "til"], "Som aberto: agudo (avó)."],
      ["👴", "AVÔ (o vovô) tem acento…", "circunflexo", ["agudo", "til"], "Som fechado: circunflexo (avô)."],
      ["👩", "MÃE tem…", "til", ["agudo", "circunflexo"], "Som nasal: til (mãe)."],
      ["🫵", "VOCÊ tem acento…", "circunflexo", ["agudo", "til"], "vo-CÊ: som fechado, circunflexo."],
      ["🍎", "MAÇÃ tem til e…", "cedilha", ["circunflexo", "agudo"], "MAÇÃ: cedilha no Ç e til no Ã."],
    ] },
    { id: "sentido", titulo: "O acento muda o sentido", sub: "Palavras quase iguais.", icone: "🔀", hab: "sentido", banco: [
      ["🐦", "O passarinho é o…", "SABIÁ", ["SABIA", "SÁBIA"], "SABIÁ é o pássaro."],
      ["🦉", "A coruja muito inteligente é…", "SÁBIA", ["SABIA", "SABIÁ"], "SÁBIA quer dizer que sabe muito."],
      ["🧠", "Eu ___ a resposta (verbo saber).", "SABIA", ["SÁBIA", "SABIÁ"], "SABIA é do verbo saber."],
      ["➕", "Pão ___ manteiga (ligando palavras).", "E", ["É"], "E sem acento liga palavras."],
      ["🟰", "O céu ___ azul (verbo ser).", "É", ["E"], "É com acento é do verbo ser."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: o mercado dos acentos", sub: "Cada produto tem a sua plaquinha. Ouça o pedido e toque nas palavras certas na mesa 3D.", icone: "🛒", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Mercado em 3D · toque nas palavras" },
  mundo: { titulo: "No mundo: placa, bilhete, cardápio e mensagem", sub: "Um acento esquecido pode mudar tudo. Acertar de primeira vale 3 estrelas.", selo: "português de verdade", mao: "Pegue um texto que você escreveu, circule as palavras com acento e confira cada uma chamando a palavra em voz alta. Depois procure no dicionário as que deixaram dúvida.",
    situs: [
      { id: "placa", e: "🪧", titulo: "A placa", lido: "Na lanchonete a placa diz: Hoje tem PAO DE QUEIJO. Faltou um sinal.", texto: <p className="g4-conta">PAO DE QUEIJO</p>, p: "Qual sinal falta em PAO?", op: ["til: PÃO", "agudo: PÁO", "circunflexo: PÔA"], certa: "til: PÃO", explica: "PÃO tem som nasal: leva til." },
      { id: "bilhete", e: "💌", titulo: "O bilhete", lido: "No bilhete está escrito: Meu avô e minha avó vão chegar.", texto: <p className="g4-conta">Meu avô e minha avó vão chegar.</p>, p: "Quem é o AVÔ, com circunflexo?", op: ["o vovô", "a vovó"], certa: "o vovô", explica: "AVÔ (fechado) é o vovô; AVÓ (aberto) é a vovó." },
      { id: "cardapio", e: "🍽️", titulo: "O cardápio", lido: "No cardápio: suco de maracujá e salada de maçã.", texto: <p className="g4-conta">suco de maracujá · salada de maçã</p>, p: "MARACUJÁ é oxítona. Por que leva acento?", op: ["oxítona terminada em A leva acento", "toda palavra grande leva acento", "porque é fruta"], certa: "oxítona terminada em A leva acento", explica: "Oxítonas terminadas em A, E e O (e em EM) levam acento: maracujá, café, avô." },
      { id: "mensagem", e: "📱", titulo: "A mensagem", lido: "Caio mandou: Voce vem a festa? Esqueceu o acento.", texto: <p className="g4-conta">Voce vem à festa?</p>, p: "Como fica VOCE com acento?", op: ["VOCÊ", "VÓCE", "VOCÉ"], certa: "VOCÊ", explica: "vo-CÊ: oxítona com som fechado, circunflexo." },
    ] },
  desafio: { chefe: "o Sumiço dos Acentos", emoji: "🌪️", sub: "Ele soprou todos os acentos para longe! Ponha cada um de volta no lugar.", questoes: [
    { cena: "🎵", texto: "Qual destas palavras é proparoxítona?", op: ["MÚSICA", "CAFÉ", "BOLA"], certa: 0, hab: "classe", passos: ["Proparoxítona: forte na antepenúltima.", "MÚ-si-ca: a forte é a primeira de três.", "MÚSICA!"] },
    { cena: "👴", texto: "O pai do meu pai é meu…", op: ["AVÓ", "AVÔ"], certa: 1, hab: "sentido", passos: ["É um homem: o vovô.", "Vovô tem som fechado.", "AVÔ, com circunflexo!"] },
    { cena: "🍫", texto: "Qual é a sílaba forte de CHOCOLATE?", op: ["CHO", "CO", "LA", "TE"], certa: 2, hab: "tonica", passos: ["Chame: cho-co-LAAA-te!", "A forte é a mais demorada.", "LA!"] },
    { cena: "👩", texto: "Em MÃE, o sinal sobre o A é o…", op: ["acento agudo", "til", "acento circunflexo"], certa: 1, hab: "sinal", passos: ["Fale MÃE: o som sai pelo nariz.", "Som nasal é marcado com til.", "Til!"] },
    { cena: "💡", texto: "Toda proparoxítona…", op: ["leva acento", "nunca leva acento", "termina em A"], certa: 0, hab: "classe", passos: ["Lâmpada, pássaro, número…", "Todas têm acento.", "Toda proparoxítona leva acento!"] },
  ] },
  resumo: {
    itens: [
      { t: "Sílaba tônica", f: "a mais forte", ex: "Chame a palavra como se gritasse: ca-FÉ, BO-la." },
      { t: "Oxítona", f: "forte na última", ex: "Café, sofá, jacaré, avô." },
      { t: "Paroxítona", f: "forte na penúltima", ex: "Casa, bola, fácil, lápis. A maioria não tem acento." },
      { t: "Proparoxítona", f: "forte na antepenúltima", ex: "Lâmpada, pássaro, música: todas têm acento." },
      { t: "Os sinais", f: "agudo, circunflexo, til", ex: "Agudo abre (avó), circunflexo fecha (avô), til é nasal (mãe)." },
      { t: "O sentido muda", f: "sabia, sábia, sabiá", ex: "E (liga palavras) e É (verbo ser)." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Nem toda sílaba tônica tem acento: em BOLA, a forte é BO e não tem acento nenhum." },
      { cor: "#f4a6c0", d: "O til não é acento de força: ele marca o som nasal (mãe, irmã)." },
      { cor: "#a9d3f5", d: "Paroxítonas costumam não ter acento; as que têm terminam em L, R, X, I(S), US, ÃO, UM e outras." },
    ],
    habs: { tonica: "Sílaba tônica", classe: "Classificação", sinal: "Sinais gráficos", sentido: "Acento e sentido", estacao: "Mercado dos acentos", mundo: "Acentos no mundo", lab: "Oficina" },
    links: [["/apostilas/sabia-sabia-sabia", "📘 Apostila Sabia, Sábia, Sabiá, com o treino diário"], ["/trilhas/portugues/4-ano#tema-3", "🗺️ A fase 3 na trilha de Português do 4º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function AcentoViva() { return <VivaAlfa d={DADOS} />; }
