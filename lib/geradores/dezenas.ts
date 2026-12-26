import { escrever, inteiro, papel, quebrar, riscar, sorteio, suave, tinta, type Comando, type Papel } from "./nucleo";

export const materiaisDezenas = { contar: "Contar o material dourado", desenhar: "Desenhar o número com material dourado", decompor: "Decompor: separar dezenas e unidades", compor: "Compor: descobrir o número", trocar: "Desafio das trocas: 10 unidades viram 1 dezena", recortar: "Material dourado para recortar" };
export const limitesDezenas = { "19": "Até 19", "50": "Até 50", "99": "Até 99", "999": "Até 999, com centenas" };
export type ConfigDezenas = Papel & { material: keyof typeof materiaisDezenas; ate: keyof typeof limitesDezenas; quantidade: number; gabarito: boolean };

export const ordens = (n: number) => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10] as const;
const conta = (n: number, um: string, varios: string) => n + " " + (n === 1 ? um : varios);
const cores = { c: "#f0cf7a", d: "#f0cf7a", u: "#f0cf7a", linha: "#8a6a1f" };

/** Placa, barra ou cubinho. `lado` é o tamanho de uma unidade. */
function peca(cs: Comando[], tipo: "c" | "d" | "u", x: number, y: number, lado: number, eco: boolean) {
  const [w, h] = tipo === "c" ? [10, 10] : tipo === "d" ? [1, 10] : [1, 1];
  const cor = eco ? tinta : cores.linha;
  cs.push({ tipo: "caixa", x, y, w: w * lado, h: h * lado, fundo: eco ? "#ffffff" : cores[tipo], cor });
  for (let i = 1; i < h; i++) riscar(cs, [x, y + i * lado], [x + w * lado, y + i * lado], cor, .12);
  for (let i = 1; i < w; i++) riscar(cs, [x + i * lado, y], [x + i * lado, y + h * lado], cor, .12);
}
/** Desenha o número: placas, depois barras, depois cubinhos em duas colunas de cinco. */
function desenharNumero(cs: Comando[], partes: readonly [number, number, number], x: number, y: number, lado: number, eco: boolean) {
  let cx = x;
  for (let i = 0; i < partes[0]; i++) { peca(cs, "c", cx + (i % 3) * 11 * lado, y + Math.floor(i / 3) * 11 * lado, lado, eco); }
  if (partes[0]) cx += Math.min(3, partes[0]) * 11 * lado + lado;
  for (let i = 0; i < partes[1]; i++) { peca(cs, "d", cx, y, lado, eco); cx += 1.7 * lado; }
  cx += partes[1] ? 1.4 * lado : 0;
  for (let i = 0; i < partes[2]; i++) peca(cs, "u", cx + Math.floor(i / 5) * 1.8 * lado, y + (i % 5) * 2 * lado + lado * .5, lado, eco);
}

/** Números sem repetir enquanto houver opção; evita que todos terminem em zero ou caiam na mesma dezena. */
export function numerosDezenas(ate: number, quantidade: number, seed: string, minimo = 11, serve: (n: number) => boolean = () => true) {
  const r = sorteio("dezenas:1:" + seed);
  const todos = Array.from({ length: ate - minimo + 1 }, (_, i) => minimo + i).filter(serve);
  const saida: number[] = [];
  while (saida.length < quantidade) {
    // Com centenas, metade das folhas inclui um zero no meio ou no fim, que é onde a criança costuma errar.
    const b = r.misturar(todos);
    const zeros = b.filter((n) => n % 10 === 0 || (n > 100 && Math.floor(n / 10) % 10 === 0));
    const outros = b.filter((n) => !zeros.includes(n));
    const lote = outros.flatMap((n, i) => i % 4 === 2 && zeros.length ? [n, zeros.pop()!] : [n]);
    saida.push(...lote, ...zeros);
  }
  return saida.slice(0, quantidade);
}

