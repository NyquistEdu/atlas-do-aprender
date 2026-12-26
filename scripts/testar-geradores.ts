import assert from "node:assert/strict";
import { test } from "node:test";
import { geradorDaVenda, origemGerador } from "../lib/geradores/atribuicao";
import { montarBingo, type Bingo } from "../lib/geradores/bingo";
import { gerarCaligrafia, exemplos, type Caligrafia } from "../lib/geradores/caligrafia";
import { perfis, validarConfiguracao, valoresPublicos } from "../lib/geradores/configuracoes";
import { compararFracoes, desenhoFracao, figuras, questoesFracoes, simplificar, temasFracoes, type ConfigFracoes, type Figura, type TemaFracao } from "../lib/geradores/fracoes";
import { entradasCruzadinha, montarCruzadinha, temasCruzadinha, type ConfigCruzadinha } from "../lib/geradores/cruzadinha";
import { gerarDezenas, limitesDezenas, materiaisDezenas, numerosDezenas, questoesDezenas, type ConfigDezenas } from "../lib/geradores/dezenas";
import { gerarMemoria, montarMemoria, temasMemoria, type ConfigMemoria } from "../lib/geradores/memoria";
import { datasDoAno, desenhoDaTarefa, diaDaSemana, diasNoMes, gerarRotina, linhasRotina, materiaisRotina, pascoa, type ConfigRotina } from "../lib/geradores/rotina";
import { gerarSudoku, montarSudoku, simbolosSudoku, solucoes, tamanhosSudoku, type ConfigSudoku } from "../lib/geradores/sudoku";
import { sorteio } from "../lib/geradores/nucleo";
import { gerarDinheiro, montarMercado, niveisDinheiro, questoesPecas, questoesTroco, materiaisDinheiro, type ConfigDinheiro, type NivelDinheiro } from "../lib/geradores/dinheiro";
import { angulos, duracao, gerarRelogio, horaPorExtenso, horasSorteadas, materiaisRelogio, precisoes, type ConfigRelogio } from "../lib/geradores/relogio";
import { bancosSilabas, familiasSilabas, gerarSilabas, gruposSilabas, materiaisSilabas, questoesSilabas, type ConfigSilabas } from "../lib/geradores/silabas";
import { gerarNome, type ConfigNome } from "../lib/geradores/nome";
import { contasTabuada, gerarTabuada, materiaisTabuada, type ConfigTabuada } from "../lib/geradores/tabuada";
import { conteudos, estilos, questoesMatematica, type Conteudo, type Matematica } from "../lib/geradores/matematica";
import type { Comando } from "../lib/geradores/nucleo";
import { bancos, montarPalavras, niveis, vetores, type ConfigPalavras } from "../lib/geradores/palavras";
import { montarPdf } from "../lib/geradores/pdf";
import { partesDaPalavra, percursoPalavra } from "../lib/geradores/tracados";

const seeds = Array.from({ length: 32 }, (_, i) => "teste-" + i);
const niveisTeste = ["facil", "medio", "dificil"] as const;

test("matemática: operações, alternativas e formatos válidos por ano", () => {
  const base = perfis.matematica.padrao as unknown as Matematica;
  for (let ano = 1; ano <= 5; ano++) for (const [tema, [, minimo]] of Object.entries(conteudos)) {
    if (minimo > ano) continue;
    const conteudo = tema as Conteudo;
    for (const tipo of estilos(conteudo, ano)) for (const seed of seeds) {
      const qs = questoesMatematica({ ...base, ano, conteudo, tipo, quantidade: 6, nivel: niveisTeste[Number(seed.split("-")[1]) % 3] }, seed);
      for (const q of qs) {
        assert.ok(q.explicacao && q.resposta && q.pergunta);
        if (tipo === "objetiva" || tipo === "associacao") {
          assert.ok(q.alternativas);
          assert.equal(q.alternativas.filter((op) => op === q.resposta).length, 1);
          assert.equal(q.alternativas.length, new Set(q.alternativas).size);
        }
        const conta = q.conta?.match(/^(\d+) ([+−×÷]) (\d+) = (\d+)$/);
        if (!conta) continue;
        const [, a, op, b, resposta] = conta;
        const x = Number(a), y = Number(b);
        if (op === "÷") assert.ok(y > 0 && x % y === 0);
        const r = ({ "+": x + y, "−": x - y, "×": x * y, "÷": x / y })[op];
        assert.equal(r, Number(resposta));
      }
    }
  }
  assert.throws(() => questoesMatematica({ ...base, ano: 1, conteudo: "combinadas" }, "a"));
});

