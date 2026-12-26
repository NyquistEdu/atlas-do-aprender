import { escrever, inteiro, papel, riscar, sorteio, tinta, type Dificuldade, type Papel } from "./nucleo";
export const modalidades = { adicao: "Adição", subtracao: "Subtração", multiplicacao: "Multiplicação", divisao: "Divisão", tabuada: "Tabuada específica", combinadas: "Operações combinadas", numeros: "Reconhecimento de números" };
export type Modalidade = keyof typeof modalidades;
export type Bingo = Papel & { operacao: Modalidade; ano: number; nivel: Dificuldade; min: number; max: number; tabela: number; quantidade: number; grade: number; livre: boolean; porFolha: number };
export type Chamada = { texto: string; resposta: number; termos: number[] };
export type Jogo = { cartelas: (number | null)[][]; chamadas: Chamada[]; grade: number };

/** Operações que fazem sentido em cada ano. */
export const operacaoServe = (operacao: Modalidade, ano: number) => ano >= ({ adicao: 1, subtracao: 1, numeros: 1, multiplicacao: 2, tabuada: 2, divisao: 3, combinadas: 4 })[operacao];

/** Contas possíveis, agrupadas pelo resultado. */
function contasPorResultado(c: Pick<Bingo, "operacao" | "ano" | "nivel">, minimo: number, maximo: number, tabuada: number) {
  const normal = c.nivel === "facil" ? [0, 10, 20, 50, 100, 100][c.ano] : c.nivel === "medio" ? [0, 20, 50, 100, 150, 200][c.ano] : [0, 30, 80, 150, 200, 200][c.ano];
  const fator = c.nivel === "facil" ? 6 : c.nivel === "medio" ? 10 : 12;
  const candidatos = new Map<number, Chamada[]>();
  function incluir(resposta: number, texto: string, termos: number[]) {
    if (resposta < minimo || resposta > maximo) return;
    const lista = candidatos.get(resposta) ?? [];
    lista.push({ texto, resposta, termos });
    candidatos.set(resposta, lista);
  }
  if (c.operacao === "numeros") for (let n = minimo; n <= Math.min(maximo, normal); n++) incluir(n, String(n), [n]);
  else if (c.operacao === "tabuada") for (let n = 0; n <= 12; n++) incluir(tabuada * n, tabuada + " × " + n, [tabuada, n]);
  else for (let a = 1; a <= normal; a++) {
    for (let b = 1; b <= Math.min(a, normal); b++) {
      if (c.operacao === "adicao" && a + b <= normal) incluir(a + b, a + " + " + b, [a, b]);
      if (c.operacao === "subtracao") incluir(a - b, a + " − " + b, [a, b]);
      if (c.operacao === "multiplicacao" && a <= fator && b <= fator) incluir(a * b, a + " × " + b, [a, b]);
      if (c.operacao === "divisao" && b >= 2 && b <= fator && a % b === 0) incluir(a / b, a + " ÷ " + b, [a, b]);
      if (c.operacao === "combinadas" && b <= fator && a <= fator) for (const d of [2, 3, 5]) {
        const combinado = a * b + d;
        if (combinado <= normal) incluir(combinado, "(" + a + " × " + b + ") + " + d, [a, b, d]);
      }
    }
  }
  return candidatos;
}
/** Todos os resultados que a operação dá nesse ano e nível, em ordem: usado para sugerir o intervalo. */
export const resultadosPossiveis = (c: Pick<Bingo, "operacao" | "ano" | "nivel" | "tabela">) => [...contasPorResultado(c, 0, 200, c.tabela).keys()].sort((a, b) => a - b);

export function montarBingo(c: Bingo, seed: string): Jogo {
  const r = sorteio("bingo:1:" + seed);
  inteiro(c.ano, 1, 5, "Ano");
  inteiro(c.quantidade, 1, 60, "Quantidade de cartelas");
  const grade = inteiro(c.grade, 3, 5, "Tamanho da cartela");
  inteiro(c.porFolha, 1, 4, "Cartelas por folha");
  const minimo = inteiro(c.min, 0, 200, "Menor resultado");
  const maximo = inteiro(c.max, minimo, 200, "Maior resultado");
  const tabuada = inteiro(c.tabela, 2, 12, "Tabuada");
  if (!modalidades[c.operacao]) throw new Error("Escolha uma operação válida.");
  if (!operacaoServe(c.operacao, c.ano)) {
    throw new Error("Escolha uma operação adequada ao ano ou selecione um ano mais avançado.");
  }
  const candidatos = contasPorResultado(c, minimo, maximo, tabuada);
  const vagas = grade ** 2 - (c.livre && grade % 2 === 1 ? 1 : 0);
  const numeros = r.misturar([...candidatos.keys()]);
  let combinacoes = 1;
  for (let i = 1; i <= vagas && combinacoes < c.quantidade; i++) combinacoes = combinacoes * (numeros.length - i + 1) / i;
  if (numeros.length < vagas || combinacoes + 1e-9 < c.quantidade) throw new Error(
    "Há " + numeros.length + " resultados possíveis para " + vagas + " casas por cartela. Amplie o intervalo, escolha uma cartela menor ou reduza a quantidade. Para tabuada específica, use 3 × 3.");
  const cartelas: Jogo["cartelas"] = [];
  const vistos = new Set<string>();
  const usos = new Map(numeros.map((n) => [n, 0]));
  const usados = new Set<number>();
  for (let i = 0; i < c.quantidade; i++) {
    const listar = (balancear: boolean) => {
      const ordem = r.misturar(numeros);
      if (balancear) ordem.sort((a, b) => usos.get(a)! - usos.get(b)!);
      return ordem.slice(0, vagas);
    };
    let valores = listar(true);
    const chave = () => [...valores].sort((a, b) => a - b).join(",");
    for (let tentativa = 0; vistos.has(chave()) && tentativa < 2048; tentativa++) valores = listar(tentativa < 64);
    if (vistos.has(chave())) throw new Error("A combinação está muito restrita. Amplie o intervalo de resultados.");
    vistos.add(chave());
    valores.forEach((n) => { usos.set(n, usos.get(n)! + 1); usados.add(n); });
    const cartela: (number | null)[] = r.misturar(valores);
    if (vagas < grade ** 2) cartela.splice((grade ** 2 - 1) / 2, 0, null);
    cartelas.push(cartela);
  }
  const chamadas = r.misturar([...usados]).map((n) => r.escolher(candidatos.get(n)!));
  return { cartelas, chamadas, grade };
}

