import { escrever, folhasDeQuestoes, inteiro, riscar, sorteio, texto, type Dificuldade, type Papel, type Questao, type Sorteio } from "./nucleo";

export const conteudos = {
  adicao: ["Adição", 1], subtracao: ["Subtração", 1], multiplicacao: ["Multiplicação", 2], divisao: ["Divisão", 3],
  tabuada: ["Tabuada", 2], combinadas: ["Operações combinadas", 4], decimal: ["Sistema decimal", 1],
  posicional: ["Valor posicional", 1], sequencias: ["Sequências numéricas", 1], comparacao: ["Comparação de números", 1],
  dinheiro: ["Sistema monetário", 1], horas: ["Horas e minutos", 2], area: ["Área e perímetro", 4], problemas: ["Problemas matemáticos", 1],
} as const;
export type Conteudo = keyof typeof conteudos;
export const tipos = {
  horizontal: "Operações horizontais", armada: "Operações armadas", falta: "Número que falta",
  objetiva: "Questões objetivas", contexto: "Problemas contextualizados", discursiva: "Questões discursivas",
  ilustrada: "Questões ilustradas", associacao: "Associação de representações", comparar: "Comparação de valores",
};
export type Tipo = keyof typeof tipos;
export type Matematica = Papel & { ano: number; nivel: Dificuldade; quantidade: number; conteudo: Conteudo; tipo: Tipo; desafio: boolean; gabarito: boolean; comentar: boolean };
const contextos = [
  ["Na escola", "lápis", "lápis", "estojos"], ["Na biblioteca", "livro", "livros", "prateleiras"],
  ["No parque", "pássaro", "pássaros", "árvores"], ["No treino", "bola", "bolas", "cestos"],
  ["Na feira", "maçã", "maçãs", "bandejas"], ["Na loja", "brinquedo", "brinquedos", "caixas"],
  ["No jardim", "muda", "mudas", "canteiros"], ["Durante a viagem", "mala", "malas", "bagageiros"],
  ["Na noite de jogos", "carta", "cartas", "montes"], ["No recreio", "figurinha", "figurinhas", "envelopes"],
] as const;
const simbolo = { adicao: "+", subtracao: "−", multiplicacao: "×", divisao: "÷" };
type Op = keyof typeof simbolo;
export const ops = Object.keys(simbolo) as Op[];

export function estilos(c: Conteudo, ano: number): Tipo[] {
  if (ops.includes(c as Op) || c === "tabuada") {
    return ["horizontal", ...(c === "divisao" ? [] : ["armada"] as const), "falta", "objetiva", "contexto", "discursiva",
      ...(ano <= 3 ? ["ilustrada"] as const : []), "associacao", "comparar"];
  }
  if (c === "problemas") return ["contexto", "objetiva", "discursiva"];
  if (c === "comparacao") return ["comparar", "objetiva", "discursiva"];
  if (c === "combinadas") return ["horizontal", "objetiva", "discursiva"];
  return ["contexto", "objetiva", "discursiva", ...(c === "area" ? ["ilustrada"] as const : []), ...(c === "decimal" || c === "posicional" ? ["associacao"] as const : [])];
}

