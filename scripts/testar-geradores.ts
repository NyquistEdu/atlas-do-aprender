import assert from "node:assert/strict";
import { test } from "node:test";
import { geradorDaVenda, origemGerador } from "../lib/geradores/atribuicao";
import { montarBingo, type Bingo } from "../lib/geradores/bingo";
import { gerarCaligrafia, exemplos, type Caligrafia } from "../lib/geradores/caligrafia";
import { perfis, validarConfiguracao, valoresPublicos } from "../lib/geradores/configuracoes";
import { compararFracoes, desenhoFracao, figuras, questoesFracoes, simplificar, temasFracoes, type ConfigFracoes, type Figura, type TemaFracao } from "../lib/geradores/fracoes";
import { entradasCruzadinha, montarCruzadinha, temasCruzadinha, type ConfigCruzadinha } from "../lib/geradores/cruzadinha";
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