test("frações: equivalência, comparações exatas, partições e limites por ano", () => {
  for (let d = 2; d <= 20; d++) for (let n = 1; n < d * 2; n++) {
    assert.equal(compararFracoes([n, d], [n * 3, d * 3]), 0);
    assert.equal(compararFracoes([n, d], [n + 1, d]), -1);
    assert.equal(compararFracoes([n, d], simplificar([n * 5, d * 5])), 0);
  }
  const base = perfis.fracoes.padrao as unknown as ConfigFracoes;
  for (const seed of seeds) for (const [tema, [, ano]] of Object.entries(temasFracoes)) {
    const qs = questoesFracoes({ ...base, ano, tema: tema as TemaFracao, desafio: true, nivel: "dificil" }, seed);
    assert.equal(qs.length, base.quantidade);
    assert.ok(qs.every((q) => q.resposta.length > 0 && q.explicacao.length > 0));
  }
  for (const figura of Object.keys(figuras) as Figura[]) {
    const cs: Comando[] = [];
    desenhoFracao(cs, 20, 20, 90, [5, 4], figura, true);
    assert.ok(cs.length > 4);
    if (figura === "barra" || figura === "retangulo" || figura === "malha") {
      const partes = cs.filter((c) => c.tipo === "caixa");
      assert.equal(partes.length, 8);
      assert.equal(new Set(partes.map((p) => p.w * p.h)).size, 1);
    }
  }
});

test("caça-palavras: coordenadas, direções, acentos e grades inviáveis", () => {
  const base = perfis.palavras.padrao as unknown as ConfigPalavras;
  for (const [i, tema] of Object.keys(bancos).entries()) for (const nivel of niveisTeste) {
    const c = { ...base, direcoes: [], tema: tema as ConfigPalavras["tema"], nivel, dimensao: 17, quantidade: 6, acentos: i % 2 === 0 };
    const m = montarPalavras(c, seeds[i]);
    assert.deepEqual(m, montarPalavras(c, seeds[i]));
    assert.equal(m.posicoes.length, 6);
    for (const { palavra, celulas } of m.posicoes) {
      assert.equal(celulas.map(([x, y]) => m.letras[y * m.n + x]).join(""), palavra);
      assert.ok(celulas.every(([x, y]) => x >= 0 && x < m.n && y >= 0 && y < m.n));
      const [[a, b], [x, y]] = celulas;
      assert.ok(niveis[nivel].some((dir) => vetores[dir][0] === x - a && vetores[dir][1] === y - b));
    }
  }
  assert.throws(() => montarPalavras({ ...base, direcoes: [], tema: "manual", palavras: "alfabetização", dimensao: 6 }, "a"), /maior palavra/i);
  assert.throws(() => montarPalavras({ ...base, direcoes: [], tema: "manual", palavras: "exato, ato" }, "a"), /contém/i);
});

test("bingo: cartelas únicas, operações corretas, cobertura e seed", () => {
  const base = perfis.bingo.padrao as unknown as Bingo;
  for (const seed of seeds) for (const grade of [3, 4, 5]) {
    const config: Bingo = { ...base, quantidade: 50, min: 0, max: 120, livre: true, grade, nivel: "dificil", ano: 5, operacao: "combinadas" };
    const jogo = montarBingo(config, seed);
    assert.deepEqual(jogo, montarBingo(config, seed));
    const chaves = jogo.cartelas.map((c) => [...c].sort().join(","));
    assert.equal(new Set(chaves).size, 50);
    const resultados = new Map(jogo.chamadas.map((c) => [c.resposta, c]));
    assert.equal(resultados.size, jogo.chamadas.length);
    jogo.cartelas.forEach((cartela) => {
      assert.equal(new Set(cartela).size, grade ** 2);
      for (const n of cartela) {
        if (n === null) continue;
        const chamada = resultados.get(n);
        assert.ok(chamada);
        const [a, b, c] = chamada.termos;
        assert.equal(n, a * b + c);
      }
    });
  }
  assert.throws(() => montarBingo({ ...base, grade: 5, max: 6 }, "a"), /resultados/);
});

