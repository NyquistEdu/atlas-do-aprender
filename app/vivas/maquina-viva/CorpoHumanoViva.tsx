"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const DIGEST: ItemVitrine[] = [{ e: "👄", rot: "boca" }, { e: "🫗", rot: "esôfago" }, { e: "🫃", rot: "estômago" }, { e: "🌀", rot: "intestino" }];
const RESPIRA: ItemVitrine[] = [{ e: "👃", rot: "nariz" }, { e: "🫁", rot: "pulmões" }, { e: "🌬️", rot: "traqueia" }];
const CIRC: ItemVitrine[] = [{ e: "❤️", rot: "coração" }, { e: "🩸", rot: "sangue" }, { e: "🔴", rot: "artérias" }, { e: "🔵", rot: "veias" }];
const SAUDAVEL: ItemVitrine[] = [{ e: "🍎", rot: "frutas" }, { e: "🥦", rot: "verduras" }, { e: "🍚", rot: "arroz e feijão" }, { e: "💧", rot: "água" }, { e: "🥚", rot: "ovo" }];
const EXAGERO: ItemVitrine[] = [{ e: "🍭", rot: "doces todo dia" }, { e: "🥤", rot: "refrigerante" }, { e: "🍟", rot: "frituras" }, { e: "🍬", rot: "balas" }];

const MISSOES: MissaoAlfa[] = [
  { id: "mv-alimento", hist: "Davi comeu um pedaço de pão. Vamos acompanhar a viagem do alimento.", dica: "Boca → esôfago → estômago → intestinos.",
    itens: [{ e: "👄", rot: "boca" }, { e: "🫗", rot: "esôfago" }, { e: "🫃", rot: "estômago" }, { e: "🌀", rot: "intestino delgado" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "Onde começa a digestão?", op: ["na boca", "no estômago", "no pulmão"], certa: "na boca", diz: "Na boca, os dentes trituram e a saliva começa a digestão." },
      { p: "Que tubo leva o alimento ao estômago?", op: ["o esôfago", "a traqueia", "a veia"], certa: "o esôfago", diz: "O esôfago empurra o alimento." },
      { p: "No estômago, o alimento…", op: ["é misturado com sucos digestivos", "vira ar", "sai pelo nariz"], certa: "é misturado com sucos digestivos", diz: "O estômago mistura o alimento com sucos digestivos." },
      { p: "Onde os nutrientes passam para o sangue?", op: ["no intestino delgado", "na boca", "no coração"], certa: "no intestino delgado", diz: "No intestino delgado os nutrientes passam para o sangue." }], fim: "O sistema digestório transforma o alimento em nutrientes." },
  { id: "mv-ar", hist: "Agora vamos seguir o caminho do ar quando Davi respira.", dica: "Nariz → traqueia → brônquios → pulmões → alvéolos.",
    itens: [{ e: "👃", rot: "nariz" }, { e: "🌬️", rot: "traqueia" }, { e: "🫁", rot: "pulmões" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "O ar entra pelo…", op: ["nariz", "estômago", "ouvido"], certa: "nariz", diz: "O nariz filtra, aquece e umedece o ar." },
      { p: "Depois desce pela…", op: ["traqueia", "esôfago", "artéria"], certa: "traqueia", diz: "A traqueia leva o ar aos pulmões." },
      { p: "Nos alvéolos dos pulmões, o oxigênio…", op: ["passa para o sangue", "vira comida", "sai pelos pés"], certa: "passa para o sangue", diz: "O oxigênio passa para o sangue, e o gás carbônico sai." }], fim: "O sistema respiratório leva oxigênio ao sangue." },
  { id: "mv-sangue", hist: "Nutrientes e oxigênio estão no sangue. Quem leva tudo para o corpo?", dica: "O coração é uma bomba.",
    itens: [{ e: "❤️", rot: "coração" }, { e: "🔴", rot: "artérias" }, { e: "🔵", rot: "veias" }, { e: "🫘", rot: "rins" }], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "Quem bombeia o sangue?", op: ["o coração", "o estômago", "o pulmão"], certa: "o coração", diz: "O coração bombeia o sangue sem parar." },
      { p: "Os vasos que levam o sangue do coração para o corpo são…", op: ["artérias", "veias", "alvéolos"], certa: "artérias", diz: "Artérias saem do coração." },
      { p: "Os vasos que trazem o sangue de volta são…", op: ["veias", "artérias", "intestinos"], certa: "veias", diz: "Veias voltam ao coração." },
      { p: "Quem limpa o sangue e forma a urina?", op: ["os rins", "os pulmões", "a boca"], certa: "os rins", diz: "Os rins filtram o sangue e eliminam resíduos na urina." }], fim: "O sistema circulatório entrega nutrientes e oxigênio e recolhe resíduos." },
  { id: "mv-equipe", hist: "Davi correu no recreio. O coração disparou e ele respirou mais rápido.", dica: "Os sistemas trabalham em equipe.",
    itens: [{ e: "🏃", rot: "corrida" }, { e: "🫁", rot: "respira mais" }, { e: "❤️", rot: "coração acelera" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "Correndo, os músculos precisam de mais…", op: ["oxigênio e energia", "sono", "água salgada"], certa: "oxigênio e energia", diz: "Os músculos gastam mais energia." },
      { p: "Por isso ele respira…", op: ["mais rápido", "mais devagar"], certa: "mais rápido", diz: "Entra mais oxigênio." },
      { p: "E o coração…", op: ["bate mais rápido", "para"], certa: "bate mais rápido", diz: "O sangue circula mais rápido para entregar oxigênio e nutrientes." }], fim: "Digestório, respiratório e circulatório trabalham juntos na nutrição." },
];

