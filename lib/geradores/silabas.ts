import { escrever, inteiro, papel, quebrar, riscar, sorteio, suave, texto, tinta, type Comando, type Papel } from "./nucleo";

export const materiaisSilabas = { fichas: "Fichas para recortar", quadro: "Quadro de sílabas", completar: "Completar a sílaba que falta", formar: "Juntar as sílabas e formar palavras", separar: "Separar e contar sílabas" };
const V = ["a", "e", "i", "o", "u"];
const comVogais = (c: string) => V.map((v) => c + v);
export const familiasSilabas: Record<string, string[]> = {
  ...Object.fromEntries(["b", "c", "d", "f", "g", "j", "l", "m", "n", "p", "r", "s", "t", "v", "x", "z"].map((c) => [c.toUpperCase(), comVogais(c)])),
  QU: ["qua", "que", "qui", "quo"], GU: ["gua", "gue", "gui"],
  ...Object.fromEntries(["ch", "lh", "nh", "br", "cr", "dr", "fr", "gr", "pr", "tr", "bl", "cl", "fl", "gl", "pl"].map((c) => [c.toUpperCase(), comVogais(c)])),
};
export const gruposSilabas = {
  primeiras: "Primeiras famílias: B, D, F, L, M, N, P, T, V", outras: "Outras famílias: C, G, J, R, S, X, Z", digrafos: "CH, LH, NH, QU e GU",
  r: "Encontros com R: BR, CR, DR, FR, GR, PR, TR", l: "Encontros com L: BL, CL, FL, GL, PL", uma: "Escolher uma família",
};
const doGrupo: Record<string, string[]> = {
  primeiras: ["B", "D", "F", "L", "M", "N", "P", "T", "V"], outras: ["C", "G", "J", "R", "S", "X", "Z"], digrafos: ["CH", "LH", "NH", "QU", "GU"],
  r: ["BR", "CR", "DR", "FR", "GR", "PR", "TR"], l: ["BL", "CL", "FL", "GL", "PL"],
};
export const bancosSilabas = {
  simples: ["bo-la|Serve para chutar", "ca-sa|Lugar onde a família mora", "ga-to|Mia e tem bigodes", "sa-po|Pula e coaxa", "pi-po-ca|Milho que estoura na panela", "bo-ne-ca|Brinquedo que parece uma criança", "ma-ca-co|Pula de galho em galho", "sa-pa-to|Calçado para os pés", "ja-ne-la|Abre para entrar luz e vento",
    "to-ma-te|Vermelho e vai na salada", "ba-na-na|Fruta amarela e comprida", "me-sa|Móvel com tampo e pernas", "ca-ma|Móvel para dormir", "da-do|Cubo com pontinhos para jogar", "fo-ca|Animal do mar que se equilibra nas nadadeiras", "va-ca|Animal que dá leite", "ca-ne-ta|Escreve com tinta", "ca-va-lo|Animal que galopa",
    "gi-ra-fa|Tem o pescoço bem comprido", "pe-te-ca|Brinquedo com penas, jogado com a mão", "ma-la|Leva as roupas na viagem", "ri-o|Água doce que corre até o mar", "lu-a|Brilha no céu à noite", "pi-ja-ma|Roupa de dormir", "te-le-fo-ne|Serve para falar com quem está longe", "ta-tu|Bicho com carapaça que cava buracos",
    "co-la|Gruda papel", "fa-ca|Corta o pão", "bo-lo|Tem no aniversário, com velas", "sa-la-da|Prato frio com folhas e legumes"],
  complexas: ["chu-va|Cai das nuvens", "fo-lha|Parte verde da planta", "ni-nho|Casa do passarinho", "es-co-la|Lugar de estudar", "pra-to|Nele a gente põe a comida", "bra-ço|Fica entre o ombro e a mão", "es-tre-la|Brilha no céu, bem longe", "ca-chor-ro|Late e abana o rabo", "ga-li-nha|Bota ovos", "li-vro|Tem páginas e história",
    "trem|Anda sobre trilhos", "flor|Parte colorida da planta", "co-e-lho|Tem orelhas compridas", "a-be-lha|Faz mel", "bor-bo-le-ta|Antes de ter asas, foi lagarta", "ja-ca-ré|Réptil de boca grande que vive perto da água", "la-ran-ja|Fruta e também nome de cor", "pei-xe|Vive na água e tem nadadeiras",
    "ca-mi-nhão|Leva cargas pela estrada", "bi-ci-cle-ta|Tem duas rodas e pedais", "for-mi-ga|Inseto pequeno que anda em fila", "por-ta|Abre com a maçaneta", "gar-fo|Tem dentes, mas não morde", "dra-gão|Solta fogo nas histórias", "plan-ta|Tem raiz e precisa de água e luz", "quei-jo|Feito de leite, vai no pão",
    "te-lha|Cobre a casa e protege da chuva", "bru-xa|Voa de vassoura nas histórias", "pás-sa-ro|Tem penas e canta", "trans-por-te|Ônibus, trem e avião são meios de…"],
};
export type ConfigSilabas = Papel & { material: keyof typeof materiaisSilabas; grupo: keyof typeof gruposSilabas; familia: string; banco: keyof typeof bancosSilabas | "todas" | "manual"; palavras: string; quantidade: number; minuscula: boolean; gabarito: boolean };
export type PalavraSilabas = { silabas: string[]; dica: string };

