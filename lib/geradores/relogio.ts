import { escrever, inteiro, papel, riscar, sorteio, suave, tinta, type Comando, type Papel, type Ponto, type Segmento } from "./nucleo";

export const materiaisRelogio = { ler: "Ler o relógio e escrever a hora", desenhar: "Desenhar os ponteiros", misto: "Ler e desenhar, misturado", ligar: "Ligar o relógio à hora digital", passou: "Descobrir quanto tempo passou", montar: "Relógio para recortar e montar" };
export const precisoes = { "60": "Só horas inteiras", "30": "Horas inteiras e meia hora", "15": "De 15 em 15 minutos", "5": "De 5 em 5 minutos", "1": "Qualquer minuto" };
export const mostradores = { todos: "Todos os números", quatro: "Só 12, 3, 6 e 9", nenhum: "Sem números" };
export type ConfigRelogio = Papel & { material: keyof typeof materiaisRelogio; precisao: keyof typeof precisoes; mostrador: keyof typeof mostradores; minutos: boolean; tarde: boolean; extenso: boolean; quantidade: number; gabarito: boolean };

const unidades = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez", "onze", "doze", "treze", "catorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove"];
const porExtenso = (n: number): string => n < 20 ? unidades[n] : ["vinte", "trinta", "quarenta", "cinquenta"][Math.floor(n / 10) - 2] + (n % 10 ? " e " + unidades[n % 10] : "");
/** Hora é palavra feminina: uma, duas, vinte e uma, vinte e duas. */
const horaFeminina = (h: number) => porExtenso(h).replace(/\bum$/, "uma").replace(/\bdois$/, "duas");
export function horaPorExtenso(minutos: number) {
  const h = Math.floor(minutos / 60), m = minutos % 60;
  if (!m) return horaFeminina(h) + (h === 1 ? " hora" : " horas");
  return horaFeminina(h) + " e " + (m === 30 ? "meia" : porExtenso(m));
}
export const digital = (minutos: number) => String(Math.floor(minutos / 60)).padStart(2, "0") + ":" + String(minutos % 60).padStart(2, "0");
const periodo = (minutos: number) => minutos < 12 * 60 ? "manhã" : minutos < 18 * 60 ? "tarde" : "noite";
export const duracao = (m: number) => [Math.floor(m / 60) ? Math.floor(m / 60) + (m < 120 ? " hora" : " horas") : "", m % 60 ? m % 60 + (m % 60 === 1 ? " minuto" : " minutos") : ""].filter(Boolean).join(" e ");

/** Ângulo dos ponteiros em graus a partir do 12. O das horas avança junto com os minutos. */
export const angulos = (minutos: number) => ({ hora: minutos % 720 / 2, minuto: minutos % 60 * 6 });
const ponta = (x: number, y: number, r: number, graus: number): Ponto => [x + r * Math.sin(graus * Math.PI / 180), y - r * Math.cos(graus * Math.PI / 180)];
export const circulo = (x: number, y: number, r: number): Segmento[] => {
  const k = r * .5523;
  return [{ op: "m", p: [x + r, y] }, { op: "c", p: [x + r, y + k, x + k, y + r, x, y + r] }, { op: "c", p: [x - k, y + r, x - r, y + k, x - r, y] },
    { op: "c", p: [x - r, y - k, x - k, y - r, x, y - r] }, { op: "c", p: [x + k, y - r, x + r, y - k, x + r, y] }, { op: "h", p: [] }];
};
export function desenharRelogio(cs: Comando[], x: number, y: number, r: number, c: Pick<ConfigRelogio, "mostrador" | "minutos" | "economico">, hora: number | null) {
  const face = c.minutos ? r * .86 : r;
  cs.push({ tipo: "curva", segmentos: circulo(x, y, face), cor: tinta, espessura: Math.max(.5, r * .035), fundo: "#ffffff" });
  for (let i = 0; i < 60; i++) if (i % 5 === 0 || r > 17) riscar(cs, ponta(x, y, face * (i % 5 ? .95 : .9), i * 6), ponta(x, y, face * .985, i * 6), i % 5 ? "#8d99a8" : tinta, i % 5 ? .16 : .4);
  for (let n = 1; n <= 12; n++) {
    if (c.mostrador === "todos" || (c.mostrador === "quatro" && n % 3 === 0)) {
      const [a, b] = ponta(x, y, face * .75, n * 30);
      escrever(cs, a, b + r * .065, String(n), r * .19, { peso: "bold", alinhar: "center" });
    }
    if (c.minutos) {
      const [a, b] = ponta(x, y, r * .97, n * 30);
      escrever(cs, a, b + r * .04, String(n * 5 % 60).padStart(2, "0"), r * .125, { alinhar: "center", cor: suave });
    }
  }
  if (hora !== null) {
    const { hora: h, minuto: m } = angulos(hora);
    riscar(cs, [x, y], ponta(x, y, face * .46, h), c.economico ? tinta : "#1f4e79", Math.max(.9, r * .075));
    riscar(cs, [x, y], ponta(x, y, face * .72, m), c.economico ? "#555555" : "#c2542f", Math.max(.6, r * .042));
  }
  cs.push({ tipo: "circulo", x, y, r: Math.max(.8, r * .05), fundo: tinta });
}

