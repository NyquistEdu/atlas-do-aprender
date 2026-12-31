const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const ts = require("typescript");

// Executa os módulos TypeScript do painel com o compilador já instalado no Atlas.
require.extensions[".ts"] = (module, filename) => {
  const source = readFileSync(filename, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  module._compile(outputText, filename);
};

const { classificarCanal } = require("../app/painel/negocios/canais.ts");
const { analisarMes, CATALOGO, classificarEstrategia, evolucao, somarValores } = require("../app/painel/negocios/consolidado.ts");

const produto = CATALOGO.find((p) => p.categoria === "digital");
const fisico = CATALOGO.find((p) => p.categoria === "fisico");
const canal = "google:pago";
const saldo = {
  mes: "2026-10-01", estornos_liquidos: 15, estornos_sem_data: 0, despesas: 10, investimentos: 5,
};
const medicao = (ajustes = {}) => ({
  produto: "", canal: "", visitantes: null, cliques: null, novos_clientes: null, publicidade: null,
  fonte: "Extratos conferidos", ...ajustes,
});
const externa = (ajustes = {}) => ({
  id: "1", dia: "2026-10-12", categoria: "fisico", plataforma: "shopee", referencia: "abc", item: "1",
  produto: fisico.id.split(":")[1], nome: fisico.nome, canal, bruto: 60, liquido: null, taxas: 4,
  mercadoria: 20, embalagem: 3, frete: 5, ...ajustes,
});
const kiwify = (ajustes = {}) => ({
  dia: "2026-10-11", categoria: "digital", nome: produto.nome, produto_id: "id-kiwify", registros: 2,
  origem: "v2|s:google|m:cpc|c:outubro", termo: produto.id.split(":")[1],
  bruto: 45, liquido: 40, bruto_conhecido: 45, liquido_conhecido: 40, taxas: 5, ...ajustes,
});
const mes = (ajustes = {}) => ({
  mes: "2026-10-01", legado: false, kiwify: [], externos: [], eventos: [], medicoes: [],
  metas: {}, financas: saldo, estornos_externos: 2, meta_consolidada: null, ...ajustes,
});

test("classifica a fonte com evidência suficiente e distingue silêncio de acesso direto", () => {
  const casos = [
    [null, "desconhecido:indefinido"], ["", "desconhecido:indefinido"],
    ["v2|s:direto", "direto:indefinido"], ["src google-ads", "google:pago"],
    ["v2|s:google|m:organic", "google:organico"], ["v2|s:google", "google:indefinido"],
    ["v2|s:meta-nao-classificado", "meta:indefinido"], ["v2|s:meta-referencia", "meta:indefinido"],
    ["v2|s:chatgpt.com", "chatgpt:indefinido"], ["v2|s:gemini.google.com", "ia:indefinido"],
    ["v2|s:claude.ai", "ia:indefinido"], ["v2|s:instagram|m:paid_social", "instagram:pago"],
    ["v2|s:facebook|m:organic", "facebook:organico"], ["v2|s:pinterest.com", "pinterest:indefinido"],
    ["v2|s:youtu.be", "youtube:indefinido"], ["v2|s:contatos|m:email", "email:indefinido"],
    ["v2|s:qualquer|m:cpc", "anuncios:pago"], ["v2|g:gerador", "desconhecido:indefinido"],
  ];
  for (const [origem, esperado] of casos) assert.equal(classificarCanal(origem), esperado, origem);
});

test("consolida os valores em centavos e conta uma vez os itens de um mesmo pedido", () => {
  const r = analisarMes(mes({
    kiwify: [kiwify()],
    externos: [externa(), externa({ id: "2", item: "2", bruto: 40, mercadoria: 10, embalagem: 0, frete: 0 })],
    medicoes: [
      medicao({ visitantes: 10, publicidade: 12 }),
      medicao({ produto: fisico.id, canal, visitantes: 6, publicidade: 4, novos_clientes: 1 }),
      medicao({ produto: fisico.id, visitantes: 8, publicidade: 4 }),
      medicao({ canal, visitantes: 9, publicidade: 12, novos_clientes: 2 }),
    ],
    eventos: [
      { evento: "comprar", detalhe: produto.id.split(":")[1], origem: "v2|s:google|m:organic", total: 3 },
      { evento: "loja", detalhe: fisico.id.split(":")[1] + "/shopee", origem: "v2|s:google|m:cpc", total: 2 },
    ],
  }));
  assert.equal(somarValores([0.1, 0.2]), 0.3);
  assert.equal(r.totais.bruto, 145);
  assert.equal(r.totais.liquido, 132);
  assert.equal(r.totais.taxas, 13);
  assert.equal(r.totais.margem, 82);
  assert.equal(r.estornos, 17);
  assert.equal(r.resultado, 55);
  assert.equal(r.saldo, 50);
  assert.equal(r.totais.pedidos, 3);
  assert.equal(r.totais.visitantes, 10);
  assert.equal(r.totais.conversao, 0.3);
  assert.equal(r.totais.cliques, 3);
  assert.equal(r.totais.saidasLoja, 2);
  assert.equal(r.rankingCanais.find((l) => l.canal === canal).cac, 6);
  const linha = r.cruzadas.find((l) => l.produto.id === fisico.id);
  assert.equal(linha.pedidos, 1);
  assert.equal(linha.ticket, 100);
  assert.equal(linha.margem, 50);
  assert.equal(linha.conversao, 1 / 6);
  assert.equal(linha.cac, 4);
  assert.equal(linha.cliques, null);
});

test("preserva lacunas, exclui comissões dos pedidos e não duplica público entre escopos", () => {
  const r = analisarMes(mes({
    kiwify: [kiwify(), kiwify({ categoria: "afiliado", bruto: null, bruto_conhecido: null, liquido: 7, liquido_conhecido: 7, registros: 1 })],
    externos: [externa({ frete: null })],
    medicoes: [medicao({ publicidade: 0 }), medicao({ produto: fisico.id, canal, visitantes: 12, publicidade: 0 })],
  }));
  assert.equal(r.totais.bruto, null);
  assert.equal(r.totais.brutoConhecido, 105);
  assert.equal(r.totais.liquido, 103);
  assert.equal(r.totais.pedidos, 3);
  assert.equal(r.totais.comissoes, 1);
  assert.equal(r.totais.visitantes, null);
  assert.equal(r.totais.margem, null);
  assert.equal(r.resultado, null);
  assert.equal(r.cruzadas.find((l) => l.produto.id === fisico.id).cac, null);
  assert.equal(r.cruzadas.find((l) => l.produto.categoria === "afiliado").conversao, null);
});

test("evolução agrupa por aprovação e pela segunda-feira", () => {
  const atual = mes({ kiwify: [kiwify()], externos: [externa()] });
  const r = analisarMes(atual);
  const pacote = { atual, mensal: [{ ...atual }, { ...atual, mes: "2026-09-01", legado: true, financas: { bruto: 2, liquido: 1 } }] };
  assert.deepEqual(evolucao(pacote, r.vendas, "dia").map((p) => p.data), ["2026-10-11", "2026-10-12"]);
  assert.deepEqual(evolucao(pacote, r.vendas, "semana").map((p) => p.data), ["2026-10-05", "2026-10-12"]);
  assert.equal(evolucao(pacote, r.vendas, "mes")[0].liquido, 96);
  assert.equal(evolucao(pacote, r.vendas, "mes")[1].legado, true);
});

test("sinais estratégicos usam apenas métricas conhecidas no nível do produto", () => {
  const abaixo = { visitantes: 100, conversao: 0.01, margemPercentual: null, cac: 50, margem: null };
  const acima = { visitantes: 30, conversao: 0.15, margemPercentual: 0.55, cac: 10, margem: 40 };
  const semDados = { visitantes: null, conversao: null, margemPercentual: null, cac: null, margem: null };
  const regras = classificarEstrategia([abaixo, acima, semDados]);
  assert.deepEqual(regras.map((r) => r.linhas), [[abaixo], [acima], [acima], [acima], [abaixo]]);
});
