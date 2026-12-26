import { escrever, folhasDeQuestoes, inteiro, riscar, sorteio, tinta, type Comando, type Dificuldade, type Papel, type Questao, type Segmento } from "./nucleo";

export const temasFracoes = {
  inteiro: ["Inteiro e partes iguais", 3], termos: ["Numerador e denominador", 4],
  unitarias: ["Frações unitárias", 3], grafica: ["Representação gráfica", 4], identificar: ["Identificação de frações", 4],
  comparar: ["Comparação", 5], ordenar: ["Ordenação", 5], equivalentes: ["Frações equivalentes", 5],
  compor: ["Composição do inteiro", 3], quantidade: ["Frações de quantidades", 3],
  reta: ["Reta numérica", 4], impropria: ["Frações maiores que 1", 5], simplificar: ["Simplificação", 5],
  operacoes: ["Adição e subtração com mesmo denominador (desafio)", 5],
} as const;
export const figuras = { circulo: "Círculos", barra: "Barras", retangulo: "Retângulos", conjunto: "Conjuntos", malha: "Malhas", reta: "Retas numéricas" };
export type Figura = keyof typeof figuras;
export type TemaFracao = keyof typeof temasFracoes;
export type Fracao = readonly [numerador: number, denominador: number];
export type ConfigFracoes = Papel & { ano: number; nivel: Dificuldade; quantidade: number; tema: TemaFracao; figura: Figura; gabarito: boolean; comentar: boolean; desafio: boolean };
export const compararFracoes = ([a, b]: Fracao, [c, d]: Fracao) => Math.sign(a * d - b * c);
function mdc(a: number, b: number): number { return b ? mdc(b, a % b) : Math.abs(a); }
export function simplificar([n, d]: Fracao): Fracao {
  const divisor = mdc(n, d);
  return [n / divisor, d / divisor];
}
const ler = ([n, d]: Fracao) => n + "/" + d;

function setor(cx: number, cy: number, r: number, i: number, d: number): Segmento[] {
  const a = -Math.PI / 2 + 2 * Math.PI * i / d;
  const b = a + 2 * Math.PI / d;
  const k = 4 / 3 * Math.tan((b - a) / 4);
  const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
  const xf = cx + r * Math.cos(b), yf = cy + r * Math.sin(b);
  return [
    { op: "m", p: [cx, cy] }, { op: "l", p: [x, y] },
    { op: "c", p: [x - k * r * Math.sin(a), y + k * r * Math.cos(a), xf + k * r * Math.sin(b), yf - k * r * Math.cos(b), xf, yf] },
    { op: "h", p: [] },
  ];
}