test("caligrafia: acentos, cedilha, ligações, paginação e papel", () => {
  const base = perfis.caligrafia.padrao as unknown as Caligrafia;
  for (const texto of [...exemplos, "g j p q y", "á à â ã é ê í ó ô õ ú ü ç", "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z", "a b c d e f g h i j k l m n o p q r s t u v w x y z 0 1 2 3 4 5 6 7 8 9"]) {
    for (const fonte of ["cursivaNatural", "cursivaMaiuscula", "cursivaMinuscula", "bastaoMaiuscula", "bastaoMinuscula"] as const) {
      const doc = gerarCaligrafia({ ...base, entrada: "texto", texto, fonte, linhas: 24, paisagem: true }, "a");
      assert.ok(doc.paginas.length > 1);
      assert.ok(doc.paginas.every((pg) => pg.comandos.some((c) => c.tipo === "linha")));
      assert.ok(doc.paginas.some((pg) => pg.comandos.some((c) => c.tipo === "curva" && c.traco)));
    }
  }
  // Cursiva: de uma letra para a seguinte, a caneta não sai do papel.
  for (const palavra of ["ana", "bola", "vovó", "feijão", "Mariana", "João", "Hugo", "queijo", "Kátia"]) {
    const letras = [...palavra];
    const pontos = partesDaPalavra(palavra);
    for (let i = 1; i < letras.length; i++) {
      let distancia = Infinity;
      for (const [x, y] of pontos[i - 1]) for (const [u, v] of pontos[i]) distancia = Math.min(distancia, Math.hypot(x - u, y - v));
      assert.ok(distancia < .6, palavra + ": " + letras[i - 1] + letras[i] + " não se ligam (" + distancia.toFixed(2) + ")");
    }
  }
  const semLinhasPelaMetade = gerarCaligrafia({ ...base, entrada: "texto", texto: "Uma frase comprida que ocupa mais de uma linha da folha.", modo: "modeloPontos", linhas: 7 }, "a");
  assert.ok(semLinhasPelaMetade.paginas.length === 1);
  for (const desc of ["g", "j", "p", "q", "y", "ç"]) assert.ok(percursoPalavra(desc, true, 1, 0, 0, 1).some((s) => s.p.some((v, i) => i % 2 === 1 && v > 0)));
  assert.throws(() => gerarCaligrafia({ ...base, entrada: "texto", texto: "😀" }, "a"), /caractere/);
});

test("bingo e caça-palavras: as opções da tela sempre geram uma atividade", () => {
  const { padrao, campos, ajustar, criar } = perfis.bingo;
  for (let ano = 1; ano <= 5; ano++) for (const nivel of niveisTeste) for (const grade of [3, 4, 5]) {
    const base = { ...padrao, grade };
    for (const [campo, valor] of [["ano", ano], ["nivel", nivel]] as const) { Object.assign(base, { [campo]: valor }); ajustar!(base, campo); }
    for (const [operacao] of campos(base).find((c) => c.id === "operacao")!.opcoes!) {
      const v = { ...base, operacao }; ajustar!(v, "operacao");
      assert.ok(criar(v, "a").doc.paginas.length > 0);
    }
  }
  assert.ok(perfis.palavras.criar({ ...perfis.palavras.padrao, dimensao: 6 }, "a").doc.paginas.length > 0);
});

