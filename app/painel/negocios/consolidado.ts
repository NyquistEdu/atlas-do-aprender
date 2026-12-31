import { APOSTILAS, KITS } from "../../../lib/apostilas";
import { LOJA } from "../../../lib/loja";
import { classificarCanal, type CanalId } from "./canais";
import type { Resumo } from "./dados";

export const CATEGORIAS = { digital: "Digitais", fisico: "Físicos", afiliado: "Afiliados" } as const;
export const PLATAFORMAS = {
  "mercado-livre": "Mercado Livre", shopee: "Shopee", amazon: "Amazon", presencial: "Presencial", outra: "Outra plataforma",
} as const;

export type Categoria = keyof typeof CATEGORIAS;
export type Produto = { id: string; nome: string; categoria: Categoria };
type Dinheiro = number | null;
type Valor = { categoria: Categoria; bruto: Dinheiro; liquido: Dinheiro };
export type Externa = Valor & {
  id: string; plataforma: keyof typeof PLATAFORMAS; referencia: string; item: string; dia: string;
  produto: string; nome: string; canal: CanalId; taxas: Dinheiro; mercadoria: Dinheiro;
  embalagem: Dinheiro; frete: Dinheiro;
};
type Kiwify = Valor & {
  dia: string; produto_id: string | null; nome: string | null; origem: string | null;
  termo: string | null; taxas: Dinheiro; registros: number;
  bruto_conhecido: Dinheiro; liquido_conhecido: Dinheiro;
};
type Evento = { evento: "comprar" | "loja"; detalhe: string; origem: string; total: number };
export type Medicao = {
  produto: string; canal: CanalId | ""; visitantes: number | null; cliques: number | null;
  novos_clientes: number | null; publicidade: Dinheiro; fonte: string;
};
export type MesConsolidado = {
  mes: string; kiwify: Kiwify[]; externos: Externa[]; eventos: Evento[]; medicoes: Medicao[];
  metas: Partial<Record<Categoria, number>>; financas: Resumo; legado: boolean;
  estornos_externos: Dinheiro; meta_consolidada: Dinheiro;
};
type MesSerie = {
  mes: string; legado: boolean; financas: Resumo;
  kiwify: Pick<Kiwify, "categoria" | "bruto" | "liquido" | "registros">[];
  externos: Pick<Externa, "categoria" | "bruto" | "liquido" | "taxas">[];
};
export type Consolidado = { atual: MesConsolidado; anterior: MesConsolidado; mensal: MesSerie[] };

export const CATALOGO: Produto[] = [
  ...[...APOSTILAS, ...KITS].filter((p) => p.checkout).map((p): Produto => ({
    id: `digital:${p.slug}`, nome: p.titulo, categoria: "digital",
  })),
  ...LOJA.map((p): Produto => ({ id: `fisico:${p.slug}`, nome: p.nome, categoria: "fisico" })),
];

const porId = new Map(CATALOGO.map((p) => [p.id, p]));
const normalizarNome = (nome: string) => nome.normalize("NFC").trim().toLowerCase().replace(/\s+/g, " ");
export const codigoProduto = (nome: string) => nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 100);

function produtoKiwify(v: Kiwify): Produto {
  const encontrados = v.categoria === "digital" && v.nome
    ? CATALOGO.filter((p) => p.categoria === "digital" && normalizarNome(p.nome) === normalizarNome(v.nome!))
    : [];
  if (encontrados.length === 1) return encontrados[0];
  const id = codigoProduto(v.produto_id ?? v.nome ?? "") || "sem-produto";
  return { id: `${v.categoria}:kiwify:${id}`, categoria: v.categoria, nome: v.nome || "Produto não informado" };
}

const centavos = (v: number) => Math.round(v * 100);
export function somarValores(valores: Dinheiro[]): Dinheiro {
  let soma = 0;
  for (const valor of valores) {
    if (valor === null) return null;
    soma += centavos(valor);
  }
  return valores.length ? soma / 100 : null;
}

