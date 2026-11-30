/**
 * Teste de consciência fonológica do Atlas (itens próprios, aplicados oralmente pelo adulto).
 * Oito habilidades, da mais fácil (rima, sílaba) à mais difícil (fonema), com 4 itens cada.
 * Tipos de item:
 *  - "escolha": a criança aponta uma das três figuras (a certa é sempre a primeira da lista; a tela embaralha);
 *  - "numero": a criança diz (ou bate palmas) quantos pedaços; o adulto toca no número que ela disse;
 *  - "oral": a criança responde falando; o adulto marca se acertou.
 */

export type Figura = { p: string; e: string }; // palavra e emoji
export type Item =
  | { t: "escolha"; alvo: Figura; opcoes: [Figura, Figura, Figura] }
  | { t: "numero"; alvo: Figura; certo: number }
  | { t: "oral"; diga: string; resposta: string; e?: string };

export type Habilidade = {
  id: string;
  nome: string;
  nivel: "silaba" | "fonema";
  instrucao: string; // o que o adulto diz antes de começar a parte
  pergunta: (i: Item) => string; // o que o adulto diz em cada item
  dica: string; // para o adulto, abaixo da pergunta
  itens: Item[];
};

const f = (p: string, e: string): Figura => ({ p, e });

export const HABILIDADES: Habilidade[] = [
  {
    id: "rima", nome: "Rimas", nivel: "silaba",
    instrucao: "Palavras que rimam terminam com o mesmo som, como PÃO e MÃO. Vou dizer uma palavra e você aponta a figura que rima com ela.",
    pergunta: (i) => (i.t === "escolha" ? `Qual rima com ${i.alvo.p}?` : ""),
    dica: "Diga as três palavras das figuras em voz alta antes de a criança escolher.",
    itens: [
      { t: "escolha", alvo: f("PÃO", "🍞"), opcoes: [f("MÃO", "✋"), f("PÉ", "🦶"), f("SOL", "☀️")] },
      { t: "escolha", alvo: f("GATO", "🐱"), opcoes: [f("PATO", "🦆"), f("BOLA", "⚽"), f("CASA", "🏠")] },
      { t: "escolha", alvo: f("JANELA", "🪟"), opcoes: [f("PANELA", "🍲"), f("CADEIRA", "🪑"), f("BONECA", "🪆")] },
      { t: "escolha", alvo: f("CORAÇÃO", "❤️"), opcoes: [f("AVIÃO", "✈️"), f("CAVALO", "🐴"), f("ESTRELA", "⭐")] },
    ],
  },
  {
    id: "contar", nome: "Contar sílabas", nivel: "silaba",
    instrucao: "As palavras têm pedaços. BOLA tem dois: BO-LA (bata duas palmas). Vou dizer uma palavra e você bate uma palma para cada pedaço.",
    pergunta: (i) => (i.t === "numero" ? `Quantos pedaços tem ${i.alvo.p}?` : ""),
    dica: "Diga a palavra inteira, sem separar. Toque no número de palmas que a criança bateu.",
    itens: [
      { t: "numero", alvo: f("SOL", "☀️"), certo: 1 },
      { t: "numero", alvo: f("CASA", "🏠"), certo: 2 },
      { t: "numero", alvo: f("SAPATO", "👞"), certo: 3 },
      { t: "numero", alvo: f("BORBOLETA", "🦋"), certo: 4 },
    ],
  },
  {
    id: "inicial", nome: "Sílaba do começo", nivel: "silaba",
    instrucao: "BOLA começa com BO. BOTA também começa com BO. Vou dizer uma palavra e você aponta a figura que começa com o mesmo pedaço.",
    pergunta: (i) => (i.t === "escolha" ? `Qual começa com o mesmo pedaço que ${i.alvo.p}?` : ""),
    dica: "Diga as três palavras das figuras em voz alta antes de a criança escolher.",
    itens: [
      { t: "escolha", alvo: f("BOLA", "⚽"), opcoes: [f("BOTA", "👢"), f("VACA", "🐄"), f("DADO", "🎲")] },
      { t: "escolha", alvo: f("MACACO", "🐒"), opcoes: [f("MALA", "🧳"), f("PEIXE", "🐟"), f("SAPO", "🐸")] },
      { t: "escolha", alvo: f("CAVALO", "🐴"), opcoes: [f("CAMA", "🛏️"), f("LUA", "🌙"), f("FOCA", "🦭")] },
      { t: "escolha", alvo: f("PIPOCA", "🍿"), opcoes: [f("PIRULITO", "🍭"), f("BANANA", "🍌"), f("GELO", "🧊")] },
    ],
  },
  {
    id: "juntar_s", nome: "Juntar sílabas", nivel: "silaba",
    instrucao: "Agora eu falo os pedaços devagar e você descobre a palavra. Por exemplo: BO... LA. Que palavra é? BOLA!",
    pergunta: (i) => (i.t === "oral" ? `Que palavra é: ${i.diga}?` : ""),
    dica: "Fale cada pedaço separado, com uma pausa de 1 segundo entre eles.",
    itens: [
      { t: "oral", diga: "CA... SA", resposta: "CASA", e: "🏠" },
      { t: "oral", diga: "SA... PA... TO", resposta: "SAPATO", e: "👞" },
      { t: "oral", diga: "BO... NE... CA", resposta: "BONECA", e: "🪆" },
      { t: "oral", diga: "TO... MA... TE", resposta: "TOMATE", e: "🍅" },
    ],
  },
  {
    id: "tirar", nome: "Tirar uma sílaba", nivel: "silaba",
    instrucao: "Vamos brincar de apagar um pedaço da palavra. SAPATO sem o SA fica... PATO!",
    pergunta: (i) => (i.t === "oral" ? i.diga : ""),
    dica: "Vale a resposta falada. Se ela repetir a palavra inteira, conte como erro e siga.",
    itens: [
      { t: "oral", diga: "Diga SOLDADO sem o SOL.", resposta: "DADO" },
      { t: "oral", diga: "Diga ESCOLA sem o ES.", resposta: "COLA" },
      { t: "oral", diga: "Diga BOLACHA sem o CHA.", resposta: "BOLA" },
      { t: "oral", diga: "Diga MACACO sem o MA.", resposta: "CACO" },
    ],
  },
  {
    id: "som", nome: "Som do começo", nivel: "fonema",
    instrucao: "Agora é o som, não o pedaço. FOGO começa com o som /fff/. FADA também começa com /fff/. Vou dizer uma palavra e você aponta a figura que começa com o mesmo som.",
    pergunta: (i) => (i.t === "escolha" ? `Qual começa com o mesmo som que ${i.alvo.p}?` : ""),
    dica: "Diga as três palavras devagar, alongando o primeiro som (fffada, vvvela). Não diga o nome da letra.",
    itens: [
      { t: "escolha", alvo: f("FOGO", "🔥"), opcoes: [f("FADA", "🧚"), f("VELA", "🕯️"), f("BOLO", "🎂")] },
      { t: "escolha", alvo: f("MOTO", "🏍️"), opcoes: [f("MEIA", "🧦"), f("NAVIO", "🚢"), f("PATO", "🦆")] },
      { t: "escolha", alvo: f("SAPO", "🐸"), opcoes: [f("SUCO", "🧃"), f("ZEBRA", "🦓"), f("GATO", "🐱")] },
      { t: "escolha", alvo: f("PATO", "🦆"), opcoes: [f("PERA", "🍐"), f("BOLA", "⚽"), f("DADO", "🎲")] },
    ],
  },
  {
    id: "juntar_f", nome: "Juntar sons", nivel: "fonema",
    instrucao: "Eu vou falar os sons de uma palavra, um de cada vez, e você junta. /sss/ /ooo/ /lll/... SOL!",
    pergunta: (i) => (i.t === "oral" ? `Que palavra é: ${i.diga}?` : ""),
    dica: "Fale o som, não o nome da letra: /sss/, e não “esse”. Uma pausa de 1 segundo entre os sons.",
    itens: [
      { t: "oral", diga: "/p/ /é/", resposta: "PÉ", e: "🦶" },
      { t: "oral", diga: "/l/ /u/ /a/", resposta: "LUA", e: "🌙" },
      { t: "oral", diga: "/m/ /a/ /l/ /a/", resposta: "MALA", e: "🧳" },
      { t: "oral", diga: "/f/ /o/ /k/ /a/", resposta: "FOCA", e: "🦭" },
    ],
  },
  {
    id: "separar", nome: "Separar sons", nivel: "fonema",
    instrucao: "Agora é ao contrário: eu digo a palavra e você fala os sons dela, um de cada vez. PÉ: /p/ /é/.",
    pergunta: (i) => (i.t === "oral" ? `Quais são os sons de ${i.diga}?` : ""),
    dica: "Vale se ela disser todos os sons na ordem certa, mesmo devagar. O nome das letras (“pê”, “é”) não vale: aqui conta o som.",
    itens: [
      { t: "oral", diga: "UVA", resposta: "/u/ /v/ /a/", e: "🍇" },
      { t: "oral", diga: "SOL", resposta: "/s/ /o/ /l/", e: "☀️" },
      { t: "oral", diga: "BOLA", resposta: "/b/ /o/ /l/ /a/", e: "⚽" },
      { t: "oral", diga: "GATO", resposta: "/g/ /a/ /t/ /o/", e: "🐱" },
    ],
  },
];

