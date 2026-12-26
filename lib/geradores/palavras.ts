import { escrever, inteiro, papel, riscar, semAcento, sorteio, texto, tinta, type Dificuldade, type Papel, type Ponto } from "./nucleo";

export const bancos = {
  "Animais": ["GATO|Mia e tem bigodes", "COELHO|Tem orelhas compridas", "ARARA|Ave de plumagem colorida", "ONÇA|Felino com manchas", "BALEIA|Mamífero que vive no mar", "TARTARUGA|Carrega um casco", "SAPO|Anfíbio que pula", "PINGUIM|Ave que mergulha e não voa"],
  "Frutas": ["MAÇÃ", "PERA", "UVA", "CAJU", "MAMÃO", "BANANA", "MANGA", "MELÃO"],
  "Vegetais": ["COUVE", "ALFACE", "RÚCULA", "PEPINO", "ABÓBORA", "CENOURA", "BETERRABA", "REPOLHO"],
  "Profissões": ["MÉDICA", "PADEIRO", "PINTORA", "PILOTO", "DENTISTA", "PROFESSOR", "JARDINEIRA", "BOMBEIRA"],
  "Corpo humano": ["ORELHA", "JOELHO", "BRAÇO", "DEDOS", "COTOVELO", "PULMÃO", "CORAÇÃO", "PELE"],
  "Sistema Solar": ["SOL", "TERRA", "MARTE", "VÊNUS", "SATURNO", "JÚPITER", "NETUNO", "URANO"],
  "Meio ambiente": ["ÁGUA", "SOLO", "VENTO", "NASCENTE", "FLORESTA", "RECICLAR", "COMPOSTO", "SEMENTE"],
  "Escola": ["LÁPIS", "MESA", "COLA", "TESOURA", "CADERNO", "RÉGUA", "MOCHILA", "LIVRO"],
  "Família": ["MÃE", "PAI", "TIA", "IRMÃO", "PRIMA", "BISAVÓ", "NETA", "PADRINHO"],
  "Dinossauros": ["FÓSSIL", "GARRA", "OVOS", "CAUDA", "CRETÁCEO", "JURÁSSICO", "DENTES", "PEGADA"],
  "Esportes": ["JUDÔ", "VÔLEI", "CORRIDA", "TÊNIS", "FUTEBOL", "NATAÇÃO", "HANDEBOL", "CICLISMO"],
  "Natal": ["ESTRELA", "SINO", "ÁRVORE", "CEIA", "PRESENTE", "GUIRLANDA", "DEZEMBRO", "ENFEITE"],
  "Páscoa": ["OVO", "CESTA", "COELHO", "CHOCOLATE", "LAÇO", "ABRIL", "COLOMBA", "CENOURA"],
  "Folclore brasileiro": ["SACI", "IARA", "CURUPIRA", "CUCA", "BOTO", "BOITATÁ", "CAIPORA", "LOBISOMEM"],
  "Meios de transporte": ["TREM", "NAVIO", "AVIÃO", "ÔNIBUS", "BICICLETA", "CANOA", "METRÔ", "CAMINHÃO"],
  "Regiões brasileiras": ["NORTE", "SUL", "NORDESTE", "SUDESTE", "CENTRO-OESTE", "BRASIL", "REGIÃO", "ESTADO"],
  "Ortografia": ["CHUVA", "CHAVE", "ABELHA", "FILHOTE", "BANHO", "NINHO", "PÁSSARO", "MASSA"],
  "Inglês básico": ["CAT|Gato", "DOG|Cachorro", "SUN|Sol", "BOOK|Livro", "MILK|Leite", "APPLE|Maçã", "BIRD|Pássaro", "FISH|Peixe"],
} as const;
export const vetores = { direita: [1, 0], baixo: [0, 1], diagonal: [1, 1], diagonal2: [-1, 1], esquerda: [-1, 0], cima: [0, -1], diagonal3: [1, -1], diagonal4: [-1, -1] } satisfies Record<string, Ponto>;
export type Direcao = keyof typeof vetores;
export const niveis: Record<Dificuldade, Direcao[]> = { facil: ["direita", "baixo"], medio: ["direita", "baixo", "diagonal", "diagonal2"], dificil: Object.keys(vetores) as Direcao[] };
export type ConfigPalavras = Papel & { tema: keyof typeof bancos | "manual"; palavras: string; quantidade: number; dimensao: number; nivel: Dificuldade; direcoes: Direcao[]; minuscula: boolean; acentos: boolean; listar: boolean; pistas: boolean; gabarito: boolean };
type Alvo = { palavra: string; pista?: string };
type Posicao = Alvo & { celulas: Ponto[] };