const subtrair = (valor: Dinheiro, ...custos: Dinheiro[]) => somarValores([
  valor, ...custos.map((c) => c === null ? null : -c),
]);

export const dividir = (numerador: number | null, denominador: number | null) =>
  numerador !== null && denominador !== null && denominador > 0 ? numerador / denominador : null;

function liquidoExterno(v: Pick<Externa, "bruto" | "liquido" | "taxas">) {
  return v.liquido ?? subtrair(v.bruto, v.taxas);
}

type Receita = Valor & {
  dia: string; produto: Produto; canal: CanalId; pedidos: number; comissoes: number;
  taxas: Dinheiro; mercadoria: Dinheiro; embalagem: Dinheiro; frete: Dinheiro;
  origem: string | null; termo: string | null;
  pedidoExterno?: string; bruto_conhecido: Dinheiro; liquido_conhecido: Dinheiro;
};

function receitas(mes: MesConsolidado): Receita[] {
  return [
    ...mes.kiwify.map((v): Receita => ({
      ...v, produto: produtoKiwify(v), canal: classificarCanal(v.origem),
      pedidos: v.categoria === "afiliado" ? 0 : v.registros, comissoes: v.categoria === "afiliado" ? v.registros : 0,
      mercadoria: 0, embalagem: 0, frete: 0,
    })),
    ...mes.externos.map((v): Receita => ({
      ...v, liquido: liquidoExterno(v), origem: null, termo: null,
      pedidoExterno: `${v.plataforma}|${v.referencia}`, bruto_conhecido: v.bruto, liquido_conhecido: liquidoExterno(v),
      produto: porId.get(`${v.categoria}:${v.produto}`) ?? { id: `${v.categoria}:${v.produto}`, nome: v.nome, categoria: v.categoria },
      pedidos: v.categoria === "afiliado" ? 0 : 1, comissoes: v.categoria === "afiliado" ? 1 : 0,
      mercadoria: v.categoria === "fisico" ? v.mercadoria : v.mercadoria ?? 0,
      embalagem: v.categoria === "fisico" ? v.embalagem : v.embalagem ?? 0,
      frete: v.categoria === "fisico" ? v.frete : v.frete ?? 0,
    })),
  ];
}

function analiseReceita(itens: Receita[], publicidade: Dinheiro) {
  const bruto = somarValores(itens.map((v) => v.bruto));
  const liquido = somarValores(itens.map((v) => v.liquido));
  const mercadoria = somarValores(itens.map((v) => v.mercadoria));
  const embalagem = somarValores(itens.map((v) => v.embalagem));
  const frete = somarValores(itens.map((v) => v.frete));
  const margem = subtrair(liquido, mercadoria, embalagem, frete, publicidade);
  const contarPedidos = (campo: "pedidos" | "comissoes") => (
    itens.reduce((soma, v) => soma + (v.pedidoExterno ? 0 : v[campo]), 0)
    + new Set(itens.flatMap((v) => v.pedidoExterno && v[campo] > 0 ? [v.pedidoExterno] : [])).size
  );
  return {
    bruto, liquido, mercadoria, embalagem, frete, margem, publicidade,
    brutoConhecido: somarValores(itens.flatMap((v) => v.bruto_conhecido === null ? [] : [v.bruto_conhecido])),
    liquidoConhecido: somarValores(itens.flatMap((v) => v.liquido_conhecido === null ? [] : [v.liquido_conhecido])),
    margemPercentual: dividir(margem, bruto),
    taxas: somarValores(itens.map((v) => v.taxas)),
    pedidos: contarPedidos("pedidos"),
    comissoes: contarPedidos("comissoes"),
  };
}

type LinhaBase = {
  produto: Produto | null; canal: CanalId | ""; receitas: Receita[];
  cliquesAtlas: number | null; saidasLoja: number | null;
};

function novaLinha(produto: Produto | null, canal: CanalId | ""): LinhaBase {
  return { produto, canal, receitas: [], cliquesAtlas: null, saidasLoja: null };
}

