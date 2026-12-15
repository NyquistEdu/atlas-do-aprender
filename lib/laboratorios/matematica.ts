export const DIA = 24 * 60;
const VOLTA = 60;

export function horario(minutos: number) {
  return ((minutos % DIA) + DIA) % DIA;
}

export function digital(minutos: number) {
  const tempo = horario(minutos);
  return [Math.floor(tempo / 60), tempo % 60].map((n) => String(n).padStart(2, "0")).join(":");
}

export function ponteiros(minutos: number) {
  return { horas: (horario(minutos) % 720) / 2, minutos: (horario(minutos) % 60) * 6 };
}

export function intervalo(inicio: number, fim: number) {
  return horario(fim - inicio);
}

export function deslocarPonteiro(tempo: number, angulo: number, unidade: "hora" | "minuto") {
  const ciclo = unidade === "minuto" ? VOLTA : 720;
  const atual = horario(tempo) % ciclo;
  const alvo = Math.round(angulo * ciclo / 360);
  const delta = ((alvo - atual + ciclo * 1.5) % ciclo) - ciclo / 2;
  return horario(tempo + delta);
}

export function periodoDoDia(minutos: number) {
  const h = Math.floor(horario(minutos) / 60);
  if (h < 6) return "Madrugada";
  if (h < 12) return "Manhã";
  if (h < 18) return "Tarde";
  return "Noite";
}

export function multiplicacao(grupos: number, itens: number) {
  const total = grupos * itens;
  return {
    total, parcelas: Array<number>(grupos).fill(itens).join(" + ") || "0",
    porGrupo: grupos ? total / grupos : null,
    numeroDeGrupos: itens ? total / itens : null,
  };
}

export function paresDeFatores(total: number, limite = 12) {
  return Array.from({ length: limite }, (_, i) => i + 1)
    .filter((fator) => total % fator === 0 && total / fator >= 1 && total / fator <= limite)
    .map((fator) => [fator, total / fator]);
}

export const PRATELEIRA = [
  { nome: "Banana", figura: "🍌", preco: 150 },
  { nome: "Maçã", figura: "🍎", preco: 225 },
  { nome: "Cenoura", figura: "🥕", preco: 175 },
  { nome: "Pão", figura: "🥖", preco: 350 },
  { nome: "Leite", figura: "🥛", preco: 475 },
  { nome: "Arroz", figura: "🍚", preco: 650 },
] as const;

export const DENOMINACOES = [5, 10, 25, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000];
export const dinheiro = (centavos: number) => moeda.format(centavos / 100);
const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function somarPecas(valores: readonly number[], quantidades: readonly number[]) {
  return valores.reduce((soma, valor, i) => soma + valor * (quantidades[i] ?? 0), 0);
}

export function valorDoCarrinho(quantidades: readonly number[]) {
  return somarPecas(PRATELEIRA.map(({ preco }) => preco), quantidades);
}

export function pagamento(total: number, entregue: number) {
  return { falta: Math.max(0, total - entregue), troco: Math.max(0, entregue - total) };
}

export function lerCentavos(valor: string): number | null {
  const limpo = valor.trim();
  if (!/^\d{1,6}(?:[,.]\d{1,2})?$/.test(limpo)) return null;
  const [reais, centavos = ""] = limpo.split(/[,.]/);
  return Number(reais) * 100 + Number(centavos.padEnd(2, "0"));
}

export const TAMANHO_RODADA = 5;
export const DIFICULDADES = ["Começando", "Praticando", "Desafio"] as const;
export type Dificuldade = 0 | 1 | 2;

export function questaoDaRodada(rodada: number, indice: number, nivel: Dificuldade) {
  return rodada * TAMANHO_RODADA + indice + nivel * 2;
}

export function lerDesafio(valor: string | null, modos: readonly string[]) {
  const partes = /^([a-z-]+)\.([012])\.(\d{1,3})\.([0-4])$/.exec(valor ?? "");
  if (!partes || !modos.includes(partes[1])) return null;
  return { modo: partes[1], nivel: Number(partes[2]) as Dificuldade, rodada: Number(partes[3]), indice: Number(partes[4]) };
}
