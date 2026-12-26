import { escrever, inteiro, papel, quebrar, riscar, sorteio, suave, tinta, type Comando, type Papel, type Sorteio } from "./nucleo";

export const materiaisDinheiro = { recortar: "Dinheiro de brincar para recortar", contar: "Contar o dinheiro", pagar: "Separar o dinheiro certo para pagar", troco: "Calcular o troco", mercado: "Lista de preços com perguntas" };
export const niveisDinheiro = { facil: "Só reais, até R$ 20", medio: "Reais e centavos, até R$ 50", dificil: "Reais e centavos, até R$ 200" };
export type NivelDinheiro = keyof typeof niveisDinheiro;
export type ConfigDinheiro = Papel & { material: keyof typeof materiaisDinheiro; nivel: NivelDinheiro; quantidade: number; gabarito: boolean };

/** Tudo em centavos, para nunca errar conta com vírgula. */
export const reais = (c: number) => "R$ " + Math.floor(c / 100) + "," + String(c % 100).padStart(2, "0");
const pecas: Record<NivelDinheiro, number[]> = { facil: [100, 200, 500, 1000], medio: [10, 25, 50, 100, 200, 500, 1000, 2000], dificil: [5, 10, 25, 50, 100, 200, 500, 1000, 2000, 5000, 10000] };
const teto: Record<NivelDinheiro, number> = { facil: 2000, medio: 5000, dificil: 20000 };
const cores: Record<number, string> = { 200: "#cfe3f5", 500: "#dccff0", 1000: "#f6cfcf", 2000: "#fbe6a6", 5000: "#f5d3b0", 10000: "#bfe3ea", 20000: "#dcdcdc" };
const moeda = (v: number) => v <= 100;
const raio: Record<number, number> = { 5: 5.4, 10: 5, 25: 6.2, 50: 5.8, 100: 6.8 };

/** Desenho próprio e simplificado: tem o valor e a cor aproximada, sem imitar a cédula verdadeira. */
function desenharPeca(cs: Comando[], v: number, x: number, y: number, economico: boolean, escala = 1) {
  if (moeda(v)) {
    const r = raio[v] * escala;
    cs.push({ tipo: "circulo", x: x + r, y: y + r, r, fundo: economico ? "#ffffff" : v === 5 ? "#e3b69a" : v === 100 ? "#ead28a" : v === 50 ? "#dfe3e8" : "#eedc9a", cor: tinta });
    cs.push({ tipo: "circulo", x: x + r, y: y + r, r: r * (v === 100 ? .7 : .86), fundo: v === 100 && !economico ? "#e9ecf0" : undefined, cor: "#7b8796" });
    escrever(cs, x + r, y + r * 1.13, String(v === 100 ? 1 : v), r * .78, { peso: "bold", alinhar: "center" });
    escrever(cs, x + r, y + r * 1.5, v === 100 ? "real" : "cent.", r * .3, { alinhar: "center" });
    return;
  }
  const w = 27 * escala, h = 13 * escala, n = String(v / 100);
  cs.push({ tipo: "caixa", x, y, w, h, fundo: economico ? "#ffffff" : cores[v], cor: tinta });
  cs.push({ tipo: "caixa", x: x + escala, y: y + escala, w: w - 2 * escala, h: h - 2 * escala, cor: "#7b8796" });
  escrever(cs, x + w / 2, y + h * .62, n, 6.2 * escala, { peso: "bold", alinhar: "center" });
  escrever(cs, x + w / 2, y + h * .83, escala > 1.5 ? "reais de brincar" : "reais", (escala > 1.5 ? 1.75 : 2.1) * escala, { alinhar: "center" });
  escrever(cs, x + 2 * escala, y + 3.6 * escala, n, 2.2 * escala, { peso: "bold" });
  escrever(cs, x + w - 2 * escala, y + h - 2 * escala, n, 2.2 * escala, { peso: "bold", alinhar: "right" });
}
const medida = (v: number) => moeda(v) ? raio[v] * 2 : 27;
/** Distribui as peças em linhas; devolve a altura ocupada. */
function fileira(cs: Comando[] | null, valores: number[], x: number, y: number, max: number, economico: boolean) {
  let cx = x, cy = y;
  for (const v of valores) {
    if (cx > x && cx + medida(v) > x + max) { cx = x; cy += 16; }
    if (cs) desenharPeca(cs, v, cx, cy + (moeda(v) ? 6.8 - raio[v] : 0), economico);
    cx += medida(v) + 3;
  }
  return cy - y + 14;
}