function agregarLinha(linha: LinhaBase, medicao?: Medicao) {
  const visitantes = medicao?.visitantes ?? null;
  const cliques = medicao?.cliques ?? linha.cliquesAtlas;
  const a = analiseReceita(linha.receitas, medicao?.publicidade ?? null);
  const origens = new Set<string>();
  for (const v of linha.receitas) {
    if (v.origem || v.termo) origens.add([v.origem, v.termo && `Termo ${v.termo}`].filter(Boolean).join(" · "));
  }
  return {
    ...a, produto: linha.produto, canal: linha.canal, visitantes, cliques, saidasLoja: linha.saidasLoja,
    fonte: medicao?.fonte, cliquesImportados: medicao?.cliques != null, origens: [...origens].sort(),
    conversao: linha.produto?.categoria === "afiliado" ? null : dividir(a.pedidos, visitantes),
    ticket: dividir(a.bruto, a.pedidos),
    cac: dividir(a.publicidade, medicao?.novos_clientes ?? null),
  };
}

export type LinhaConversao = ReturnType<typeof agregarLinha>;

export function analisarMes(mes: MesConsolidado) {
  const vendas = receitas(mes);
  const cruzadas = new Map<string, LinhaBase>();
  const produtos = new Map(CATALOGO.map((p) => [p.id, p]));
  const porProduto = new Map<string, LinhaBase>();
  const porCanal = new Map<string, LinhaBase>();
  const total = novaLinha(null, "");
  const chave = (produto: string, canal: string) => `${produto}|${canal}`;
  const medicoes = new Map(mes.medicoes.map((m) => [chave(m.produto, m.canal), m]));

  function linhas(p: Produto, canal: CanalId) {
    produtos.set(p.id, p);
    const pc = chave(p.id, canal);
    if (!cruzadas.has(pc)) cruzadas.set(pc, novaLinha(p, canal));
    if (!porProduto.has(p.id)) porProduto.set(p.id, novaLinha(p, ""));
    if (!porCanal.has(canal)) porCanal.set(canal, novaLinha(null, canal));
    return [cruzadas.get(pc)!, porProduto.get(p.id)!, porCanal.get(canal)!, total];
  }

  for (const v of vendas) {
    for (const linha of linhas(v.produto, v.canal)) linha.receitas.push(v);
  }
  for (const e of mes.eventos) {
    const categoria = e.evento === "loja" ? "fisico" : "digital";
    const p = porId.get(`${categoria}:${e.detalhe.split("/")[0]}`);
    const canal = classificarCanal(e.origem);
    const medida = e.evento === "loja" ? "saidasLoja" : "cliquesAtlas";
    if (!p) {
      if (!porCanal.has(canal)) porCanal.set(canal, novaLinha(null, canal));
      const linha = porCanal.get(canal)!;
      linha[medida] = (linha[medida] ?? 0) + e.total;
      total[medida] = (total[medida] ?? 0) + e.total;
      continue;
    }
    for (const linha of linhas(p, canal)) linha[medida] = (linha[medida] ?? 0) + e.total;
  }
  for (const m of mes.medicoes) {
    const p = produtos.get(m.produto);
    if (p && m.canal) linhas(p, m.canal);
    else if (p && !porProduto.has(p.id)) porProduto.set(p.id, novaLinha(p, ""));
    else if (!m.produto && m.canal && !porCanal.has(m.canal)) porCanal.set(m.canal, novaLinha(null, m.canal));
  }
  const agregar = (l: LinhaBase) => agregarLinha(l, medicoes.get(chave(l.produto?.id ?? "", l.canal)));
  const totais = agregar(total);
  const frentes = (Object.keys(CATEGORIAS) as Categoria[]).map((categoria) => ({
    categoria, ...analiseReceita(vendas.filter((v) => v.categoria === categoria), null),
  }));
  const estornosKiwify = (mes.financas.estornos_sem_data ?? 0) > 0 && mes.financas.estornos_extrato == null
    ? null : mes.financas.estornos_liquidos ?? null;
  const estornos = somarValores([estornosKiwify, mes.estornos_externos]);
  const resultado = subtrair(totais.margem, estornos, mes.financas.despesas);
  return {
    vendas, totais, frentes, estornos, resultado,
    saldo: subtrair(resultado, mes.financas.investimentos),
    produtos: [...produtos.values()].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")),
    cruzadas: [...cruzadas.values()].map(agregar),
    rankingProdutos: [...porProduto.values()].map(agregar),
    rankingCanais: [...porCanal.values()].map(agregar),
  };
}

