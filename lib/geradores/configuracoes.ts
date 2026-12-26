import { gerarBingo, modalidades, operacaoServe, resultadosPossiveis, type Bingo, type Jogo } from "./bingo";
import { entradasEscrita, exemplos, familias, fontes, gerarCaligrafia, inicial, modosEscrita, pautas, type Caligrafia } from "./caligrafia";
import type { IdGerador } from "./catalogo";
import { ajudas, gerarCruzadinha, temasCruzadinha, type ConfigCruzadinha } from "./cruzadinha";
import { gerarDezenas, limitesDezenas, materiaisDezenas, type ConfigDezenas } from "./dezenas";
import { gerarDinheiro, materiaisDinheiro, niveisDinheiro, type ConfigDinheiro } from "./dinheiro";
import { figuras, gerarFracoes, temasFracoes, type ConfigFracoes } from "./fracoes";
import { conteudos, estilos, gerarMatematica, tipos, type Matematica } from "./matematica";
import { gerarMemoria, temasMemoria, type ConfigMemoria } from "./memoria";
import { gerarNome, letrasNome, materiaisNome, type ConfigNome } from "./nome";
import type { Documento } from "./nucleo";
import { bancos, gerarPalavras, type ConfigPalavras } from "./palavras";
import { gerarRelogio, materiaisRelogio, mostradores, precisoes, type ConfigRelogio } from "./relogio";
import { gerarRotina, linhasRotina, materiaisRotina, meses, TAREFAS_PADRAO, type ConfigRotina } from "./rotina";
import { familiasSilabas, gerarSilabas, gruposSilabas, materiaisSilabas, type ConfigSilabas } from "./silabas";
import { gerarSudoku, simbolosSudoku, tamanhosSudoku, type ConfigSudoku } from "./sudoku";
import { gerarTabuada, gruposTabuada, lacunas, materiaisTabuada, operacoesTabuada, tabelasDoGrupo, type ConfigTabuada } from "./tabuada";

export type Valor = string | number | boolean;
export type Valores = Record<string, Valor>;
type Opcao = [Valor, string];
export type Campo = { id: string; nome: string; tipo: "select" | "number" | "text" | "textarea" | "checkbox" | "color"; opcoes?: Opcao[]; min?: number; max?: number; limite?: number; ajuda?: string; privado?: boolean };
export type Resultado = { doc: Documento; jogo?: Jogo };
type Perfil = { padrao: Valores; campos: (v: Valores) => Campo[]; criar: (v: Valores, seed: string) => Resultado; ajustar?: (v: Valores, campo: string) => void; /** Quantos campos ficam à vista, fora de "Mais opções" (o padrão é 6). */ principais?: (v: Valores) => number };
const escolha = (id: string, nome: string, opcoes: Opcao[]): Campo => ({ id, nome, tipo: "select", opcoes });
const medidas = (id: string, nome: string, min: number, max: number): Campo => ({ id, nome, tipo: "number", min, max });
const caixa = (id: string, nome: string): Campo => ({ id, nome, tipo: "checkbox" });
const linha = (id: string, nome: string, limite: number, ajuda?: string): Campo => ({ id, nome, tipo: "text", privado: true, limite, ajuda });
const lista = (itens: Record<string, string>): Opcao[] => Object.entries(itens);
const numeros = (itens: number[], sufixo = ""): Opcao[] => itens.map((n) => [n, n + sufixo]);
const anos = (primeiro = 1) => escolha("ano", "Ano escolar", numeros([1, 2, 3, 4, 5].slice(primeiro - 1), "º ano"));
const dificuldade = escolha("nivel", "Dificuldade", [["facil", "Fácil"], ["medio", "Média"], ["dificil", "Difícil"]]);
const formato = escolha("formato", "Formato da página", [["a4", "A4"], ["carta", "Carta"]]);
const impressao = [formato, caixa("economico", "Modo econômico em preto e cinza")];
const gabarito = caixa("gabarito", "Incluir gabarito em páginas separadas");
const comentar = caixa("comentar", "Incluir resolução comentada");
const nome = caixa("campoNome", "Mostrar campo para nome");
const data = caixa("data", "Mostrar campo para data");
const tabelas = Array.from({ length: 10 }, (_, i) => i + 1);
const papel = { titulo: "", nome: "", campoNome: true, data: true, formato: "a4", paisagem: false, economico: false };

