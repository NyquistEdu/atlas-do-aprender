/** Alfabeto do Laboratório "Ouvir as Letras": cada letra, seu som e palavras que começam com ela. */
export type Palavra = { p: string; e: string; l: string };
export type Letra = { L: string; nome: string; som: string; chave: Palavra; vogal: boolean };

const w = (p: string, e: string): Palavra => ({ p, e, l: p.normalize("NFD").charAt(0).toUpperCase() });

export const LETRAS: Letra[] = [
  ["A", "a", "aaa, de abelha", w("abelha", "🐝"), true], ["B", "bê", "b, de bola", w("bola", "⚽"), false],
  ["C", "cê", "k, de casa", w("casa", "🏠"), false], ["D", "dê", "d, de dado", w("dado", "🎲"), false],
  ["E", "é", "éee, de elefante", w("elefante", "🐘"), true], ["F", "efe", "fff, de foca", w("foca", "🦭"), false],
  ["G", "gê", "g, de gato", w("gato", "🐱"), false], ["H", "agá", "não tem som: hipopótamo começa com o som do I", w("hipopótamo", "🦛"), false],
  ["I", "i", "iii, de ilha", w("ilha", "🏝️"), true], ["J", "jota", "jjj, de jacaré", w("jacaré", "🐊"), false],
  ["K", "cá", "k, de kiwi", w("kiwi", "🥝"), false], ["L", "ele", "lll, de lua", w("lua", "🌙"), false],
  ["M", "eme", "mmm, de macaco", w("macaco", "🐒"), false], ["N", "ene", "nnn, de navio", w("navio", "🚢"), false],
  ["O", "ó", "óoo, de ovo", w("ovo", "🥚"), true], ["P", "pê", "p, de pato", w("pato", "🦆"), false],
  ["Q", "quê", "k, de queijo", w("queijo", "🧀"), false], ["R", "erre", "rrr, de rato", w("rato", "🐭"), false],
  ["S", "esse", "sss, de sapo", w("sapo", "🐸"), false], ["T", "tê", "t, de tomate", w("tomate", "🍅"), false],
  ["U", "u", "uuu, de uva", w("uva", "🍇"), true], ["V", "vê", "vvv, de vaca", w("vaca", "🐄"), false],
  ["W", "dáblio", "u, de waffle", w("waffle", "🧇"), false], ["X", "xis", "xxx, de xícara", w("xícara", "☕"), false],
  ["Y", "ípsilon", "i, de yoga", w("yoga", "🧘"), false], ["Z", "zê", "zzz, de zebra", w("zebra", "🦓"), false],
].map(([L, nome, som, chave, vogal]) => ({ L, nome, som, chave, vogal } as Letra));

/** Mais palavras para os jogos (só letras de som bem claro no começo). */
export const PALAVRAS: Palavra[] = [
  ...LETRAS.filter((x) => !"HKWYQX".includes(x.L)).map((x) => x.chave),
  w("avião", "✈️"), w("abacaxi", "🍍"), w("banana", "🍌"), w("boi", "🐂"), w("cavalo", "🐴"), w("dente", "🦷"), w("estrela", "⭐"),
  w("flor", "🌸"), w("foguete", "🚀"), w("girafa", "🦒"), w("janela", "🪟"), w("leão", "🦁"), w("livro", "📖"), w("maçã", "🍎"), w("mão", "✋"),
  w("nuvem", "☁️"), w("nariz", "👃"), w("olho", "👁️"), w("pipa", "🪁"), w("pão", "🍞"), w("relógio", "⏰"), w("sol", "☀️"), w("sorvete", "🍦"),
  w("tartaruga", "🐢"), w("tigre", "🐯"), w("urso", "🐻"), w("vela", "🕯️"), w("zero", "0️⃣"), w("dinossauro", "🦕"), w("bota", "👢"), w("mala", "🧳"),
];
export const letra = (L: string) => LETRAS.find((x) => x.L === L)!;
export const rotulo = (x: Palavra) => `${x.e} ${x.p}`;
/** Fala o nome da letra com uma palavra-chave, do jeito que se ensina: "M de macaco". */
export const falaLetra = (L: string) => `${L}, de ${letra(L).chave.p}`;
/** Letras que as crianças costumam confundir, para alternativas difíceis. */
export const PARECIDAS: Record<string, string[]> = {
  b: ["d", "p", "q"], d: ["b", "q", "p"], p: ["q", "b", "d"], q: ["p", "d", "b"], m: ["n", "w", "u"], n: ["m", "u", "h"],
  u: ["n", "v", "w"], f: ["t", "l", "j"], t: ["f", "l", "i"], e: ["a", "o", "c"], a: ["o", "e", "d"], g: ["q", "j", "p"], j: ["i", "l", "g"], h: ["n", "b", "k"],
};
