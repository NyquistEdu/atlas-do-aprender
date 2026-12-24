"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";

const I = {
  agua: { e: "🚰", rot: "água" }, sabao: { e: "🧼", rot: "sabão" }, maos: { e: "👐", rot: "mãos" }, toalha: { e: "🧻", rot: "secar" },
  escova: { e: "🪥", rot: "escova" }, dente: { e: "🦷", rot: "dente" }, pasta: { e: "🧴", rot: "pasta" }, chuveiro: { e: "🚿", rot: "banho" },
  cama: { e: "🛏️", rot: "dormir" }, maca: { e: "🍎", rot: "fruta" }, copo: { e: "🥛", rot: "água" }, vacina: { e: "💉", rot: "vacina" },
  medico: { e: "🩺", rot: "médico" }, bala: { e: "🍬", rot: "bala" }, bola: { e: "⚽", rot: "brincar" }, cotovelo: { e: "💪", rot: "cotovelo" },
};

const MISSOES: MissaoAlfa[] = [
  { id: "hg-maos", hist: "Hora do lanche! Antes de comer, vamos lavar as mãos do jeito certo.", dica: "Primeiro molha, depois ensaboa, esfrega, enxágua e seca.",
    itens: [I.agua, I.sabao, I.maos, I.toalha], marca: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3]],
    passos: [{ p: "O que fazemos primeiro?", op: ["molhar as mãos", "secar as mãos", "comer"], certa: "molhar as mãos", diz: "Molhar as mãos." },
      { p: "Depois passamos…", op: ["sabão", "terra", "lápis"], certa: "sabão", diz: "Sabão nas mãos." },
      { p: "E esfregamos onde?", op: ["palmas, costas, entre os dedos e unhas", "só a ponta de um dedo", "só o cotovelo"], certa: "palmas, costas, entre os dedos e unhas", diz: "Esfregar tudo, até as unhas, contando até 20." },
      { p: "Por último…", op: ["enxaguar e secar", "colocar na boca", "limpar na roupa"], certa: "enxaguar e secar", diz: "Enxaguar e secar bem." }], fim: "Mãos limpas! O sabão tira a sujeira e os micróbios." },
  { id: "hg-dentes", hist: "Você acabou de almoçar. Vamos cuidar dos dentes.", dica: "Escova, um pouquinho de pasta e escovar todos os dentes.",
    itens: [I.escova, I.pasta, I.dente], marca: [[0, 1], [0, 1, 2]],
    passos: [{ p: "Do que precisamos?", op: ["escova e pasta", "pente e sabão", "colher e prato"], certa: "escova e pasta", diz: "Escova e um pouquinho de pasta." },
      { p: "Quais dentes escovamos?", op: ["todos, por dentro e por fora", "só os da frente", "nenhum"], certa: "todos, por dentro e por fora", diz: "Todos os dentes, por dentro, por fora e em cima." }], fim: "Escove os dentes depois das refeições e antes de dormir." },
  { id: "hg-espirro", hist: "Atchim! Você vai espirrar e tem gente perto.", dica: "Proteja os outros sem sujar as mãos.",
    itens: [I.cotovelo, I.maos, { e: "🤧", rot: "espirro" }], marca: [[0], [0, 2]],
    passos: [{ p: "Onde é melhor espirrar?", op: ["no cotovelo dobrado", "nas mãos", "no rosto do amigo"], certa: "no cotovelo dobrado", diz: "No cotovelo dobrado." },
      { p: "Por quê?", op: ["para os micróbios não irem para as mãos e para os outros", "porque é engraçado", "porque o cotovelo gosta"], certa: "para os micróbios não irem para as mãos e para os outros", diz: "Assim os micróbios não passam para os outros." }], fim: "Espirro no cotovelo protege todo mundo." },
  { id: "hg-corpo", hist: "Seu corpo precisa de força para brincar e crescer.", dica: "Pense no que faz bem todos os dias.",
    itens: [I.maca, I.copo, I.cama, I.bola], marca: [[0], [0, 1], [0, 1, 2, 3]],
    passos: [{ p: "O que dá energia e saúde?", op: ["frutas e comida de verdade", "só bala", "só refrigerante"], certa: "frutas e comida de verdade", diz: "Frutas, verduras, arroz e feijão." },
      { p: "Quando sentimos sede, bebemos…", op: ["água", "nada", "suco de pacote o dia todo"], certa: "água", diz: "Água!" },
      { p: "E o que mais ajuda o corpo?", op: ["dormir bem e brincar", "ficar acordado a noite toda", "nunca sair do sofá"], certa: "dormir bem e brincar", diz: "Dormir bem e brincar se mexendo." }], fim: "Comer bem, beber água, dormir e brincar cuidam do corpo." },
  { id: "hg-vacina", hist: "Hoje é dia de ir ao posto de saúde tomar vacina.", dica: "A vacina ensina o corpo a se defender.",
    itens: [I.vacina, I.medico, { e: "📒", rot: "caderneta" }], marca: [[0], [0, 2]],
    passos: [{ p: "Para que serve a vacina?", op: ["proteger o corpo de doenças", "deixar o cabelo comprido", "ficar mais alto"], certa: "proteger o corpo de doenças", diz: "A vacina protege de doenças." },
      { p: "Onde anotamos as vacinas tomadas?", op: ["na caderneta de vacinação", "no caderno de desenho", "em lugar nenhum"], certa: "na caderneta de vacinação", diz: "Na caderneta de vacinação." }], fim: "Vacina em dia protege você e as pessoas ao redor." },
];