function operar(op: Op, a: number, b: number) {
  if (op === "adicao") return a + b;
  if (op === "subtracao") return a - b;
  if (op === "multiplicacao") return a * b;
  return a / b;
}
function operandos(op: Op, ano: number, nivel: Dificuldade, ilustrar: boolean, r: Sorteio, tabuada: boolean) {
  const max = ilustrar ? 8 : [0, 9, 49, 120, 480, 990][ano];
  const facil = nivel === "facil";
  if (op === "multiplicacao" || op === "divisao") {
    const b = r.inteiro(2, ilustrar ? 4 : ano === 2 ? 5 : 10);
    const a = r.inteiro(2, ilustrar || ano === 2 ? 5 : tabuada || facil ? 10 : Math.min(99, max));
    return op === "divisao" ? [a * b, b] : [a, b];
  }
  if (facil && ano <= 2 && !ilustrar) {
    const unidades = r.inteiro(2, op === "adicao" ? 8 : 9);
    const a = (ano === 2 ? 10 * r.inteiro(1, 4) : 0) + unidades;
    return [a, r.inteiro(1, op === "adicao" ? 9 - unidades : unidades)];
  }
  const a = r.inteiro(2, max);
  return [a, r.inteiro(1, op === "subtracao" ? a : max)];
}
function objetivo(q: Questao, r: Sorteio): Questao {
  const n = Number(q.resposta.replace(",", "."));
  if (Number.isFinite(n)) {
    const erradas = [n + 1, n > 0 ? n - 1 : n + 2, n + 10].map(String);
    return { ...q, alternativas: r.misturar([q.resposta, ...erradas]) };
  }
  if (["<", "=", ">"].includes(q.resposta)) return { ...q, alternativas: r.misturar(["<", "=", ">"]) };
  const moeda = q.resposta.match(/^R\$ (\d+),(\d\d)$/);
  if (moeda) {
    const centavos = Number(moeda[1]) * 100 + Number(moeda[2]);
    return { ...q, alternativas: r.misturar([0, 50, 100, 200].map((n) => reais(centavos + n))) };
  }
  const hora = q.resposta.match(/^(\d\d):(\d\d)$/);
  if (hora) {
    const minutos = Number(hora[1]) * 60 + Number(hora[2]);
    return { ...q, alternativas: r.misturar([0, 5, 10, 60].map((n) => horario((minutos + n) % 1440))) };
  }
  const unidade = q.resposta.match(/^(\d+) (cm²|cm)$/);
  if (unidade) return { ...q, alternativas: r.misturar([0, 1, 2, 4].map((n) => (Number(unidade[1]) + n) + " " + unidade[2])) };
  return q;
}

const reais = (n: number) => "R$ " + Math.floor(n / 100) + "," + String(n % 100).padStart(2, "0");
const horario = (n: number) => String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(n % 60).padStart(2, "0");
function operacao(c: Matematica, r: Sorteio): Questao {
  const op = c.conteudo === "tabuada" ? "multiplicacao" : c.conteudo === "problemas" ? r.escolher(ops.slice(0, c.ano === 1 ? 2 : c.ano === 2 ? 3 : 4)) : c.conteudo as Op;
  const [a, b] = operandos(op, c.ano, c.nivel, c.tipo === "ilustrada", r, c.conteudo === "tabuada");
  const resultado = operar(op, a, b);
  const s = simbolo[op];
  const conta = a + " " + s + " " + b;
  let q: Questao = { pergunta: conta + " = _____", resposta: String(resultado), conta: conta + " = " + resultado,
    explicacao: op === "divisao" ? "Cada grupo recebe " + resultado + ", pois " + resultado + " × " + b + " = " + a + "."
      : op === "multiplicacao" ? "Some " + a + " parcelas de " + b + " para obter " + resultado + "."
      : op === "adicao" ? "Parta de " + a + " e acrescente " + b + "."
      : "Parta de " + a + " e retire " + b + ".",
  };
  if (c.tipo === "armada") return { ...q, pergunta: "Calcule. Alinhe as ordens ao fazer a conta.", armado: [s, String(a), String(b)] };
  if (c.tipo === "falta" || (c.nivel === "medio" && c.tipo === "horizontal")) {
    const primeiro = c.nivel !== "facil" && r.inteiro(0, 1) === 0;
    return { ...q, pergunta: (primeiro ? "_____" : a) + " " + s + " " + (primeiro ? b : "_____") + " = " + resultado,
      resposta: String(primeiro ? a : b), explicacao: "Use a operação inversa ou confira o número na igualdade." };
  }
  if (c.tipo === "comparar") {
    const alvo = resultado + r.escolher([-1, 0, 1]);
    return { ...q, pergunta: "Compare. Use <, = ou >.     " + conta + " _____ " + alvo, resposta: resultado === alvo ? "=" : resultado < alvo ? "<" : ">",
      explicacao: "Calcule " + conta + " antes de comparar com " + alvo + "." };
  }
  if (c.tipo === "associacao") return { ...q, pergunta: "Qual resultado corresponde a " + conta + "?", alternativas: objetivo(q, r).alternativas };
  if (c.tipo === "ilustrada") return { ...q, pergunta: op === "multiplicacao" ? "Cada linha tem a mesma quantidade de pontos. Quantos há ao todo?" : "Use os pontos para calcular " + conta + ".",
    desenho: (cs, x, y) => {
      const grupos = op === "multiplicacao" ? a : 2;
      const qtd = op === "multiplicacao" ? b : a;
      for (let i = 0; i < grupos; i++) for (let j = 0; j < (i === 1 && op !== "multiplicacao" ? b : qtd); j++) {
        cs.push({ tipo: "circulo", x: x + j * 5, y: y + 2 + i * 4.5, r: 1.5, fundo: i === 1 && op !== "multiplicacao" ? "#aebbc6" : "#26354b" });
      }
    } };
  if (c.tipo === "contexto" || c.tipo === "discursiva" || c.conteudo === "problemas" || c.nivel === "dificil") {
    const [lugar, singular, plural, recipientes] = r.escolher(contextos);
    const item = (n: number) => n + " " + (n === 1 ? singular : plural);
    const extra = c.nivel === "dificil" && op !== "divisao" ? r.inteiro(1, 5) : 0;
    const perguntas = {
      adicao: lugar + ", um grupo juntou " + item(a) + " e depois recebeu mais " + item(b) + ".",
      subtracao: lugar + ", havia " + item(a) + " e foram retirados " + item(b) + ".",
      multiplicacao: lugar + ", há " + a + " " + recipientes + " com " + item(b) + " em cada.",
      divisao: lugar + ", foram distribuídos " + item(a) + " igualmente em " + b + " " + recipientes + ".",
    };
    q = { ...q, pergunta: perguntas[op] + (extra ? " Depois chegaram mais " + item(extra) + "." : "") +
      (op === "divisao" ? " Quantos itens ficaram em cada grupo?" : " Quantos itens há agora?") + (c.tipo === "discursiva" ? " Explique sua estratégia." : ""),
      resposta: String(resultado + extra), linhas: c.tipo === "discursiva" ? 3 : 2,
      conta: extra ? "(" + conta + ") + " + extra + " = " + (resultado + extra) : q.conta,
      explicacao: q.explicacao + (extra ? " Depois acrescente " + extra + " ao resultado " + resultado + "." : "") };
  }
  return c.tipo === "objetiva" ? objetivo(q, r) : q;
}

