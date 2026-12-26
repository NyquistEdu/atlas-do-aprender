import { inteiro, papel, riscar, sorteio, tinta, type Papel } from "./nucleo";
import { alturasPauta, larguraPalavra, percursoPalavra } from "./tracados";

export const fontes = { bastaoMaiuscula: "Bastão maiúscula", bastaoMinuscula: "Bastão minúscula", cursivaMaiuscula: "Cursiva maiúscula", cursivaMinuscula: "Cursiva minúscula", cursivaNatural: "Cursiva com capitalização natural" };
export const modosEscrita = { solida: "Letra sólida", cinza: "Letra cinza para cobrir", pontos: "Pontilhado no percurso", contorno: "Contorno vazado", vazias: "Modelo seguido de linhas vazias", modeloPontos: "Modelo seguido de linhas pontilhadas", misto: "Modelo, pontilhado e escrita livre" };
export const pautas = { simples: "Linha simples", dupla: "Linha dupla", tres: "Pauta de três linhas", quatro: "Pauta de quatro linhas", tracejada: "Linha central tracejada", nenhuma: "Folha sem pauta" };
export const exemplos = ["Ana", "Mariana", "João", "Educação", "Açúcar", "Coração", "Pão", "Aprender é uma aventura.", "O cachorro brinca no jardim."];
export const entradasEscrita = { texto: "Nome, palavra, lista ou texto livre", exemplos: "Exemplos do Atlas", alfabeto: "Alfabeto completo", numeros: "Números de 0 a 9", silabas: "Família silábica", inicial: "Palavras pela letra inicial" };
export const inicial = {
  A:"Abelha, árvore, amigo", B:"Bola, baleia, boca", C:"Cavalo, casa, céu", D:"Dado, dedo, doce", E:"Escola, estrela, elefante", F:"Foca, fada, flor",
  G:"Gato, gelo, gota", H:"Horta, hora, hoje", I:"Ilha, igreja, ideia", J:"Janela, joaninha, jardim", K:"Kiwi, karaokê, kit", L:"Lua, livro, lago",
  M:"Mala, mão, mapa", N:"Ninho, nuvem, navio", O:"Ovo, orelha, onda", P:"Pão, pato, pipoca", Q:"Queijo, quadro, quintal", R:"Rato, rosa, rio",
  S:"Sapo, sino, sol", T:"Tatu, trem, tomate", U:"Uva, unha, urso", V:"Vaca, vela, vento", W:"Web, wi-fi, watt", X:"Xícara, xale, xadrez",
  Y:"Yoga, yakisoba, Yorkshire", Z:"Zebra, zíper, zoológico",
};
export const familias = { B:"ba be bi bo bu", C:"ca ce ci co cu", D:"da de di do du", F:"fa fe fi fo fu", G:"ga ge gi go gu", J:"ja je ji jo ju", L:"la le li lo lu", M:"ma me mi mo mu", N:"na ne ni no nu", P:"pa pe pi po pu", R:"ra re ri ro ru", S:"sa se si so su", T:"ta te ti to tu", V:"va ve vi vo vu", Z:"za ze zi zo zu" };
export type Caligrafia = Papel & {
  entrada: keyof typeof entradasEscrita; texto: string; exemplo: number; letra: keyof typeof inicial; familia: keyof typeof familias;
  fonte: keyof typeof fontes; modo: keyof typeof modosEscrita; pauta: keyof typeof pautas; tamanho: number; linhas: number; repeticoes: number; espaco: number; cor: string; instrucoes: boolean; completar?: boolean;
};
export function textoDaAtividade(c: Caligrafia, seed: string) {
  if (c.entrada === "alfabeto") return "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z";
  if (c.entrada === "numeros") return "0 1 2 3 4 5 6 7 8 9";
  if (c.entrada === "exemplos") return exemplos[c.exemplo] ?? sorteio(seed).escolher(exemplos);
  if (c.entrada === "silabas") return familias[c.familia];
  if (c.entrada === "inicial") return inicial[c.letra];
  return c.texto;
}
export function linhasCaligrafia(c: Caligrafia, seed: string, largura: number) {
  const valor = textoDaAtividade(c, seed)?.normalize("NFC").trim();
  if (!valor || valor.length > 240) throw new Error("Digite de 1 a 240 caracteres ou escolha um exemplo.");
  const escala = inteiro(c.tamanho, 8, 24, "Altura da letra") / 10;
  const espaco = inteiro(c.espaco, 1, 4, "Espaçamento");
  const repeticoes = inteiro(c.repeticoes, 1, 5, "Repetições");
  const ligado = c.fonte.startsWith("cursiva");
  const transformar = (s: string) => c.fonte.endsWith("Maiuscula") ? s.toUpperCase() : c.fonte.endsWith("Minuscula") ? s.toLowerCase() : s;
  const medir = (s: string) => larguraPalavra(s, ligado, espaco) * escala;
  const lacuna = (4 + espaco) * escala;
  const grupos: string[][] = [];
  const fontes = Array.from({ length: repeticoes }, () => transformar(valor)).join("   ").split(/\r?\n/);
  for (const paragrafo of fontes) {
    let linha: string[] = [], ocupado = 0;
    for (const palavra of paragrafo.trim().split(/\s+/).filter(Boolean)) {
      const medida = medir(palavra);
      if (medida > largura) throw new Error("Uma palavra é larga demais para a folha. Reduza o tamanho da letra ou use a orientação paisagem.");
      if (ocupado + (linha.length ? lacuna : 0) + medida > largura) { grupos.push(linha); linha = []; ocupado = 0; }
      ocupado += (linha.length ? lacuna : 0) + medida;
      linha.push(palavra);
    }
    if (linha.length) grupos.push(linha);
  }
  return { grupos, ligado, lacuna, escala, espaco };
}
export function gerarCaligrafia(c: Caligrafia, seed: string) {
  const titulo = "Caligrafia Personalizada";
  const f = papel(c, "/geradores/caligrafia", titulo, "ESCRITA");
  const linhas = inteiro(c.linhas, 1, 40, "Linhas por atividade");
  if (!fontes[c.fonte] || !modosEscrita[c.modo] || !pautas[c.pauta]) throw new Error("Selecione um estilo de escrita válido.");
  const { grupos, ligado, lacuna, escala, espaco } = linhasCaligrafia(c, seed, f.w - 2 * f.m - 4);
  const [topo, meio, , fundo] = alturasPauta[ligado ? "cursiva" : "forma"];
  const altura = (13.5 + fundo + 1.5) * escala + 3;
  const cor = c.economico || !/^#[0-9a-f]{6}$/i.test(c.cor) ? tinta : c.cor;
  const instrucao = !c.instrucoes ? "" : c.modo === "misto" ? "Observe a escrita. Passe o lápis pelos pontos e pratique sozinho nas últimas pautas."
    : c.modo === "solida" ? "Observe a forma das letras, a direção da escrita e o espaço entre as palavras."
    : "Observe as letras e pratique sobre os modelos ou nas pautas abaixo.";
  let pg = f.pagina("Atividade", instrucao, true);
  // O texto sempre se repete inteiro: linhas que não completam uma repetição viram pauta livre.
  const g = grupos.length;
  const partes = c.modo === "misto" ? 3 : ["vazias", "modeloPontos"].includes(c.modo) ? 2 : 1;
  const etapas = Math.max(linhas, g * partes);
  const comTexto = c.modo === "vazias" ? g : c.modo === "misto" ? Math.max(2, 1 + Math.round((etapas - g) * .55 / g)) * g : Math.floor(etapas / g) * g;
  const total = c.completar === false ? etapas : Infinity;
  for (let i = 0; i < total; i++) {
    if (total === Infinity && i >= etapas && pg.y + altura > f.limite) break;
    if (pg.y + altura > f.limite) pg = f.pagina("Atividade", instrucao, true);
    const base = pg.y + 13.5 * escala;
    const x = f.m + 2;
    const largura = f.w - f.m;
    const pautas = {
      nenhuma: [], simples: [0], dupla: [meio, 0], tres: [topo, meio, 0], quatro: [topo, meio, 0, fundo], tracejada: [topo, meio, 0, fundo],
    }[c.pauta];
    for (const altura of pautas) {
      const y = base + altura * escala;
      riscar(pg.comandos, [f.m, y], [largura, y], altura === 0 ? "#728397" : "#a6b3c4", altura === 0 ? .24 : .16, altura === meio && c.pauta === "tracejada" ? [1.2, 1.1] : undefined);
    }
    const modo = i >= comTexto ? "vazia" : c.modo === "misto" ? i < g ? "solida" : "pontos"
      : c.modo === "vazias" ? "solida"
      : c.modo === "modeloPontos" ? i < g ? "solida" : "pontos" : c.modo;
    if (modo !== "vazia") {
      let cursor = x;
      const segmentos = grupos[i % g].flatMap((palavra) => {
        const caminho = percursoPalavra(palavra, ligado, espaco, cursor, base, escala);
        cursor += larguraPalavra(palavra, ligado, espaco) * escala + lacuna;
        return caminho;
      });
      const espessura = Math.max(.32, (ligado ? .5 : .46) * escala) * (modo === "pontos" ? .82 : 1);
      pg.comandos.push({ tipo: "curva", segmentos, cor: modo === "cinza" ? "#a7a7a7" : cor,
        espessura: modo === "contorno" ? 1.35 * espessura : espessura,
        traco: modo === "pontos" ? [.01, (ligado ? .82 : .92) * escala] : undefined });
      if (modo === "contorno") pg.comandos.push({ tipo: "curva", segmentos, cor: "#ffffff", espessura: .7 * espessura });
    }
    pg.y += altura;
  }
  return f.doc;
}
