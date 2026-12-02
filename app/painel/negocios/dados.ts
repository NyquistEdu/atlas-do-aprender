import { APOSTILAS, KITS } from "@/lib/apostilas";
import { nomeAtribuicao } from "@/lib/atribuicao";
import { linhaDe, linhaPorId } from "@/lib/linhas";

export type Resumo = {
  mes: string;
  meta: number | null;
  bruto: number | null;
  liquido: number | null;
  bruto_parcial: number | null;
  liquido_parcial: number | null;
  registros: number;
  aprovados: number;
  pendentes: number;
  reembolsos: number;
  estornos_sem_data?: number;
  estornos_por_recebimento?: number;
  estornos_liquidos?: number | null;
  estornos_extrato?: number | null;
  resultado_antes_estornos?: number | null;
  chargebacks: number;
  outros: number;
  sem_bruto: number;
  sem_liquido: number;
  despesas: number;
  investimentos: number;
  resultado_operacional: number | null;
  saldo_apos_investimentos: number | null;
};

type Grupo = {
  produto_id: string | null;
  produto: string | null;
  origem: string | null;
  pedidos: number;
  sem_bruto: number;
  bruto: number | null;
};

export type Lancamento = {
  id: string;
  dia: string;
  tipo: "despesa" | "investimento";
  descricao: string;
  valor: number;
};

export type DadosNegocios = {
  resumo: Resumo;
  serie: Resumo[];
  grupos: Grupo[];
  recompra: { compradoras: number; recorrentes: number; com_compra_anterior: number; sem_identificador: number };
  lancamentos: Lancamento[];
  fechado_em: string | null;
  fechamentos_anteriores?: number;
  estornos_posteriores?: number;
};

export const moeda = (valor: number | null) => valor === null ? "Indisponível" :
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(valor);

export function mesAtual() {
  const partes = new Intl.DateTimeFormat("en", { year: "numeric", month: "2-digit", timeZone: "America/Fortaleza" })
    .formatToParts(new Date());
  return partes.find(({ type }) => type === "year")!.value + "-" + partes.find(({ type }) => type === "month")!.value;
}

export function rotuloMes(mes: string) {
  return new Date(mes.slice(0, 7) + "-01T12:00:00Z").toLocaleDateString("pt-BR", {
    year: "numeric", month: "short", timeZone: "UTC",
  });
}

export function metaRealizada({ bruto, meta, aprovados }: Resumo) {
  const ticket = bruto !== null && aprovados > 0 ? bruto / aprovados : null;
  const atingimento = bruto !== null && meta !== null ? bruto / meta : null;
  const restante = bruto !== null && meta !== null ? Math.max(0, meta - bruto) : null;
  const pedidos = restante === 0 ? 0 : restante !== null && ticket !== null && ticket > 0 ? Math.ceil(restante / ticket) : null;
  return { ticket, atingimento, restante, pedidos };
}

const normalizar = (nome: string) => nome.normalize("NFC").trim().toLowerCase().replace(/\s+/g, " ");
const catalogo = [...APOSTILAS, ...KITS].filter((p) => p.checkout);

function linhaConfirmada(nome: string | null): string {
  const correspondencias = nome ? catalogo.filter((p) => normalizar(p.titulo) === normalizar(nome)) : [];
  return correspondencias.length === 1 ? linhaPorId(linhaDe(correspondencias[0].slug)).nome : "Sem correspondência no catálogo";
}

export type LinhaReceita = { nome: string; pedidos: number; incompletos: number; bruto: number | null };
export const DIMENSOES = ["Produto", "Origem comercial", "Linha do Atlas"] as const;
export type Dimensao = typeof DIMENSOES[number];

export function faturamentoPor(grupos: Grupo[], dimensao: Dimensao): LinhaReceita[] {
  const linhas = new Map<string, LinhaReceita>();
  for (const g of grupos) {
    let nome: string;
    let chave: string;
    if (dimensao === "Produto") {
      nome = g.produto || "Produto não informado";
      chave = g.produto_id || nome;
    } else if (dimensao === "Origem comercial") {
      nome = g.origem ? nomeAtribuicao(g.origem) + (g.origem.startsWith("v2|") ? "" : " (registro histórico)") : "Origem não informada";
      chave = g.origem ?? "";
    } else {
      chave = nome = linhaConfirmada(g.produto);
    }
    const linha = linhas.get(chave) ?? { nome, pedidos: 0, incompletos: 0, bruto: null };
    linha.pedidos += g.pedidos;
    linha.incompletos += g.sem_bruto;
    if (g.bruto !== null) linha.bruto = (linha.bruto ?? 0) + g.bruto;
    linhas.set(chave, linha);
  }
  return [...linhas.values()].sort((a, b) => (b.bruto ?? -Infinity) - (a.bruto ?? -Infinity) || a.nome.localeCompare(b.nome, "pt-BR"));
}