export type ResultadoCF = { id: string; data: string; crianca: string; idade: string; acertos: Record<string, (boolean | null)[]> };

export const pct = (v: (boolean | null)[] | undefined) => {
  const feitos = (v || []).filter((x) => x !== null);
  return feitos.length ? Math.round((feitos.filter(Boolean).length / (v || []).length) * 100) : 0;
};
export const media = (r: ResultadoCF, nivel: "silaba" | "fonema") => {
  const hs = HABILIDADES.filter((h) => h.nivel === nivel);
  return Math.round(hs.reduce((s, h) => s + pct(r.acertos[h.id]), 0) / hs.length);
};

export type PerfilCF = { id: "comecando" | "silabica" | "fonemica" | "pronta"; nome: string; desc: string };

export function perfilCF(r: ResultadoCF): PerfilCF {
  const s = media(r, "silaba"), fo = media(r, "fonema");
  const rima = pct(r.acertos.rima), contar = pct(r.acertos.contar);
  if (s < 60 || rima < 50 || contar < 50)
    return { id: "comecando", nome: "Brincando com os sons", desc: "A criança está começando a perceber que as palavras são feitas de sons: rimas e sílabas ainda pedem ajuda. É a fase de brincar muito com a linguagem falada, antes de cobrar letras. Parlendas, músicas, palmas nas sílabas e jogos de rima, todo dia, um pouquinho." };
  if (fo < 50)
    return { id: "silabica", nome: "Já domina as sílabas", desc: "Rimas e sílabas estão firmes. O próximo passo é perceber os sons menores, dentro da sílaba: o /p/ de PATO, o /m/ de MOTO. É aqui que as letras entram: cada letra representa um som." };
  if (fo < 80)
    return { id: "fonemica", nome: "Começando a ouvir os sons das letras", desc: "Além das sílabas, a criança já percebe alguns sons isolados. Falta firmar o juntar e o separar sons, que é exatamente o que ela faz ao ler (juntar) e ao escrever (separar). Vale ligar cada som à sua letra e começar a ler palavras curtas." };
  return { id: "pronta", nome: "Pronta para ler", desc: "A criança junta e separa os sons das palavras com segurança. A consciência fonológica deixou de ser obstáculo: agora é praticar a leitura de verdade, palavra por palavra, até ela ficar automática." };
}