test("cruzadinha: cruzamentos coerentes, sem palavras coladas e todas as palavras presentes", () => {
  const base = perfis.cruzadinha.padrao as unknown as ConfigCruzadinha;
  const conferir = (c: ConfigCruzadinha, seed: string, esperado: number) => {
    const m = montarCruzadinha(c, seed);
    assert.equal(m.palavras.length, esperado, c.tema);
    assert.deepEqual(m, montarCruzadinha(c, seed));
    const casas = new Map<string, string>();
    for (const p of m.palavras) [...p.palavra].forEach((l, i) => {
      const [x, y] = p.vertical ? [p.x, p.y + i] : [p.x + i, p.y];
      assert.ok(x >= 0 && y >= 0 && x < m.colunas && y < m.linhas && m.colunas <= 20 && m.linhas <= 20);
      assert.equal(casas.get(x + "," + y) ?? l, l);
      casas.set(x + "," + y, l);
    });
    // Toda sequência de duas letras ou mais na grade precisa ser uma das palavras.
    const achadas: string[] = [];
    for (const [x, y] of [...casas.keys()].map((k) => k.split(",").map(Number))) for (const [dx, dy] of [[1, 0], [0, 1]]) {
      if (casas.has((x - dx) + "," + (y - dy))) continue;
      let s = "";
      for (let i = 0; casas.has((x + i * dx) + "," + (y + i * dy)); i++) s += casas.get((x + i * dx) + "," + (y + i * dy));
      if (s.length > 1) achadas.push(s);
    }
    assert.deepEqual(achadas.sort(), m.palavras.map((p) => p.palavra).sort());
    return m;
  };
  for (const tema of Object.keys(temasCruzadinha)) {
    for (const e of entradasCruzadinha({ ...base, tema })) assert.ok(!e.dica.toUpperCase().split(/[^\p{L}]+/u).includes(e.palavra), "a dica entrega: " + e.palavra);
    for (const quantidade of [3, 8, 12]) for (const seed of seeds.slice(0, 4)) assert.equal(conferir({ ...base, tema, quantidade, acentos: quantidade !== 8 }, seed, quantidade).separadas, 0);
  }
  assert.equal(conferir({ ...base, tema: "manual", palavras: "zzz\ngato, cachorro\npapagaio | Ave, que fala" }, "a", 4).separadas, 1);
  assert.throws(() => montarCruzadinha({ ...base, tema: "manual", palavras: "gato" }, "a"), /duas palavras/);
});

test("tabuada: contas certas, sem repetição e verso espelhado", () => {
  const base = { ...perfis.tabuada.padrao, tabelas: [2, 7, 10] } as unknown as ConfigTabuada;
  for (const seed of seeds) for (const operacao of ["multiplicacao", "divisao", "ambas"] as const) for (const lacuna of ["resultado", "fator", "misto"] as const) {
    const contas = contasTabuada({ ...base, operacao, lacuna }, 30, seed);
    assert.equal(new Set(contas.map((c) => c.termos.join() + c.sinal)).size, 30);
    for (const { termos, sinal, esconde } of contas) {
      const [a, b, d] = termos.map(Number);
      assert.equal(sinal === "×" ? a * b : a / b, d);
      if (lacuna === "resultado") assert.equal(esconde, 2);
    }
  }
  for (const material of Object.keys(materiaisTabuada)) for (const operacao of ["multiplicacao", "ambas"] as const)
    assert.ok(gerarTabuada({ ...base, material: material as ConfigTabuada["material"], operacao }, "a").paginas.length > 0);
  const [frente, verso] = gerarTabuada({ ...base, material: "cartoes" }, "a").paginas;
  const textos = (p: typeof frente, tamanho: number) => p.comandos.flatMap((c) => c.tipo === "texto" && c.tamanho === tamanho ? [c] : []);
  const respostas = textos(verso, 11);
  for (const conta of textos(frente, 9)) {
    const [a, b] = conta.texto.split(" × ").map(Number);
    const atras = respostas.find((v) => Math.abs(v.x - (210 - conta.x)) < .01 && Math.abs(v.y - conta.y) < .01);
    assert.equal(Number(atras?.texto), a * b);
  }
  assert.throws(() => gerarTabuada({ ...base, tabelas: [] }, "a"), /pelo menos uma/);
});

