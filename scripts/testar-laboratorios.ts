import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { LABORATORIOS, filtrar, publico } from "../lib/laboratorios/catalogo";
import {
  DENOMINACOES, digital, deslocarPonteiro, horario, intervalo, lerCentavos, lerDesafio, multiplicacao,
  pagamento, paresDeFatores, periodoDoDia, ponteiros, questaoDaRodada, somarPecas, valorDoCarrinho,
} from "../lib/laboratorios/matematica";
import { cartaoDe } from "../lib/linhas";
import { LOJA } from "../lib/loja";
import { ARTIGOS } from "../lib/guia";
import { novosPublicados } from "../lib/laboratorios/catalogo";

test("grupos representam a matriz, as parcelas e as duas divisões exatas", () => {
  assert.deepEqual(multiplicacao(3, 7), { total: 21, parcelas: "7 + 7 + 7", porGrupo: 7, numeroDeGrupos: 3 });
  for (let g = 0; g <= 12; g++) for (let i = 0; i <= 12; i++) {
    const res = multiplicacao(g, i);
    assert.equal(res.total, multiplicacao(i, g).total);
    assert.equal(res.porGrupo, g ? i : null);
    assert.equal(res.numeroDeGrupos, i ? g : null);
  }
  assert.deepEqual(paresDeFatores(24), [[2, 12], [3, 8], [4, 6], [6, 4], [8, 3], [12, 2]]);
});

test("relógio mantém o ponteiro da hora proporcional e atravessa os limites corretamente", () => {
  assert.deepEqual(ponteiros(510), { horas: 255, minutos: 180 });
  assert.deepEqual(ponteiros(510 + 720), ponteiros(510));
  assert.equal(digital(480 + 45), "08:45");
  assert.equal(digital(1435 + 25), "00:20");
  assert.equal(horario(-1), 1439);
  assert.equal(intervalo(1435, 20), 25);
  assert.equal(intervalo(720, 720), 0);
  assert.equal(deslocarPonteiro(479, 0, "minuto"), 480);
  assert.equal(deslocarPonteiro(480, 354, "minuto"), 479);
  assert.equal(deslocarPonteiro(719, 0, "hora"), 720);
  assert.equal(deslocarPonteiro(1439, 0, "minuto"), 0);
  assert.equal(periodoDoDia(720), "Tarde");
});

test("caixa calcula em centavos inteiros e valida o formato das respostas", () => {
  assert.equal(valorDoCarrinho([1, 1, 0, 1]), 725);
  assert.equal(valorDoCarrinho([]), 0);
  assert.deepEqual(pagamento(375, 500), { falta: 0, troco: 125 });
  assert.deepEqual(pagamento(375, 350), { falta: 25, troco: 0 });
  assert.deepEqual(pagamento(375, 375), { falta: 0, troco: 0 });
  const pecas = DENOMINACOES.map((valor) => valor === 100 ? 1 : valor === 25 ? 3 : 0);
  assert.equal(somarPecas(DENOMINACOES, pecas), 175);
  for (const [texto, esperado] of [["1,25", 125], ["0.05", 5], [" 2,5 ", 250], ["3", 300], ["1,999", null], ["2e3", null], ["", null], ["-1", null], ["R$2", null]] as const) {
    assert.equal(lerCentavos(texto), esperado);
  }
});

test("rodadas têm cinco posições distintas e links inválidos voltam à exploração", () => {
  assert.deepEqual(Array.from({ length: 5 }, (_, i) => questaoDaRodada(2, i, 1)), [12, 13, 14, 15, 16]);
  assert.equal(questaoDaRodada(3, 0, 1), 17);
  assert.deepEqual(lerDesafio("tabuada.2.21.4", ["tabuada"]), { modo: "tabuada", nivel: 2, rodada: 21, indice: 4 });
  for (const invalido of [null, "mercado.2.9.4", "tabuada.3.9.4", "tabuada.1.-9.4", "tabuada.2.0.5", "tabuada.0.9000.4"]) {
    assert.equal(lerDesafio(invalido, ["tabuada"]), null);
  }
});

test("catálogo combina filtros e integra os caminhos e materiais existentes", () => {
  assert.deepEqual(filtrar(LABORATORIOS, "matematica", "3", "", "EF03MA23", "RELOGIO horas").map((lab) => lab.slug), ["relogio-interativo"]);
  assert.deepEqual(filtrar(LABORATORIOS, "", "1", "Rimas e sílabas", "", "silabas").map((lab) => lab.slug), ["brincar-com-as-palavras"]);
  assert.deepEqual(filtrar(LABORATORIOS, "tecnologia", "", "", "", ""), []);
  assert.equal(publico([2, 3, 4]), "2º, 3º e 4º anos");
  assert.equal(new Set(LABORATORIOS.map(({ href }) => href)).size, LABORATORIOS.length);
  for (const lab of novosPublicados) {
    assert.ok(ARTIGOS.find((a) => a.caminho === lab.artigo[0]), lab.artigo[0]);
    assert.ok(existsSync(`public${lab.atividade}`), lab.atividade);
    assert.ok(existsSync(`public${lab.href}/plano.pdf`), lab.href);
    for (const p of lab.produtos) {
      const produto = p.tipo === "loja" ? LOJA.find((i) => i.slug === p.slug && (i.shopee || i.mercadoLivre)) : cartaoDe(p.slug);
      assert.ok(produto, p.slug);
    }
  }
});

test("os eventos novos têm entrada no catálogo SQL de contagens", () => {
  const sql = readFileSync("supabase/acessos.sql", "utf-8");
  for (const nome of ["visualizacao", "categoria", "inicio", "modalidade", "desafio_inicio", "desafio_fim", "professor", "compartilhar", "produto"]) {
    assert.ok(sql.includes(`'lab_${nome}'`), nome);
  }
});