function campoCsv(valor: string | number | null) {
  if (valor === null) return "";
  if (typeof valor === "number") return String(valor).replace(".", ",");
  const seguro = /^[\s]*[=+\-@]|^[\t\r\n]/.test(valor) ? "'" + valor : valor;
  return '"' + seguro.replace(/"/g, '""') + '"';
}

export function gerarCsv(dados: DadosNegocios): string {
  const { resumo: r, recompra } = dados;
  const m = metaRealizada(r);
  const linhas: (string | number | null)[][] = [
    ["Seção", "Indicador", "Data", "Valor", "Pedidos", "Valores faltantes"],
    ["Resumo", "Meta", r.mes, r.meta], ["Resumo", "Faturamento bruto", r.mes, r.bruto, r.aprovados, r.sem_bruto],
    ["Resumo", "Receita líquida Kiwify", r.mes, r.liquido, r.aprovados, r.sem_liquido],
    ["Resumo", "Faturamento bruto conhecido", r.mes, r.bruto_parcial],
    ["Resumo", "Receita líquida conhecida", r.mes, r.liquido_parcial],
    ["Resumo", "Aprovados", r.mes, r.aprovados], ["Resumo", "Pendentes", r.mes, r.pendentes],
    ["Resumo", "Reembolsos", r.mes, r.reembolsos], ["Resumo", "Chargebacks", r.mes, r.chargebacks],
    ["Resumo", "Estornos líquidos do extrato", r.mes, r.estornos_liquidos ?? null],
    ["Resumo", "Estornos antigos sem data", r.mes, r.estornos_sem_data ?? null],
    ["Resumo", "Estornos datados pelo recebimento", r.mes, r.estornos_por_recebimento ?? null],
    ["Resumo", "Resultado antes dos estornos", r.mes, r.resultado_antes_estornos ?? null],
    ["Resumo", "Status sem classificação", r.mes, r.outros], ["Resumo", "Ticket médio", r.mes, m.ticket],
    ["Resumo", "Atingimento (%)", r.mes, m.atingimento === null ? null : m.atingimento * 100],
    ["Resumo", "Valor restante", r.mes, m.restante], ["Resumo", "Pedidos estimados", r.mes, m.pedidos],
    ["Resumo", "Despesas", r.mes, r.despesas], ["Resumo", "Investimentos", r.mes, r.investimentos],
    ["Resumo", "Resultado operacional", r.mes, r.resultado_operacional],
    ["Resumo", "Saldo após investimentos", r.mes, r.saldo_apos_investimentos],
    ["Resumo", "Fechado em", r.mes, dados.fechado_em],
    ["Recompra", "Compradoras identificadas", r.mes, recompra.compradoras],
    ["Recompra", "Compradoras recorrentes", r.mes, recompra.recorrentes],
    ["Recompra", "Compraram em mês anterior", r.mes, recompra.com_compra_anterior],
    ["Recompra", "Pedidos sem código de compradora", r.mes, recompra.sem_identificador],
  ];
  for (const dimensao of DIMENSOES) {
    for (const grupo of faturamentoPor(dados.grupos, dimensao)) {
      linhas.push([dimensao, grupo.nome, r.mes, grupo.bruto, grupo.pedidos, grupo.incompletos]);
    }
  }
  for (const item of dados.lancamentos) linhas.push([item.tipo, item.descricao, item.dia, item.valor]);
  for (const resumo of dados.serie) {
    linhas.push(["Evolução", "Meta", resumo.mes, resumo.meta], ["Evolução", "Faturamento bruto", resumo.mes, resumo.bruto]);
  }
  return "\uFEFF" + linhas.map((linha) => Array.from({ length: 6 }, (_, i) => campoCsv(linha[i] ?? null)).join(";")).join("\r\n") + "\r\n";
}