const RODADAS = [
  () => montarRodada("Toque nos órgãos do sistema digestório.", DIGEST, [...RESPIRA, ...CIRC], 3, 3, "Boca, esôfago, estômago e intestino."),
  () => montarRodada("Toque nas partes do sistema respiratório.", RESPIRA, [...DIGEST, ...CIRC], 3, 3, "Nariz, traqueia e pulmões."),
  () => montarRodada("Toque nas partes do sistema circulatório.", CIRC, [...DIGEST, ...RESPIRA], 3, 3, "Coração, sangue, artérias e veias."),
  () => montarRodada("Toque no que deve estar no prato todo dia.", SAUDAVEL, EXAGERO, 3, 3, "Frutas, verduras, arroz e feijão, ovo e água."),
];

export const DADOS: DadosAlfa = {
  slug: "maquina-viva", titulo: "Máquina Viva", kick: "Ciências · 5º ano · Fase 1", materia: "cie", serie: "5º ano",
  formula: "digestão + respiração + circulação = nutrição", mao: "corpo humano: digestório, respiratório, circulatório e alimentação equilibrada",
  desc: { 2: "a viagem pelo corpo em 3D", 3: "4 jogos relâmpago", 4: "que sistema é?", 5: "recreio, almoço, médico e corrida", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Que sistema é?", curto: "Sistemas", icone: "🫀" },
  capa: [
    { itens: [{ e: "👄", rot: "boca" }, { e: "🫃", rot: "estômago" }, { e: "🌀", rot: "intestino" }], marcados: [2], legenda: "A viagem do alimento." },
    { itens: [{ e: "👃", rot: "nariz" }, { e: "🫁", rot: "pulmões" }], marcados: [1], legenda: "O caminho do ar." },
    { itens: [{ e: "❤️", rot: "coração" }, { e: "🩸", rot: "sangue" }], marcados: [0], legenda: "O coração leva tudo pelo corpo." },
    { itens: [{ e: "🍎", rot: "frutas" }, { e: "🍚", rot: "arroz e feijão" }, { e: "🥦", rot: "verduras" }], marcados: [], legenda: "Um prato equilibrado." },
  ],
  oficina: { titulo: "Oficina: a viagem pelo corpo", sub: "Siga o alimento, o ar e o sangue. Os órgãos se acendem na cena 3D a cada resposta.", missoes: MISSOES, aoVivo: "Corpo em 3D · ao vivo" },
  jogos: [
    { id: "digest", titulo: "Digestão", sub: "Da boca ao intestino.", icone: "🍽️", hab: "digest", banco: [
      ["🦷", "Os dentes servem para…", "triturar o alimento", ["respirar", "bombear sangue"], "Mastigar ajuda a digestão."],
      ["🫃", "O estômago…", "mistura o alimento com sucos digestivos", ["filtra o ar", "bombeia sangue"], "Sucos digestivos quebram o alimento."],
      ["🌀", "Os nutrientes passam para o sangue no…", "intestino delgado", ["estômago", "esôfago"], "Intestino delgado."],
      ["💧", "O intestino grosso absorve principalmente…", "água", ["oxigênio", "sangue"], "Ele absorve água e forma as fezes."],
    ] },
    { id: "respira", titulo: "Respiração", sub: "O caminho do ar.", icone: "🫁", hab: "respira", banco: [
      ["👃", "O nariz…", "filtra e aquece o ar", ["digere a comida", "bombeia o sangue"], "Pelos e muco seguram a poeira."],
      ["🫁", "Nos alvéolos, o oxigênio passa para…", "o sangue", ["o estômago", "os ossos"], "Troca de gases."],
      ["💨", "Ao expirar, soltamos…", "gás carbônico", ["comida", "sangue"], "Expiramos gás carbônico."],
      ["🚭", "O cigarro faz mal principalmente aos…", "pulmões", ["cabelos", "dentes só"], "Prejudica os pulmões."],
    ] },
    { id: "circ", titulo: "Circulação", sub: "Coração e sangue.", icone: "❤️", hab: "circ", banco: [
      ["❤️", "O coração é um músculo que…", "bombeia o sangue", ["digere comida", "faz xixi"], "Bomba do corpo."],
      ["🔴", "Artérias levam sangue…", "do coração para o corpo", ["do corpo para o coração"], "Artérias saem do coração."],
      ["⌚", "Sentimos o pulso no punho porque…", "o sangue passa empurrado pelo coração", ["o osso mexe", "o ar sai"], "Cada pulso é uma batida."],
      ["🫘", "Os rins…", "filtram o sangue e formam a urina", ["bombeiam o ar", "fazem comida"], "Eliminam resíduos."],
    ] },
    { id: "alimenta", titulo: "Alimentação", sub: "Prato equilibrado.", icone: "🥗", hab: "alimenta", banco: [
      ["🍚", "Arroz, pão e batata dão principalmente…", "energia", ["vitaminas só", "nada"], "São ricos em carboidratos."],
      ["🥚", "Ovo, feijão e carne ajudam a…", "construir o corpo", ["só adoçar", "dar sono"], "São ricos em proteínas."],
      ["🍎", "Frutas e verduras dão…", "vitaminas e fibras", ["só gordura", "só sal"], "Ajudam a regular o corpo."],
      ["🥤", "Refrigerante todo dia…", "não é saudável", ["substitui a água", "é um alimento completo"], "Muito açúcar."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: que sistema é?", sub: "Ouça o pedido e toque nos certos na cena 3D.", icone: "🫀", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Corpo em 3D · toque nos itens" },
  mundo: { titulo: "No mundo: recreio, almoço, médico e corrida", sub: "O corpo trabalha o tempo todo. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Meça seu pulso: ponha dois dedos no punho e conte as batidas em 15 segundos, parado. Depois pule 30 vezes e conte de novo. Compare.",
    situs: [
      { id: "recreio", e: "🏃", titulo: "No recreio", lido: "Depois de correr no recreio, Sofia sentiu o coração bater forte no peito.", texto: <p>Coração batendo forte</p>, p: "Por que o coração acelerou?", op: ["para levar mais oxigênio aos músculos", "porque ela ficou com fome", "porque o estômago mandou"], certa: "para levar mais oxigênio aos músculos", explica: "Os músculos precisam de mais oxigênio e nutrientes." },
      { id: "almoco", e: "🍛", titulo: "No almoço", lido: "No prato de Pedro tem arroz, feijão, salada e frango.", texto: <p>Arroz, feijão, salada e frango</p>, p: "Esse prato é…", op: ["equilibrado", "só de doces", "sem nutrientes"], certa: "equilibrado", explica: "Tem energia, proteínas, vitaminas e fibras." },
      { id: "medico", e: "🩺", titulo: "No médico", lido: "A médica encostou o estetoscópio no peito de Lucas para ouvir.", texto: <p>Estetoscópio no peito</p>, p: "O que ela está ouvindo?", op: ["o coração e os pulmões", "o estômago digerindo pão", "os ossos"], certa: "o coração e os pulmões", explica: "O estetoscópio ajuda a ouvir o coração e a respiração." },
      { id: "agua", e: "💧", titulo: "No calor", lido: "Num dia quente, a professora lembrou todo mundo de beber água.", texto: <p>Beber água no calor</p>, p: "Por que beber água?", op: ["o corpo perde água no suor e na urina", "a água engorda", "não precisa"], certa: "o corpo perde água no suor e na urina", explica: "Precisamos repor a água que perdemos." },
    ] },
  desafio: { chefe: "o Sedentário", emoji: "🛋️", sub: "Ele quer que seu corpo pare de funcionar direito! Mostre que você conhece a sua máquina.", questoes: [
    { cena: "🌀", texto: "Onde os nutrientes passam para o sangue?", op: ["intestino delgado", "estômago", "boca"], certa: 0, hab: "digest", passos: ["O alimento é quebrado.", "Chega ao intestino delgado.", "Os nutrientes vão para o sangue!"] },
    { cena: "🫁", texto: "O oxigênio entra no sangue nos…", op: ["alvéolos dos pulmões", "rins", "dentes"], certa: 0, hab: "respira", passos: ["O ar entra pelo nariz.", "Desce até os pulmões.", "Nos alvéolos passa para o sangue!"] },
    { cena: "❤️", texto: "Quem leva nutrientes e oxigênio a todo o corpo?", op: ["o sangue bombeado pelo coração", "o estômago", "o nariz"], certa: 0, hab: "circ", passos: ["Nutrientes e oxigênio estão no sangue.", "O coração bombeia.", "O sangue entrega tudo!"] },
    { cena: "🫘", texto: "Quem limpa o sangue?", op: ["os rins", "os pulmões", "o coração"], certa: 0, hab: "circ", passos: ["O sangue recolhe resíduos.", "Passa pelos rins.", "Vira urina!"] },
    { cena: "🥗", texto: "Um prato equilibrado tem…", op: ["grãos, legumes, verduras, frutas e proteínas", "só macarrão", "só doce"], certa: 0, hab: "alimenta", passos: ["Energia vem dos grãos.", "Proteínas constroem.", "Frutas e verduras regulam!"] },
  ] },
  resumo: {
    itens: [
      { t: "Digestório", f: "boca → intestinos", ex: "Transforma alimento em nutrientes." },
      { t: "Respiratório", f: "nariz → pulmões", ex: "Oxigênio entra; gás carbônico sai." },
      { t: "Circulatório", f: "coração, artérias e veias", ex: "Leva nutrientes e oxigênio a todo o corpo." },
      { t: "Urinário", f: "rins", ex: "Filtram o sangue e formam a urina." },
      { t: "Em equipe", f: "nutrição", ex: "Correndo: respira mais e o coração acelera." },
      { t: "Alimentação", f: "prato equilibrado", ex: "Grãos, feijão, verduras, frutas e água." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Os nutrientes não ficam no estômago: passam para o sangue no intestino delgado." },
      { cor: "#f4a6c0", d: "Esôfago leva comida; traqueia leva ar. São tubos diferentes." },
      { cor: "#a9d3f5", d: "Veias não têm 'sangue azul': nos desenhos usamos azul só para diferenciar." },
    ],
    habs: { digest: "Digestão", respira: "Respiração", circ: "Circulação", alimenta: "Alimentação", estacao: "Que sistema é", mundo: "O corpo no dia a dia", lab: "Oficina" },
    links: [["/apostilas/maquina-viva", "📘 Apostila Máquina Viva, com o treino diário"], ["/trilhas/ciencias/5-ano#tema-1", "🗺️ A fase 1 na trilha de Ciências do 5º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function CorpoHumanoViva() { return <VivaAlfa d={DADOS} />; }