test("nome pontilhado: turma, nomes compridos e nada fora da folha", () => {
  const base = perfis.nome.padrao as unknown as ConfigNome;
  const nomes = ["Ana", "Maria Eduarda dos Santos Oliveira", "João Conceição", "Ana-Júlia d'Ávila", "Ícaro", "Maximiliano Bartholomeu"];
  for (const letra of ["bastao", "bastaoNatural", "cursiva"] as const) for (const formato of ["a4", "carta"] as const) for (const tamanho of [10, 24]) {
    const doc = gerarNome({ ...base, nomes: nomes.join("\n"), letra, formato, tamanho, turma: "1º ano B" }, "a");
    assert.equal(doc.paginas.length, nomes.length + 1 + 1);
    for (const pg of doc.paginas) for (const c of pg.comandos) if (c.tipo === "curva") for (const s of c.segmentos)
      s.p.forEach((v, i) => assert.ok(i % 2 ? v > 25 && v < doc.h - 17 : v >= 11 && v <= doc.w - 11, letra + " sai da folha"));
  }
  assert.equal(gerarNome({ ...base, nomes: Array.from({ length: 30 }, (_, i) => "Nome" + "abcdefghijklmnopqrstuvwxyzáéíó"[i]).join("\n") }, "a").paginas.length, 30 + 4 + 5);
  assert.throws(() => gerarNome({ ...base, nomes: " " }, "a"), /pelo menos um nome/);
  assert.throws(() => gerarNome({ ...base, nomes: "Ana 2" }, "a"), /letras/);
  assert.equal(valoresPublicos("nome", { ...perfis.nome.padrao }), null);
  assert.equal(valoresPublicos("cruzadinha", { tema: "manual", palavras: "Dado pessoal" }), null);
});

/** Todo elemento desenhado precisa ficar dentro da folha e acima do rodapé. */
function dentroDaFolha(doc: ReturnType<typeof gerarRelogio>, nome: string) {
  assert.ok(doc.paginas.length > 0);
  for (const pg of doc.paginas) for (const c of pg.comandos) {
    const pontos = c.tipo === "caixa" ? [[c.x, c.y], [c.x + c.w, c.y + c.h]] : c.tipo === "circulo" ? [[c.x - c.r, c.y - c.r], [c.x + c.r, c.y + c.r]] : c.tipo === "linha" ? [c.de, c.ate] : c.tipo === "texto" ? [[c.x, c.y]] : [];
    for (const [x, y] of pontos) assert.ok(x >= 14 && x <= doc.w - 14 && y >= 12 && (y <= doc.h - 16 || c.tipo === "texto"), nome + ": elemento fora da folha em " + pg.titulo);
  }
}

test("sílabas: bancos bem escritos, alternativas e folhas inteiras", () => {
  const base = perfis.silabas.padrao as unknown as ConfigSilabas;
  for (const banco of ["simples", "complexas", "todas"] as const) for (const seed of seeds) for (const q of questoesSilabas({ ...base, banco, material: "formar", quantidade: 12 }, seed)) {
    assert.ok(q.dica && !q.dica.toLowerCase().split(/[^\p{L}]+/u).includes(q.silabas.join("")), "a dica entrega: " + q.silabas.join(""));
    assert.equal(new Set(q.opcoes).size, 3);
    assert.ok(q.opcoes.includes(q.silabas[q.falta]));
    assert.deepEqual([...q.mistura].sort(), [...q.silabas].sort());
    assert.notDeepEqual(q.mistura, q.silabas);
  }
  for (const item of [...bancosSilabas.simples, ...bancosSilabas.complexas]) for (const s of item.split("|")[0].split("-")) assert.match(s, /[aeiouáéíóúâêôãõ]/, item);
  for (const material of Object.keys(materiaisSilabas) as ConfigSilabas["material"][]) for (const formato of ["a4", "carta"] as const) {
    for (const grupo of Object.keys(gruposSilabas) as ConfigSilabas["grupo"][]) dentroDaFolha(gerarSilabas({ ...base, material, grupo, familia: "LH", formato, banco: "todas", quantidade: 30 }, "a"), material);
  }
  assert.ok(Object.values(familiasSilabas).every((f) => f.length >= 3));
  dentroDaFolha(gerarSilabas({ ...base, banco: "manual", palavras: "bo-la | Serve para chutar, brincar\nca-fé, pa-pa" }, "a"), "manual");
  assert.throws(() => gerarSilabas({ ...base, banco: "manual", palavras: "bola 1" }, "a"), /hífen/);
  assert.equal(valoresPublicos("silabas", { banco: "manual", palavras: "Dado pessoal" }), null);
});

