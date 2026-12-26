export const VERSAO = 1;
export const CENTRAL_GERADORES = "/geradores";
export type Dificuldade = "facil" | "medio" | "dificil";
export type Formato = "a4" | "carta";
export type Ponto = [number, number];

export function sorteio(seed: string) {
  let estado = 2166136261;
  for (const char of seed) estado = Math.imul(estado ^ char.charCodeAt(0), 16777619);
  function numero() {
    estado = (estado + 0x6d2b79f5) | 0;
    let t = Math.imul(estado ^ (estado >>> 15), 1 | estado);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function inteiro(min: number, max: number) {
    return min + Math.floor(numero() * (max - min + 1));
  }
  function escolher<T>(itens: readonly T[]) {
    return itens[inteiro(0, itens.length - 1)];
  }
  function misturar<T>(itens: readonly T[]) {
    const copia = [...itens];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = inteiro(0, i);
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }
  return { inteiro, escolher, misturar };
}
export type Sorteio = ReturnType<typeof sorteio>;

export function inteiro(value: unknown, min: number, max: number, rotulo: string) {
  const n = Number(value);
  if (String(value).trim() === "" || !Number.isSafeInteger(n) || n < min || n > max) {
    throw new Error(rotulo + " deve estar entre " + min + " e " + max + ".");
  }
  return n;
}
export function texto(value: string, max: number) {
  return value.normalize("NFC").replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, " ").trim().slice(0, max);
}
export const semAcento = (value: string) => value.normalize("NFD").replace(/\p{M}/gu, "");
export function novaSeed() {
  return Array.from(crypto.getRandomValues(new Uint32Array(2)), (n) => n.toString(36)).join("-");
}

export type Comando =
  | { tipo: "texto"; x: number; y: number; texto: string; tamanho: number; cor: string; peso?: "bold" | "mono"; alinhar?: "center" | "right" }
  | { tipo: "linha"; de: Ponto; ate: Ponto; cor: string; espessura: number; traco?: number[] }
  | { tipo: "caixa"; x: number; y: number; w: number; h: number; fundo?: string; cor?: string }
  | { tipo: "circulo"; x: number; y: number; r: number; fundo?: string; cor?: string }
  | { tipo: "curva"; segmentos: Segmento[]; fundo?: string; cor?: string; espessura?: number; traco?: number[] };
export type Segmento = { op: "m" | "l"; p: Ponto } | { op: "c"; p: [number, number, number, number, number, number] } | { op: "h"; p: [] };

export type Pagina = { titulo: string; comandos: Comando[] };
export type Documento = { titulo: string; w: number; h: number; paginas: Pagina[]; href: string };
export type Papel = { titulo: string; nome?: string; campoNome?: boolean; data?: boolean; economico?: boolean; formato?: Formato; paisagem?: boolean };

export const tinta = "#26354b";
export const suave = "#536276";
export const linha = "#aab4c1";
export const claro = "#f1f4f7";

export function escrever(comandos: Comando[], x: number, y: number, valor: string, tamanho = 4, opcoes: { peso?: "bold" | "mono"; cor?: string; alinhar?: "center" | "right" } = {}) {
  comandos.push({ tipo: "texto", x, y, texto: valor, tamanho, cor: tinta, ...opcoes });
}
export function riscar(comandos: Comando[], de: Ponto, ate: Ponto, cor = linha, espessura = .25, traco?: number[]) {
  comandos.push({ tipo: "linha", de, ate, cor, espessura, traco });
}

export function quebrar(valor: string, max: number): string[] {
  const linhas: string[] = [];
  for (const paragrafo of valor.split("\n")) {
    let parte = "";
    for (const palavra of paragrafo.trim().split(/\s+/)) {
      if (parte && parte.length + palavra.length + 1 > max) {
        linhas.push(parte);
        parte = "";
      }
      for (let inicio = 0; inicio < palavra.length; inicio += max) {
        const trecho = palavra.slice(inicio, inicio + max);
        if (trecho.length === max && inicio + max < palavra.length) linhas.push(trecho);
        else parte = parte ? parte + " " + trecho : trecho;
      }
    }
    linhas.push(parte);
  }
  return linhas;
}