const BOM = [I.sabao, I.escova, I.chuveiro, I.maca, I.copo, I.cama, I.bola, I.vacina, { e: "🥦", rot: "verdura" }, { e: "✂️", rot: "unhas cortadas" }];
const ATRAP = [{ e: "🍭", rot: "doce o dia todo" }, { e: "🥤", rot: "refrigerante sempre" }, { e: "📱", rot: "tela até tarde" }, { e: "🦠", rot: "mão suja na boca" }, { e: "🧦", rot: "meia suja" }];
const ANTES = [{ e: "🍽️", rot: "antes de comer" }, { e: "🚽", rot: "depois do banheiro" }, { e: "🐶", rot: "depois do cachorro" }, { e: "🏠", rot: "ao chegar da rua" }];
const NAO_PRECISA = [{ e: "📺", rot: "ver TV" }, { e: "🎵", rot: "ouvir música" }, { e: "😴", rot: "no meio do sono" }];
const RODADAS = [
  () => montarRodada("Toque nos hábitos que fazem bem à saúde.", BOM, ATRAP, 4, 2, "Sabão, escova, comida de verdade, água e sono cuidam do corpo."),
  () => montarRodada("Toque nas horas em que precisamos lavar as mãos.", ANTES, NAO_PRECISA, 3, 3, "Antes de comer, depois do banheiro e ao chegar da rua: lavar as mãos!"),
  () => montarRodada("Toque no que usamos para cuidar dos dentes.", [I.escova, I.pasta, { e: "🧵", rot: "fio dental" }, { e: "🧑‍⚕️", rot: "dentista" }], [{ e: "🍬", rot: "bala" }, { e: "🧹", rot: "vassoura" }, { e: "🔨", rot: "martelo" }], 3, 3, "Escova, pasta, fio dental e visitas ao dentista."),
];