export function horasSorteadas(c: Pick<ConfigRelogio, "precisao" | "tarde">, quantidade: number, seed: string) {
  const r = sorteio("relogio:1:" + seed);
  const passo = Number(c.precisao);
  const todas: number[] = [];
  // Sem as horas da tarde: de 1:00 a 12:59, como no mostrador. Com elas: das 6:00 às 23:59.
  for (let m = c.tarde ? 360 : 60; m < (c.tarde ? 1440 : 780); m += passo) todas.push(m);
  // Minutos variados: metade das vezes evita a hora inteira quando a precisão permite.
  const saida: number[] = [];
  while (saida.length < quantidade) {
    let baralho = r.misturar(todas);
    if (passo < 60) { const quebradas = baralho.filter((m) => m % 60), inteiras = baralho.filter((m) => m % 60 === 0); baralho = quebradas.flatMap((m, i) => i % 4 === 3 && inteiras.length ? [m, inteiras.pop()!] : [m]).concat(inteiras); }
    if (saida.length && baralho[0] === saida[saida.length - 1]) baralho.push(baralho.shift()!);
    saida.push(...baralho);
  }
  return saida.slice(0, quantidade);
}

export function gerarRelogio(c: ConfigRelogio, seed: string) {
  if (!materiaisRelogio[c.material] || !precisoes[c.precisao] || !mostradores[c.mostrador]) throw new Error("Escolha uma opção de relógio.");
  const f = papel(c, "/geradores/relogio-e-horas", c.material === "montar" ? "Meu Relógio" : "Que Horas São?", "MATEMÁTICA");
  const largura = f.w - 2 * f.m;

  if (c.material === "montar") {
    const pg = f.pagina("Relógio para montar", "Cole em papel grosso e recorte o relógio e os ponteiros. Prenda os ponteiros no centro com um colchete.");
    const r = 76, x = f.w / 2, y = pg.y + r - 2;
    desenharRelogio(pg.comandos, x, y, r, { ...c, mostrador: "todos", minutos: true }, null);
    const seta = (px: number, py: number, comprimento: number, h: number, nome: string, cor: string) => {
      const p: Ponto[] = [[px, py - h / 2], [px + comprimento - h, py - h / 2], [px + comprimento - h, py - h * .95], [px + comprimento + h * .7, py], [px + comprimento - h, py + h * .95], [px + comprimento - h, py + h / 2], [px, py + h / 2]];
      pg.comandos.push({ tipo: "curva", segmentos: [...p.map((q, i): Segmento => ({ op: i ? "l" : "m", p: q })), { op: "h", p: [] }], cor: tinta, espessura: .3, fundo: cor });
      pg.comandos.push({ tipo: "circulo", x: px + 5, y: py, r: 1.3, fundo: "#ffffff", cor: tinta });
      escrever(pg.comandos, px + comprimento / 2 + 2, py + 1.3, nome, 3.6, { peso: "bold", alinhar: "center", cor: c.economico ? tinta : "#ffffff" });
    };
    const base = y + r + 15;
    seta(f.m + 2, base, 40, 9, "HORAS", c.economico ? "#dddddd" : "#1f4e79");
    seta(f.m + 72, base, 60, 7, "MINUTOS", c.economico ? "#dddddd" : "#c2542f");
    escrever(pg.comandos, f.m, base + 15, "Os números de fora ajudam a ler os minutos: quando o ponteiro grande está no 3, passaram 15 minutos.", 3.5, { cor: suave });
    return f.doc;
  }

  const quantidade = inteiro(c.quantidade, 3, 36, "Quantidade de relógios");
  const horas = horasSorteadas(c, c.material === "passou" ? quantidade * 2 : quantidade, seed);
  const r = sorteio("relogio-extra:1:" + seed);

  if (c.material === "ligar") {
    const por = 5;
    const vistos = new Set<number>(); // 3:00 e 15:00 têm o mesmo desenho: só uma das duas entra
    const unicas = horasSorteadas(c, 200, seed).filter((m) => !vistos.has(m % 720) && vistos.add(m % 720)).slice(0, quantidade);
    const folhas: { horas: number[]; direita: number[] }[] = [];
    for (let i = 0; i < unicas.length; i += por) {
      const h = unicas.slice(i, i + por);
      let direita = r.misturar(h);
      for (let t = 0; t < 20 && h.length > 2 && direita.some((m, j) => m === h[j]); t++) direita = r.misturar(h);
      folhas.push({ horas: h, direita });
    }
    for (const respondida of c.gabarito ? [false, true] : [false]) for (const folha of folhas) {
      const pg = f.pagina(respondida ? "Gabarito" : "Atividade", respondida ? "Material de apoio para a correção." : "Ligue cada relógio à hora que ele está marcando.", !respondida);
      const passo = (f.limite - pg.y + 2) / por, raio = Math.min(20, passo / 2 - 2);
      folha.horas.forEach((m, i) => {
        const cy = pg.y - 3 + (i + .5) * passo, j = folha.direita.indexOf(m), dy = pg.y - 3 + (j + .5) * passo;
        if (respondida) riscar(pg.comandos, [f.m + 53, cy], [f.w - f.m - 53, dy], f.destaque, .6);
        desenharRelogio(pg.comandos, f.m + 26, cy, raio, c, m);
        pg.comandos.push({ tipo: "circulo", x: f.m + 53, y: cy, r: 1.2, fundo: tinta });
        const fim = folha.direita[i];
        pg.comandos.push({ tipo: "caixa", x: f.w - f.m - 46, y: cy - 9, w: 46, h: 18, cor: tinta, fundo: f.fundo }, { tipo: "circulo", x: f.w - f.m - 53, y: cy, r: 1.2, fundo: tinta });
        escrever(pg.comandos, f.w - f.m - 23, cy + 3.5, digital(fim), 10, { peso: "bold", alinhar: "center" });
      });
    }
    return f.doc;
  }

  if (c.material === "passou") {
    const passo = Number(c.precisao);
    const pares = Array.from({ length: quantidade }, (_, i) => {
      const max = 240 / passo;
      const tempo = r.inteiro(1, max) * passo;
      const inicio = c.tarde ? Math.min(horas[i], 1439 - tempo - (1439 - tempo) % passo) : horas[i];
      return { inicio, fim: inicio + tempo, tempo };
    });
    const linhas = 4;
    for (let i = 0; i < pares.length; i += linhas) {
      const pg = f.pagina("Atividade", "O primeiro relógio mostra o começo e o segundo mostra o fim. Quanto tempo passou?", true);
      const h = (f.limite - pg.y + 2) / linhas, raio = Math.min(21, h / 2 - 5);
      pares.slice(i, i + linhas).forEach((p, j) => {
        const y = pg.y - 3 + (j + .5) * h;
        escrever(pg.comandos, f.m, y - h / 2 + 5, (i + j + 1) + ".", 4, { peso: "bold", cor: f.destaque });
        [p.inicio, p.fim].forEach((m, k) => {
          const x = f.m + 31 + k * 58;
          desenharRelogio(pg.comandos, x, y - 2, raio, c, m);
          escrever(pg.comandos, x, y + raio + 3, (k ? "Fim" : "Começo") + (c.tarde ? " (" + periodo(m) + ")" : ""), 3.4, { alinhar: "center", cor: suave });
        });
        escrever(pg.comandos, f.m + 122, y - 6, "Começou às ____ : ____", 4);
        escrever(pg.comandos, f.m + 122, y + 3, "Terminou às ____ : ____", 4);
        escrever(pg.comandos, f.m + 122, y + 12, "Passou: ______________", 4, { peso: "bold" });
      });
    }
    if (c.gabarito) lista(pares.map((p) => digitalSimples(p.inicio) + " até " + digitalSimples(p.fim) + ": " + duracao(p.tempo)));
    return f.doc;
  }

  const colunas = 3, linhas = c.extenso ? 3 : 4, por = colunas * linhas;
  const desenha = horas.map((_, i) => c.material === "desenhar" || (c.material === "misto" && i % 2 === 1));
  const instrucao = c.material === "ler" ? "Olhe os ponteiros e escreva a hora embaixo de cada relógio." : c.material === "desenhar" ? "Desenhe os dois ponteiros. O das horas é o menor." : "Onde faltar a hora, escreva. Onde faltarem os ponteiros, desenhe. O das horas é o menor.";
  for (const respondida of c.gabarito ? [false, true] : [false]) for (let i = 0; i < horas.length; i += por) {
    const pg = f.pagina(respondida ? "Gabarito" : "Atividade", respondida ? "Material de apoio para a correção." : instrucao, !respondida);
    const w = largura / colunas, h = (f.limite - pg.y + 4) / linhas;
    const sobra = c.extenso ? 20 : 12, raio = Math.min(w / 2 - 4, (h - sobra) / 2 - 1);
    horas.slice(i, i + por).forEach((m, j) => {
      const x = f.m + (j % colunas + .5) * w, topo = pg.y - 4 + Math.floor(j / colunas) * h, y = topo + raio + 1;
      const n = i + j;
      escrever(pg.comandos, x - w / 2 + 1, topo + 4, (n + 1) + ".", 3.4, { peso: "bold", cor: f.destaque });
      desenharRelogio(pg.comandos, x, y, raio, c, desenha[n] && !respondida ? null : m);
      const escrita = !desenha[n] && !respondida;
      escrever(pg.comandos, x, y + raio + 8, escrita ? "_____ : _____" : digitalSimples(m), escrita ? 5 : 6, { alinhar: "center", ...(escrita ? {} : { peso: "bold" as const }) });
      if (c.tarde && escrita) escrever(pg.comandos, x + w / 2 - 1, topo + 4, periodo(m), 3.2, { alinhar: "right", cor: suave });
      if (c.extenso) escrever(pg.comandos, x, y + raio + 15.5, respondida ? horaPorExtenso(m) : "_________________________", respondida ? 3.2 : 3.6, { alinhar: "center" });
    });
  }
  return f.doc;

  function digitalSimples(m: number) { return c.tarde ? digital(m) : digital(m >= 780 ? m - 720 : m); }
  function lista(itens: string[]) {
    const pg = f.pagina("Gabarito", "Material de apoio para a correção.");
    itens.forEach((t, i) => escrever(pg.comandos, f.m + Math.floor(i / 20) * largura / 2, pg.y + i % 20 * 8, (i + 1) + ". " + t, 3.8));
  }
}