function outro(c: Matematica, r: Sorteio): Questao {
  const digits = Math.min(c.ano + 1, 5);
  const a = r.inteiro(10 ** (digits - 1), 10 ** digits - 1);
  const fator = 10 ** r.inteiro(0, digits - 1);
  const b = r.inteiro(2, c.nivel === "facil" ? 5 : 9);
  const d = r.inteiro(2, 9);
  const ordem = ["unidades", "dezenas", "centenas", "unidades de milhar", "dezenas de milhar"][Math.log10(fator)];
  const digito = Math.floor(a / fator) % 10;
  const passo = c.nivel === "facil" ? 1 : b;
  const termo = r.inteiro(1, c.ano === 1 ? 8 : 15);
  const base = c.ano < 3 ? 100 : 25;
  const preco = b * base * 2;
  const pago = preco + d * base;
  const inicio = 60 * r.inteiro(7, 17) + (c.ano === 2 ? 0 : r.escolher([0, 15, 30, 45]));
  const duracao = c.ano === 2 ? 30 : 15 * d;
  const alvo = a + r.escolher([-b, 0, b]);
  const area = r.inteiro(0, 1) === 1;
  const resultado = {
    decimal: ["Quantas dezenas completas há em " + a + "?", String(Math.floor(a / 10)), "Agrupe de dez em dez. As unidades que sobram não completam outra dezena."],
    posicional: ["Qual é o valor do algarismo " + digito + " na ordem das " + ordem + " em " + a + "?", String(digito * fator), "Multiplique " + digito + " por " + fator + "."],
    sequencias: c.nivel === "dificil" ? ["Complete o termo anterior: _____, " + [1, 2, 3].map((i) => termo + passo * i).join(", ") + ".", String(termo), "Observe que a diferença entre vizinhos é " + passo + ". Subtraia esse valor do primeiro número mostrado."] : ["Continue a sequência: " + [0, 1, 2, 3].map((i) => termo + passo * i).join(", ") + ", _____.", String(termo + 4 * passo), "A cada passo, acrescente " + passo + "."],
    comparacao: ["Compare com <, = ou >.     " + a + " _____ " + alvo, a === alvo ? "=" : a < alvo ? "<" : ">", "Compare os algarismos da esquerda para a direita."],
    dinheiro: ["Um lanche custa " + reais(preco) + ". Você paga " + reais(pago) + ". Quanto deve receber de troco?", reais(pago - preco), "Subtraia o preço do valor entregue."],
    horas: ["Uma atividade começa às " + horario(inicio) + " e dura " + duracao + " minutos. A que horas termina?", horario(inicio + duracao), "Avance " + duracao + " minutos. Ao completar 60 minutos, avance uma hora."],
    area: ["Um retângulo mede " + b + " cm por " + d + " cm. Qual é " + (area ? "a área?" : "o perímetro?"), area ? b * d + " cm²" : 2 * (b + d) + " cm", area ? "Multiplique a base pela altura." : "Some os comprimentos dos quatro lados."],
    combinadas: ["Calcule: " + (c.nivel === "facil" ? b + " × " + d + " + " + termo : "(" + b + " + " + d + ") × " + termo) + ".", String(c.nivel === "facil" ? b * d + termo : (b + d) * termo), c.nivel === "facil" ? "Calcule o produto antes de somar." : "Faça primeiro a adição que está entre parênteses."],
  }[c.conteudo as "decimal"];
  const [pergunta, resposta, explicacao] = resultado;
  const q: Questao = { pergunta: c.tipo === "discursiva" ? pergunta + " Mostre como pensou." : pergunta, resposta, explicacao, linhas: c.tipo === "discursiva" ? 3 : 1 };
  if (c.tipo === "ilustrada") q.desenho = (cs, x, y, _w, eco) => {
    const tam = 2.3;
    cs.push({ tipo: "caixa", x, y, w: b * tam, h: d * tam, cor: "#26354b", fundo: eco ? "#ffffff" : "#def0e7" });
    for (let i = 1; i < b; i++) riscar(cs, [x + i * tam, y], [x + i * tam, y + d * tam]);
    for (let i = 1; i < d; i++) riscar(cs, [x, y + i * tam], [x + b * tam, y + i * tam]);
    escrever(cs, x + b * tam + 3, y + 5, "Cada quadrado mede 1 cm de lado.", 3.2);
  };
  return c.tipo === "objetiva" || c.tipo === "associacao" ? objetivo(q, r) : q;
}

