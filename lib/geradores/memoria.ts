import { escrever, inteiro, papel, quebrar, riscar, sorteio, suave, texto, tinta, type Comando, type Papel, type Sorteio } from "./nucleo";

export const temasMemoria = { quantidade: "Número e quantidade", adicao: "Adição e resultado", subtracao: "Subtração e resultado", tabuada: "Multiplicação e resultado", letras: "Letra maiúscula e minúscula", silabas: "Palavra inteira e em sílabas", opostos: "Palavras opostas", plural: "Singular e plural", filhotes: "Animal e filhote", ingles: "Português e inglês", manual: "Meus pares" };
const bancos: Partial<Record<keyof typeof temasMemoria, string[]>> = {
  silabas: ["bola|bo-la", "casa|ca-sa", "sapato|sa-pa-to", "pipoca|pi-po-ca", "janela|ja-ne-la", "macaco|ma-ca-co", "escola|es-co-la", "folha|fo-lha", "ninho|ni-nho", "estrela|es-tre-la", "cachorro|ca-chor-ro", "bicicleta|bi-ci-cle-ta", "prato|pra-to", "chuva|chu-va", "tomate|to-ma-te", "caneta|ca-ne-ta"],
  opostos: ["alto|baixo", "grande|pequeno", "quente|frio", "dia|noite", "aberto|fechado", "cheio|vazio", "rápido|lento", "claro|escuro", "duro|mole", "seco|molhado", "novo|velho", "alegre|triste", "dentro|fora", "leve|pesado", "limpo|sujo", "forte|fraco"],
  plural: ["flor|flores", "animal|animais", "pão|pães", "leão|leões", "mão|mãos", "luz|luzes", "papel|papéis", "jardim|jardins", "farol|faróis", "balão|balões", "cor|cores", "mês|meses", "nuvem|nuvens", "anel|anéis", "avião|aviões", "rapaz|rapazes"],
  filhotes: ["vaca|bezerro", "galinha|pintinho", "ovelha|cordeiro", "égua|potro", "porca|leitão", "sapo|girino", "borboleta|lagarta", "cabra|cabrito", "loba|lobinho", "gata|gatinho", "pata|patinho", "ursa|ursinho", "elefanta|elefantinho", "coelha|coelhinho", "leoa|leãozinho", "cadela|cachorrinho"],
  ingles: ["gato|cat", "cachorro|dog", "sol|sun", "lua|moon", "casa|house", "livro|book", "água|water", "maçã|apple", "azul|blue", "vermelho|red", "peixe|fish", "pássaro|bird", "leite|milk", "escola|school", "árvore|tree", "bola|ball"],
};
export type ConfigMemoria = Papel & { tema: keyof typeof temasMemoria; palavras: string; quantidade: number; verso: boolean; regras: boolean };
export type Par = [a: string, b: string];
const PONTOS = "•";

function pares(c: ConfigMemoria, r: Sorteio): Par[] {
  if (c.tema === "manual") {
    const lista = c.palavras.split(/\n/).map((l) => l.trim()).filter(Boolean).map((l): Par => {
      const [a, b, sobra] = l.split("|").map((p) => texto(p, 40));
      if (!a || !b || sobra !== undefined) throw new Error("Escreva um par por linha, com uma barra no meio, assim: 2 + 3 | 5. Confira: " + l.slice(0, 30));
      return [a, b];
    });
    if (lista.length < 3) throw new Error("Escreva pelo menos três pares, um por linha.");
    if (lista.length > 20) throw new Error("Use até 20 pares.");
    // Cartas iguais em pares diferentes deixariam o jogo sem resposta certa.
    const vistos = new Set<string>();
    for (const [a, b] of lista) for (const t of a === b ? [a] : [a, b]) {
      const k = t.toLowerCase();
      if (vistos.has(k)) throw new Error("“" + t + "” aparece em mais de um par. Cada carta precisa ter um par só.");
      vistos.add(k);
    }
    return lista;
  }
  const n = inteiro(c.quantidade, 4, 16, "Quantidade de pares");
  if (c.tema === "quantidade") return r.misturar(Array.from({ length: 16 }, (_, i) => i + 1).slice(0, Math.max(10, n))).slice(0, n).map((q) => [String(q), PONTOS + q]);
  if (c.tema === "letras") return r.misturar([..."ABCDEFGHJLMNOPQRSTUVXZ"] /* sem o I, igual ao l minúsculo */).slice(0, n).map((l) => [l, l.toLowerCase()]);
  const banco = bancos[c.tema];
  if (banco) return r.misturar(banco).slice(0, n).map((l) => l.split("|") as Par);
  // Contas: cada resultado aparece uma vez só, para o par ser único.
  const porResultado = new Map<number, string[]>();
  const incluir = (res: number, t: string) => porResultado.set(res, [...porResultado.get(res) ?? [], t]);
  for (let a = 1; a <= 10; a++) for (let b = 1; b <= 10; b++) {
    if (c.tema === "adicao") incluir(a + b, a + " + " + b);
    if (c.tema === "subtracao") incluir(b, (a + b) + " − " + a);
    if (c.tema === "tabuada" && a > 1 && b > 1) incluir(a * b, a + " × " + b);
  }
  // A subtração só tem dez resultados de 1 a 10: completa com resultados até 20.
  if (c.tema === "subtracao") for (let b = 11; b <= 20; b++) for (let a = 2; a <= 9; a++) incluir(b, (a + b) + " − " + a);
  return r.misturar([...porResultado.keys()]).slice(0, n).map((res) => [r.escolher(porResultado.get(res)!), String(res)]);
}
export const montarMemoria = (c: ConfigMemoria, seed: string) => {
  const r = sorteio("memoria:1:" + seed);
  const lista = pares(c, r);
  return { pares: lista, cartas: r.misturar(lista.flat()) };
};

