import { alturasPauta, larguraPalavra, percursoPalavra } from "./tracados";
import { escrever, inteiro, papel, quebrar, riscar, sorteio, suave, texto, tinta, type Comando, type Papel } from "./nucleo";

export const materiaisNome = { completo: "Folha de treino, crachás e etiquetas", folha: "Só a folha de treino", crachas: "Só os crachás", etiquetas: "Só as etiquetas de caderno" };
export const letrasNome = { bastao: "Bastão maiúscula", bastaoNatural: "Bastão com inicial maiúscula", cursiva: "Cursiva" };
export const MAX_NOMES = 30;
export type ConfigNome = Papel & { nomes: string; material: keyof typeof materiaisNome; letra: keyof typeof letrasNome; tamanho: number; brincar: boolean; turma: string; cor: string };

export function listaDeNomes(valor: string) {
  const nomes = [...new Set(valor.normalize("NFC").split(/[\n;,]+/).map((n) => n.replace(/\s+/g, " ").trim()).filter(Boolean))];
  if (!nomes.length) throw new Error("Digite pelo menos um nome.");
  if (nomes.length > MAX_NOMES) throw new Error("Use até " + MAX_NOMES + " nomes por vez.");
  const longo = nomes.find((n) => n.length > 45);
  if (longo) throw new Error("Use até 45 letras em cada nome.");
  const invalido = nomes.find((n) => !/^[\p{L}\p{M}' -]+$/u.test(n) || !/\p{L}/u.test(n));
  if (invalido) throw new Error("Nos nomes, use letras, espaços, apóstrofo ou hífen. Confira: " + invalido);
  return nomes;
}

/** Escreve o nome no traçado escolhido e devolve as linhas que couberam na largura. */
function preparar(nome: string, letra: ConfigNome["letra"], largura: number, altura: number, maxLinhas = 9) {
  const ligada = letra === "cursiva";
  const palavras = (letra === "bastao" ? nome.toUpperCase() : nome).split(" ");
  const medir = (p: string) => larguraPalavra(p, ligada, 2) - (ligada ? 0 : 2);
  for (let escala = altura / 10; ; escala *= .94) {
    const linhas: string[][] = [[]];
    let ocupado = 0, cabe = true;
    for (const p of palavras) {
      const w = medir(p) * escala;
      if (w > largura) { cabe = false; break; }
      const atual = linhas[linhas.length - 1];
      if (atual.length && ocupado + 5 * escala + w > largura) { linhas.push([p]); ocupado = w; }
      else { ocupado += (atual.length ? 5 * escala : 0) + w; atual.push(p); }
    }
    if (cabe && linhas.length <= maxLinhas) {
      const total = (l: string[]) => l.reduce((s, p) => s + medir(p) * escala, 0) + (l.length - 1) * 5 * escala;
      const desenhar = (cs: Comando[], i: number, x: number, base: number, cor: string, pontos = false) => {
        let cursor = x;
        const segmentos = linhas[i].flatMap((p) => {
          const s = percursoPalavra(p, ligada, 2, cursor, base, escala);
          cursor += (medir(p) + 5) * escala;
          return s;
        });
        const espessura = Math.max(.34, (ligada ? .55 : .62) * escala);
        cs.push({ tipo: "curva", segmentos, cor, espessura: pontos ? espessura * .85 : espessura, traco: pontos ? [.01, (ligada ? .85 : .95) * escala] : undefined });
      };
      return { n: linhas.length, escala, ligada, desenhar, largura: (i: number) => total(linhas[i]) };
    }
  }
}

export function gerarNome(c: ConfigNome, seed: string) {
  if (!materiaisNome[c.material] || !letrasNome[c.letra]) throw new Error("Escolha um material e um tipo de letra.");
  const nomes = listaDeNomes(c.nomes);
  const altura = inteiro(c.tamanho, 10, 24, "Altura da letra");
  const turma = texto(c.turma, 24);
  const cor = c.economico || !/^#[0-9a-f]{6}$/i.test(c.cor) ? tinta : c.cor;
  const f = papel(c, "/geradores/nome-pontilhado", "Meu Nome", "ESCRITA");
  const largura = f.w - 2 * f.m;
  const r = sorteio("nome:1:" + seed);
  const quer = (m: ConfigNome["material"]) => c.material === "completo" || c.material === m;

  if (quer("folha")) for (const nome of nomes) {
    const pg = f.pagina("Folha de treino", "Leia o nome em voz alta, passe o lápis pelos pontos e escreva sozinho nas últimas linhas.");
    const [topo, meio, , fundo] = alturasPauta[c.letra === "cursiva" ? "cursiva" : "forma"];
    const limite = f.limite - (c.brincar ? 47 : 0);
    // Nome comprido: diminui a letra até caber o modelo, o pontilhado e a escrita livre.
    let alturaUsada = altura, p = preparar(nome, c.letra, largura - 4, altura, 3);
    while (p.n * 3 * ((13.2 + fundo) * p.escala + 3.5) > limite - pg.y + 2) p = preparar(nome, c.letra, largura - 4, alturaUsada -= .5, 3);
    const passo = (13.2 + fundo) * p.escala + 3.5;
    const total = Math.floor((limite - pg.y + 2) / passo);
    const comNome = Math.max(2, Math.round(total * .65 / p.n)) * p.n;
    // Nome curto: o pontilhado se repete na mesma linha.
    const vezes = p.n === 1 ? Math.max(1, Math.floor((largura - 4 + 9 * p.escala) / (p.largura(0) + 9 * p.escala))) : 1;
    for (let i = 0; i < total; i++) {
      const base = pg.y + 12.7 * p.escala;
      for (const h of [topo, meio, 0, fundo]) if (h !== fundo || c.letra !== "bastao")
        riscar(pg.comandos, [f.m, base + h * p.escala], [f.w - f.m, base + h * p.escala], h === 0 ? "#728397" : "#a6b3c4", h === 0 ? .24 : .16, h === meio ? [1.2, 1.1] : undefined);
      if (i < comNome) for (let k = 0; k < (i < p.n ? 1 : vezes); k++) p.desenhar(pg.comandos, i % p.n, f.m + 2 + k * (p.largura(0) + 9 * p.escala), base, cor, i >= p.n);
      pg.y += passo;
    }
    if (c.brincar) brincadeiras(pg.comandos, nome, limite + 5);
  }

  function brincadeiras(cs: Comando[], nome: string, y: number) {
    const primeiro = nome.split(" ").find((p) => /\p{L}{2,}/u.test(p)) ?? nome.split(" ")[0];
    const letras = [...primeiro.toUpperCase()].filter((l) => /\p{L}/u.test(l));
    escrever(cs, f.m, y, "Complete as letras que faltam", 4, { peso: "bold", cor: f.destaque });
    const lado = Math.min(14, largura / letras.length);
    const some = Math.max(1, Math.round(letras.length * .45));
    const falta = new Set(r.misturar(letras.map((_, i) => i)).slice(0, some));
    letras.forEach((l, i) => {
      cs.push({ tipo: "caixa", x: f.m + i * lado, y: y + 3, w: lado, h: lado, cor: tinta, fundo: falta.has(i) ? "#ffffff" : f.fundo });
      if (!falta.has(i)) escrever(cs, f.m + (i + .5) * lado, y + 3 + lado * .71, l, lado * .6, { peso: "bold", alinhar: "center" });
    });
    const yy = y + 28;
    escrever(cs, f.m, yy, "Esse nome tem _______ letras.", 4);
    escrever(cs, f.m + largura / 2, yy, "A primeira letra é _______.", 4);
    escrever(cs, f.m, yy + 9, "Outra palavra que começa com essa letra: ______________________________", 4);
  }

  if (quer("crachas")) {
    // Um nome só: página cheia de crachás iguais. Turma: um para cada criança.
    const lista = nomes.length === 1 ? Array<string>(8).fill(nomes[0]) : nomes;
    grade(lista, "Crachás", "Recorte nas linhas. Cole em papel mais grosso e fure em cima para passar o cordão.", 2, 4, (cs, nome, x, y, w, h) => {
      cs.push({ tipo: "caixa", x, y, w, h: 9, fundo: c.economico ? "#eeeeee" : cor });
      cs.push({ tipo: "circulo", x: x + w / 2, y: y + 4.5, r: 2, fundo: "#ffffff", cor: "#a8b2bd" });
      const vao = h - 12 - (turma ? 9 : 0);
      let altura = 16, p = preparar(nome, c.letra, w - 12, altura, 2);
      while (p.n * 17.5 * p.escala > vao) p = preparar(nome, c.letra, w - 12, altura -= .5, 2);
      const passo = 17.5 * p.escala;
      const inicio = y + 10.5 + (vao - p.n * passo) / 2 + 12.8 * p.escala;
      for (let i = 0; i < p.n; i++) p.desenhar(cs, i, x + (w - p.largura(i)) / 2, inicio + i * passo, tinta);
      if (turma) escrever(cs, x + w / 2, y + h - 5, turma, 4, { alinhar: "center", cor: suave });
    });
  }

  if (quer("etiquetas")) {
    // Um nome: 14 etiquetas. Turma: duas por criança, lado a lado.
    const lista = nomes.length === 1 ? Array<string>(14).fill(nomes[0]) : nomes.flatMap((n) => [n, n]);
    grade(lista, "Etiquetas", "Recorte nas linhas e cole nos cadernos e livros. Também dá para imprimir em papel adesivo.", 2, 7, (cs, nome, x, y, w, h) => {
      cs.push({ tipo: "caixa", x, y, w: 4, h, fundo: c.economico ? "#cccccc" : cor });
      const linhas = quebrar(nome, 24);
      const corpo = linhas.length > 1 ? 4.4 : 5.6;
      linhas.slice(0, 2).forEach((l, i) => escrever(cs, x + 9, y + 9 + i * 5.6, l, corpo, { peso: "bold" }));
      escrever(cs, x + 9, y + h - 11, "Turma: " + (turma || "____________________"), 3.4);
      escrever(cs, x + 9, y + h - 4.5, "Matéria: ___________________", 3.4);
    });
  }

  function grade(lista: string[], secao: string, instrucao: string, colunas: number, porColuna: number, celula: (cs: Comando[], nome: string, x: number, y: number, w: number, h: number) => void) {
    const por = colunas * porColuna;
    for (let i = 0; i < lista.length; i += por) {
      const pg = f.pagina(secao, instrucao);
      const w = largura / colunas, h = (f.limite - pg.y + 4) / porColuna;
      lista.slice(i, i + por).forEach((nome, j) => {
        const x = f.m + j % colunas * w, y = pg.y - 3 + Math.floor(j / colunas) * h;
        celula(pg.comandos, nome, x, y, w, h);
        pg.comandos.push({ tipo: "caixa", x, y, w, h, cor: "#a8b2bd" });
      });
    }
  }
  return f.doc;
}
