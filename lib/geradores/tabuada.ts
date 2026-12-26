import { escrever, inteiro, papel, riscar, sorteio, suave, tinta, type Papel } from "./nucleo";

export const materiaisTabuada = { contas: "Contas misturadas", completar: "Tabuadas para completar", cartoes: "Cartões para recortar", quadro: "Quadro da multiplicação para completar", consulta: "Tabuadas prontas para consulta" };
export const operacoesTabuada = { multiplicacao: "Multiplicação", divisao: "Divisão", ambas: "Multiplicação e divisão" };
export const lacunas = { resultado: "O resultado", fator: "Um número da conta", misto: "Ora um, ora outro" };
export const gruposTabuada = { "1a10": "Todas, de 1 a 10", "2a5": "2, 3, 4 e 5", "6a9": "6, 7, 8 e 9", escolher: "Escolher as tabuadas",
  ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => [String(i + 1), "Só a do " + (i + 1)])) } as Record<string, string>;
export type ConfigTabuada = Papel & { material: keyof typeof materiaisTabuada; operacao: keyof typeof operacoesTabuada; tabelas: number[]; quantidade: number; lacuna: keyof typeof lacunas; vazios: number; ordem: boolean; gabarito: boolean };

export const tabelasDoGrupo = (grupo: string) => grupo === "1a10" ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : grupo === "2a5" ? [2, 3, 4, 5] : grupo === "6a9" ? [6, 7, 8, 9] : /^\d+$/.test(grupo) ? [Number(grupo)] : [];

export type Conta = { termos: [string, string, string]; esconde: 0 | 1 | 2; sinal: "×" | "÷" };
/** Contas sem repetir enquanto houver combinação nova; depois recomeça o baralho. */
export function contasTabuada(c: Pick<ConfigTabuada, "tabelas" | "operacao" | "lacuna">, quantidade: number | null, seed: string): Conta[] {
  if (!c.tabelas.length) throw new Error("Marque pelo menos uma tabuada.");
  const r = sorteio("tabuada:1:" + seed);
  const fatos = c.tabelas.flatMap((t) => Array.from({ length: 10 }, (_, i) => [t, i + 1])).flatMap(([t, n]): Omit<Conta, "esconde">[] => [
    ...(c.operacao !== "divisao" ? [{ sinal: "×" as const, termos: [t, n, t * n].map(String) as Conta["termos"] }] : []),
    ...(c.operacao !== "multiplicacao" ? [{ sinal: "÷" as const, termos: [t * n, t, n].map(String) as Conta["termos"] }] : []),
  ]);
  const saida: Omit<Conta, "esconde">[] = [];
  while (saida.length < (quantidade ?? fatos.length)) {
    const baralho = r.misturar(fatos);
    // Na virada do baralho, a mesma conta não aparece duas vezes seguidas.
    if (saida.length && baralho[0] === saida[saida.length - 1]) baralho.push(baralho.shift()!);
    saida.push(...baralho);
  }
  return saida.slice(0, quantidade ?? fatos.length).map((f) => {
    const fator = c.lacuna === "fator" || (c.lacuna === "misto" && r.inteiro(0, 1) === 1);
    return { ...f, esconde: fator ? (f.sinal === "×" ? r.escolher([0, 1] as const) : 1) : 2 };
  });
}
const escreverConta = ({ termos, sinal, esconde }: Conta, respondida: boolean) => {
  const [a, b, d] = termos.map((t, i) => i === esconde && !respondida ? "_____" : t);
  return a + " " + sinal + " " + b + " = " + d;
};