const soma = (l: number[]) => l.reduce((a, b) => a + b, 0);
function sortearPecas(r: Sorteio, nivel: NivelDinheiro) {
  const n = nivel === "facil" ? r.inteiro(2, 5) : r.inteiro(4, 7);
  const lista: number[] = [];
  for (let t = 0; lista.length < n && t < 60; t++) {
    const v = r.escolher(pecas[nivel]);
    if (soma(lista) + v <= teto[nivel] && lista.filter((x) => x === v).length < 3) lista.push(v);
  }
  return lista.sort((a, b) => b - a);
}
export function questoesPecas(c: ConfigDinheiro, seed: string) {
  const r = sorteio("dinheiro:1:" + seed);
  const vistos = new Set<number>();
  return Array.from({ length: inteiro(c.quantidade, 3, 20, "Quantidade de questões") }, () => {
    let certas: number[], total: number, t = 0;
    do { certas = sortearPecas(r, c.nivel); total = soma(certas); } while (vistos.has(total) && t++ < 60);
    vistos.add(total);
    if (c.material === "contar") return { total, certas, todas: certas };
    const extras = r.misturar(pecas[c.nivel]).slice(0, r.inteiro(2, 3));
    return { total, certas, todas: [...certas, ...extras].sort((a, b) => b - a) };
  });
}

type Produto = [nome: string, minimo: number, maximo: number];
/** Faixas de preço em reais, só para a conta fazer sentido na história. */
const produtos: Record<NivelDinheiro, Produto[]> = {
  facil: [["um lápis", 1, 3], ["uma borracha", 1, 3], ["um pacote de pipoca", 3, 6], ["um suco", 4, 8], ["um pão de queijo", 3, 6], ["um picolé", 3, 7], ["uma caixa de leite", 4, 8], ["um cacho de bananas", 5, 9], ["um caderno", 8, 16], ["um gibi", 6, 14], ["uma peteca", 7, 15], ["um bolinho", 4, 9]],
  medio: [["um sorvete", 6, 14], ["um sanduíche", 9, 19], ["um caderno", 9, 22], ["uma caixa de lápis de cor", 12, 32], ["um pacote de arroz", 14, 32], ["um quebra-cabeça", 18, 42], ["um livro", 20, 45], ["uma bola", 18, 44], ["um pote de tinta", 5, 13], ["uma dúzia de ovos", 9, 19], ["um queijo", 16, 38], ["um baralho", 8, 20]],
  dificil: [["uma mochila", 70, 170], ["um tênis", 90, 190], ["uma camiseta", 28, 69], ["um jogo de tabuleiro", 55, 139], ["um livro", 25, 64], ["uma lancheira", 35, 89], ["um patinete", 110, 195], ["um estojo", 15, 48], ["uma bola", 29, 89], ["um guarda-chuva", 24, 66], ["uma boneca", 39, 119], ["um relógio", 45, 149]],
};
const preco = (r: Sorteio, [, a, b]: Produto, nivel: NivelDinheiro) => r.inteiro(a, b) * 100 + (nivel === "facil" ? 0 : r.escolher(nivel === "medio" ? [0, 25, 50, 50, 75, 90] : [0, 15, 45, 50, 75, 90, 95]));
/** Uma forma natural de pagar: a menor cédula, ou par de cédulas, que cobre o preço. */
function pagamento(r: Sorteio, valor: number, nivel: NivelDinheiro) {
  const notas = [500, 1000, 2000, 5000, 10000, 20000].filter((n) => n <= (nivel === "facil" ? 2000 : nivel === "medio" ? 5000 : 20000));
  const opcoes = [...notas, ...notas.flatMap((a) => notas.map((b) => a + b))].filter((n) => n > valor && n <= teto[nivel] * 2);
  const ordem = [...new Set(opcoes)].sort((a, b) => a - b);
  return ordem[r.inteiro(0, Math.min(1, ordem.length - 1))];
}
export function questoesTroco(c: ConfigDinheiro, seed: string) {
  const r = sorteio("troco:1:" + seed);
  const lista = produtos[c.nivel];
  const ordem = [...r.misturar(lista), ...r.misturar(lista)];
  return ordem.slice(0, inteiro(c.quantidade, 3, 20, "Quantidade de questões")).map((p) => {
    const valor = preco(r, p, c.nivel), pago = pagamento(r, valor, c.nivel);
    return { nome: p[0], valor, pago, troco: pago - valor };
  });
}
export function montarMercado(c: ConfigDinheiro, seed: string) {
  const r = sorteio("mercado:1:" + seed);
  const itens = r.misturar(produtos[c.nivel]).slice(0, 8).map((p) => ({ nome: p[0], valor: preco(r, p, c.nivel) }));
  const vistos = new Set<string>();
  const perguntas = Array.from({ length: Math.min(8, inteiro(c.quantidade, 3, 20, "Quantidade de questões")) }, (_, i) => {
    for (;;) {
      const [a, b] = r.misturar(itens);
      const chave = i % 3 + [a.nome, b.nome].sort().join();
      if (vistos.has(chave) || (i % 3 === 1 && a.valor === b.valor)) continue;
      vistos.add(chave);
      const total = a.valor + b.valor;
      if (i % 3 === 0) return { pergunta: "Quanto custam, juntos, " + a.nome + " e " + b.nome + "?", resposta: reais(total), conta: reais(a.valor) + " + " + reais(b.valor) };
      if (i % 3 === 1) {
        const [caro, barato] = a.valor > b.valor ? [a, b] : [b, a];
        return { pergunta: "Qual é a diferença de preço entre " + a.nome + " e " + b.nome + "?", resposta: reais(caro.valor - barato.valor), conta: reais(caro.valor) + " − " + reais(barato.valor) };
      }
      const pago = Math.ceil((total + 1) / 1000) * 1000;
      return { pergunta: "Você compra " + a.nome + " e " + b.nome + " e paga com " + reais(pago) + ". Quanto recebe de troco?", resposta: reais(pago - total), conta: reais(pago) + " − " + reais(total) };
    }
  });
  return { itens, perguntas };
}