export type QuestaoDezenas = { linhas: string[]; resposta: string };
export function questoesDezenas(c: ConfigDezenas, seed: string): QuestaoDezenas[] {
  const ate = Number(c.ate), r = sorteio("dezenas-q:1:" + seed);
  const quantidade = inteiro(c.quantidade, 3, 30, "Quantidade de questões");
  const centenas = ate > 99;
  return numerosDezenas(ate, quantidade, seed, centenas ? 101 : 11,
    // Só dá para trocar quando existe uma dezena para desmanchar.
    c.material === "trocar" ? (n) => Math.floor(n / 10) % 10 >= (ate > 19 ? 2 : 1) : undefined).map((n, i) => {
    const [ce, d, u] = ordens(n);
    const parcelas = [ce * 100, d * 10, u].filter(Boolean), soma = parcelas.join(" + ");
    if (c.material === "decompor") return i % 3 === 2 && parcelas.length > 1
      ? { linhas: [n + " = " + parcelas.map(() => "______").join(" + ")], resposta: n + " = " + soma }
      : { linhas: [n + " = " + (centenas ? "____ centenas, " : "") + "____ dezenas e ____ unidades"], resposta: n + " = " + (centenas ? conta(ce, "centena", "centenas") + ", " : "") + conta(d, "dezena", "dezenas") + " e " + conta(u, "unidade", "unidades") };
    if (c.material === "trocar") {
      // Tira uma dezena e devolve como dez unidades soltas.
      const antes = (ce ? conta(ce, "centena", "centenas") + ", " : "") + (d > 1 ? conta(d - 1, "dezena", "dezenas") + " e " : "") + (u + 10) + " unidades";
      return { linhas: [antes, "Troque 10 unidades por 1 dezena: " + (ce ? "____ centenas, " : "") + "____ dezenas e ____ unidades = ______"], resposta: (ce ? conta(ce, "centena", "centenas") + ", " : "") + conta(d, "dezena", "dezenas") + " e " + conta(u, "unidade", "unidades") + " = " + n };
    }
    const partes = [ce && conta(ce, "centena", "centenas"), d && conta(d, "dezena", "dezenas"), u && conta(u, "unidade", "unidades")].filter(Boolean) as string[];
    const texto = i % 3 === 1 && partes.length > 1 ? soma : i % 3 === 2 ? r.misturar(partes).join(" + ") : partes.length > 1 ? partes.slice(0, -1).join(", ") + " e " + partes[partes.length - 1] : partes[0];
    return { linhas: [texto + " = ______"], resposta: texto + " = " + n };
  });
}