export function entradas(c: ConfigPalavras, seed: string): Alvo[] {
  const manual = c.tema === "manual";
  if (!manual && !bancos[c.tema as keyof typeof bancos]) throw new Error("Escolha um tema disponível.");
  if (manual && c.palavras.length > 1200) throw new Error("Use até 1.200 caracteres.");
  const fonte = manual ? c.palavras.split(/[\n;,]+/) : bancos[c.tema as keyof typeof bancos];
  const mapa = new Map<string, Alvo>();
  for (const item of fonte) {
    const [nome, pista] = item.split("|", 2);
    if (!nome.trim()) continue;
    if (!/^[\p{L}\p{M}\s'-]+$/u.test(nome)) throw new Error("Nas palavras, use letras, espaços, apóstrofo ou hífen.");
    const maiuscula = nome.normalize("NFC").replace(/[\s'-]/g, "").toUpperCase();
    const palavra = c.acentos ? maiuscula : semAcento(maiuscula);
    if (!/^[A-ZÀ-ÖØ-Ý]+$/.test(palavra) || palavra.length < 2) throw new Error("Cada palavra deve ter pelo menos duas letras do alfabeto latino.");
    if (!mapa.has(palavra)) mapa.set(palavra, { palavra, pista: pista && texto(pista, 72) });
  }
  const unicas = [...mapa.values()];
  if (!unicas.length || (manual && unicas.length > 18)) throw new Error("Informe de 1 a 18 palavras diferentes.");
  if (manual) return unicas;
  const qtd = inteiro(c.quantidade, 1, 8, "Quantidade de palavras");
  const ordem = c.nivel === "facil" ? sorteio(seed).misturar(unicas).sort((a, b) => a.palavra.length - b.palavra.length) : sorteio(seed).misturar(unicas);
  return ordem.slice(0, qtd);
}

const filtro = ["PORRA", "PUTA", "MERDA", "CARALHO", "BUCETA", "CUZAO", "FODER"];
export function montarPalavras(c: ConfigPalavras, seed: string) {
  const n = inteiro(c.dimensao, 6, 24, "Dimensão da grade");
  const r = sorteio("palavras:1:" + seed);
  const alvos = entradas(c, "temas:1:" + seed);
  const comprimento = Math.max(...alvos.map((a) => a.palavra.length));
  if (comprimento > n) throw new Error("A maior palavra tem " + comprimento + " letras. Aumente a grade ou use uma palavra mais curta.");
  const dirs = c.direcoes.length ? [...new Set(c.direcoes)].map((d) => vetores[d]) : niveis[c.nivel].map((d) => vetores[d]);
  if (dirs.some((d) => !d)) throw new Error("Selecione direções válidas.");
  const todos = Object.values(vetores);
  const cheia: Ponto[] = Array.from({ length: n * n }, (_, i) => [i % n, Math.floor(i / n)]);
  const coord = (x: number, y: number) => y * n + x;
  const caminhos = (letras: number, direcoes: Ponto[]) => cheia.flatMap(([x, y]) => direcoes.flatMap(([dx, dy]) => {
    const xx = x + (letras - 1) * dx, yy = y + (letras - 1) * dy;
    return xx < 0 || xx >= n || yy < 0 || yy >= n ? [] : [Array.from({ length: letras }, (_, i) => [x + dx * i, y + dy * i] as Ponto)];
  }));
  const ordenadas = [...alvos].sort((a, b) => b.palavra.length - a.palavra.length);
  if (ordenadas.some((a, i) => ordenadas.slice(i + 1).some((b) => a.palavra.includes(b.palavra) || [...a.palavra].reverse().join("").includes(b.palavra)))) {
    throw new Error("Uma palavra contém outra da lista. Troque uma delas ou gere outra seleção do tema.");
  }
  const possiveis = new Map(ordenadas.map((a) => [a.palavra, caminhos(a.palavra.length, dirs)]));
  const chave = (cells: Ponto[]) => [String(cells[0]), String(cells[cells.length - 1])].sort().join("|");
  const busca = [...ordenadas.map((a) => a.palavra), ...filtro.filter((f) => !alvos.some((a) => semAcento(a.palavra).includes(f)))];
  const primeiraLetra = new Map<string, string[]>();
  busca.forEach((palavra) => primeiraLetra.set(palavra[0], [...(primeiraLetra.get(palavra[0]) ?? []), palavra]));
  for (let rodada = 0; rodada < 32; rodada++) {
    const matriz = Array<string>(n * n).fill("");
    const posicoes: Posicao[] = [];
    for (const a of ordenadas) {
      const caminhos = r.misturar(possiveis.get(a.palavra)!);
      let melhor: Ponto[] | undefined;
      let pontos = -1;
      for (const celulas of caminhos) {
        let cruzamentos = 0;
        if (celulas.some(([x, y], i) => {
          const letra = matriz[coord(x, y)];
          if (letra === a.palavra[i]) cruzamentos++;
          return letra && letra !== a.palavra[i];
        })) continue;
        if (cruzamentos <= pontos || cruzamentos === a.palavra.length) continue;
        melhor = celulas;
        pontos = cruzamentos;
        if (c.nivel !== "dificil") break;
      }
      if (!melhor) break;
      melhor.forEach(([x, y], i) => { matriz[coord(x, y)] = a.palavra[i]; });
      posicoes.push({ ...a, celulas: melhor });
    }
    if (posicoes.length !== alvos.length) continue;
    const correta = new Map(posicoes.map((p) => [p.palavra, chave(p.celulas)]));
    for (let tentativa = 0; tentativa < 16; tentativa++) {
      const cheiaComLetras = matriz.map((letra) => letra || String.fromCharCode(r.inteiro(65, 90)));
      const normalizada = cheiaComLetras.map(semAcento);
      const ambiguo = cheia.some(([x, y]) => {
        const i = coord(x, y);
        const candidatos = [...new Set([...(primeiraLetra.get(cheiaComLetras[i]) ?? []), ...(primeiraLetra.get(normalizada[i]) ?? [])])];
        return candidatos.some((p) => todos.some(([dx, dy]) => {
          const xx = x + (p.length - 1) * dx, yy = y + (p.length - 1) * dy;
          if (xx < 0 || xx >= n || yy < 0 || yy >= n) return false;
          const alfabeto = correta.has(p) ? cheiaComLetras : normalizada;
          for (let j = 0; j < p.length; j++) if (alfabeto[coord(x + j * dx, y + j * dy)] !== p[j]) return false;
          return correta.get(p) !== chave([[x, y], [xx, yy]]);
        }));
      });
      if (!ambiguo) return { n, letras: cheiaComLetras, posicoes };
    }
  }
  throw new Error("Não foi possível montar uma grade sem conflitos. Aumente a dimensão, habilite mais direções ou reduza a lista.");
}
export function gerarPalavras(c: ConfigPalavras, seed: string) {
  const { n, letras, posicoes } = montarPalavras(c, seed);
  const f = papel(c, "/geradores/caca-palavras", texto(c.titulo, 70) || "Caça-palavras" + (c.tema === "manual" ? "" : " · " + c.tema), "CAÇA-PALAVRAS");
  const mostrar = (p: string) => c.minuscula ? p.toLowerCase() : p;
  const palavras = posicoes.map(({ palavra }) => mostrar(palavra)).sort((a, b) => a.localeCompare(b, "pt-BR"));
  function folha(gabarito: boolean) {
    const pg = f.pagina(gabarito ? "Gabarito" : "Atividade", gabarito ? "As linhas mostram o início e o fim de cada palavra." :
      "Encontre as palavras na grade. " + (c.acentos ? "A grade mantém os acentos e a cedilha." : "A grade usa letras sem sinais: Ã vira A e Ç vira C.") + " Espaços e hífens são retirados.", !gabarito);
    const tam = Math.min(10, (f.w - 36) / n, (f.limite - pg.y - (gabarito || c.listar ? Math.max(30, 12 + Math.ceil(palavras.length / 3) * 6) : 6)) / n);
    const x = (f.w - tam * n) / 2, y = pg.y - 3;
    pg.comandos.push({ tipo: "caixa", x, y, w: tam * n, h: tam * n, fundo: "#ffffff", cor: tinta });
    for (let i = 1; i < n; i++) {
      riscar(pg.comandos, [x + i * tam, y], [x + i * tam, y + n * tam], "#d1d5db", .16);
      riscar(pg.comandos, [x, y + i * tam], [x + n * tam, y + i * tam], "#d1d5db", .16);
    }
    if (gabarito) posicoes.forEach(({ celulas }, i) => {
      const centro = ([a, b]: Ponto): Ponto => [x + (a + .5) * tam, y + (b + .5) * tam];
      riscar(pg.comandos, centro(celulas[0]), centro(celulas[celulas.length - 1]), c.economico ? "#d7d7d7" : ["#a5ded1", "#f9cf98", "#d7c6ee"][i % 3], tam * .75);
    });
    letras.forEach((letra, i) => escrever(pg.comandos, x + (i % n + .5) * tam, y + (Math.floor(i / n) + .66) * tam, mostrar(letra), tam * .48, { peso: "bold", alinhar: "center" }));
    if (gabarito || c.listar) {
      const colunas = 3;
      palavras.forEach((p, i) => escrever(pg.comandos, f.m + i % colunas * (f.w - 2 * f.m) / colunas, y + n * tam + 9 + Math.floor(i / colunas) * 6, p, 4.6));
    }
  }
  folha(false);
  if (c.pistas) {
    let pg = f.pagina("Pistas", "Use estas pistas para descobrir quais palavras buscar na grade.");
    posicoes.forEach((p, i) => {
      if (pg.y + 8 > f.limite) pg = f.pagina("Pistas");
      escrever(pg.comandos, f.m, pg.y, (i + 1) + ". " + (p.pista ?? "Começa com " + mostrar(p.palavra[0]) + " e tem " + p.palavra.length + " letras."), 3.6);
      pg.y += 8;
    });
  }
  if (c.gabarito) folha(true);
  return f.doc;
}
