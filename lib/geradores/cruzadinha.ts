import { escrever, inteiro, papel, quebrar, semAcento, sorteio, suave, texto, tinta, type Papel } from "./nucleo";

export const temasCruzadinha = {
  "Animais": ["GATO|Mia e gosta de caçar ratos", "COELHO|Tem orelhas compridas e salta", "ONÇA|Felino com manchas que vive nas matas do Brasil", "BALEIA|Mamífero enorme que vive no mar", "TARTARUGA|Anda devagar e carrega um casco", "SAPO|Anfíbio que pula e coaxa", "GIRAFA|Tem o pescoço mais comprido de todos", "ABELHA|Inseto que faz mel", "CAVALO|Animal que relincha e galopa", "CORUJA|Ave que costuma caçar à noite", "MACACO|Pula de galho em galho", "FORMIGA|Inseto pequeno que trabalha em grupo"],
  "Frutas": ["UVA|Nasce em cachos", "BANANA|Fruta amarela e comprida que o macaco come", "ABACAXI|Tem casca áspera e uma coroa de folhas", "MELANCIA|Grande, verde por fora e vermelha por dentro", "LARANJA|Fruta e também nome de uma cor", "CAJU|A castanha fica do lado de fora", "MANGA|Fruta e também parte da camisa", "MORANGO|Fruta vermelha com pontinhos na casca", "COCO|Tem água dentro e casca dura", "LIMÃO|Fruta bem azeda", "GOIABA|Pode ser branca ou vermelha e vira goiabada", "MAMÃO|Fruta alaranjada cheia de sementinhas pretas"],
  "Escola": ["LÁPIS|Serve para escrever e pode ser apontado", "BORRACHA|Apaga o que foi escrito a lápis", "CADERNO|Tem folhas com linhas para escrever", "MOCHILA|Leva o material nas costas", "TESOURA|Serve para cortar papel", "COLA|Gruda um papel no outro", "RÉGUA|Ajuda a medir e a traçar linhas retas", "LIVRO|Tem páginas, capa e história", "RECREIO|Hora de brincar e lanchar", "LOUSA|Onde a professora escreve para todos verem", "ALUNO|Quem vai à escola para aprender", "ESTOJO|Guarda os lápis e as canetas"],
  "Profissões": ["MÉDICO|Cuida da saúde das pessoas", "PADEIRO|Faz o pão de cada dia", "DENTISTA|Cuida dos dentes", "BOMBEIRO|Apaga incêndios e faz resgates", "PILOTO|Conduz o avião", "PINTOR|Trabalha com tintas e pincéis", "CARTEIRO|Entrega cartas e encomendas", "PROFESSORA|Ensina na escola", "COZINHEIRO|Prepara a comida do restaurante", "PESCADOR|Tira peixes do mar ou do rio", "JARDINEIRO|Cuida das plantas e das flores", "CANTORA|Usa a voz para fazer música"],
  "Corpo humano": ["NARIZ|Sente os cheiros", "ORELHA|Fica do lado da cabeça e ajuda a ouvir", "JOELHO|Dobra no meio da perna", "BOCA|Fala, come e sorri", "CORAÇÃO|Bate no peito e bombeia o sangue", "PULMÃO|Enche de ar quando respiramos", "CABELO|Cresce na cabeça e pode ser cortado", "DEDO|Temos cinco em cada mão", "COTOVELO|Dobra no meio do braço", "LÍNGUA|Sente o gosto da comida", "PELE|Cobre todo o corpo", "OSSO|Parte dura que forma o esqueleto"],
  "Sistema Solar": ["SOL|Estrela que ilumina o nosso planeta", "LUA|Satélite natural da Terra", "TERRA|Planeta em que vivemos", "MARTE|Conhecido como planeta vermelho", "SATURNO|Planeta famoso pelos anéis", "JÚPITER|O maior planeta do Sistema Solar", "NETUNO|O planeta mais distante do Sol", "VÊNUS|O planeta mais quente", "MERCÚRIO|O planeta mais perto do Sol", "COMETA|Corpo gelado que pode formar uma cauda brilhante", "ÓRBITA|Caminho que um planeta faz em volta do Sol", "URANO|Planeta que gira quase deitado"],
  "Meio ambiente": ["ÁGUA|Sem ela não há vida, por isso não se desperdiça", "ÁRVORE|Tem raiz, tronco, galhos e folhas", "RIO|Leva água doce até o mar", "FLORESTA|Lugar com muitas árvores e animais", "SEMENTE|Dela nasce uma nova planta", "LIXO|Deve ser jogado na lixeira", "RECICLAR|Transformar material usado em algo novo", "SOLO|Terra em que as plantas crescem", "VENTO|Ar em movimento", "CHUVA|Água que cai das nuvens", "FLOR|Parte colorida da planta, visitada por abelhas", "ANIMAL|Ser vivo que pode ter pelos, penas ou escamas"],
  "Meios de transporte": ["AVIÃO|Tem asas e leva passageiros pelo céu", "NAVIO|Grande embarcação que cruza o mar", "TREM|Anda sobre trilhos", "ÔNIBUS|Leva muitas pessoas pela cidade", "BICICLETA|Tem duas rodas e pedais", "CARRO|Tem quatro rodas e volante", "CANOA|Barco pequeno movido a remo", "METRÔ|Trem da cidade que costuma andar debaixo da terra", "CAMINHÃO|Leva cargas pesadas pelas estradas", "FOGUETE|Leva astronautas ao espaço", "MOTO|Tem duas rodas e motor", "BALÃO|Sobe com ar quente"],
  "Folclore brasileiro": ["SACI|Tem uma perna só e usa gorro vermelho", "IARA|Sereia dos rios que encanta com seu canto", "CURUPIRA|Protege a mata e tem os pés virados para trás", "BOITATÁ|Cobra de fogo que protege os campos", "CUCA|Bruxa com cara de jacaré nas histórias", "BOTO|Vira um moço elegante nas noites de festa", "LOBISOMEM|Homem que vira bicho na lua cheia", "CAIPORA|Protetor dos animais da floresta", "LENDA|História antiga contada de geração em geração", "PARLENDA|Versinho falado nas brincadeiras", "CANTIGA|Música cantada nas rodas", "MULA|Na lenda, é a que não tem cabeça"],
  "Festa junina": ["FOGUEIRA|Acesa no meio da festa para aquecer e iluminar", "MILHO|Dele se fazem a pamonha e a canjica", "QUADRILHA|Dança em pares com um marcador", "BALÃO|Enfeite de papel colorido, que não deve ser solto", "BANDEIRINHA|Enfeite pendurado em cordões", "SANFONA|Instrumento que toca o forró", "PAMONHA|Massa de milho cozida na palha", "CHAPÉU|De palha, vai na cabeça", "PIPOCA|Milho que estoura na panela", "JUNHO|Mês das festas de São João", "FORRÓ|Ritmo nordestino para dançar a dois", "CANJICA|Doce de milho com leite e canela"],
  "Natal": ["ESTRELA|Vai na ponta da árvore", "SINO|Faz blim-blom", "ÁRVORE|É enfeitada com bolas e luzes", "CEIA|Refeição da noite de Natal", "PRESENTE|Vem embrulhado com laço", "GUIRLANDA|Enfeite redondo pendurado na porta", "DEZEMBRO|Mês do Natal", "PRESÉPIO|Representa o nascimento de Jesus", "RENA|Puxa o trenó do Papai Noel", "TRENÓ|Veículo do Papai Noel", "VELA|Tem pavio e ilumina a mesa", "PANETONE|Pão doce com frutas ou chocolate"],
  "Palavras com CH, LH e NH": ["CHUVA|Cai das nuvens e molha a rua", "CHAVE|Abre a porta", "CHINELO|Calçado aberto para usar em casa ou na praia", "BICHO|Outro nome para animal", "ABELHA|Inseto que faz mel", "FOLHA|Parte verde da planta", "MILHO|Dele se faz a pipoca", "COELHO|Tem orelhas compridas", "NINHO|Casa que o passarinho constrói", "GALINHA|Ave que bota ovos", "BANHO|Hora de usar água e sabonete", "ARANHA|Tem oito patas e tece teias"],
} as const;
export const ajudas = { completa: "Dicas, lista de palavras e primeira letra", lista: "Dicas e lista de palavras", dicas: "Só as dicas" };
export type ConfigCruzadinha = Papel & { tema: string; palavras: string; quantidade: number; ajuda: keyof typeof ajudas; acentos: boolean; minuscula: boolean; gabarito: boolean };
export type Entrada = { palavra: string; dica: string };
export type Colocada = Entrada & { x: number; y: number; vertical: boolean; numero: number };