export const familiasEscolhidas = (c: Pick<ConfigSilabas, "grupo" | "familia">) => c.grupo === "uma" ? [c.familia] : doGrupo[c.grupo] ?? [];
export function palavrasSilabas(c: ConfigSilabas): PalavraSilabas[] {
  const fonte = c.banco === "manual" ? c.palavras.split(/[\n;]+/).flatMap((l) => l.includes("|") ? [l] : l.split(",")) : c.banco === "todas" ? [...bancosSilabas.simples, ...bancosSilabas.complexas] : bancosSilabas[c.banco];
  if (!fonte) throw new Error("Escolha um grupo de palavras.");
  const mapa = new Map<string, PalavraSilabas>();
  for (const item of fonte) {
    const [nome, dica = ""] = item.normalize("NFC").split("|", 2).map((p) => p.trim());
    if (!nome) continue;
    if (!/^[\p{L}\p{M}]+(-[\p{L}\p{M}]+)*$/u.test(nome) || nome.length > 24) throw new Error("Escreva uma palavra por linha, com hífen entre as sílabas, assim: bo-la | Serve para chutar. Confira: " + nome.slice(0, 30));
    mapa.set(nome.toLowerCase(), { silabas: nome.toLowerCase().split("-"), dica: texto(dica, 80) });
  }
  if (c.banco === "manual" && mapa.size > 40) throw new Error("Use até 40 palavras.");
  return [...mapa.values()];
}

export function questoesSilabas(c: ConfigSilabas, seed: string) {
  const r = sorteio("silabas:1:" + seed);
  const minimo = c.material === "separar" ? 1 : 2;
  const todas = palavrasSilabas(c).filter((p) => p.silabas.length >= minimo);
  if (!todas.length) throw new Error("Escreva pelo menos uma palavra com hífen entre as sílabas, como bo-la.");
  const alvo = c.banco === "manual" ? todas.length : Math.min(todas.length, inteiro(c.quantidade, 4, 30, "Quantidade de palavras"));
  const reserva = [...new Set([...bancosSilabas.simples, ...(c.banco === "simples" ? [] : bancosSilabas.complexas)].flatMap((p) => p.split("|")[0].split("-")))].filter((s) => s.length > 1);
  return r.misturar(todas).slice(0, alvo).map((p) => {
    const falta = r.inteiro(0, p.silabas.length - 1);
    const certa = p.silabas[falta];
    // Alternativas parecidas em tamanho, para a criança precisar ler.
    const erradas = r.misturar(reserva.filter((s) => s !== certa && Math.abs(s.length - certa.length) <= 1)).slice(0, 2);
    let mistura = r.misturar(p.silabas);
    if (new Set(p.silabas).size > 1) while (mistura.join() === p.silabas.join()) mistura = r.misturar(p.silabas);
    return { ...p, falta, opcoes: r.misturar([certa, ...erradas]), mistura };
  });
}