export function desenhoFracao(cs: Comando[], x: number, y: number, largura: number, f: Fracao, tipo: Figura, eco: boolean, ocultarFracao = false) {
  const [n, d] = f;
  const cor = eco ? "#9a9a9a" : "#82ccb8";
  const inteiros = Math.max(1, Math.ceil(n / d));
  if (tipo === "reta") {
    const unidade = (largura - 8) / inteiros;
    const passo = unidade / d;
    const yy = y + 10;
    riscar(cs, [x, yy], [x + inteiros * unidade + 3, yy], tinta, .45);
    riscar(cs, [x + inteiros * unidade + 1, yy - 1.4], [x + inteiros * unidade + 3, yy], tinta);
    riscar(cs, [x + inteiros * unidade + 1, yy + 1.4], [x + inteiros * unidade + 3, yy], tinta);
    for (let i = 0; i <= d * inteiros; i++) {
      riscar(cs, [x + i * passo, yy - 1.6], [x + i * passo, yy + 1.6], tinta);
      if (i % d === 0) escrever(cs, x + i * passo, yy + 6, String(i / d), 3.2, { alinhar: "center" });
    }
    cs.push({ tipo: "circulo", x: x + n * passo, y: yy, r: 1.7, fundo: tinta });
    if (!ocultarFracao) escrever(cs, x + n * passo, yy - 4, ler(f), 3, { alinhar: "center" });
    return;
  }
  const espaco = Math.min(42, (largura - 5) / inteiros);
  for (let todo = 0; todo < inteiros; todo++) {
    const xx = x + todo * (espaco + 1);
    for (let i = 0; i < d; i++) {
      const fundo = todo * d + i < n ? cor : "#ffffff";
      if (tipo === "circulo") {
        const r = Math.min(9.5, espaco / 2 - 1);
        cs.push({ tipo: "curva", segmentos: setor(xx + r + .4, y + 11, r, i, d), fundo, cor: tinta, espessura: .28 });
      } else if (tipo === "conjunto") {
        cs.push({ tipo: "circulo", x: xx + 2 + (i % 5) * 4.6, y: y + 5 + Math.floor(i / 5) * 5, r: 1.8, fundo, cor: tinta });
      } else {
        const col = tipo === "malha" && d % 2 === 0 ? d / 2 : d;
        const larguraCelula = tipo === "malha" ? 4.2 : (espaco - 1) / col;
        const altura = tipo === "retangulo" ? 18 : tipo === "malha" ? 4.2 : 9;
        cs.push({ tipo: "caixa", x: xx + i % col * larguraCelula, y: y + 3 + Math.floor(i / col) * altura, w: larguraCelula, h: altura, fundo, cor: tinta });
      }
    }
  }
}
export function questoesFracoes(c: ConfigFracoes, seed: string): Questao[] {
  inteiro(c.ano, 3, 5, "Ano"); inteiro(c.quantidade, 1, 36, "Quantidade de questões");
  if (!temasFracoes[c.tema] || !figuras[c.figura] || c.ano < temasFracoes[c.tema][1] || (c.tema === "operacoes" && !c.desafio)) {
    throw new Error("Escolha um conteúdo disponível para o ano. Adição e subtração são um desafio opcional no 5º ano.");
  }
  const r = sorteio("fracoes:1:" + seed);
  const usadas = new Set<string>();
  // Sorteia de novo quando a fração já saiu; só repete se as opções acabarem.
  return Array.from({ length: c.quantidade }, () => {
    for (let tentativa = 0; ; tentativa++) {
      const { q, chave, igual } = criar();
      if ((usadas.has(chave) || igual) && tentativa < 60) continue;
      usadas.add(chave);
      return q;
    }
  });
  function criar() {
    const d = c.ano <= 4 ? r.escolher(c.nivel === "facil" ? [2, 4, 5] : [2, 3, 4, 5, 10]) : r.inteiro(2, c.nivel === "facil" ? 5 : 10);
    const n = c.tema === "unitarias" || (c.ano === 4 && c.tema === "reta") ? 1 : c.tema === "impropria" ? d + r.inteiro(1, d - 1) : r.inteiro(1, d - 1);
    const f: Fracao = [n, d];
    const d2 = c.nivel === "facil" ? d : r.inteiro(2, 10);
    const outra: Fracao = [r.inteiro(1, d2 - 1), d2];
    const mult = r.inteiro(2, 4);
    const equivalente: Fracao = [n * mult, d * mult];
    const ordem: Fracao[] = [f, outra, [r.inteiro(1, 3), 4]];
    const quantidade = d * r.inteiro(2, 7);
    const somar = r.inteiro(0, 1) === 0;
    const operando = somar ? r.inteiro(1, d - 1) : r.inteiro(1, n);
    const cmp = compararFracoes(f, outra);
    const dados: Record<TemaFracao, [string, string, string]> = {
      inteiro: ["Em quantas partes iguais o inteiro da figura foi dividido?", String(d), "Conte todas as partes, inclusive as que não estão destacadas."],
      termos: ["Indique o numerador e o denominador da fração que representa a parte destacada.", n + " e " + d, "O numerador conta as partes destacadas. O denominador indica o total de partes iguais de um inteiro."],
      unitarias: ["Escreva a fração que representa uma das " + d + " partes iguais.", ler(f), "Uma parte de um inteiro dividido em " + d + " partes iguais é " + ler(f) + "."],
      grafica: ["Divida um retângulo em " + d + " partes iguais e pinte " + n + " delas. Escreva a fração.", ler(f), "A figura deve ter " + d + " partes de mesma área e " + n + " preenchidas."],
      identificar: ["Que fração da figura está destacada?", ler(f), "Conte as " + n + " partes destacadas de um total de " + d + "."],
      comparar: ["Use <, = ou >: " + ler(f) + " _____ " + ler(outra) + ".", cmp === 0 ? "=" : cmp < 0 ? "<" : ">", "Compare " + n + " × " + d2 + " com " + outra[0] + " × " + d + ", usando um denominador comum."],
      ordenar: ["Ordene do menor ao maior. Use = quando houver equivalência: " + ordem.map(ler).join(", ") + ".", [...ordem].sort(compararFracoes).map((v, i, lista) => (i ? compararFracoes(lista[i - 1], v) === 0 ? " = " : " < " : "") + ler(v)).join(""), "Use referências como metade ou coloque as frações no mesmo denominador."],
      equivalentes: ["Complete para que as frações sejam iguais: " + ler(f) + " = _____/" + equivalente[1] + ".", String(equivalente[0]), "Multiplique numerador e denominador por " + mult + "."],
      compor: ["Há " + n + " partes destacadas de " + d + " iguais. Quantas faltam destacar para completar o inteiro?", String(d - n), "Subtraia " + n + " de " + d + "."],
      quantidade: ["Uma caixa tem " + quantidade + " botões. Quantos botões correspondem a " + (c.ano === 3 ? "1/" + d : ler(f)) + " da caixa?", String(quantidade / d * (c.ano === 3 ? 1 : n)), "Divida a quantidade em " + d + " grupos iguais" + (c.ano === 3 ? "." : " e conte " + n + " grupos.")],
      reta: ["Que fração indica o ponto marcado na reta?", ler(f), "Os intervalos de 0 a 1 são iguais. Conte " + n + " intervalos de um total de " + d + "."],
      impropria: ["Escreva como fração o total de partes destacadas, usando o mesmo inteiro como referência.", ler(f), "Há " + d + " partes no primeiro inteiro e " + (n - d) + " no segundo."],
      simplificar: ["Escreva " + ler(equivalente) + " na forma irredutível.", ler(simplificar(equivalente)), "Divida os dois termos pelo máximo divisor comum."],
      operacoes: ["Calcule " + ler(f) + (somar ? " + " : " − ") + ler([operando, d]) + " mantendo o denominador.", ler([n + (somar ? operando : -operando), d]), "As partes têm o mesmo tamanho. Calcule com os numeradores e mantenha o denominador."],
    };
    const [pergunta, resposta, explicacao] = dados[c.tema];
    const q: Questao = { pergunta, resposta, explicacao };
    const imagens: TemaFracao[] = ["inteiro", "termos", "unitarias", "identificar", "compor", "impropria", "comparar", "reta", "grafica"];
    if (imagens.includes(c.tema)) {
      q.desenho = (cs, x, y, largura, eco) => {
        if (c.tema === "grafica") { cs.push({ tipo: "caixa", x, y: y + 1, w: 75, h: 21, cor: tinta }); return; }
        const comparar = c.tema === "comparar";
        const tipo = c.tema === "reta" ? "reta" : c.figura === "reta" && ["inteiro", "termos", "compor", "impropria"].includes(c.tema) ? "barra" : c.figura;
        desenhoFracao(cs, x, y, comparar ? largura / 2 - 5 : largura, c.tema === "inteiro" ? [0, d] : f, tipo, eco, true);
        if (comparar) desenhoFracao(cs, x + largura / 2, y, largura / 2 - 5, outra, tipo, eco, true);
      };
    }
    return { q, chave: pergunta + "|" + ler(f), igual: c.tema === "comparar" && ler(f) === ler(outra) };
  }
}
export function gerarFracoes(c: ConfigFracoes, seed: string) {
  return folhasDeQuestoes(c, "/geradores/atividades-de-fracoes", "Atividades de Frações", "FRAÇÕES", c.ano, questoesFracoes(c, seed), c.gabarito, c.comentar);
}