test("relógio: ponteiros, precisão, hora por extenso e folhas inteiras", () => {
  assert.deepEqual(angulos(3 * 60), { hora: 90, minuto: 0 });
  assert.deepEqual(angulos(15 * 60 + 30), { hora: 105, minuto: 180 });
  assert.equal(horaPorExtenso(3 * 60 + 30), "três e meia");
  assert.equal(horaPorExtenso(60), "uma hora");
  assert.equal(horaPorExtenso(21 * 60 + 1), "vinte e uma e um");
  assert.equal(horaPorExtenso(22 * 60 + 45), "vinte e duas e quarenta e cinco");
  assert.equal(horaPorExtenso(12 * 60), "doze horas");
  assert.equal(duracao(61), "1 hora e 1 minuto");
  assert.equal(duracao(150), "2 horas e 30 minutos");
  const base = perfis.relogio.padrao as unknown as ConfigRelogio;
  for (const precisao of Object.keys(precisoes) as ConfigRelogio["precisao"][]) for (const tarde of [false, true]) {
    for (const seed of seeds) {
      const horas = horasSorteadas({ precisao, tarde }, 36, seed);
      assert.equal(horas.length, 36);
      horas.forEach((m, i) => assert.ok(m % Number(precisao) === 0 && m >= 60 && m < (tarde ? 1440 : 780) && m !== horas[i - 1]));
    }
    for (const material of Object.keys(materiaisRelogio) as ConfigRelogio["material"][]) for (const formato of ["a4", "carta"] as const) for (const quantidade of [3, 36])
      dentroDaFolha(gerarRelogio({ ...base, material, precisao, tarde, formato, quantidade, minutos: tarde, extenso: tarde }, "a"), material);
  }
});

test("dinheiro: somas, trocos e perguntas exatas em centavos", () => {
  const base = perfis.dinheiro.padrao as unknown as ConfigDinheiro;
  const soma = (l: number[]) => l.reduce((a, b) => a + b, 0);
  const centavos = (s: string) => Number(s.replace(/\D/g, ""));
  for (const nivel of Object.keys(niveisDinheiro) as NivelDinheiro[]) {
    const teto = { facil: 2000, medio: 5000, dificil: 20000 }[nivel];
    for (const seed of seeds) {
      for (const material of ["contar", "pagar"] as const) for (const q of questoesPecas({ ...base, material, nivel, quantidade: 12 }, seed)) {
        assert.equal(soma(q.certas), q.total);
        assert.ok(q.total > 0 && q.total <= teto && (nivel !== "facil" || q.total % 100 === 0));
        const resto = [...q.todas];
        for (const v of q.certas) { assert.ok(resto.includes(v)); resto.splice(resto.indexOf(v), 1); }
        assert.equal(resto.length > 0, material === "pagar");
      }
      for (const q of questoesTroco({ ...base, nivel, quantidade: 20 }, seed)) assert.ok(q.troco > 0 && q.troco === q.pago - q.valor, q.nome);
      const { itens, perguntas } = montarMercado({ ...base, nivel, quantidade: 8 }, seed);
      assert.equal(new Set(itens.map((i) => i.nome)).size, 8);
      for (const p of perguntas) {
        const [a, op, b] = p.conta.split(/ ([+−]) /);
        assert.equal(centavos(p.resposta), op === "+" ? centavos(a) + centavos(b) : centavos(a) - centavos(b));
        assert.ok(centavos(p.resposta) > 0);
      }
    }
    for (const material of Object.keys(materiaisDinheiro) as ConfigDinheiro["material"][]) for (const formato of ["a4", "carta"] as const)
      dentroDaFolha(gerarDinheiro({ ...base, material, nivel, formato, quantidade: 20 }, "a"), material);
  }
});