export const DADOS: DadosAlfa = {
  slug: "maos-limpas-dentes-fortes", titulo: "Mãos Limpas, Dentes Fortes", kick: "Ciências · Alfabetização · Fase 2", materia: "cie",
  formula: "🧼 + 🪥 + 🍎 + 😴 = corpo forte", mao: "higiene e saúde, sem susto e sem culpa",
  desc: { 2: "lavar, escovar e espirrar", 3: "4 jogos rápidos", 4: "a casa saudável", 5: "escola, praça e cozinha", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "A casa saudável", curto: "Casa", icone: "🏠" },
  capa: [
    { itens: [I.agua, I.sabao, I.maos, I.toalha], marcados: [1], legenda: "Molhar, ensaboar, esfregar, enxaguar e secar." },
    { itens: [I.escova, I.pasta, I.dente], marcados: [2], legenda: "Escovar os dentes depois de comer e antes de dormir." },
    { itens: [{ e: "🦠", rot: "micróbio" }, { e: "🔬", rot: "microscópio" }], marcados: [0], legenda: "Micróbios são pequenos demais para ver sem microscópio." },
    { itens: [I.maca, I.copo, I.cama, I.bola], marcados: [], legenda: "Comer bem, beber água, dormir e brincar." },
    { itens: [I.cotovelo, I.vacina, I.medico], marcados: [0], legenda: "Espirro no cotovelo, vacina em dia e visita ao médico." },
  ],
  oficina: { titulo: "Oficina: passo a passo dos cuidados", sub: "Cada missão é um cuidado do dia a dia, em passos. Os objetos usados brilham na mesa 3D.", missoes: MISSOES, aoVivo: "Banheiro em 3D · os cuidados" },
  jogos: [
    { id: "quando", titulo: "Quando lavar?", sub: "As horas de lavar as mãos.", icone: "🧼", hab: "quando", banco: [
      ["🍽️", "Vamos comer. Precisa lavar as mãos antes?", "sim", ["não"], "Antes de comer, sempre lavamos as mãos."],
      ["🚽", "Fui ao banheiro. Lavo as mãos depois?", "sim", ["não"], "Depois do banheiro, mãos limpas!"],
      ["🏠", "Cheguei da rua. Lavo as mãos?", "sim", ["não"], "Na rua tocamos em muita coisa: lavamos ao chegar."],
      ["🐕", "Brinquei com o cachorro e vou lanchar. Lavo as mãos?", "sim", ["não"], "Depois de mexer em bichos, lavamos as mãos."],
      ["🧩", "Vou montar um quebra-cabeça limpinho. Preciso de sabão agora?", "não precisa", ["sim, sempre"], "Não precisa lavar o tempo todo, só nas horas certas."],
    ] },
    { id: "objeto", titulo: "Para que serve?", sub: "Objetos da higiene.", icone: "🪥", hab: "objeto", banco: [
      ["🪥", "Para que serve a escova de dentes?", "limpar os dentes", ["pentear o cabelo", "lavar o pé"], "A escova limpa os dentes."],
      ["🧼", "Para que serve o sabão?", "tirar sujeira e micróbios", ["dar cor", "fazer barulho"], "O sabão solta a sujeira e os micróbios."],
      ["✂️", "Para que cortamos as unhas?", "para não juntar sujeira embaixo", ["para crescerem mais", "para fazer barulho"], "Unha curta junta menos sujeira."],
      ["🧵", "Para que serve o fio dental?", "limpar entre os dentes", ["costurar a roupa", "amarrar o sapato"], "O fio limpa onde a escova não chega."],
      ["🚿", "Para que tomamos banho?", "limpar o corpo todo", ["ficar com sono", "ficar com fome"], "O banho tira suor e sujeira do corpo."],
    ] },
    { id: "faz", titulo: "Faz bem ou não?", sub: "Hábitos do dia a dia.", icone: "💚", hab: "faz", banco: [
      ["🥦", "Comer verduras faz bem?", "faz bem", ["faz mal"], "Verduras dão saúde e força."],
      ["🍬", "Comer bala o dia todo faz bem aos dentes?", "não faz bem", ["faz bem"], "Muito açúcar estraga os dentes. Doce é de vez em quando."],
      ["😴", "Dormir bem à noite faz bem?", "faz bem", ["não faz bem"], "Dormindo o corpo descansa e cresce."],
      ["💧", "Beber água faz bem?", "faz bem", ["não faz bem"], "Água é a melhor bebida para matar a sede."],
      ["👆", "Colocar a mão suja na boca faz bem?", "não faz bem", ["faz bem"], "A mão suja leva micróbios para a boca."],
    ] },
    { id: "protege", titulo: "Proteger os outros", sub: "Cuidar de todo mundo.", icone: "🤝", hab: "protege", banco: [
      ["🤧", "Vou espirrar. Onde?", "no cotovelo", ["na mão", "no amigo"], "No cotovelo, os micróbios não vão para as mãos."],
      ["💉", "Para que serve a vacina?", "proteger de doenças", ["ficar mais alto", "ficar com sono"], "A vacina ensina o corpo a se defender."],
      ["🥤", "Posso dividir o copo com um colega doente?", "melhor não", ["sim, sempre"], "Cada um no seu copo: assim os micróbios não passam."],
      ["🩺", "Para que vamos ao médico e ao dentista?", "cuidar da saúde", ["levar bronca", "passear de ônibus"], "As consultas ajudam a cuidar da saúde."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: a casa saudável", sub: "Ouça o pedido e toque nas coisas certas na mesa 3D.", icone: "🏠", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Casa em 3D · toque nos objetos" },
  mundo: { titulo: "No mundo: escola, praça, cozinha e posto de saúde", sub: "Os cuidados com a saúde aparecem em todo lugar. Acertar de primeira vale 3 estrelas.", selo: "saúde de verdade", mao: "Faça a experiência da pimenta: coloque água num prato, espalhe pimenta-do-reino (são os micróbios) e encoste um dedo com sabão. A pimenta foge! O sabão espanta a sujeira.",
    situs: [
      { id: "escola", e: "🏫", titulo: "No recreio", lido: "No recreio, Davi brincou na areia e agora vai comer o lanche.", texto: <p>Areia nas mãos e lanche na mochila.</p>, p: "O que Davi deve fazer antes de comer?", op: ["lavar as mãos", "limpar na roupa", "nada"], certa: "lavar as mãos", explica: "Lavar as mãos com água e sabão antes do lanche." },
      { id: "praca", e: "🌞", titulo: "Na praça", lido: "Está calor e a criança correu muito na praça.", texto: <p>Sol, calor e muita corrida.</p>, p: "O que o corpo precisa agora?", op: ["beber água", "comer bala", "vestir casaco"], certa: "beber água", explica: "Depois de correr no calor, o corpo precisa de água." },
      { id: "cozinha", e: "🍎", titulo: "Na cozinha", lido: "A mãe comprou maçãs na feira.", texto: <p>Frutas da feira.</p>, p: "Antes de comer a fruta, o que fazemos?", op: ["lavar a fruta", "jogar no chão", "nada"], certa: "lavar a fruta", explica: "Lavamos as frutas para tirar sujeira e micróbios." },
      { id: "posto", e: "🏥", titulo: "No posto", lido: "No posto de saúde, a enfermeira olha a caderneta e diz que está faltando uma vacina.", texto: <p>Caderneta de vacinação.</p>, p: "O que a família deve fazer?", op: ["tomar a vacina que falta", "jogar a caderneta fora", "esquecer"], certa: "tomar a vacina que falta", explica: "Vacina em dia protege a criança e todo mundo." },
    ] },
  desafio: { chefe: "o Micróbio Bagunceiro", emoji: "🦠", sub: "Ele quer passar de mão em mão! Mostre os cuidados que espantam o micróbio.", questoes: [
    { cena: "🧼", texto: "O que tira melhor a sujeira das mãos?", op: ["só água", "água e sabão", "só um pano"], certa: 1, hab: "objeto", passos: ["Só água não tira tudo.", "O sabão solta a sujeira.", "Água e sabão!"] },
    { cena: "🪥", texto: "Quando escovamos os dentes?", op: ["depois de comer e antes de dormir", "uma vez por mês", "nunca"], certa: 0, hab: "faz", passos: ["Comida fica nos dentes.", "Escovamos depois das refeições.", "E antes de dormir!"] },
    { cena: "🤧", texto: "Onde espirrar?", op: ["na mão", "no cotovelo", "para cima"], certa: 1, hab: "protege", passos: ["Na mão, o micróbio vai para tudo que tocamos.", "O cotovelo protege.", "No cotovelo!"] },
    { cena: "🚽", texto: "Depois do banheiro, o que fazemos?", op: ["lavamos as mãos", "comemos", "vamos dormir"], certa: 0, hab: "quando", passos: ["No banheiro há muitos micróbios.", "Antes de sair, lavamos as mãos.", "Mãos limpas!"] },
    { cena: "🦠", texto: "Dá para ver os micróbios sem microscópio?", op: ["sim, são grandes", "não, são pequenos demais", "só à noite"], certa: 1, hab: "objeto", passos: ["Micróbios são minúsculos.", "Só aparecem no microscópio.", "Por isso lavamos as mãos mesmo que pareçam limpas."] },
  ] },
  resumo: {
    itens: [
      { t: "Micróbios", f: "pequenos demais para ver", ex: "Estão em todo lugar. A maioria não faz mal, mas alguns causam doenças." },
      { t: "Lavar as mãos", f: "água e sabão", ex: "Antes de comer, depois do banheiro e ao chegar da rua." },
      { t: "Dentes", f: "escova, pasta e fio", ex: "Depois das refeições e antes de dormir. Doce, só de vez em quando." },
      { t: "Banho", f: "corpo, cabelo e unhas", ex: "Tirar suor e sujeira. Unhas curtas e limpas." },
      { t: "Corpo forte", f: "comida, água, sono e brincar", ex: "Comida de verdade, água quando tem sede e uma boa noite de sono." },
      { t: "Cuidar de todos", f: "espirro, vacina e consulta", ex: "Espirro no cotovelo, vacina em dia, médico e dentista." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Mão que parece limpa pode ter micróbios: eles são pequenos demais para ver." },
      { cor: "#f4a6c0", d: "Só água não basta: é o sabão, com a esfregação, que tira a sujeira." },
      { cor: "#a9d3f5", d: "Ficar doente não é culpa de ninguém. Os cuidados diminuem as chances." },
    ],
    habs: { quando: "Quando lavar", objeto: "Objetos da higiene", faz: "Hábitos saudáveis", protege: "Proteger os outros", estacao: "Casa saudável", mundo: "Saúde no mundo", lab: "Oficina" },
    links: [["/apostilas/maos-limpas-dentes-fortes", "📘 Apostila Mãos Limpas, Dentes Fortes, com o treino diário"], ["/trilhas/ciencias/1-ano#tema-2", "🗺️ A fase 2 na trilha de Ciências da Alfabetização"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function HigieneViva() { return <VivaAlfa d={DADOS} />; }