export function gerarSilabas(c: ConfigSilabas, seed: string) {
  if (!materiaisSilabas[c.material]) throw new Error("Escolha o que imprimir.");
  const f = papel(c, "/geradores/atividades-de-silabas", "Sílabas", "ALFABETIZAÇÃO");
  const mostrar = (s: string) => c.minuscula ? s : s.toUpperCase();
  const largura = f.w - 2 * f.m;

  if (c.material === "fichas" || c.material === "quadro") {
    const familias = familiasEscolhidas(c);
    if (!familias.length || familias.some((n) => !familiasSilabas[n])) throw new Error("Escolha uma família de sílabas.");
    if (c.material === "quadro") {
      const pg = f.pagina("Quadro", "Leia cada linha em voz alta. Depois, aponte sílabas fora de ordem e peça que a criança leia.");
      const h = Math.min(24, (f.limite - pg.y + 3) / familias.length), w = largura / 6;
      familias.forEach((n, i) => {
        const y = pg.y - 3 + i * h;
        [n.toLowerCase(), ...familiasSilabas[n]].forEach((s, j) => {
          pg.comandos.push({ tipo: "caixa", x: f.m + j * w, y, w, h, cor: "#8d99a8", fundo: j ? "#ffffff" : f.fundo });
          escrever(pg.comandos, f.m + (j + .5) * w, y + h * .5 + 3, mostrar(s), 8.5, { alinhar: "center", ...(j ? {} : { peso: "bold" as const, cor: f.destaque }) });
        });
      });
    } else {
      // Uma família só: repete para dar palavras com sílabas iguais, como papa e bebê.
      const silabas = familias.length === 1 ? Array.from({ length: 4 }, () => familiasSilabas[familias[0]]).flat() : familias.flatMap((n) => familiasSilabas[n]);
      const col = 5, lin = 8, w = largura / col;
      for (let i = 0; i < silabas.length; i += col * lin) {
        const pg = f.pagina("Fichas", "Recorte nas linhas. Junte duas ou três fichas, leia em voz alta e descubra se formou uma palavra.");
        const h = (f.limite - pg.y + 3) / lin;
        silabas.slice(i, i + col * lin).forEach((s, j) => {
          const x = f.m + j % col * w, y = pg.y - 3 + Math.floor(j / col) * h;
          pg.comandos.push({ tipo: "caixa", x, y, w, h, cor: "#a8b2bd", fundo: "#ffffff" });
          escrever(pg.comandos, x + w / 2, y + h / 2 + 4, mostrar(s), 13, { peso: "bold", alinhar: "center" });
          riscar(pg.comandos, [x + w * .3, y + h - 4], [x + w * .7, y + h - 4], f.destaque, .5); // mostra o lado de baixo da ficha
        });
      }
    }
    return f.doc;
  }

  const questoes = questoesSilabas(c, seed);
  const instrucao = { completar: "Leia a dica, escolha a sílaba que falta e escreva no quadrinho.", formar: "As sílabas estão embaralhadas. Coloque na ordem e escreva a palavra.", separar: "Fale a palavra batendo palmas. Escreva uma sílaba em cada quadrinho e conte. Pode sobrar quadrinho." }[c.material];
  const casas = (cs: Comando[], x: number, y: number, itens: string[], cor?: string) => {
    let cursor = x;
    for (const s of itens) {
      const w = Math.max(15, s.length * 4.6 + 6);
      cs.push({ tipo: "caixa", x: cursor, y, w, h: 11, cor: tinta, fundo: s && cor ? cor : "#ffffff" });
      if (s) escrever(cs, cursor + w / 2, y + 7.8, mostrar(s), 6, { peso: "bold", alinhar: "center" });
      cursor += w + 2;
    }
    return cursor;
  };
  const altura = c.material === "separar" ? 17 : 23;
  let pg = f.pagina("Atividade", instrucao, true);
  questoes.forEach((q, i) => {
    if (pg.y + altura - 4 > f.limite) pg = f.pagina("Atividade", instrucao, true);
    const cs = pg.comandos, y = pg.y;
    escrever(cs, f.m, y + 1, (i + 1) + ".", 4, { peso: "bold", cor: f.destaque });
    if (c.material === "separar") {
      escrever(cs, f.m + 9, y + 3.6, mostrar(q.silabas.join("")), 5.6, { peso: "bold" });
      casas(cs, f.m + 66, y - 4, Array(5).fill(""));
      escrever(cs, f.w - f.m, y + 3.6, "Sílabas: _____", 4, { alinhar: "right" });
    } else {
      escrever(cs, f.m + 9, y + 1, q.dica || "Leia, pense e escreva.", 3.8, { cor: suave });
      const fim = casas(cs, f.m + 9, y + 4, c.material === "formar" ? q.mistura : q.silabas.map((s, j) => j === q.falta ? "" : s), f.fundo);
      if (c.material === "formar") riscar(cs, [Math.max(fim + 5, f.m + 90), y + 14.5], [f.w - f.m, y + 14.5], tinta);
      else escrever(cs, f.w - f.m, y + 11.6, q.opcoes.map(mostrar).join("    ·    "), 5.4, { alinhar: "right" });
    }
    pg.y += altura;
  });
  if (c.gabarito) {
    pg = f.pagina("Gabarito", "Material de apoio para a correção.");
    questoes.forEach((q, i) => {
      const resposta = c.material === "separar" ? mostrar(q.silabas.join("-")) + " (" + q.silabas.length + (q.silabas.length === 1 ? " sílaba)" : " sílabas)")
        : mostrar(q.silabas.join("")) + (c.material === "completar" ? " (falta " + mostrar(q.silabas[q.falta]) + ")" : "");
      const coluna = Math.floor(i / 20);
      for (const l of quebrar((i + 1) + ". " + resposta, 45)) escrever(pg.comandos, f.m + coluna * largura / 2, pg.y + i % 20 * 8, l, 3.9);
    });
  }
  return f.doc;
}