test("dezenas: composição, decomposição e trocas exatas", () => {
  const base = perfis.dezenas.padrao as unknown as ConfigDezenas;
  const vale = (t: string) => t.split(/, | e | \+ /).reduce((s, p) => { const [n, o = ""] = p.split(" "); return s + Number(n) * (o.startsWith("centena") ? 100 : o.startsWith("dezena") ? 10 : 1); }, 0);
  for (const ate of Object.keys(limitesDezenas) as ConfigDezenas["ate"][]) {
    for (const seed of seeds) {
      const n = numerosDezenas(Number(ate), 8, seed);
      assert.equal(new Set(n).size, 8);
      assert.ok(n.every((x) => x >= 11 && x <= Number(ate)));
      for (const material of ["decompor", "compor", "trocar"] as const) for (const q of questoesDezenas({ ...base, ate, material, quantidade: 12 }, seed)) {
        const [a, b] = q.resposta.split(" = ");
        assert.equal(vale(a), vale(b), q.resposta);
        assert.ok(q.linhas.join().includes("__"));
        if (material === "trocar") assert.equal(vale(q.linhas[0]), vale(b), q.linhas[0]);
      }
    }
    for (const material of Object.keys(materiaisDezenas) as ConfigDezenas["material"][]) for (const formato of ["a4", "carta"] as const)
      dentroDaFolha(gerarDezenas({ ...base, material, ate, formato, quantidade: 30 }, "a"), material + " " + ate);
  }
});

test("sudoku: grade válida, solução única e resposta certa", () => {
  const base = perfis.sudoku.padrao as unknown as ConfigSudoku;
  for (const n of [4, 6, 9]) for (const nivel of niveisTeste) for (const seed of seeds.slice(0, n === 9 ? 8 : 32)) {
    const { grade, resposta } = montarSudoku(n, nivel, sorteio(seed));
    assert.equal(solucoes(resposta, n), 1);
    assert.ok(resposta.every((v) => v >= 1 && v <= n));
    assert.equal(solucoes(grade, n), 1);
    assert.ok(grade.every((v, i) => !v || v === resposta[i]) && grade.includes(0));
  }
  assert.equal(solucoes(Array(16).fill(0), 4), 2);
  for (const tamanho of Object.keys(tamanhosSudoku) as ConfigSudoku["tamanho"][]) for (const simbolos of Object.keys(simbolosSudoku) as ConfigSudoku["simbolos"][]) for (const porFolha of [1, 2, 4]) for (const formato of ["a4", "carta"] as const) {
    if (tamanho === "9" && simbolos === "figuras") continue;
    dentroDaFolha(gerarSudoku({ ...base, tamanho, simbolos, porFolha, formato, quantidade: 5, nivel: "dificil" }, "a"), tamanho + simbolos);
  }
  const v = { ...perfis.sudoku.padrao, tamanho: "9", simbolos: "figuras" }; perfis.sudoku.ajustar!(v, "tamanho");
  assert.equal(v.simbolos, "numeros");
});

test("memória: cada carta tem um par só e o verso casa", () => {
  const base = perfis.memoria.padrao as unknown as ConfigMemoria;
  for (const tema of Object.keys(temasMemoria) as ConfigMemoria["tema"][]) for (const quantidade of [4, 16]) for (const seed of seeds.slice(0, 8)) {
    const c = { ...base, tema, quantidade, palavras: "2 + 3 | 5\nsol | lua\ncapital de Sergipe | Aracaju" };
    const { pares, cartas } = montarMemoria(c, seed);
    assert.equal(pares.length, tema === "manual" ? 3 : quantidade);
    assert.equal(new Set(cartas).size, cartas.length, tema);
    assert.deepEqual([...cartas].sort(), pares.flat().sort());
    for (const [a, b] of pares) {
      const [x, op, y] = a.split(" ");
      if (["adicao", "subtracao", "tabuada"].includes(tema)) assert.equal(op === "+" ? +x + +y : op === "−" ? +x - +y : +x * +y, Number(b));
      if (tema === "silabas") assert.equal(b.replace(/-/g, ""), a);
    }
    dentroDaFolha(gerarMemoria({ ...c, verso: true, formato: quantidade === 4 ? "carta" : "a4" }, seed), tema);
  }
  assert.throws(() => montarMemoria({ ...base, tema: "manual", palavras: "2 + 3 | 5\n4 + 1 | 5\nsol | lua" }, "a"), /mais de um par/);
  assert.equal(valoresPublicos("memoria", { tema: "manual", palavras: "Dado pessoal" }), null);
});