export function gerarDezenas(c: ConfigDezenas, seed: string) {
  if (!materiaisDezenas[c.material] || !limitesDezenas[c.ate]) throw new Error("Escolha um material e um limite.");
  const centenas = c.ate === "999", eco = Boolean(c.economico);
  const f = papel(c, "/geradores/dezenas-e-unidades", centenas ? "Centenas, Dezenas e Unidades" : "Dezenas e Unidades", "MATEMÁTICA");
  const largura = f.w - 2 * f.m;

  if (c.material === "recortar") {
    const lado = 5;
    const pg = f.pagina("Material dourado", "Cole em papel grosso e recorte cada barra inteira. Cada quadradinho é 1 unidade; cada barra, 1 dezena.");
    const y = pg.y - 2;
    for (let i = 0; i < 20; i++) peca(pg.comandos, "d", f.m + i * 8.9, y, lado, eco);
    for (let i = 0; i < 20; i++) peca(pg.comandos, "d", f.m + i * 8.9, y + 56, lado, eco);
    escrever(pg.comandos, f.m, y + 121, "Unidades", 4, { peso: "bold", cor: f.destaque });
    for (let i = 0; i < 60; i++) peca(pg.comandos, "u", f.m + i % 20 * 8.9, y + 126 + Math.floor(i / 20) * 9, lado, eco);
    if (centenas) for (let k = 0; k < 2; k++) {
      const pc = f.pagina("Placas de centena", "Cada placa tem 100 unidades, o mesmo que 10 barras. Recorte só o contorno.");
      const l = Math.min(8, (largura - 10) / 20, (f.limite - pc.y - 4) / 30);
      for (let i = 0; i < 6; i++) peca(pc.comandos, "c", f.m + i % 2 * (10 * l + 8), pc.y - 2 + Math.floor(i / 2) * (10 * l + 4), l, eco);
    }
    return f.doc;
  }

  const visual = c.material === "contar" || c.material === "desenhar";
  if (visual) {
    const contar = c.material === "contar";
    const quantidade = inteiro(c.quantidade, 3, 30, "Quantidade de questões");
    const numeros = numerosDezenas(Number(c.ate), quantidade, seed, centenas ? 101 : 11);
    const instrucao = contar ? "Cada " + (centenas ? "placa vale 100, cada " : "") + "barra vale 10 e cada cubinho vale 1. Quanto há em cada quadro?" : "Desenhe " + (centenas ? "um quadrado grande para cada centena, " : "") + "um traço para cada dezena e uma bolinha para cada unidade.";
    // Com muitas centenas, o desenho ocupa a largura toda.
    const colunas = centenas ? 1 : 2, lado = centenas ? 1.75 : 2.9;
    const h = centenas ? 66 : contar ? 47 : 45, w = (largura - (colunas - 1) * 6) / colunas;
    for (const respondida of c.gabarito ? [false, true] : [false]) {
      if (respondida) {
        const pg = f.pagina("Gabarito", "Material de apoio para a correção.");
        numeros.forEach((n, i) => {
          const [ce, d, u] = ordens(n);
          escrever(pg.comandos, f.m, pg.y + i * 7.4, (i + 1) + ". " + (centenas ? conta(ce, "centena", "centenas") + ", " : "") + conta(d, "dezena", "dezenas") + " e " + conta(u, "unidade", "unidades") + " = " + n, 3.9);
        });
        break;
      }
      let pg = f.pagina("Atividade", instrucao, true), linha = 0;
      numeros.forEach((n, i) => {
        const col = i % colunas;
        if (col === 0 && i) { linha++; }
        if (col === 0 && pg.y - 3 + (linha + 1) * (h + 4) - 4 > f.limite) { pg = f.pagina("Atividade", instrucao, true); linha = 0; }
        const x = f.m + col * (w + 6), y = pg.y - 3 + linha * (h + 4);
        pg.comandos.push({ tipo: "caixa", x, y, w, h, cor: "#a8b2bd", fundo: "#ffffff" });
        escrever(pg.comandos, x + 3, y + 6, (i + 1) + ".", 3.6, { peso: "bold", cor: f.destaque });
        if (contar) {
          desenharNumero(pg.comandos, ordens(n), x + 11, y + 4, centenas ? (n < 400 ? 2.9 : n < 700 ? 2.2 : 1.75) : lado, eco);
          const campos = (centenas ? "____ centenas   " : "") + "____ dezenas   ____ unidades";
          if (centenas) { escrever(pg.comandos, x + w - 5, y + h - 17, campos, 3.8, { alinhar: "right" }); escrever(pg.comandos, x + w - 5, y + h - 6, "Número: ________", 4.6, { peso: "bold", alinhar: "right" }); }
          else escrever(pg.comandos, x + 4, y + h - 4.5, "____ dezenas  ____ unidades  = ____", 3.7);
        } else escrever(pg.comandos, x + w - 5, y + 10, String(n), 9, { peso: "bold", alinhar: "right" });
      });
    }
    return f.doc;
  }

  const questoes = questoesDezenas(c, seed);
  const instrucao = { decompor: "Separe cada número em " + (centenas ? "centenas, " : "") + "dezenas e unidades.", compor: "Junte as partes e escreva o número. Atenção: a ordem pode estar trocada.", trocar: "Junte 10 unidades soltas para formar mais uma dezena." }[c.material as "decompor" | "compor" | "trocar"];
  let pg = f.pagina("Atividade", instrucao, true);
  questoes.forEach((q, i) => {
    const h = q.linhas.length > 1 ? 23 : 14;
    if (pg.y + h - 5 > f.limite) pg = f.pagina("Atividade", instrucao, true);
    escrever(pg.comandos, f.m, pg.y + 1, (i + 1) + ".", 4, { peso: "bold", cor: f.destaque });
    q.linhas.forEach((l, j) => escrever(pg.comandos, f.m + 10, pg.y + 1 + j * 8.5, l, j ? 4.1 : 5, j ? { cor: suave } : {}));
    pg.y += h;
  });
  if (c.gabarito) {
    pg = f.pagina("Gabarito", "Material de apoio para a correção.");
    questoes.forEach((q, i) => {
      for (const l of quebrar((i + 1) + ". " + q.resposta, 75)) { escrever(pg.comandos, f.m, pg.y, l, 3.9); pg.y += 7.4; }
    });
  }
  return f.doc;
}