export function gerarMemoria(c: ConfigMemoria, seed: string) {
  if (!temasMemoria[c.tema]) throw new Error("Escolha um tema.");
  const { pares: lista, cartas } = montarMemoria(c, seed);
  const titulo = texto(c.titulo, 60) || "Jogo da Memória";
  const f = papel(c, "/geradores/jogo-da-memoria", titulo, "JOGO");
  const largura = f.w - 2 * f.m, col = 3, lin = 4, por = col * lin;
  // Frente e verso começam na mesma altura, para as cartas casarem na impressão.
  const y0 = 63, w = largura / col, h = (f.limite - y0 + 2) / lin;

  function conteudo(cs: Comando[], t: string, x: number, y: number) {
    if (t.startsWith(PONTOS)) {
      const n = Number(t.slice(1)), porLinha = n > 10 ? 5 : n > 4 ? 5 : n, linhas = Math.ceil(n / porLinha), passo = 8.6;
      for (let i = 0; i < n; i++) {
        const l = Math.floor(i / porLinha);
        cs.push({ tipo: "circulo", x: x + (i % porLinha - (Math.min(porLinha, n) - 1) / 2) * passo, y: y + (l - (linhas - 1) / 2) * passo, r: 2.9, fundo: c.economico ? tinta : "#e07a5f", cor: tinta });
      }
      return;
    }
    const linhas = quebrar(t, 15), maior = Math.max(...linhas.map((l) => l.length));
    const corpo = maior <= 2 ? 19 : Math.min(12, (w - 8) / (maior * .6));
    linhas.forEach((l, i) => escrever(cs, x, y + corpo * .36 + (i - (linhas.length - 1) / 2) * corpo * 1.2, l, corpo, { peso: "bold", alinhar: "center" }));
    if (/^[bdpqun]$/.test(t)) riscar(cs, [x - 6, y + 14], [x + 6, y + 14], f.destaque, .6); // mostra o lado de baixo da carta
  }
  for (let i = 0; i < cartas.length; i += por) for (const verso of c.verso ? [false, true] : [false]) {
    const pg = f.pagina(verso ? "Verso das cartas" : "Cartas", verso ? "Verso da página anterior." : c.verso ? "Imprima em frente e verso, virando pela borda longa. Recorte nas linhas." : "Cole em papel mais grosso, para a carta não ficar transparente, e recorte nas linhas.");
    cartas.slice(i, i + por).forEach((t, j) => {
      const cl = j % col, x = f.m + (verso ? col - 1 - cl : cl) * w, y = y0 + Math.floor(j / col) * h;
      pg.comandos.push({ tipo: "caixa", x, y, w, h, cor: "#a8b2bd", fundo: "#ffffff" });
      if (!verso) { conteudo(pg.comandos, t, x + w / 2, y + h / 2); return; }
      // Estampa igual em todas, simétrica, sem encostar no corte.
      pg.comandos.push({ tipo: "caixa", x: x + 4, y: y + 4, w: w - 8, h: h - 8, fundo: f.fundo, cor: f.destaque });
      for (let a = 0; a < 5; a++) for (let b = 0; b < 4; b++) pg.comandos.push({ tipo: "circulo", x: x + w / 2 + (a - 2) * 9, y: y + h / 2 + (b - 1.5) * 9, r: (a + b) % 2 ? 1.2 : 2.4, fundo: c.economico ? "#bbbbbb" : (a + b) % 2 ? "#f2cc8f" : "#81b29a" });
    });
  }
  if (c.regras) {
    const pg = f.pagina("Como jogar", "Regras e lista de pares para conferir.");
    ["1. Embaralhe as cartas e espalhe todas viradas para baixo.", "2. Na sua vez, vire duas cartas e leia em voz alta.", "3. Se formarem um par, fique com elas e jogue de novo.", "4. Se não formarem, vire de volta no mesmo lugar e passe a vez.", "5. Quem tiver mais pares no final vence. Para começar, use só 4 ou 6 pares."].forEach((l) => { escrever(pg.comandos, f.m, pg.y, l, 4); pg.y += 7.5; });
    pg.y += 5;
    escrever(pg.comandos, f.m, pg.y, "Pares", 4.4, { peso: "bold", cor: f.destaque }); pg.y += 8;
    const metade = Math.ceil(lista.length / 2);
    lista.forEach(([a, b], i) => escrever(pg.comandos, f.m + Math.floor(i / metade) * largura / 2, pg.y + i % metade * 7.5, a + "  –  " + (b.startsWith(PONTOS) ? b.slice(1) + (b === PONTOS + "1" ? " bolinha" : " bolinhas") : b), Math.max(a.length + b.length > 36 ? 3 : 3.9, 3)));
    escrever(pg.comandos, f.m, f.limite, "Total: " + lista.length + " pares, " + cartas.length + " cartas.", 3.6, { cor: suave });
  }
  return f.doc;
}