const LADO = 20;
export function entradasCruzadinha(c: ConfigCruzadinha): Entrada[] {
  const manual = c.tema === "manual";
  const banco = temasCruzadinha[c.tema as keyof typeof temasCruzadinha];
  if (!manual && !banco) throw new Error("Escolha um tema disponível.");
  // A dica pode ter vírgula: só separa por vírgula a linha que não tem dica.
  const itens = manual ? c.palavras.split(/[\n;]+/).flatMap((l) => l.includes("|") ? [l] : l.split(",")) : [...banco];
  const mapa = new Map<string, Entrada>();
  for (const item of itens) {
    const [nome, dica = ""] = item.split("|", 2).map((p) => p.trim());
    if (!nome) continue;
    if (!/^[\p{L}\p{M}\s'-]+$/u.test(nome)) throw new Error("Escreva uma palavra por linha, assim: gato | Mia e tem bigodes. Confira: " + nome.slice(0, 30));
    const limpa = nome.normalize("NFC").replace(/[\s'-]/g, "").toUpperCase();
    const palavra = c.acentos ? limpa : semAcento(limpa);
    if (palavra.length < 2 || palavra.length > 16) throw new Error("Use palavras de 2 a 16 letras. Confira: " + nome.slice(0, 30));
    if (!mapa.has(palavra)) mapa.set(palavra, { palavra, dica: texto(dica, 110) || "Começa com " + palavra[0] + " e tem " + palavra.length + " letras" });
  }
  if (mapa.size < 2) throw new Error("Escreva pelo menos duas palavras.");
  if (mapa.size > 20) throw new Error("Use até 20 palavras na cruzadinha.");
  return [...mapa.values()];
}

type Posta = Entrada & { x: number; y: number; vertical: boolean };
function tentar(palavras: Entrada[], alvo: number) {
  const letras = new Map<string, string>();
  const usadas = [new Set<string>(), new Set<string>()]; // casas já ocupadas por palavra deitada e em pé
  const postas: Posta[] = [];
  let x0 = 0, x1 = -1, y0 = 0, y1 = -1;
  const em = (x: number, y: number) => letras.get(x + "," + y);
  /** Devolve quantos cruzamentos a posição tem, ou -1 quando ela encosta em outra palavra. */
  function serve(p: string, x: number, y: number, vertical: boolean) {
    const [dx, dy] = vertical ? [0, 1] : [1, 0], n = p.length;
    if (em(x - dx, y - dy) || em(x + n * dx, y + n * dy)) return -1;
    if (Math.max(x1, x + (n - 1) * dx) - Math.min(x0, x) >= LADO || Math.max(y1, y + (n - 1) * dy) - Math.min(y0, y) >= LADO) return -1;
    let cruzes = 0;
    for (let i = 0; i < n; i++) {
      const a = x + i * dx, b = y + i * dy, atual = em(a, b);
      if (atual) { if (atual !== p[i] || usadas[Number(vertical)].has(a + "," + b)) return -1; cruzes++; }
      else if (em(a + dy, b + dx) || em(a - dy, b - dx)) return -1;
    }
    return cruzes === n ? -1 : cruzes;
  }
  function por(e: Entrada, x: number, y: number, vertical: boolean) {
    [...e.palavra].forEach((l, i) => {
      const casa = (x + (vertical ? 0 : i)) + "," + (y + (vertical ? i : 0));
      letras.set(casa, l); usadas[Number(vertical)].add(casa);
    });
    const n = e.palavra.length - 1;
    if (!postas.length) { x0 = x1 = x; y0 = y1 = y; }
    x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + (vertical ? 0 : n)); y1 = Math.max(y1, y + (vertical ? n : 0));
    postas.push({ ...e, x, y, vertical });
  }
  por(palavras[0], 0, 0, false);
  let fila = palavras.slice(1), soltas: Entrada[] = [];
  while (fila.length && postas.length < alvo) {
    soltas = [];
    const antes = postas.length;
    for (const e of fila) {
      if (postas.length >= alvo) break;
      let melhor: { x: number; y: number; vertical: boolean; nota: number } | null = null;
      for (const outra of postas) for (let i = 0; i < outra.palavra.length; i++) for (let j = 0; j < e.palavra.length; j++) {
        if (outra.palavra[i] !== e.palavra[j]) continue;
        const vertical = !outra.vertical;
        const x = outra.vertical ? outra.x - j : outra.x + i, y = outra.vertical ? outra.y + i : outra.y - j;
        const cruzes = serve(e.palavra, x, y, vertical);
        if (cruzes < 1) continue;
        const n = e.palavra.length - 1;
        const w = Math.max(x1, x + (vertical ? 0 : n)) - Math.min(x0, x) + 1, h = Math.max(y1, y + (vertical ? n : 0)) - Math.min(y0, y) + 1;
        const nota = cruzes * 25 - w * h * .4 - Math.max(w, h) * 2;
        if (!melhor || nota > melhor.nota) melhor = { x, y, vertical, nota };
      }
      if (melhor) por(e, melhor.x, melhor.y, melhor.vertical); else soltas.push(e);
    }
    fila = soltas;
    if (postas.length === antes) break;
  }
  return { postas, faltam: postas.length < alvo ? fila : [], w: x1 - x0 + 1, h: y1 - y0 + 1, x0, y0, serve, por, limites: () => ({ x0, x1, y0, y1 }) };
}

export function montarCruzadinha(c: ConfigCruzadinha, seed: string) {
  const r = sorteio("cruzadinha:1:" + seed);
  const todas = entradasCruzadinha(c);
  const manual = c.tema === "manual";
  const alvo = manual ? todas.length : Math.min(todas.length, inteiro(c.quantidade, 3, 12, "Quantidade de palavras"));
  let melhor: ReturnType<typeof tentar> | null = null, notaMelhor = -Infinity;
  for (let t = 0; t < 120; t++) {
    const ordem = r.misturar(todas);
    if (manual || t % 2) ordem.sort((a, b) => b.palavra.length - a.palavra.length + (r.inteiro(0, 40) - 20) / 8);
    const m = tentar(ordem, alvo);
    const nota = m.postas.length * 1000 - m.w * m.h - 3 * Math.max(m.w, m.h) - (m.h > m.w + 4 ? 30 : 0);
    if (nota > notaMelhor) { notaMelhor = nota; melhor = m; }
  }
  const m = melhor!;
  // Palavra sem nenhuma letra em comum: entra separada, embaixo ou ao lado das outras.
  for (const e of m.faltam) {
    const { x0, x1, y0, y1 } = m.limites();
    const lugar = ([[x0, y1 + 2, false], [x1 + 2, y0, true]] as const).find(([x, y, v]) => m.serve(e.palavra, x, y, v) >= 0);
    if (!lugar) throw new Error("As palavras não couberam em uma folha. Retire uma palavra ou use palavras mais curtas.");
    m.por(e, lugar[0], lugar[1], lugar[2]);
  }
  const { x0, x1, y0, y1 } = m.limites();
  const base = m.postas.map((p) => ({ ...p, x: p.x - x0, y: p.y - y0 })).sort((a, b) => a.y - b.y || a.x - b.x || Number(a.vertical) - Number(b.vertical));
  const numeros = new Map<string, number>();
  const palavras: Colocada[] = base.map((p) => {
    const chave = p.x + "," + p.y;
    if (!numeros.has(chave)) numeros.set(chave, numeros.size + 1);
    return { ...p, numero: numeros.get(chave)! };
  });
  return { palavras, colunas: x1 - x0 + 1, linhas: y1 - y0 + 1, separadas: m.faltam.length };
}

export function gerarCruzadinha(c: ConfigCruzadinha, seed: string) {
  if (!ajudas[c.ajuda]) throw new Error("Escolha uma opção de ajuda.");
  const { palavras, colunas, linhas } = montarCruzadinha(c, seed);
  const titulo = texto(c.titulo, 70) || (c.tema === "manual" ? "Cruzadinha" : "Cruzadinha · " + c.tema);
  const f = papel(c, "/geradores/cruzadinha", titulo, "CRUZADINHA");
  const mostrar = (l: string) => c.minuscula ? l.toLowerCase() : l;
  const largura = f.w - 2 * f.m;
  const grupos = ([["Horizontais", false], ["Verticais", true]] as const).map(([nome, v]) => ({ nome, itens: palavras.filter((p) => p.vertical === v) }));
  const meia = (largura - 8) / 2;
  const blocos = grupos.map(({ itens }) => itens.map((p) => quebrar(p.dica + " (" + p.palavra.length + ")", 42)));
  const alturaDicas = Math.max(...blocos.map((b) => 8 + b.reduce((s, l) => s + l.length * 4.8 + 1.8, 0)));
  const lista = c.ajuda === "dicas" ? [] : [...palavras].map((p) => mostrar(p.palavra)).sort((a, b) => a.localeCompare(b, "pt-BR"));
  const alturaLista = lista.length ? 9 + Math.ceil(lista.length / 4) * 5.5 : 0;

  for (const respondida of c.gabarito ? [false, true] : [false]) {
    let pg = respondida ? f.pagina("Gabarito", "Material de apoio para a correção.") : f.pagina("Atividade", "Leia as dicas e escreva uma letra em cada quadrinho. O número entre parênteses diz quantas letras a palavra tem.", true);
    const livre = f.limite - pg.y - (respondida ? 0 : alturaLista + alturaDicas + 6);
    const cabe = Math.min(11, largura / colunas, livre / linhas);
    const separar = !respondida && cabe < 7.2; // letra pequena demais para escrever: as dicas vão para a página seguinte
    const cel = separar ? Math.min(11, largura / colunas, (f.limite - pg.y - alturaLista) / linhas) : cabe;
    const x0 = f.m + (largura - colunas * cel) / 2, y0 = pg.y - 2;
    const casas = new Map<string, { x: number; y: number; letra: string; numero?: number; inicio?: boolean }>();
    for (const p of palavras) [...p.palavra].forEach((letra, i) => {
      const x = p.x + (p.vertical ? 0 : i), y = p.y + (p.vertical ? i : 0), chave = x + "," + y;
      const casa = casas.get(chave) ?? { x, y, letra };
      if (i === 0) { casa.numero = p.numero; casa.inicio = true; }
      casas.set(chave, casa);
    });
    for (const { x, y, letra, numero, inicio } of casas.values()) {
      const cx = x0 + x * cel, cy = y0 + y * cel;
      const dada = inicio && c.ajuda === "completa";
      pg.comandos.push({ tipo: "caixa", x: cx, y: cy, w: cel, h: cel, cor: tinta, fundo: dada && !respondida ? f.fundo : "#ffffff" });
      if (numero) escrever(pg.comandos, cx + cel * .07, cy + cel * .29, String(numero), cel * .25, { cor: f.destaque, peso: "bold" });
      if (respondida || dada) escrever(pg.comandos, cx + cel * .54, cy + cel * .8, mostrar(letra), cel * .56, { peso: "bold", alinhar: "center" });
    }
    if (respondida) break;
    let y = y0 + linhas * cel + 9;
    if (lista.length) {
      escrever(pg.comandos, f.m, y, "Palavras para usar", 4, { peso: "bold", cor: f.destaque });
      lista.forEach((p, i) => escrever(pg.comandos, f.m + i % 4 * largura / 4, y + 6.5 + Math.floor(i / 4) * 5.5, p, 4));
      y += alturaLista + 2;
    }
    if (separar) { pg = f.pagina("Dicas", "Use com a cruzadinha da página anterior."); y = pg.y; }
    grupos.forEach(({ nome, itens }, g) => {
      const x = f.m + g * (meia + 8);
      let yy = y;
      escrever(pg.comandos, x, yy, nome, 4, { peso: "bold", cor: f.destaque }); yy += 6.5;
      if (!itens.length) escrever(pg.comandos, x, yy, "Nenhuma nesta versão.", 3.6, { cor: suave });
      itens.forEach((p, i) => {
        escrever(pg.comandos, x, yy, p.numero + ".", 3.7, { peso: "bold" });
        for (const l of blocos[g][i]) { escrever(pg.comandos, x + 7, yy, l, 3.7); yy += 4.8; }
        yy += 1.8;
      });
    });
  }
  return f.doc;
}
