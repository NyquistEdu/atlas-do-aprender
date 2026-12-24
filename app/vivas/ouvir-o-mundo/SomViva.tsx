"use client";
import { VivaAlfa, montarRodada, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import type { ItemVitrine } from "@/components/viva/Vitrine3D";

const AGUDOS: ItemVitrine[] = [{ e: "🐦", rot: "passarinho" }, { e: "🪈", rot: "apito" }, { e: "🔔", rot: "sininho" }, { e: "🐭", rot: "ratinho" }];
const GRAVES: ItemVitrine[] = [{ e: "🥁", rot: "tambor grande" }, { e: "🦁", rot: "rugido do leão" }, { e: "⛈️", rot: "trovão" }, { e: "🚢", rot: "buzina de navio" }];
const PERIGO: ItemVitrine[] = [{ e: "🎧", rot: "fone no volume máximo" }, { e: "🧨", rot: "rojão perto" }, { e: "🔊", rot: "caixa de som colada no ouvido" }, { e: "🦻", rot: "cotonete dentro do ouvido" }];
const CUIDADO: ItemVitrine[] = [{ e: "🔉", rot: "volume baixo" }, { e: "🦺", rot: "protetor auricular" }, { e: "🤫", rot: "pausas no silêncio" }, { e: "🩺", rot: "consulta ao médico" }];
const VIBRA: ItemVitrine[] = [{ e: "🎸", rot: "corda do violão" }, { e: "🥁", rot: "pele do tambor" }, { e: "📏", rot: "régua na mesa" }, { e: "🗣️", rot: "pregas vocais" }];
const PARADO: ItemVitrine[] = [{ e: "🧱", rot: "tijolo parado" }, { e: "📕", rot: "livro fechado" }, { e: "🪨", rot: "pedra" }];

const MISSOES: MissaoAlfa[] = [
  { id: "so-vibra", hist: "Experimento: segure uma régua na beira da mesa e dê um peteleco na ponta solta.", dica: "Todo som nasce de algo que vibra.",
    itens: [{ e: "📏", rot: "régua" }, { e: "〰️", rot: "vibração" }, { e: "🔊", rot: "som" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "O que a régua faz?", op: ["vibra, tremendo bem rápido", "fica parada", "derrete"], certa: "vibra, tremendo bem rápido", diz: "A régua vibra." },
      { p: "Quando a régua para de vibrar, o som…", op: ["para também", "fica mais forte", "continua para sempre"], certa: "para também", diz: "Sem vibração, sem som." },
      { p: "Então todo som nasce de…", op: ["uma vibração", "uma luz", "um cheiro"], certa: "uma vibração", diz: "Todo som nasce de uma vibração." }], fim: "Som é vibração." },
  { id: "so-viaja", hist: "O vovô fez um telefone de lata: duas latas e um barbante bem esticado.", dica: "O som viaja pelo ar, pela água e pelos sólidos.",
    itens: [{ e: "🥫", rot: "lata 1" }, { e: "🧵", rot: "barbante esticado" }, { e: "🥫", rot: "lata 2" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "Quando falamos na lata, ela…", op: ["vibra", "esquenta", "acende"], certa: "vibra", diz: "A voz faz a lata vibrar." },
      { p: "A vibração passa pelo…", op: ["barbante esticado", "chão só", "nada"], certa: "barbante esticado", diz: "O som viaja pelo barbante, um sólido." },
      { p: "O som também viaja pela água?", op: ["sim", "não"], certa: "sim", diz: "Sim: debaixo d'água também ouvimos sons." }], fim: "O som viaja pelo ar, pela água e pelos sólidos." },
  { id: "so-grave", hist: "No xilofone de copos: um copo quase cheio de água e um quase vazio. Bata com uma colher.", dica: "Agudo é fininho; grave é grosso.",
    itens: [{ e: "🥛", rot: "copo quase cheio" }, { e: "🥃", rot: "copo quase vazio" }, { e: "🎸", rot: "corda fina e corda grossa" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "O passarinho tem um som…", op: ["agudo, fininho", "grave, grosso"], certa: "agudo, fininho", diz: "Passarinho: agudo." },
      { p: "O tambor grande tem um som…", op: ["grave", "agudo"], certa: "grave", diz: "Tambor grande: grave." },
      { p: "No violão, a corda mais fina faz som…", op: ["mais agudo", "mais grave"], certa: "mais agudo", diz: "Corda fina: agudo. Corda grossa: grave." }], fim: "Grave ou agudo é diferente de forte ou fraco." },
  { id: "so-ouve", hist: "O som entra pela orelha e faz vibrar uma pele fininha lá dentro: o tímpano.", dica: "O ouvido leva a vibração até o cérebro.",
    itens: [{ e: "🔊", rot: "som" }, { e: "👂", rot: "orelha e tímpano" }, { e: "🧠", rot: "cérebro" }], marca: [[0], [0, 1], [0, 1, 2]],
    passos: [{ p: "O som entra pela…", op: ["orelha", "boca", "mão"], certa: "orelha", diz: "Entra pela orelha." },
      { p: "Lá dentro, o tímpano…", op: ["vibra", "fica parado", "acende"], certa: "vibra", diz: "O tímpano vibra." },
      { p: "Quem entende o som?", op: ["o cérebro", "o pé", "o tímpano sozinho"], certa: "o cérebro", diz: "A mensagem vai até o cérebro, que entende o som." }], fim: "Cuide dos ouvidos: volume baixo e nada dentro da orelha." },
];

const RODADAS = [
  () => montarRodada("Toque nos sons agudos (fininhos).", AGUDOS, GRAVES, 3, 3, "Passarinho, apito e sininho são agudos."),
  () => montarRodada("Toque nos sons graves (grossos).", GRAVES, AGUDOS, 3, 3, "Tambor grande, trovão e rugido são graves."),
  () => montarRodada("Toque no que pode machucar os ouvidos.", PERIGO, CUIDADO, 3, 3, "Som muito alto e objetos dentro da orelha fazem mal."),
  () => montarRodada("Toque no que está vibrando e fazendo som.", VIBRA, PARADO, 3, 2, "Corda, pele do tambor, régua e voz vibram."),
];

export const DADOS: DadosAlfa = {
  slug: "ouvir-o-mundo", titulo: "Ouvir o Mundo", kick: "Ciências · 3º ano · Fase 2", materia: "cie", serie: "3º ano",
  formula: "vibração → viaja → ouvido → cérebro", mao: "som e vibração: grave e agudo, forte e fraco, e cuidar da audição",
  desc: { 2: "experimentos de som em 3D", 3: "4 jogos relâmpago", 4: "a banda dos sons", 5: "rua, piscina, show e escola", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "A banda dos sons", curto: "Banda", icone: "🎵" },
  capa: [
    { itens: [{ e: "📏", rot: "régua" }, { e: "〰️", rot: "vibração" }, { e: "🔊", rot: "som" }], marcados: [1], legenda: "Todo som nasce de uma vibração." },
    { itens: [{ e: "🥫", rot: "lata" }, { e: "🧵", rot: "barbante" }, { e: "🥫", rot: "lata" }], marcados: [1], legenda: "O som viaja até por um barbante." },
    { itens: [{ e: "🐦", rot: "agudo" }, { e: "🥁", rot: "grave" }], marcados: [], legenda: "Grave ou agudo?" },
    { itens: [{ e: "👂", rot: "ouvido" }, { e: "🔉", rot: "volume baixo" }], marcados: [0], legenda: "Cuide dos seus ouvidos." },
  ],
  oficina: { titulo: "Oficina: o laboratório do som", sub: "Faça os experimentos com régua, latas e copos. A cena 3D acende a cada resposta.", missoes: MISSOES, aoVivo: "Bancada em 3D · ao vivo" },
  jogos: [
    { id: "vibra", titulo: "De onde vem o som?", sub: "Tudo que soa vibra.", icone: "〰️", hab: "vibra", banco: [
      ["🎸", "No violão, o som vem da…", "corda vibrando", ["madeira parada", "tinta"], "A corda vibra."],
      ["🗣️", "Quando falamos, vibram as…", "pregas vocais na garganta", ["unhas", "orelhas"], "Ponha a mão no pescoço e sinta."],
      ["🥁", "O arroz pula em cima do tambor porque a pele…", "vibra", ["esquenta", "molha"], "A pele do tambor vibra."],
      ["🔕", "Se seguramos o sino para ele não vibrar, o som…", "para", ["fica mais forte", "vira luz"], "Sem vibração, sem som."],
    ] },
    { id: "viaja", titulo: "Por onde viaja?", sub: "Ar, água e sólidos.", icone: "🌊", hab: "viaja", banco: [
      ["🏊", "Debaixo d'água dá para ouvir?", "sim, o som viaja na água", ["não, nunca"], "O som viaja na água."],
      ["🧱", "Ouvimos o vizinho pela parede porque o som…", "viaja pelos sólidos", ["não passa por nada", "vira luz"], "O som atravessa sólidos."],
      ["🌬️", "Normalmente o som chega até nós pelo…", "ar", ["fogo", "vazio"], "Pelo ar."],
      ["🚀", "No espaço, onde não há ar, o som…", "não viaja", ["viaja mais rápido", "fica colorido"], "Sem ar nem nada para vibrar, o som não viaja."],
    ] },
    { id: "tipos", titulo: "Grave, agudo, forte, fraco", sub: "Cada um é uma coisa.", icone: "🎚️", hab: "tipos", banco: [
      ["🐭", "O chiado do ratinho é…", "agudo", ["grave"], "Fininho: agudo."],
      ["⛈️", "O trovão é…", "grave", ["agudo"], "Grosso: grave."],
      ["🔊", "Aumentar o volume deixa o som…", "mais forte", ["mais agudo", "mais grave"], "Volume é forte ou fraco."],
      ["🤫", "Um cochicho é um som…", "fraco", ["forte"], "Cochicho: fraco."],
    ] },
    { id: "cuida", titulo: "Cuidar dos ouvidos", sub: "Audição para a vida toda.", icone: "👂", hab: "cuida", banco: [
      ["🎧", "Com fone de ouvido, o volume deve ser…", "baixo", ["no máximo", "o mais alto possível"], "Volume alto pode prejudicar a audição."],
      ["🦻", "Cotonete dentro do ouvido…", "não deve ser usado", ["limpa o tímpano", "é obrigatório"], "Pode machucar; limpe só a parte de fora."],
      ["🧨", "Perto de rojão, o melhor é…", "ficar longe e tampar os ouvidos", ["chegar perto", "segurar o rojão"], "Sons muito fortes machucam."],
      ["🩺", "Se o ouvido doer, devemos…", "procurar um médico", ["colocar objetos dentro", "aumentar o som"], "Dor de ouvido é caso de médico."],
    ] },
  ],
  estacao: { titulo: "Jogo de contexto: a banda dos sons", sub: "Ouça o pedido e toque nos certos na cena 3D.", icone: "🎵", gerar: (i) => RODADAS[i % RODADAS.length](), aoVivo: "Palco em 3D · toque nos itens" },
  mundo: { titulo: "No mundo: rua, piscina, show e escola", sub: "Os sons estão em toda parte. Acertar de primeira vale 3 estrelas.", selo: "ciência de verdade", mao: "Faça um telefone de lata com um adulto: fure o fundo de duas latas limpas (ou copos de papel), passe um barbante e dê um nó. Estique bem e converse com alguém.",
    situs: [
      { id: "rua", e: "🚑", titulo: "Na rua", lido: "A sirene da ambulância fica mais forte quando ela se aproxima.", texto: <p>Sirene chegando perto</p>, p: "Por que o som fica mais forte?", op: ["a fonte está mais perto", "a sirene derreteu", "o som parou"], certa: "a fonte está mais perto", explica: "Quanto mais perto, mais forte o som chega." },
      { id: "piscina", e: "🏊", titulo: "Na piscina", lido: "Debaixo d'água, Lucas ouviu o barulho da amiga batendo palmas na borda.", texto: <p>Ouvindo debaixo d'água</p>, p: "O que isso mostra?", op: ["o som viaja pela água", "a água faz barulho sozinha", "o som não existe"], certa: "o som viaja pela água", explica: "O som viaja pela água." },
      { id: "show", e: "🎤", titulo: "No show", lido: "Num show bem alto, Nina sentiu os ouvidos zumbindo.", texto: <p>Ouvidos zumbindo</p>, p: "O que ela deve fazer?", op: ["se afastar das caixas de som", "chegar mais perto", "colocar o dedo dentro do ouvido"], certa: "se afastar das caixas de som", explica: "Som muito forte pode machucar a audição." },
      { id: "escola", e: "🏫", titulo: "Na escola", lido: "Na aula de música, o professor apertou a corda do violão para ela vibrar mais rápido.", texto: <p>Corda mais esticada</p>, p: "O som ficou…", op: ["mais agudo", "mais grave", "sem som"], certa: "mais agudo", explica: "Corda mais esticada vibra mais rápido: som mais agudo." },
    ] },
  desafio: { chefe: "o Barulhão", emoji: "📢", sub: "Ele quer deixar o mundo barulhento demais! Mostre que você entende o som.", questoes: [
    { cena: "📏", texto: "Todo som nasce de…", op: ["uma vibração", "uma luz", "um cheiro"], certa: 0, hab: "vibra", passos: ["A régua treme.", "O tremor é a vibração.", "Som é vibração!"] },
    { cena: "🥫🧵🥫", texto: "No telefone de lata, o som passa pelo…", op: ["barbante", "vento só", "pensamento"], certa: 0, hab: "viaja", passos: ["A lata vibra.", "A vibração passa para o barbante.", "Chega na outra lata!"] },
    { cena: "🐦", texto: "O canto do passarinho é…", op: ["agudo", "grave", "sem som"], certa: 0, hab: "tipos", passos: ["É um som fininho.", "Fininho é agudo.", "Agudo!"] },
    { cena: "🔊", texto: "Aumentar o volume deixa o som…", op: ["mais forte", "mais agudo", "mais grave"], certa: 0, hab: "tipos", passos: ["Volume não muda grave e agudo.", "Muda a força do som.", "Mais forte!"] },
    { cena: "🎧", texto: "Como usar fone de ouvido?", op: ["com volume baixo", "no volume máximo", "dormindo com ele alto"], certa: 0, hab: "cuida", passos: ["Som alto machuca o ouvido.", "O dano pode ser para sempre.", "Volume baixo!"] },
  ] },
  resumo: {
    itens: [
      { t: "Vibração", f: "todo som nasce dela", ex: "Régua, corda, tambor, voz." },
      { t: "O som viaja", f: "ar, água e sólidos", ex: "No espaço vazio, não viaja." },
      { t: "Grave e agudo", f: "grosso ou fininho", ex: "Tambor grande é grave; passarinho é agudo." },
      { t: "Forte e fraco", f: "o volume", ex: "Grito é forte; cochicho é fraco." },
      { t: "Como ouvimos", f: "orelha → tímpano → cérebro", ex: "O tímpano vibra e o cérebro entende." },
      { t: "Cuidar da audição", f: "volume baixo", ex: "Nada dentro do ouvido; dor é caso de médico." },
    ],
    pegadinhas: [
      { cor: "#f7d65a", d: "Agudo não é o mesmo que forte: um apito baixinho continua agudo." },
      { cor: "#f4a6c0", d: "O som não viaja só pelo ar: água e paredes também levam o som." },
      { cor: "#a9d3f5", d: "Cotonete não é para dentro do ouvido: pode empurrar a cera e machucar." },
    ],
    habs: { vibra: "Vibração", viaja: "Como o som viaja", tipos: "Grave, agudo, forte, fraco", cuida: "Cuidar dos ouvidos", estacao: "A banda dos sons", mundo: "Sons no mundo", lab: "Oficina" },
    links: [["/apostilas/ouvir-o-mundo", "📘 Apostila Ouvir o Mundo, com o treino diário"], ["/trilhas/ciencias/3-ano#tema-2", "🗺️ A fase 2 na trilha de Ciências do 3º ano"], ["/vivas", "✨ Outros Laboratórios"]],
  },
};

export default function SomViva() { return <VivaAlfa d={DADOS} />; }