export function papel(p: Papel, href: string, titulo: string, area: string) {
  const medidas = p.formato === "carta" ? [215.9, 279.4] : [210, 297];
  const [w, h] = p.paisagem ? medidas.reverse() : medidas;
  const doc: Documento = { titulo, w, h, paginas: [], href };
  const m = 15;
  const destaque = p.economico ? "#333333" : "#155e59";
  const fundo = p.economico ? "#eeeeee" : "#e3f3eb";
  const limite = h - 21;
  function pagina(secao: string, instrucao = "", aluno = false) {
    if (doc.paginas.length >= 100) throw new Error("Este material excede 100 páginas. Reduza a quantidade de itens.");
    const comandos: Comando[] = [];
    doc.paginas.push({ titulo: secao, comandos });
    comandos.push({ tipo: "caixa", x: m, y: 13, w: w - 2 * m, h: 9, fundo });
    escrever(comandos, m + 3, 19, "ATLAS DO APRENDER  /  " + area, 3, { peso: "bold", cor: destaque });
    escrever(comandos, w - m - 3, 19, secao, 3, { alinhar: "right", cor: destaque });
    let y = 32;
    for (const texto of quebrar(titulo, Math.floor((w - 2 * m) / 3.6))) {
      escrever(comandos, m, y, texto, 6, { peso: "bold" }); y += 7;
    }
    if (aluno && (p.campoNome || p.nome || p.data)) {
      const nome = p.nome ? "Nome: " + p.nome : p.campoNome ? "Nome: _________________________________" : "";
      escrever(comandos, m, y + 1, nome, 3.5);
      if (p.data) escrever(comandos, w - m, y + 1, "Data: ____ / ____ / ______", 3.5, { alinhar: "right" });
      y += 8;
    }
    if (instrucao) {
      for (const texto of quebrar(instrucao, Math.floor((w - 2 * m) / 2.25))) {
        escrever(comandos, m, y + 1, texto, 3.6, { cor: suave }); y += 5;
      }
    }
    riscar(comandos, [m, y + 2], [w - m, y + 2]);
    riscar(comandos, [m, h - 17], [w - m, h - 17]);
    escrever(comandos, m, h - 12, "Atlas do Aprender — Recursos educativos gratuitos para famílias e professores.", 2.65, { cor: suave });
    escrever(comandos, m, h - 8, "www.atlasdoaprender.com.br", 2.75, { cor: destaque });
    escrever(comandos, w - m, h - 8, String(doc.paginas.length), 3, { alinhar: "right" });
    return { comandos, y: y + 9 };
  }
  return { doc, m, w, h, pagina, limite, destaque, fundo };
}

export type Questao = { pergunta: string; resposta: string; conta?: string; explicacao: string; desenho?: (comandos: Comando[], x: number, y: number, max: number, economico: boolean) => void; alternativas?: string[]; armado?: [string, string, string]; linhas?: number };
export function folhasDeQuestoes(p: Papel, href: string, titulo: string, area: string, ano: number, questoes: Questao[], gabarito: boolean, comentar: boolean) {
  const folha = papel(p, href, titulo, area);
  const { w, m, limite, pagina } = folha;
  const instrucao = ano + "º ano do Ensino Fundamental · Registre suas respostas no espaço indicado.";
  let atual = pagina("Atividade", instrucao, true);
  const largura = w - 2 * m;
  questoes.forEach((q, i) => {
    const texto = quebrar(q.pergunta, Math.floor((largura - 10) / 2.4));
    const alternativas = q.alternativas?.map((a, j) => String.fromCharCode(65 + j) + ") " + a).join("     ");
    const opcoes = alternativas ? quebrar(alternativas, Math.floor(largura / 2.25)) : [];
    const linhas = q.linhas ?? 1;
    const respondeNaConta = !q.linhas && /_{4,}/.test(q.pergunta); // a resposta já tem lugar na própria conta: fica só o espaço para calcular
    const altura = texto.length * 5.5 + (q.desenho ? 25 : 0) + (q.armado ? 26 : 0) + (opcoes.length ? opcoes.length * 5 : linhas * 6.5) + 4;
    if (atual.y + altura > limite) atual = pagina("Atividade", instrucao, true);
    const comandos = atual.comandos;
    let y = atual.y;
    escrever(comandos, m, y, (i + 1) + ".", 4, { peso: "bold", cor: folha.destaque });
    for (const trecho of texto) { escrever(comandos, m + 9, y, trecho, 4); y += 5.5; }
    if (q.desenho) { q.desenho(comandos, m + 9, y, largura - 11, Boolean(p.economico)); y += 25; }
    if (q.armado) {
      escrever(comandos, m + 37, y + 4, q.armado[1], 5, { peso: "mono", alinhar: "right" });
      escrever(comandos, m + 12, y + 12, q.armado[0], 5);
      escrever(comandos, m + 37, y + 12, q.armado[2], 5, { peso: "mono", alinhar: "right" });
      riscar(comandos, [m + 11, y + 14], [m + 39, y + 14], tinta);
      y += 23;
    }
    if (opcoes.length) for (const trecho of opcoes) { escrever(comandos, m + 9, y + 2, trecho, 3.5); y += 5; }
    else if (!respondeNaConta) for (let k = 0; k < linhas; k++) {
      riscar(comandos, [m + 9, y + 5], [q.armado ? m + 39 : w - m, y + 5]); y += 7;
    }
    atual.y += altura;
  });
  if (gabarito) {
    atual = pagina("Gabarito", "Material de apoio para a correção.");
    questoes.forEach((q, i) => {
      const resposta = (i + 1) + ". " + q.resposta;
      const blocos = quebrar([resposta, q.conta, comentar ? q.explicacao : ""].filter(Boolean).join("\n"), Math.floor(largura / 2.35));
      if (atual.y + blocos.length * 5 + 3 > limite) atual = pagina("Gabarito", "Material de apoio para a correção.");
      blocos.forEach((trecho, j) => {
        escrever(atual.comandos, m, atual.y, trecho, 3.7, j === 0 ? { peso: "bold" } : {});
        atual.y += 5;
      });
      atual.y += 3;
    });
  }
  return folha.doc;
}