export function gerarDinheiro(c: ConfigDinheiro, seed: string) {
  if (!materiaisDinheiro[c.material] || !niveisDinheiro[c.nivel]) throw new Error("Escolha um material e um nível.");
  const f = papel(c, "/geradores/dinheiro-e-troco", c.material === "mercado" ? "Vamos às Compras" : "Dinheiro e Troco", "MATEMÁTICA");
  const largura = f.w - 2 * f.m, eco = Boolean(c.economico);
  const respostas: string[] = [];

  if (c.material === "recortar") {
    const escala = 1.95, w = 27 * escala, h = 13 * escala;
    // Quantas de cada: mais das pequenas, que são as que servem de troco.
    const notas = { facil: [200, 200, 200, 200, 200, 200, 500, 500, 500, 500, 500, 500, 1000, 1000, 1000, 1000, 2000, 2000], medio: [200, 200, 200, 200, 200, 200, 500, 500, 500, 500, 1000, 1000, 1000, 1000, 2000, 2000, 5000, 5000], dificil: [200, 200, 200, 500, 500, 500, 1000, 1000, 1000, 2000, 2000, 2000, 5000, 5000, 10000, 10000, 20000, 20000] }[c.nivel];
    const pg = f.pagina("Cédulas de brincar", "Recorte e use para brincar de mercadinho. É dinheiro de mentirinha, sem valor.");
    const vx = (largura - 3 * w) / 2, vy = Math.min(4, (f.limite - pg.y + 3 - 6 * h) / 5);
    const altura = Math.min(h, (f.limite - pg.y + 3 - 5 * vy) / 6), k = altura / 13;
    notas.forEach((v, i) => desenharPeca(pg.comandos, v, f.m + i % 3 * (w + vx), pg.y - 3 + Math.floor(i / 3) * (altura + vy), eco, k));
    const moedas = c.nivel === "facil" ? Array<number>(35).fill(100) : [...Array(10).fill(100), ...Array(10).fill(50), ...Array(5).fill(25), ...Array(5).fill(10), ...Array(5).fill(5)] as number[];
    const pm = f.pagina("Moedas de brincar", "Cole em papel grosso antes de recortar. Assim as moedas ficam mais fáceis de pegar.");
    const cel = largura / 5, alt = Math.min(cel, (f.limite - pm.y + 3) / 7);
    moedas.forEach((v, i) => {
      const e = alt / 2 / 7.6, r = raio[v] * e;
      desenharPeca(pm.comandos, v, f.m + (i % 5 + .5) * cel - r, pm.y - 3 + (Math.floor(i / 5) + .5) * alt - r, eco, e);
    });
    return f.doc;
  }

  if (c.material === "contar" || c.material === "pagar") {
    const contar = c.material === "contar";
    const instrucao = contar ? "Some as cédulas e as moedas e escreva o total." : "Pinte ou circule as cédulas e as moedas que somam o valor certo, sem troco. Pode haver mais de um jeito.";
    let pg = f.pagina("Atividade", instrucao, true);
    questoesPecas(c, seed).forEach((q, i) => {
      const max = largura - 9 - (contar ? 46 : 0);
      const h = fileira(null, q.todas, 0, 0, max, eco) + (contar ? 5 : 13);
      if (pg.y - 4 + h > f.limite) pg = f.pagina("Atividade", instrucao, true);
      escrever(pg.comandos, f.m, pg.y + 1, (i + 1) + ".", 4, { peso: "bold", cor: f.destaque });
      if (!contar) escrever(pg.comandos, f.m + 9, pg.y + 1, "Para pagar " + reais(q.total) + ":", 4.4, { peso: "bold" });
      fileira(pg.comandos, q.todas, f.m + 9, pg.y + (contar ? -4 : 4), max, eco);
      if (contar) escrever(pg.comandos, f.w - f.m, pg.y + 4, "Total: R$ __________", 4.2, { alinhar: "right" });
      pg.y += h + 2;
      respostas.push(contar ? reais(q.total) : reais(q.total) + ". Um jeito: " + q.certas.map((v) => v < 100 ? v + " centavos" : reais(v)).join(" + "));
    });
  }

  if (c.material === "troco") {
    const instrucao = "Calcule o troco. Se quiser, desenhe as cédulas e as moedas que você receberia.";
    let pg = f.pagina("Atividade", instrucao, true);
    questoesTroco(c, seed).forEach((q, i) => {
      if (pg.y + 25 > f.limite) pg = f.pagina("Atividade", instrucao, true);
      const cs = pg.comandos, y = pg.y;
      cs.push({ tipo: "caixa", x: f.m + 9, y: y - 4, w: 58, h: 23, cor: "#a8b2bd", fundo: f.fundo });
      escrever(cs, f.m, y + 1, (i + 1) + ".", 4, { peso: "bold", cor: f.destaque });
      escrever(cs, f.m + 38, y + 3, q.nome[0].toUpperCase() + q.nome.slice(1), 3.7, { alinhar: "center" });
      escrever(cs, f.m + 38, y + 13, reais(q.valor), 6.6, { alinhar: "center", peso: "bold" });
      escrever(cs, f.m + 74, y + 3, "Você paga com " + reais(q.pago) + ".", 4);
      escrever(cs, f.m + 74, y + 15, "Troco: R$ ______________", 4.4, { peso: "bold" });
      pg.y += 29;
      respostas.push(reais(q.troco) + " (" + reais(q.pago) + " − " + reais(q.valor) + ")");
    });
  }

  if (c.material === "mercado") {
    const { itens, perguntas } = montarMercado(c, seed);
    let pg = f.pagina("Atividade", "Consulte a lista de preços para responder.", true);
    const w = largura / 2, h = 10;
    itens.forEach((p, i) => {
      const x = f.m + i % 2 * w, y = pg.y - 3 + Math.floor(i / 2) * h;
      pg.comandos.push({ tipo: "caixa", x, y, w, h, cor: "#a8b2bd", fundo: f.fundo });
      escrever(pg.comandos, x + 4, y + 6.5, p.nome[0].toUpperCase() + p.nome.slice(1), 4);
      escrever(pg.comandos, x + w - 4, y + 6.5, reais(p.valor), 4.4, { peso: "bold", alinhar: "right" });
    });
    pg.y += 4 * h + 8;
    perguntas.forEach((q, i) => {
      const linhas = quebrar(q.pergunta, Math.floor((largura - 9) / 2.05)), altura = linhas.length * 5.5 + 16;
      if (pg.y + altura - 4 > f.limite) pg = f.pagina("Atividade", "Consulte a lista de preços para responder.", true);
      escrever(pg.comandos, f.m, pg.y, (i + 1) + ".", 4, { peso: "bold", cor: f.destaque });
      linhas.forEach((l, j) => escrever(pg.comandos, f.m + 9, pg.y + j * 5.5, l, 4));
      const y = pg.y + linhas.length * 5.5 + 7;
      escrever(pg.comandos, f.m + 9, y - 1, "Conta:", 3.4, { cor: suave });
      riscar(pg.comandos, [f.m + 21, y], [f.m + 108, y]);
      escrever(pg.comandos, f.w - f.m, y - .5, "R$ ______________", 4, { alinhar: "right" });
      pg.y += altura;
      respostas.push(q.resposta + " (" + q.conta + ")");
    });
  }

  if (c.gabarito) {
    let pg = f.pagina("Gabarito", "Material de apoio para a correção.");
    respostas.forEach((t, i) => {
      const linhas = quebrar((i + 1) + ". " + t, Math.floor(largura / 2.05));
      if (pg.y + linhas.length * 5.5 > f.limite) pg = f.pagina("Gabarito", "Material de apoio para a correção.");
      for (const l of linhas) { escrever(pg.comandos, f.m, pg.y, l, 3.9); pg.y += 5.5; }
      pg.y += 3;
    });
  }
  return f.doc;
}