export type PontoEvolucao = { data: string; bruto: Dinheiro; liquido: Dinheiro; fisico: Dinheiro; digital: Dinheiro };
function ponto(data: string, valores: Valor[]): PontoEvolucao {
  return {
    data,
    bruto: somarValores(valores.map((v) => v.bruto)),
    liquido: somarValores(valores.map((v) => v.liquido)),
    fisico: somarValores(valores.filter((v) => v.categoria === "fisico").map((v) => v.bruto)),
    digital: somarValores(valores.filter((v) => v.categoria === "digital").map((v) => v.bruto)),
  };
}

export function evolucao(dados: Consolidado, vendas: Receita[], granularidade: "dia" | "semana" | "mes") {
  if (granularidade === "mes") {
    return dados.mensal.map((m) => {
      if (m.legado) return { ...ponto(m.mes, []), bruto: m.financas.bruto, liquido: m.financas.liquido, legado: true };
      return ponto(m.mes, [...m.kiwify, ...m.externos.map((v) => ({ ...v, liquido: liquidoExterno(v) }))]);
    });
  }
  const porData = new Map<string, Receita[]>();
  for (const v of vendas) {
    const dia = new Date(v.dia + "T00:00:00Z");
    if (granularidade === "semana") dia.setUTCDate(dia.getUTCDate() - (dia.getUTCDay() + 6) % 7);
    const data = dia.toISOString().slice(0, 10);
    const itens = porData.get(data) ?? [];
    itens.push(v);
    porData.set(data, itens);
  }
  return [...porData].sort(([a], [b]) => a.localeCompare(b)).map(([data, valores]) => ponto(data, valores));
}

export function classificarEstrategia(linhas: LinhaConversao[]) {
  const comparaveis = linhas.filter((l) => (l.visitantes ?? 0) >= 20 && l.conversao !== null);
  const mediana = (valores: number[]) => {
    const ordenados = [...valores].sort((a, b) => a - b);
    const meio = Math.floor(ordenados.length / 2);
    return ordenados.length < 2 ? null : (ordenados[meio] + ordenados[Math.floor((ordenados.length - 1) / 2)]) / 2;
  };
  const visitas = mediana(comparaveis.map((l) => l.visitantes!));
  const conversao = mediana(comparaveis.map((l) => l.conversao!));
  const custos = mediana(linhas.flatMap((l) => l.cac !== null ? [l.cac] : []));
  const poucaVisitaBoaConversao = comparaveis.filter((l) => visitas !== null && conversao !== null
    && l.visitantes! < visitas && l.conversao! > conversao);
  return [
    { titulo: "Muitas visitas, poucas vendas", linhas: comparaveis.filter((l) => visitas !== null && conversao !== null
      && l.visitantes! >= visitas && l.conversao! < conversao) },
    { titulo: "Poucas visitas, boa conversão", linhas: poucaVisitaBoaConversao },
    { titulo: "Alta margem de contribuição", linhas: linhas.filter((l) => l.margemPercentual !== null && l.margemPercentual >= 0.5) },
    { titulo: "Potencial de crescimento", linhas: poucaVisitaBoaConversao.filter((l) => l.margem !== null && l.margem > 0) },
    { titulo: "Alto custo de aquisição", linhas: linhas.filter((l) => custos !== null && l.cac !== null && l.cac > custos) },
  ];
}
