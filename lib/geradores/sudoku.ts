import { escrever, inteiro, papel, riscar, sorteio, suave, tinta, type Comando, type Dificuldade, type Papel, type Ponto, type Segmento, type Sorteio } from "./nucleo";
import { circulo } from "./relogio";

export const tamanhosSudoku = { "4": "4 × 4, para começar", "6": "6 × 6, intermediário", "9": "9 × 9, tradicional" };
export const simbolosSudoku = { numeros: "Números", letras: "Letras", figuras: "Figuras para recortar e colar" };
export type ConfigSudoku = Papel & { tamanho: keyof typeof tamanhosSudoku; simbolos: keyof typeof simbolosSudoku; nivel: Dificuldade; quantidade: number; porFolha: number; gabarito: boolean };
/** Casas já preenchidas em cada nível. */
const dadas: Record<string, Record<Dificuldade, number>> = { "4": { facil: 9, medio: 7, dificil: 5 }, "6": { facil: 22, medio: 17, dificil: 13 }, "9": { facil: 44, medio: 36, dificil: 30 } };
const bloco = (n: number) => n === 4 ? [2, 2] : n === 6 ? [3, 2] : [3, 3]; // [colunas, linhas]

/** Conta soluções, parando na segunda: basta para saber se é única. */
export function solucoes(grade: number[], n: number, limite = 2): number {
  const [bc, bl] = bloco(n), g = [...grade];
  const linhas = Array(n).fill(0), colunas = Array(n).fill(0), blocos = Array(n).fill(0);
  const qual = (i: number) => { const l = Math.floor(i / n), c = i % n; return [l, c, Math.floor(l / bl) * (n / bc) + Math.floor(c / bc)] as const; };
  for (let i = 0; i < n * n; i++) if (g[i]) {
    const [l, c, b] = qual(i), bit = 1 << g[i];
    if ((linhas[l] | colunas[c] | blocos[b]) & bit) return 0;
    linhas[l] |= bit; colunas[c] |= bit; blocos[b] |= bit;
  }
  let total = 0;
  (function buscar() {
    let melhor = -1, opcoes = 0, menos = 99;
    for (let i = 0; i < n * n; i++) if (!g[i]) {
      const [l, c, b] = qual(i), usados = linhas[l] | colunas[c] | blocos[b];
      let q = 0; for (let v = 1; v <= n; v++) if (!(usados & (1 << v))) q++;
      if (q < menos) { menos = q; melhor = i; opcoes = usados; if (q < 2) break; }
    }
    if (melhor < 0) { total++; return; }
    const [l, c, b] = qual(melhor);
    for (let v = 1; v <= n && total < limite; v++) {
      const bit = 1 << v;
      if (opcoes & bit) continue;
      g[melhor] = v; linhas[l] |= bit; colunas[c] |= bit; blocos[b] |= bit;
      buscar();
      g[melhor] = 0; linhas[l] &= ~bit; colunas[c] &= ~bit; blocos[b] &= ~bit;
    }
  })();
  return total;
}
function completa(r: Sorteio, n: number) {
  const [bc, bl] = bloco(n);
  // Parte de uma grade válida e embaralha símbolos, linhas e colunas dentro dos blocos e os próprios blocos.
  const ordem = (faixas: number, dentro: number) => r.misturar(Array.from({ length: faixas }, (_, i) => i)).flatMap((f) => r.misturar(Array.from({ length: dentro }, (_, i) => f * dentro + i)));
  const linhas = ordem(n / bl, bl), colunas = ordem(n / bc, bc), simbolos = r.misturar(Array.from({ length: n }, (_, i) => i + 1));
  return linhas.flatMap((l) => colunas.map((c) => simbolos[(bc * (l % bl) + Math.floor(l / bl) + c) % n]));
}
export function montarSudoku(n: number, nivel: Dificuldade, r: Sorteio) {
  const alvo = dadas[String(n)][nivel];
  const resposta = completa(r, n), grade = [...resposta];
  let restam = n * n;
  for (const i of r.misturar(grade.map((_, j) => j))) {
    if (restam <= alvo) break;
    const antes = grade[i];
    grade[i] = 0;
    if (solucoes(grade, n) === 1) restam--; else grade[i] = antes;
  }
  return { grade, resposta };
}

const nomes = ["círculo", "quadrado", "triângulo", "estrela", "coração", "lua"];
const coresFig = ["#e98a73", "#7fb3e6", "#8fcf9f", "#f3cd5e", "#f09cc0", "#b3a1e6"];
export function figuraSudoku(cs: Comando[], v: number, x: number, y: number, r: number, eco: boolean) {
  const poli = (p: Ponto[]): Segmento[] => [...p.map((q, i): Segmento => ({ op: i ? "l" : "m", p: q })), { op: "h", p: [] }];
  const estrela = Array.from({ length: 10 }, (_, i): Ponto => { const a = i * Math.PI / 5, d = i % 2 ? r * .45 : r * 1.08; return [x + d * Math.sin(a), y - d * Math.cos(a)]; });
  const formas: Segmento[][] = [circulo(x, y, r * .9), poli([[x - r * .82, y - r * .82], [x + r * .82, y - r * .82], [x + r * .82, y + r * .82], [x - r * .82, y + r * .82]]), poli([[x, y - r], [x + r, y + r * .8], [x - r, y + r * .8]]), poli(estrela),
    [{ op: "m", p: [x, y + r * .95] }, { op: "c", p: [x - r * 1.6, y - r * .1, x - r * .8, y - r * 1.4, x, y - r * .45] }, { op: "c", p: [x + r * .8, y - r * 1.4, x + r * 1.6, y - r * .1, x, y + r * .95] }, { op: "h", p: [] }],
    [{ op: "m", p: [x + r * .35, y - r * .95] }, { op: "c", p: [x - r * 1.35, y - r * .9, x - r * 1.35, y + r * .9, x + r * .35, y + r * .95] }, { op: "c", p: [x - r * .35, y + r * .45, x - r * .35, y - r * .45, x + r * .35, y - r * .95] }, { op: "h", p: [] }]];
  cs.push({ tipo: "curva", segmentos: formas[v - 1], cor: tinta, espessura: .35, fundo: eco ? "#ffffff" : coresFig[v - 1] });
}