const direcoes = [
  ["direita", "Da esquerda para a direita →"], ["baixo", "De cima para baixo ↓"],
  ["diagonal", "Diagonal para baixo ↘"], ["diagonal2", "Diagonal para baixo ↙"], ["esquerda", "Da direita para a esquerda ←"],
  ["cima", "De baixo para cima ↑"], ["diagonal3", "Diagonal para cima ↗"], ["diagonal4", "Diagonal para cima ↖"],
] as const;

export const perfis: Record<IdGerador, Perfil> = {
  matematica: {
    padrao: { ...papel, ano: 2, nivel: "facil", quantidade: 12, conteudo: "adicao", tipo: "horizontal", desafio: false, gabarito: true, comentar: true },
    campos: (v) => {
      const c = v as unknown as Matematica;
      return [anos(), caixa("desafio", "Mostrar conteúdos de anos mais avançados"), escolha("conteudo", "Conteúdo", Object.entries(conteudos).filter(([, [, ano]]) => ano <= c.ano || c.desafio).map(([id, [nome]]) => [id, nome])),
        dificuldade, escolha("tipo", "Tipo de questão", estilos(c.conteudo, c.ano).map((t) => [t, tipos[t]])), medidas("quantidade", "Questões", 1, 40),
        linha("titulo", "Título personalizado", 70), linha("nome", "Nome opcional", 32, "O nome fica no seu navegador e no PDF que você baixar."),
        nome, data, gabarito, ...(c.gabarito ? [comentar] : []), ...impressao];
    },
    ajustar: (v) => {
      const c = v as unknown as Matematica;
      if (c.ano < conteudos[c.conteudo][1] && !c.desafio) v.conteudo = "adicao";
      const opcoes = estilos(v.conteudo as Matematica["conteudo"], c.ano);
      if (!opcoes.includes(c.tipo)) v.tipo = opcoes[0];
    },
    criar: (v, seed) => ({ doc: gerarMatematica(v as unknown as Matematica, seed) }),
  },
  fracoes: {
    padrao: { ...papel, ano: 4, nivel: "facil", quantidade: 10, tema: "identificar", figura: "circulo", desafio: false, gabarito: true, comentar: true },
    campos: (v) => [anos(3), ...(Number(v.ano) === 5 ? [caixa("desafio", "Incluir desafio com operações")] : []),
      escolha("tema", "Conteúdo", Object.entries(temasFracoes).filter(([id, [, ano]]) => ano <= Number(v.ano) && (id !== "operacoes" || v.desafio)).map(([id, [nome]]) => [id, nome])),
      escolha("figura", "Representação nos exercícios ilustrados", lista(figuras)), dificuldade, medidas("quantidade", "Questões", 1, 36),
      nome, data, gabarito, ...(v.gabarito ? [comentar] : []), ...impressao],
    ajustar: (v) => {
      if (Number(v.ano) < temasFracoes[v.tema as ConfigFracoes["tema"]][1] || (v.tema === "operacoes" && !v.desafio)) v.tema = Number(v.ano) === 3 ? "inteiro" : "identificar";
    },
    criar: (v, seed) => ({ doc: gerarFracoes(v as unknown as ConfigFracoes, seed) }),
  },
  caligrafia: {
    padrao: { ...papel, entrada: "exemplos", texto: "", exemplo: 7, letra: "A", familia: "B", fonte: "cursivaNatural", modo: "misto", pauta: "tracejada", tamanho: 12, linhas: 7, repeticoes: 1, espaco: 2, cor: "#315a75", instrucoes: true, completar: true },
    campos: (v) => [escolha("entrada", "O que praticar", lista(entradasEscrita)),
      ...(v.entrada === "texto" ? [{ ...linha("texto", "Texto para a atividade", 240, "Use uma linha por frase ou palavra. O texto fica no seu navegador."), tipo: "textarea" as const }] : []),
      ...(v.entrada === "exemplos" ? [escolha("exemplo", "Exemplo", [[-1, "Sortear um exemplo a cada versão"], ...exemplos.map((t, i): Opcao => [i, t])])] : []),
      ...(v.entrada === "inicial" ? [escolha("letra", "Letra inicial", Object.keys(inicial).map((l) => [l, l]))] : []),
      ...(v.entrada === "silabas" ? [escolha("familia", "Família silábica", lista(familias))] : []),
      escolha("fonte", "Tipo de letra", lista(fontes)), escolha("modo", "Modalidade", lista(modosEscrita)), escolha("pauta", "Pauta", lista(pautas)),
      medidas("tamanho", "Altura da letra em milímetros", 8, 24), medidas("linhas", "Quantidade mínima de linhas", 1, 40), caixa("completar", "Completar a folha com pautas para escrever"), medidas("repeticoes", "Repetições do texto", 1, 5),
      medidas("espaco", "Espaçamento entre letras não ligadas", 1, 4), { id: "cor", nome: "Cor da letra", tipo: "color" }, nome, data, caixa("instrucoes", "Mostrar instruções na folha"),
      escolha("paisagem", "Orientação", [[false, "Retrato"], [true, "Paisagem"]]), ...impressao],
    criar: (v, seed) => ({ doc: gerarCaligrafia(v as unknown as Caligrafia, seed) }),
  },
  palavras: {
    padrao: { ...papel, tema: "Animais", palavras: "", quantidade: 7, dimensao: 12, nivel: "facil", minuscula: false, acentos: true, listar: true, pistas: false, gabarito: true, manualDirecoes: false, ...Object.fromEntries(direcoes.map(([id]) => [id, id === "direita" || id === "baixo"])) },
    campos: (v) => [escolha("tema", "Tema", [["manual", "Minhas palavras"], ...Object.keys(bancos).map((t): Opcao => [t, t])]),
      ...(v.tema === "manual" ? [{ ...linha("palavras", "Palavras personalizadas", 1200, "Separe com vírgulas ou linhas. Use palavra | pista para escrever sua própria pista."), tipo: "textarea" as const }] : [medidas("quantidade", "Quantidade de palavras", 1, 8)]),
      linha("titulo", "Título personalizado", 70), dificuldade, medidas("dimensao", "Letras por linha e coluna", 6, 24),
      caixa("manualDirecoes", "Escolher direções manualmente"), ...(v.manualDirecoes ? direcoes.map(([id, nome]) => caixa(id, nome)) : []),
      caixa("minuscula", "Usar letras minúsculas"), caixa("acentos", "Manter acentos e cedilha"), caixa("listar", "Exibir a lista de palavras"), caixa("pistas", "Incluir uma folha de pistas"), gabarito, ...impressao],
    ajustar: (v, campo) => {
      if (campo === "nivel") v.dimensao = v.nivel === "facil" ? 12 : v.nivel === "medio" ? 15 : 18;
    },
    criar: (v, seed) => {
      const selecionadas = v.manualDirecoes ? direcoes.filter(([id]) => v[id]).map(([id]) => id) : [];
      if (v.manualDirecoes && !selecionadas.length) throw new Error("Marque pelo menos uma direção para o caça-palavras.");
      // Palavra comprida ou grade apertada: aumenta a grade sozinho, em vez de parar com um erro.
      for (let dimensao = Number(v.dimensao); ; dimensao++) {
        try { return { doc: gerarPalavras({ ...v, dimensao, direcoes: selecionadas } as unknown as ConfigPalavras, seed) }; }
        catch (e) { if (dimensao >= 24 || !/maior palavra|montar uma grade/.test(e instanceof Error ? e.message : "")) throw e; }
      }
    },
  },
  bingo: {
    padrao: { ...papel, campoNome: false, data: false, operacao: "adicao", ano: 3, nivel: "facil", min: 1, max: 40, tabela: 6, quantidade: 10, grade: 3, livre: false, porFolha: 2 },
    campos: (v) => [anos(), escolha("operacao", "Operação", lista(modalidades).filter(([op]) => operacaoServe(op as Bingo["operacao"], Number(v.ano)))), dificuldade,
      ...(v.operacao === "tabuada" ? [medidas("tabela", "Tabuada do número", 2, 12)] : []),
      medidas("min", "Menor resultado", 0, 200), medidas("max", "Maior resultado", 1, 200), medidas("quantidade", "Quantidade de cartelas", 1, 60),
      escolha("grade", "Formato da cartela", [3, 4, 5].map((n) => [n, n + " × " + n])),
      ...(v.grade !== 4 ? [caixa("livre", "Usar o centro como casa livre")] : []),
      escolha("porFolha", "Cartelas por folha", numeros([1, 2, 4])), ...impressao],
    ajustar: (v, campo) => {
      if (!operacaoServe(v.operacao as Bingo["operacao"], Number(v.ano))) { v.operacao = "adicao"; campo = campo && "operacao"; }
      // Ao trocar a operação, o ano ou o nível, sugere o intervalo que cabe e uma cartela que dá para preencher.
      if (["operacao", "ano", "nivel", "tabela"].includes(campo)) {
        const possiveis = resultadosPossiveis(v as unknown as Bingo);
        v.min = possiveis[0]; v.max = possiveis[possiveis.length - 1];
        while (Number(v.grade) > 3 && possiveis.length < Number(v.grade) ** 2 + 2) v.grade = Number(v.grade) - 1;
        if (possiveis.length < 12 && v.grade === 3) { v.livre = true; v.quantidade = Math.min(Number(v.quantidade), 6); }
      }
    },
    criar: (v, seed) => gerarBingo(v as unknown as Bingo, seed),
  },
  nome: {
    padrao: { ...papel, campoNome: false, data: false, nomes: "Clara", material: "completo", letra: "bastao", tamanho: 16, brincar: true, turma: "", cor: "#315a75" },
    campos: (v) => [{ ...linha("nomes", "Nome da criança", 1200, "Para a turma toda, escreva um nome por linha (até 30). Os nomes ficam no seu navegador."), tipo: "textarea" as const },
      escolha("material", "O que imprimir", lista(materiaisNome)), escolha("letra", "Tipo de letra", lista(letrasNome)),
      ...(v.material === "completo" || v.material === "folha" ? [medidas("tamanho", "Altura da letra em milímetros", 10, 24), caixa("brincar", "Incluir a brincadeira das letras que faltam")] : []),
      ...(v.material !== "folha" ? [linha("turma", "Turma (opcional)", 24, "Vai nos crachás e nas etiquetas. Exemplo: 1º ano B.")] : []),
      { id: "cor", nome: "Cor", tipo: "color" }, ...impressao],
    criar: (v, seed) => ({ doc: gerarNome(v as unknown as ConfigNome, seed) }),
  },
  tabuada: {
    padrao: { ...papel, material: "contas", grupo: "2a5", operacao: "multiplicacao", quantidade: 40, lacuna: "resultado", vazios: 60, ordem: true, gabarito: true, ...Object.fromEntries(tabelas.map((n) => ["t" + n, n >= 2 && n <= 5])) },
    campos: (v) => [escolha("material", "O que imprimir", lista(materiaisTabuada)),
      ...(v.material !== "quadro" ? [escolha("grupo", "Tabuadas", ["1a10", "2a5", "6a9", ...tabelas.map(String), "escolher"].map((g): Opcao => [g, gruposTabuada[g]])),
        ...(v.grupo === "escolher" ? tabelas.map((n) => caixa("t" + n, "Tabuada do " + n)) : []), escolha("operacao", "Operação", lista(operacoesTabuada))] : [medidas("vazios", "Espaços vazios (%)", 10, 100)]),
      ...(v.material === "contas" ? [medidas("quantidade", "Quantidade de contas", 10, 120), escolha("lacuna", "O que a criança completa", lista(lacunas))] : []),
      ...(v.material === "completar" ? [caixa("ordem", "Manter as contas em ordem")] : []),
      ...(v.material !== "consulta" && v.material !== "cartoes" ? [gabarito, nome, data] : []), ...impressao],
    principais: (v) => v.grupo === "escolher" && v.material !== "quadro" ? 15 : 5,
    criar: (v, seed) => ({ doc: gerarTabuada({ ...v, tabelas: v.grupo === "escolher" ? tabelas.filter((n) => v["t" + n]) : tabelasDoGrupo(String(v.grupo)) } as unknown as ConfigTabuada, seed) }),
  },
  cruzadinha: {
    padrao: { ...papel, tema: "Animais", palavras: "", quantidade: 8, ajuda: "lista", acentos: true, minuscula: false, gabarito: true },
    campos: (v) => [escolha("tema", "Tema", [["manual", "Minhas palavras e dicas"], ...Object.keys(temasCruzadinha).map((t): Opcao => [t, t])]),
      ...(v.tema === "manual" ? [{ ...linha("palavras", "Palavras e dicas", 1200, "Uma por linha, com a dica depois da barra. Exemplo: gato | Mia e tem bigodes."), tipo: "textarea" as const }] : [medidas("quantidade", "Quantidade de palavras", 3, 12)]),
      escolha("ajuda", "Ajuda para a criança", lista(ajudas)), linha("titulo", "Título personalizado", 70), gabarito,
      caixa("acentos", "Manter acentos e cedilha"), caixa("minuscula", "Usar letras minúsculas"), nome, data, ...impressao],
    criar: (v, seed) => ({ doc: gerarCruzadinha(v as unknown as ConfigCruzadinha, seed) }),
  },
  silabas: {
    padrao: { ...papel, material: "completar", grupo: "primeiras", familia: "B", banco: "simples", palavras: "", quantidade: 9, minuscula: false, gabarito: true },
    campos: (v) => {
      const familias = v.material === "fichas" || v.material === "quadro";
      return [escolha("material", "O que imprimir", lista(materiaisSilabas)),
        ...(familias ? [escolha("grupo", "Famílias de sílabas", lista(gruposSilabas)), ...(v.grupo === "uma" ? [escolha("familia", "Família", Object.entries(familiasSilabas).map(([k, s]) => [k, k + ": " + s.join(", ")]))] : [])]
          : [escolha("banco", "Palavras", [["simples", "Sílabas simples, como BOLA"], ["complexas", "Sílabas complexas, como PRATO"], ["todas", "Misturadas"], ["manual", "Minhas palavras"]]),
            ...(v.banco === "manual" ? [{ ...linha("palavras", "Palavras separadas em sílabas", 1200, "Uma por linha, com hífen entre as sílabas e a dica depois da barra. Exemplo: bo-la | Serve para chutar."), tipo: "textarea" as const }] : [medidas("quantidade", "Quantidade de palavras", 4, 30)])]),
        caixa("minuscula", "Usar letras minúsculas"), ...(familias ? [] : [gabarito, nome, data]), ...impressao];
    },
    criar: (v, seed) => ({ doc: gerarSilabas(v as unknown as ConfigSilabas, seed) }),
  },
  relogio: {
    padrao: { ...papel, material: "ler", precisao: "30", mostrador: "todos", minutos: false, tarde: false, extenso: false, quantidade: 12, gabarito: true },
    campos: (v) => [escolha("material", "O que imprimir", lista(materiaisRelogio)),
      // Os minutos exatos primeiro: chaves numéricas em objeto saem fora de ordem.
      ...(v.material === "montar" ? [] : [escolha("precisao", "Horas para treinar", (["60", "30", "15", "5", "1"] as const).map((k): Opcao => [k, precisoes[k]])),
        medidas("quantidade", "Quantidade", 3, 36), escolha("mostrador", "Números no relógio", lista(mostradores)), caixa("minutos", "Mostrar os minutos em volta do relógio"),
        caixa("tarde", "Usar também as horas da tarde e da noite, como 15:00"),
        ...(["ler", "desenhar", "misto"].includes(String(v.material)) ? [caixa("extenso", "Escrever a hora também por extenso")] : []), gabarito, nome, data]), ...impressao],
    criar: (v, seed) => ({ doc: gerarRelogio(v as unknown as ConfigRelogio, seed) }),
  },
  dinheiro: {
    padrao: { ...papel, material: "contar", nivel: "facil", quantidade: 8, gabarito: true },
    campos: (v) => [escolha("material", "O que imprimir", lista(materiaisDinheiro)), escolha("nivel", "Valores", lista(niveisDinheiro)),
      ...(v.material === "recortar" ? [] : [medidas("quantidade", "Quantidade de questões", 3, v.material === "mercado" ? 8 : 20), gabarito, nome, data]), ...impressao],
    ajustar: (v) => { if (v.material === "mercado") v.quantidade = Math.min(8, Number(v.quantidade)); },
    criar: (v, seed) => ({ doc: gerarDinheiro(v as unknown as ConfigDinheiro, seed) }),
  },
  dezenas: {
    padrao: { ...papel, material: "contar", ate: "99", quantidade: 8, gabarito: true },
    campos: (v) => [escolha("material", "O que imprimir", lista(materiaisDezenas)), escolha("ate", "Números", lista(limitesDezenas)),
      ...(v.material === "recortar" ? [] : [medidas("quantidade", "Quantidade de questões", 3, 30), gabarito, nome, data]), ...impressao],
    criar: (v, seed) => ({ doc: gerarDezenas(v as unknown as ConfigDezenas, seed) }),
  },
  sudoku: {
    padrao: { ...papel, tamanho: "4", simbolos: "numeros", nivel: "facil", quantidade: 4, porFolha: 4, gabarito: true },
    campos: (v) => [escolha("tamanho", "Tamanho", lista(tamanhosSudoku)), escolha("simbolos", "Preencher com", lista(simbolosSudoku).filter(([s]) => s !== "figuras" || v.tamanho !== "9")), dificuldade,
      medidas("quantidade", "Quantidade de jogos", 1, 24), escolha("porFolha", "Jogos por folha", numeros(v.simbolos === "figuras" ? [1, 2] : [1, 2, 4])), gabarito, nome, data, ...impressao],
    ajustar: (v) => {
      if (v.tamanho === "9" && v.simbolos === "figuras") v.simbolos = "numeros";
      if (v.simbolos === "figuras" && Number(v.porFolha) > 2) v.porFolha = 2;
    },
    criar: (v, seed) => ({ doc: gerarSudoku(v as unknown as ConfigSudoku, seed) }),
  },
  memoria: {
    padrao: { ...papel, campoNome: false, data: false, tema: "quantidade", palavras: "", quantidade: 6, verso: false, regras: true },
    campos: (v) => [escolha("tema", "Tema dos pares", lista(temasMemoria)),
      ...(v.tema === "manual" ? [{ ...linha("palavras", "Seus pares", 1200, "Um par por linha, com uma barra no meio. Exemplo: 2 + 3 | 5."), tipo: "textarea" as const }] : [medidas("quantidade", "Quantidade de pares", 4, 16)]),
      linha("titulo", "Título personalizado", 60), caixa("verso", "Incluir o verso das cartas, para imprimir em frente e verso"), caixa("regras", "Incluir as regras e a lista de pares"), ...impressao],
    criar: (v, seed) => ({ doc: gerarMemoria(v as unknown as ConfigMemoria, seed) }),
  },
  rotina: {
    padrao: { ...papel, campoNome: false, data: false, material: "semana", linhas: "periodos", fimDeSemana: true, tarefas: TAREFAS_PADRAO, mes: 1, ano: 2027, datas: true },
    campos: (v) => [escolha("material", "O que imprimir", lista(materiaisRotina)),
      ...(v.material === "semana" ? [escolha("linhas", "Divisão do dia", lista(linhasRotina))] : []),
      ...(v.material === "tarefas" ? [{ ...linha("tarefas", "Tarefas", 700, "Uma por linha, até 12. O texto fica no seu navegador."), tipo: "textarea" as const }] : []),
      ...(v.material === "semana" || v.material === "tarefas" ? [caixa("fimDeSemana", "Incluir sábado e domingo")] : []),
      ...(v.material === "mes" ? [escolha("mes", "Mês", [[0, "Todos os meses do ano"], ...meses.map((m, i): Opcao => [i + 1, m])])] : []),
      ...(v.material === "mes" || v.material === "ano" ? [escolha("ano", "Ano", numeros([2026, 2027, 2028, 2029, 2030])), caixa("datas", "Mostrar feriados nacionais e datas comemorativas")] : []),
      ...(v.material === "ano" ? [] : [linha("nome", "Nome da criança (opcional)", 32, "Vai no título da folha e fica no seu navegador.")]), ...impressao],
    criar: (v) => ({ doc: gerarRotina(v as unknown as ConfigRotina) }),
  },
};