export function questoesMatematica(c: Matematica, seed: string) {
  inteiro(c.ano, 1, 5, "Ano");
  inteiro(c.quantidade, 1, 40, "Quantidade de questões");
  if (!Object.prototype.hasOwnProperty.call(conteudos, c.conteudo) || !estilos(c.conteudo, c.ano).includes(c.tipo)) throw new Error("Escolha um tipo de questão disponível para este conteúdo.");
  if (c.ano < conteudos[c.conteudo][1] && !c.desafio) throw new Error("Escolha um conteúdo do ano ou habilite o desafio avançado.");
  const r = sorteio("matematica:1:" + seed);
  const vistos = new Set<string>();
  return Array.from({ length: c.quantidade }, () => {
    const criar = () => ops.includes(c.conteudo as Op) || c.conteudo === "tabuada" || c.conteudo === "problemas" ? operacao(c, r) : outro(c, r);
    let q = criar();
    const chave = (item: Questao) => item.pergunta + " / " + item.conta;
    for (let i = 0; vistos.has(chave(q)) && i < 30; i++) q = criar();
    vistos.add(chave(q));
    return q;
  });
}
export function gerarMatematica(c: Matematica, seed: string) {
  return folhasDeQuestoes(c, "/geradores/atividades-de-matematica", texto(c.titulo, 70) || "Atividades de Matemática",
    "MATEMÁTICA", c.ano, questoesMatematica(c, seed), c.gabarito, c.comentar);
}