export function gerarSudoku(c: ConfigSudoku, seed: string) {
  if (!tamanhosSudoku[c.tamanho] || !simbolosSudoku[c.simbolos] || !dadas[c.tamanho][c.nivel]) throw new Error("Escolha o tamanho, os símbolos e a dificuldade.");
  const n = Number(c.tamanho);
  if (c.simbolos === "figuras" && n === 9) throw new Error("As figuras servem para os tamanhos 4 × 4 e 6 × 6.");
  const quantidade = inteiro(c.quantidade, 1, 24, "Quantidade de jogos");
  const porFolha = c.simbolos === "figuras" ? Math.min(2, c.porFolha) : c.porFolha;
  const r = sorteio("sudoku:1:" + seed);
  const vistos = new Set<string>();
  const jogos = Array.from({ length: quantidade }, () => {
    let j = montarSudoku(n, c.nivel, r);
    for (let t = 0; vistos.has(j.resposta.join("")) && t < 40; t++) j = montarSudoku(n, c.nivel, r);
    vistos.add(j.resposta.join(""));
    return j;
  });
  const f = papel(c, "/geradores/sudoku-infantil", "Sudoku", "RACIOCÍNIO LÓGICO");
  const largura = f.w - 2 * f.m, [bc, bl] = bloco(n), eco = Boolean(c.economico);
  const simbolo = (v: number) => c.simbolos === "letras" ? "ABCDEFGHI"[v - 1] : String(v);
  const lista = c.simbolos === "figuras" ? "as figuras " + nomes.slice(0, n - 1).join(", ") + " e " + nomes[n - 1] : c.simbolos === "letras" ? "as letras de A a " + simbolo(n) : "os números de 1 a " + n;
  const instrucao = "Complete com " + lista + ". Nenhum pode se repetir na mesma linha, na mesma coluna nem no mesmo bloco.";

  function desenhar(cs: Comando[], j: typeof jogos[number], x: number, y: number, lado: number, respondida: boolean) {
    const cel = lado / n;
    for (let i = 0; i < n * n; i++) {
      const cx = x + i % n * cel, cy = y + Math.floor(i / n) * cel, dada = j.grade[i] > 0;
      cs.push({ tipo: "caixa", x: cx, y: cy, w: cel, h: cel, cor: "#8d99a8", fundo: dada ? f.fundo : "#ffffff" });
      const v = respondida ? j.resposta[i] : j.grade[i];
      if (!v) continue;
      if (c.simbolos === "figuras") figuraSudoku(cs, v, cx + cel / 2, cy + cel / 2, cel * .32, eco);
      else escrever(cs, cx + cel / 2, cy + cel * .69, simbolo(v), cel * .56, { alinhar: "center", ...(dada ? { peso: "bold" as const } : { cor: f.destaque }) });
    }
    for (let i = 0; i <= n; i++) {
      if (i % bc === 0) riscar(cs, [x + i * cel, y], [x + i * cel, y + lado], tinta, .7);
      if (i % bl === 0) riscar(cs, [x, y + i * cel], [x + lado, y + i * cel], tinta, .7);
    }
  }
  function folhas(respondida: boolean, por: number) {
    for (let i = 0; i < jogos.length; i += por) {
      const pg = respondida ? f.pagina("Gabarito", "Material de apoio para a correção.") : f.pagina("Atividade", instrucao, true);
      const col = por > 2 ? 2 : 1, lin = Math.ceil(por / col);
      const recorte = c.simbolos === "figuras" && !respondida;
      const faltam = jogos.slice(i, i + por).flatMap((j) => j.resposta.filter((_, k) => !j.grade[k])).sort((a, b) => a - b);
      const tira = 11, linhasTira = recorte ? Math.ceil(faltam.length / 16) : 0;
      const area = f.limite - pg.y + 3 - (recorte ? linhasTira * tira + 9 : 0);
      const w = largura / col, h = area / lin, lado = Math.min(w - 8, h - 10, n === 4 ? 110 : 150);
      jogos.slice(i, i + por).forEach((j, k) => {
        const x = f.m + k % col * w + (w - lado) / 2, y = pg.y - 3 + Math.floor(k / col) * h + 6;
        escrever(pg.comandos, x, y - 2, "Jogo " + (i + k + 1), 3.8, { peso: "bold", cor: f.destaque });
        desenhar(pg.comandos, j, x, y, lado, respondida);
      });
      if (recorte) {
        const y = f.limite - linhasTira * tira;
        escrever(pg.comandos, f.m, y - 2, "Recorte as figuras que faltam e cole no lugar certo:", 3.6, { cor: suave });
        faltam.forEach((v, k) => {
          const x = f.m + k % 16 * tira, yy = y + Math.floor(k / 16) * tira;
          pg.comandos.push({ tipo: "caixa", x, y: yy, w: tira, h: tira, cor: "#a8b2bd", fundo: "#ffffff" });
          figuraSudoku(pg.comandos, v, x + tira / 2, yy + tira / 2, tira * .32, eco);
        });
      }
    }
  }
  folhas(false, porFolha);
  if (c.gabarito) folhas(true, 6);
  return f.doc;
}