export function valoresPublicos(id: IdGerador, v: Valores) {
  const permitidos = { ...v };
  delete permitidos.titulo;
  delete permitidos.nome;
  delete permitidos.texto;
  delete permitidos.palavras;
  delete permitidos.turma;
  delete permitidos.tarefas;
  if (id === "nome") return null;
  if (((id === "palavras" || id === "cruzadinha" || id === "memoria") && v.tema === "manual") || (id === "rotina" && v.material === "tarefas" && v.tarefas !== undefined && v.tarefas !== TAREFAS_PADRAO) || (id === "silabas" && v.banco === "manual") || (id === "caligrafia" && v.entrada === "texto")) return null;
  return permitidos;
}

export function validarConfiguracao(id: IdGerador, entrada: unknown, publico = false) {
  const perfil = perfis[id];
  const valores = { ...perfil.padrao };
  if (!entrada || typeof entrada !== "object") return valores;
  for (const [k, v] of Object.entries(entrada)) {
    if (!Object.prototype.hasOwnProperty.call(valores, k) || typeof v !== typeof valores[k]) continue;
    valores[k] = typeof v === "string" ? v.slice(0, 1200) : v;
  }
  if (publico) {
    const limpos = valoresPublicos(id, valores);
    if (!limpos) return { ...perfil.padrao };
    Object.assign(valores, { titulo: "", nome: "", texto: "", palavras: "", turma: "", ...(id === "rotina" ? { tarefas: TAREFAS_PADRAO } : {}) });
  }
  for (const campo of perfil.campos(valores)) {
    if (campo.opcoes && !campo.opcoes.some(([op]) => op === valores[campo.id])) valores[campo.id] = perfil.padrao[campo.id];
    if (campo.tipo === "number" && (!Number.isSafeInteger(valores[campo.id]) || Number(valores[campo.id]) < campo.min! || Number(valores[campo.id]) > campo.max!)) valores[campo.id] = perfil.padrao[campo.id];
  }
  perfil.ajustar?.(valores, "");
  return valores;
}