export type Passo = { titulo: string; texto: string; href: string; botao: string; pago?: boolean };

export function passosCF(p: PerfilCF["id"]): Passo[] {
  const brincar: Passo = { titulo: "Brincar com as Palavras (grátis)", texto: "Apostila e treino diário de rimas, sílabas e sons, quase tudo falado. Começa do jeito mais leve.", href: "/apostilas/brincar-com-as-palavras", botao: "Ver a apostila grátis" };
  const labBrincar: Passo = { titulo: "Laboratório Brincar com as Palavras", texto: "Jogo no celular ou no computador para treinar rimas e sílabas, com a criança ouvindo cada palavra.", href: "/vivas/brincar-com-as-palavras", botao: "Abrir o Laboratório" };
  const ouvir: Passo = { titulo: "Ouvir as Letras", texto: "Kit com apostila e treino diário: o alfabeto, o som de cada letra e o traçado, com jogos para recortar.", href: "/apostilas/ouvir-as-letras", botao: "Conhecer o kit", pago: true };
  const labOuvir: Passo = { titulo: "Laboratório Ouvir as Letras", texto: "Jogo grátis para ligar cada letra ao seu som, ouvindo as palavras.", href: "/vivas/ouvir-as-letras", botao: "Abrir o Laboratório" };
  const primeiras: Passo = { titulo: "Primeiras Leituras", texto: "30 dias de 15 minutos: som das letras, sílabas, palavras e as primeiras frases, só com palavras que a criança consegue ler.", href: "/apostilas/primeiras-leituras", botao: "Conhecer o programa", pago: true };
  const fluencia: Passo = { titulo: "Teste de fluência leitora", texto: "Quando ela já lê algumas palavras, o teste mostra quantas palavras por minuto ela lê e com que precisão.", href: "/fluencia", botao: "Fazer o teste de fluência" };
  if (p === "comecando") return [brincar, labBrincar];
  if (p === "silabica") return [ouvir, labOuvir, brincar];
  if (p === "fonemica") return [primeiras, ouvir, labOuvir];
  return [fluencia, primeiras];
}