export function gerarBingo(c: Bingo, seed: string) {
  const jogo = montarBingo(c, seed);
  const f = papel(c, "/geradores/bingo-matematico", "Bingo Matemático", modalidades[c.operacao].toUpperCase());
  const porFolha = c.porFolha;
  for (let i = 0; i < jogo.cartelas.length; i += porFolha) {
    const pg = f.pagina("Cartelas", "Marque o resultado de cada chamada. Faça uma linha, coluna ou diagonal para anunciar bingo.", true);
    const colunas = porFolha > 2 ? 2 : 1;
    const linhas = Math.ceil(porFolha / colunas);
    const largura = (f.w - f.m * 2) / colunas;
    const altura = (f.limite - pg.y) / linhas;
    jogo.cartelas.slice(i, i + porFolha).forEach((cartela, j) => {
      const tamanho = Math.min(105, largura - 8, altura - 15);
      const x = f.m + (j % colunas) * largura + (largura - tamanho) / 2;
      const y = pg.y + 6 + Math.floor(j / colunas) * altura;
      const cel = tamanho / jogo.grade;
      escrever(pg.comandos, x, y - 2, "Cartela " + String(i + j + 1).padStart(2, "0"), 4.2, { peso: "bold", cor: f.destaque });
      cartela.forEach((n, k) => {
        const xx = x + (k % jogo.grade) * cel;
        const yy = y + Math.floor(k / jogo.grade) * cel;
        pg.comandos.push({ tipo: "caixa", x: xx, y: yy, w: cel, h: cel, cor: tinta, fundo: n === null ? f.fundo : "#ffffff" });
        escrever(pg.comandos, xx + cel / 2, yy + cel * .62, n === null ? "LIVRE" : String(n), n === null ? cel * .16 : cel * .30, { peso: "bold", alinhar: "center" });
      });
      escrever(pg.comandos, x + tamanho, y + tamanho + 4, "atlasdoaprender.com.br", 2.4, { alinhar: "right" });
    });
  }
  const professor = f.pagina("Guia do professor", "Ensino Fundamental · " + c.ano + "º ano.");
  [
    "1. Distribua uma cartela diferente para cada criança.",
    "2. Recorte as chamadas ou use o sorteador digital desta mesma versão.",
    "3. Leia a chamada e dê tempo para todos calcularem.",
    "4. Cada criança marca o resultado, se ele aparecer na sua cartela.",
    "5. Confira os números marcados de quem anunciar bingo.",
    "6. Em uma segunda rodada, experimente jogar até completar toda a cartela.",
    "Código da versão: " + seed,
    "Se combinar linha, coluna ou diagonal, anuncie a regra antes de começar.",
    "As casas livres podem ser marcadas antes da primeira chamada.",
  ].forEach((frase) => { escrever(professor.comandos, f.m, professor.y, frase, 3.7); professor.y += 8; });
  for (const resposta of [false, true]) {
    const col = 4, por = 40;
    for (let i = 0; i < jogo.chamadas.length; i += por) {
      const pg = f.pagina(resposta ? "Gabarito do professor" : "Chamadas recortáveis", resposta ? "Confira o resultado das chamadas." : "Recorte nas linhas e misture as fichas antes de sortear.");
      const largura = (f.w - f.m * 2) / col;
      const altura = Math.min(19, (f.limite - pg.y) / 10);
      jogo.chamadas.slice(i, i + por).forEach((op, j) => {
        const x = f.m + j % col * largura, y = pg.y + Math.floor(j / col) * altura;
        pg.comandos.push({ tipo: "caixa", x, y, w: largura, h: altura, cor: "#a8b2bd", fundo: "#ffffff" });
        escrever(pg.comandos, x + largura / 2, y + altura * .47, op.texto, 3.8, { alinhar: "center", peso: "bold" });
        if (resposta) escrever(pg.comandos, x + largura / 2, y + altura * .77, "Resultado: " + op.resposta, 3.2, { alinhar: "center", cor: f.destaque });
        else riscar(pg.comandos, [x + 2, y + altura - 2], [x + largura - 2, y + altura - 2], "#dbe1e8", .15, [1, 1]);
      });
    }
  }
  return { doc: f.doc, jogo };
}