export function gerarTabuada(c: ConfigTabuada, seed: string) {
  if (!materiaisTabuada[c.material] || !operacoesTabuada[c.operacao] || !lacunas[c.lacuna]) throw new Error("Escolha um material e uma operação.");
  const f = papel(c, "/geradores/tabuada", c.material === "quadro" ? "Quadro da Multiplicação" : "Tabuada", "MATEMÁTICA");
  const largura = f.w - 2 * f.m;

  if (c.material === "contas") {
    const contas = contasTabuada(c, inteiro(c.quantidade, 10, 120, "Quantidade de contas"), seed);
    const colunas = 3, linha = 10.5;
    for (const respondida of c.gabarito ? [false, true] : [false]) {
      let i = 0;
      while (i < contas.length) {
        const pg = respondida ? f.pagina("Gabarito", "Material de apoio para a correção.") : f.pagina("Atividade", "Complete as contas. Comece pelas que você já sabe e volte depois às outras.", true);
        const cabem = Math.floor((f.limite - 8 - pg.y) / linha) * colunas;
        const pagina = contas.slice(i, i + cabem);
        const porColuna = Math.ceil(pagina.length / colunas);
        pagina.forEach((conta, j) => {
          const x = f.m + Math.floor(j / porColuna) * largura / colunas, y = pg.y + 1 + j % porColuna * linha;
          escrever(pg.comandos, x, y, (i + j + 1) + ".", 3.2, { cor: f.destaque, peso: "bold" });
          escrever(pg.comandos, x + 9, y, escreverConta(conta, respondida), 4.8, respondida ? { peso: "bold" } : {});
        });
        i += cabem;
        if (!respondida && i >= contas.length) escrever(pg.comandos, f.w - f.m, f.limite, "Acertei _____ de " + contas.length + " contas.", 3.8, { alinhar: "right" });
      }
    }
  }

  if (c.material === "completar" || c.material === "consulta") {
    if (!c.tabelas.length) throw new Error("Marque pelo menos uma tabuada.");
    const r = sorteio("tabuada:1:" + seed);
    const sinais = c.operacao === "ambas" ? ["×", "÷"] : [c.operacao === "divisao" ? "÷" : "×"];
    const blocos = sinais.flatMap((sinal) => c.tabelas.map((t) => {
      const nums = Array.from({ length: 10 }, (_, i) => i + 1);
      return { sinal, t, nums: c.material === "completar" && !c.ordem ? r.misturar(nums) : nums };
    }));
    const colunas = blocos.length === 1 ? 1 : blocos.length === 2 || blocos.length === 4 ? 2 : 3;
    const consulta = c.material === "consulta";
    for (const respondida of consulta ? [true] : c.gabarito ? [false, true] : [false]) {
      for (let i = 0; i < blocos.length; i += 6) {
        const pg = respondida && !consulta ? f.pagina("Gabarito", "Material de apoio para a correção.")
          : f.pagina(consulta ? "Consulta" : "Atividade", consulta ? "Deixe à vista na hora de estudar e procure padrões: o que muda de uma linha para a outra?" : "Escreva os resultados que faltam.", !consulta);
        const linhas = colunas === 1 ? 1 : 2;
        const w = colunas === 1 ? largura : (largura - 4 * (colunas - 1)) / colunas, h = Math.min(108, (f.limite - pg.y + 2 - (linhas - 1) * 5) / linhas);
        blocos.slice(i, i + 6).forEach(({ sinal, t, nums }, j) => {
          const x = f.m + j % colunas * (w + 4), y = pg.y - 3 + Math.floor(j / colunas) * (h + 5);
          pg.comandos.push({ tipo: "caixa", x, y, w, h: 11, fundo: f.fundo });
          escrever(pg.comandos, x + w / 2, y + 7.4, (sinal === "×" ? "Tabuada do " : "Dividir por ") + t, 4.8, { peso: "bold", alinhar: "center", cor: f.destaque });
          pg.comandos.push({ tipo: "caixa", x, y, w, h, cor: "#a8b2bd" });
          const passo = (h - 13) / 10;
          nums.forEach((n, k) => {
            const termos = sinal === "×" ? [t, n, t * n] : [t * n, t, n];
            escrever(pg.comandos, x + w / 2 - 21, y + 11 + (k + .78) * passo, termos[0] + " " + sinal + " " + termos[1] + " = " + (respondida ? termos[2] : "______"), 5, respondida && !consulta ? { peso: "bold" } : {});
          });
        });
      }
    }
  }

  if (c.material === "cartoes") {
    const contas = contasTabuada({ ...c, lacuna: "resultado" }, null, seed).sort((a, b) => a.sinal === b.sinal ? 0 : a.sinal === "×" ? -1 : 1);
    const colunas = 3, linhas = 7, por = colunas * linhas;
    for (let i = 0; i < contas.length; i += por) for (const verso of [false, true]) {
      const pg = f.pagina(verso ? "Verso: respostas" : "Frente: contas", verso ? "Verso da página anterior. As respostas estão espelhadas para cair atrás da conta certa." : "Imprima em frente e verso, virando pela borda longa. Recorte nas linhas.");
      // Frente e verso usam a mesma altura inicial, para os cartões casarem.
      const y0 = 58, w = largura / colunas, h = (f.limite - y0 + 2) / linhas;
      contas.slice(i, i + por).forEach((conta, j) => {
        const col = j % colunas, x = f.m + (verso ? colunas - 1 - col : col) * w, y = y0 + Math.floor(j / colunas) * h;
        pg.comandos.push({ tipo: "caixa", x, y, w, h, cor: "#a8b2bd", fundo: verso ? f.fundo : "#ffffff" });
        const [a, b, d] = conta.termos;
        escrever(pg.comandos, x + w / 2, y + h * .56, verso ? d : a + " " + conta.sinal + " " + b, verso ? 11 : 9, { peso: "bold", alinhar: "center" });
        escrever(pg.comandos, x + w / 2, y + h - 4, verso ? a + " " + conta.sinal + " " + b + " = " + d : "Quanto dá?", 3, { alinhar: "center", cor: suave });
      });
    }
  }

  if (c.material === "quadro") {
    const vazios = inteiro(c.vazios, 10, 100, "Espaços vazios (%)");
    const r = sorteio("tabuada:1:" + seed);
    const some = new Set(r.misturar(Array.from({ length: 100 }, (_, i) => i)).slice(0, vazios));
    for (const respondida of c.gabarito ? [false, true] : [false]) {
      const pg = respondida ? f.pagina("Gabarito", "Material de apoio para a correção.") : f.pagina("Atividade", "Multiplique o número da linha pelo número da coluna. Procure os resultados que se repetem.", true);
      const cel = Math.min(largura / 11, (f.limite - pg.y) / 11), x0 = f.m + (largura - cel * 11) / 2, y0 = pg.y - 2;
      for (let a = 0; a <= 10; a++) for (let b = 0; b <= 10; b++) {
        const x = x0 + b * cel, y = y0 + a * cel, borda = a === 0 || b === 0;
        const n = a * b, vazio = !borda && some.has((a - 1) * 10 + b - 1);
        pg.comandos.push({ tipo: "caixa", x, y, w: cel, h: cel, cor: "#8d99a8", fundo: borda ? f.fundo : "#ffffff" });
        const valor = a === 0 && b === 0 ? "×" : borda ? String(a + b) : vazio && !respondida ? "" : String(n);
        if (valor) escrever(pg.comandos, x + cel / 2, y + cel * .64, valor, cel * .38, { alinhar: "center", cor: borda ? f.destaque : tinta, ...(borda || (respondida && vazio) ? { peso: "bold" as const } : {}) });
      }
      riscar(pg.comandos, [x0, y0 + cel], [x0 + 11 * cel, y0 + cel], tinta, .5);
      riscar(pg.comandos, [x0 + cel, y0], [x0 + cel, y0 + 11 * cel], tinta, .5);
    }
  }
  return f.doc;
}