test("rotina: calendário certo, feriados e textos privados", () => {
  for (const [ano, m, d] of [[2024, 3, 31], [2025, 4, 20], [2026, 4, 5], [2027, 3, 28], [2028, 4, 16], [2030, 4, 21]]) assert.deepEqual(pascoa(ano), [m, d]);
  assert.equal(diasNoMes(2028, 2), 29); assert.equal(diasNoMes(2027, 2), 28);
  assert.equal(diaDaSemana(2027, 1, 1), 5); // sexta-feira
  const achar = (nome: string) => { const d = datasDoAno(2027).find((x) => x.nome === nome)!; return [d.mes, d.dia]; };
  assert.deepEqual(achar("Carnaval"), [2, 9]); assert.deepEqual(achar("Corpus Christi"), [5, 27]);
  assert.deepEqual(achar("Dia das Mães"), [5, 9]); assert.deepEqual(achar("Dia dos Pais"), [8, 8]);
  assert.equal(datasDoAno(2027).filter((d) => d.feriado).length, 10);
  assert.equal(desenhoDaTarefa("Arrumar a mochila"), "Ir para a escola");
  assert.equal(desenhoDaTarefa("Regar as plantas"), undefined);
  const base = perfis.rotina.padrao as unknown as ConfigRotina;
  for (const material of Object.keys(materiaisRotina) as ConfigRotina["material"][]) for (const linhas of Object.keys(linhasRotina) as ConfigRotina["linhas"][]) for (const formato of ["a4", "carta"] as const) for (const ano of [2026, 2027, 2028])
    dentroDaFolha(gerarRotina({ ...base, material, linhas, formato, ano, mes: 0, fimDeSemana: linhas === "horas" }), material);
  assert.equal(gerarRotina({ ...base, material: "mes", mes: 0 }).paginas.length, 12);
  assert.equal(valoresPublicos("rotina", { ...perfis.rotina.padrao, material: "tarefas", tarefas: "Dado pessoal" }), null);
  assert.equal(validarConfiguracao("rotina", { ...perfis.rotina.padrao, tarefas: "Dado pessoal", nome: "Nome" }, true).tarefas, perfis.rotina.padrao.tarefas);
});

test("atribuição comercial só aceita geradores conhecidos e conserva a campanha", () => {
  assert.equal(origemGerador("v2|s:meta", "atlas-gerador-bingo"), "v2|s:meta|g:bingo");
  assert.equal(geradorDaVenda(origemGerador("", "atlas-gerador-bingo")), "bingo");
  assert.equal(geradorDaVenda(origemGerador("", "atlas-gerador-desconhecido")), undefined);
  assert.equal(origemGerador("v2|s:meta", "outro-canal"), "v2|s:meta");
});

test("compartilhamento expurga nomes, títulos e textos e PDFs reais usam páginas vetoriais", () => {
  assert.equal(valoresPublicos("caligrafia", { entrada: "texto", texto: "Nome pessoal" }), null);
  assert.equal(valoresPublicos("palavras", { tema: "manual", palavras: "Dado pessoal" }), null);
  assert.equal(valoresPublicos("matematica", { ano: 2, nome: "Nome pessoal", titulo: "Dado pessoal" })?.nome, undefined);
  assert.equal(validarConfiguracao("matematica", { ...perfis.matematica.padrao, nome: "Nome pessoal" }, true).nome, "");
  for (const perfil of Object.values(perfis)) {
    const { doc } = perfil.criar(perfil.padrao, "atlas-exemplo");
    const pdf = montarPdf(doc);
    assert.equal(pdf.getNumberOfPages(), doc.paginas.length);
    assert.ok(pdf.output().startsWith("%PDF-"));
    assert.ok(!pdf.output().includes("/Subtype /Image"));
  }
});
