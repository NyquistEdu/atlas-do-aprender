import { escrever, inteiro, papel, quebrar, riscar, suave, texto, tinta, type Comando, type Papel, type Segmento } from "./nucleo";
import { circulo } from "./relogio";

export const materiaisRotina = { semana: "Quadro da semana", tarefas: "Lista de tarefas para marcar", cartoes: "Cartões da rotina para recortar", mes: "Calendário do mês", ano: "Calendário do ano em uma folha" };
export const linhasRotina = { periodos: "Manhã, tarde e noite", horas: "De hora em hora, das 6h às 21h" };
export const meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const semana = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
export const TAREFAS_PADRAO = "Arrumar a cama\nEscovar os dentes\nFazer a lição de casa\nLer um pouco\nGuardar os brinquedos\nArrumar a mochila\nTomar banho";
export type ConfigRotina = Papel & { material: keyof typeof materiaisRotina; linhas: keyof typeof linhasRotina; fimDeSemana: boolean; tarefas: string; mes: number; ano: number; datas: boolean };

export const diasNoMes = (ano: number, mes: number) => new Date(Date.UTC(ano, mes, 0)).getUTCDate();
/** 0 é domingo. Usa UTC para o fuso do navegador não trocar o dia. */
export const diaDaSemana = (ano: number, mes: number, dia: number) => new Date(Date.UTC(ano, mes - 1, dia)).getUTCDay();
export function pascoa(ano: number): [mes: number, dia: number] {
  const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100, d = Math.floor(b / 4), e = b % 4, g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const s = h + l - 7 * m + 114;
  return [Math.floor(s / 31), s % 31 + 1];
}
export type DataEspecial = { mes: number; dia: number; nome: string; feriado: boolean };
export function datasDoAno(ano: number): DataEspecial[] {
  const [pm, pd] = pascoa(ano);
  const relativa = (dias: number, nome: string, feriado: boolean): DataEspecial => { const t = new Date(Date.UTC(ano, pm - 1, pd + dias)); return { mes: t.getUTCMonth() + 1, dia: t.getUTCDate(), nome, feriado }; };
  const segundoDomingo = (mes: number) => 8 + (7 - diaDaSemana(ano, mes, 1)) % 7;
  const f = (mes: number, dia: number, nome: string, feriado = true): DataEspecial => ({ mes, dia, nome, feriado });
  return [f(1, 1, "Ano-Novo"), relativa(-47, "Carnaval", false), relativa(-2, "Sexta-feira Santa", true), relativa(0, "Páscoa", false), f(4, 21, "Tiradentes"), f(5, 1, "Dia do Trabalho"), f(5, segundoDomingo(5), "Dia das Mães", false),
    relativa(60, "Corpus Christi", false), f(8, segundoDomingo(8), "Dia dos Pais", false), f(9, 7, "Independência"), f(10, 12, "N. Sra. Aparecida"), f(10, 12, "Dia das Crianças", false), f(10, 15, "Dia dos Professores", false), f(11, 2, "Finados"), f(11, 15, "Proclamação da República"), f(11, 20, "Consciência Negra"), f(12, 25, "Natal")];
}

/** Ícones em uma grade de 24 × 24: M, L, C e Z como no SVG; O é círculo (x y raio). */
const icones: [nome: string, desenho: string][] = [
  ["Acordar", "O12 12 5 M12 2 L12 4.500 M12 19.500 L12 22 M2 12 L4.500 12 M19.500 12 L22 12 M5 5 L6.700 6.700 M17.300 17.300 L19 19 M19 5 L17.300 6.700 M6.700 17.300 L5 19"],
  ["Arrumar a cama", "M2 6 L2 20 M22 13 L22 20 M2 17 L22 17 M2 12 L22 12 M22 12 L22 17 M4 12 L4 9 L10 9 L10 12"],
  ["Escovar os dentes", "M2 17 L22 17 L22 14 L2 14 Z M3 14 L3 9 M5 14 L5 9 M7 14 L7 9 M9 14 L9 9 M2.500 9 L9.500 9 M14 7 C15 5 17 9 18 7 C19 5 21 9 22 7"],
  ["Trocar de roupa", "M8 4 L3 7 L5 11 L7 10 L7 20 L17 20 L17 10 L19 11 L21 7 L16 4 C15 7 9 7 8 4 Z"],
  ["Tomar café da manhã", "M4 9 L17 9 L17 15 C17 21 4 21 4 15 Z M17 11 C22 10 22 17 17 16 M8 6 C7 5 9 4 8 2.500 M12.500 6 C11.500 5 13.500 4 12.500 2.500"],
  ["Ir para a escola", "M6 21 L6 10 C6 4 18 4 18 10 L18 21 Z M9.500 5.500 C9.500 2 14.500 2 14.500 5.500 M9 13 L15 13 L15 17.500 L9 17.500 Z M4 13 L4 19 L6 19 M20 13 L20 19 L18 19"],
  ["Almoçar", "O12 12 5.500 O12 12 3 M3 4 L3 20 M1.500 4 L1.500 8 L4.500 8 L4.500 4 M21 20 L21 4 C18.500 6 18.500 11 21 12"],
  ["Fazer a lição de casa", "M4 3 L16 3 L16 21 L4 21 Z M7 8 L13 8 M7 12 L13 12 M7 16 L10 16 M20 6 L22 8 L14.500 18 L12.500 18.500 L13 16.500 Z"],
  ["Brincar", "O12 12 9 M12 3 C6 8 6 16 12 21 M12 3 C18 8 18 16 12 21 M3 12 L21 12"],
  ["Lanchar", "M12 8 C5 4 2 11 5 16 C7 20.500 10 21.500 12 20 C14 21.500 17 20.500 19 16 C22 11 19 4 12 8 Z M12 8 C12 5 13 4 14 3 M14 5 C16 2 18 3 19 3 C18 6 16 6 14 5"],
  ["Ler um livro", "M12 6 C9 3.500 5 3.500 2 5 L2 19 C5 17.500 9 17.500 12 20 C15 17.500 19 17.500 22 19 L22 5 C19 3.500 15 3.500 12 6 Z M12 6 L12 20"],
  ["Praticar esporte", "M7 3 L17 3 L17 9 C17 15 7 15 7 9 Z M7 5 C2 4 3 11 7.500 11 M17 5 C22 4 21 11 16.500 11 M12 13.500 L12 18 M7.500 21 L16.500 21 L16.500 18 L7.500 18 Z"],
  ["Tomar banho", "M5 21 L5 6 C5 2 12 2 12 6 M8 9 C8 5 16 5 16 9 Z M9 12 L8.500 14 M12 12 L12 14 M15 12 L15.500 14 M8.500 17 L8 19 M12 17 L12 19 M15.500 17 L16 19"],
  ["Jantar", "M2 12 L22 12 C22 17 18 20 15 20 L9 20 C6 20 2 17 2 12 Z M8 9 C7 7.500 9 6 8 4 M12 9 C11 7.500 13 6 12 4 M16 9 C15 7.500 17 6 16 4"],
  ["Guardar os brinquedos", "M3 11 L21 11 L19 21 L5 21 Z M6 11 L6 6 L11 6 L11 11 O15.500 7.500 3 M9 15 L15 15"],
  ["Ajudar em casa", "M2 12 L12 3 L22 12 M5 10 L5 21 L19 21 L19 10 M12 18 C7 14.500 9 11.500 12 13.800 C15 11.500 17 14.500 12 18 Z"],
  ["Ver um desenho", "M2 5 L22 5 L22 18 L2 18 Z M8 21.500 L16 21.500 M12 18 L12 21.500 M10 8.500 L10 14.500 L15 11.500 Z"],
  ["Dormir", "M14 3 C4 4 4 19 14 21 C17 21 19 20 20.500 18 C12 18 10 8 14 3 Z M17 6 L21 6 L17 10 L21 10"],
];
/** Palavra que aparece na tarefa → desenho. A primeira que servir vale. */
const pistas: [RegExp, string][] = [[/mochila|escola|material/i, "Ir para a escola"], [/cama/i, "Arrumar a cama"], [/dente/i, "Escovar os dentes"], [/roupa|uniforme|vestir/i, "Trocar de roupa"], [/caf[eé]/i, "Tomar café da manhã"], [/almo[cç]/i, "Almoçar"], [/li[cç][aã]o|dever|tarefa|estudar/i, "Fazer a lição de casa"],
  [/brinquedo/i, "Guardar os brinquedos"], [/brincar/i, "Brincar"], [/lanch|fruta/i, "Lanchar"], [/\bler\b|leitura|livro/i, "Ler um livro"], [/esporte|treino|nata[cç][aã]o|futebol/i, "Praticar esporte"], [/banho/i, "Tomar banho"], [/jant/i, "Jantar"], [/dormir|deitar/i, "Dormir"], [/acordar/i, "Acordar"], [/ajudar|lou[cç]a|varrer|mesa/i, "Ajudar em casa"]];
export const desenhoDaTarefa = (t: string) => pistas.find(([re]) => re.test(t))?.[1];
function icone(cs: Comando[], desenho: string, x: number, y: number, lado: number, cor: string) {
  const k = lado / 24, segmentos: Segmento[] = [];
  for (const [, op, resto] of desenho.matchAll(/([MLCZO])([^MLCZO]*)/g)) {
    const n = resto.trim() ? resto.trim().split(/\s+/).map(Number) : [];
    if (op === "O") segmentos.push(...circulo(x + n[0] * k, y + n[1] * k, n[2] * k));
    else if (op === "Z") segmentos.push({ op: "h", p: [] });
    else {
      const p = n.map((v, i) => v * k + (i % 2 ? y : x));
      segmentos.push(op === "C" ? { op: "c", p: p as [number, number, number, number, number, number] } : { op: op === "M" ? "m" : "l", p: p as [number, number] });
    }
  }
  cs.push({ tipo: "curva", segmentos, cor, espessura: .75 });
}

export function gerarRotina(c: ConfigRotina) {
  if (!materiaisRotina[c.material] || !linhasRotina[c.linhas]) throw new Error("Escolha o que imprimir.");
  const deitada = c.material === "semana" || c.material === "tarefas" || c.material === "mes";
  const ano = inteiro(c.ano, 2026, 2035, "Ano"), mes = inteiro(c.mes, 0, 12, "Mês");
  const nome = texto(c.nome ?? "", 32);
  const de = nome ? " de " + nome : "";
  const titulo = { semana: nome ? "A Semana de " + nome : "Minha Semana", tarefas: nome ? "Tarefas de " + nome : "Minhas Tarefas", cartoes: "Cartões da Rotina" + de, mes: "Calendário" + de, ano: "Calendário " + ano }[c.material];
  // O nome vai no título: a linha "Nome:" do cabeçalho ficaria repetida.
  const f = papel({ ...c, nome: "", campoNome: false, data: false, paisagem: deitada }, "/geradores/rotina-e-calendario", titulo, "ROTINA");
  const largura = f.w - 2 * f.m, eco = Boolean(c.economico);

  if (c.material === "semana") {
    const pg = f.pagina("Quadro da semana", "Combine a rotina com a criança. Escreva, desenhe ou cole os cartões em cada espaço.");
    const dias = c.fimDeSemana ? [1, 2, 3, 4, 5, 6, 0] : [1, 2, 3, 4, 5];
    const linhas = c.linhas === "periodos" ? ["Manhã", "Tarde", "Noite"] : Array.from({ length: 16 }, (_, i) => i + 6 + "h");
    const c0 = c.linhas === "periodos" ? 22 : 13, w = (largura - c0) / dias.length, y0 = pg.y - 3, topo = 9, h = (f.limite - y0 + 2 - topo) / linhas.length;
    dias.forEach((d, i) => {
      pg.comandos.push({ tipo: "caixa", x: f.m + c0 + i * w, y: y0, w, h: topo, cor: "#8d99a8", fundo: f.fundo });
      escrever(pg.comandos, f.m + c0 + (i + .5) * w, y0 + 6.2, semana[d], 4.2, { peso: "bold", alinhar: "center", cor: f.destaque });
    });
    linhas.forEach((l, j) => {
      const y = y0 + topo + j * h;
      pg.comandos.push({ tipo: "caixa", x: f.m, y, w: c0, h, cor: "#8d99a8", fundo: f.fundo });
      escrever(pg.comandos, f.m + c0 / 2, y + h / 2 + 1.4, l, 4, { peso: "bold", alinhar: "center", cor: f.destaque });
      dias.forEach((_, i) => pg.comandos.push({ tipo: "caixa", x: f.m + c0 + i * w, y, w, h, cor: "#8d99a8", fundo: "#ffffff" }));
    });
  }

  if (c.material === "tarefas") {
    const itens = c.tarefas.split("\n").map((t) => texto(t, 60)).filter(Boolean);
    if (!itens.length) throw new Error("Escreva pelo menos uma tarefa, uma por linha.");
    if (itens.length > 12) throw new Error("Use até 12 tarefas por folha. Com poucas, a criança acompanha melhor.");
    const pg = f.pagina("Lista de tarefas", "Marque ou pinte o círculo quando terminar cada tarefa. Semana de ____ / ____ a ____ / ____.");
    const dias = c.fimDeSemana ? [1, 2, 3, 4, 5, 6, 0] : [1, 2, 3, 4, 5];
    const c0 = 92, w = (largura - c0) / dias.length, y0 = pg.y - 3, topo = 9, h = Math.min(18, (f.limite - y0 + 2 - topo) / itens.length);
    pg.comandos.push({ tipo: "caixa", x: f.m, y: y0, w: c0, h: topo, cor: "#8d99a8", fundo: f.fundo });
    escrever(pg.comandos, f.m + 4, y0 + 6.2, "O que fazer", 4.2, { peso: "bold", cor: f.destaque });
    dias.forEach((d, i) => {
      pg.comandos.push({ tipo: "caixa", x: f.m + c0 + i * w, y: y0, w, h: topo, cor: "#8d99a8", fundo: f.fundo });
      escrever(pg.comandos, f.m + c0 + (i + .5) * w, y0 + 6.2, semana[d].slice(0, 3), 4.2, { peso: "bold", alinhar: "center", cor: f.destaque });
    });
    itens.forEach((t, j) => {
      const y = y0 + topo + j * h, desenho = icones.find(([n]) => n === desenhoDaTarefa(t))?.[1];
      pg.comandos.push({ tipo: "caixa", x: f.m, y, w: largura, h, cor: "#a8b2bd", fundo: "#ffffff" });
      const lado = Math.min(11, h - 2.5);
      if (desenho) icone(pg.comandos, desenho, f.m + 3, y + (h - lado) / 2, lado, f.destaque);
      const linhas = quebrar(t, 33);
      linhas.slice(0, 2).forEach((l, k) => escrever(pg.comandos, f.m + 18, y + h / 2 + 1.5 + (k - (Math.min(2, linhas.length) - 1) / 2) * 5, l, linhas.length > 1 ? 3.9 : 4.5));
      dias.forEach((_, i) => pg.comandos.push({ tipo: "circulo", x: f.m + c0 + (i + .5) * w, y: y + h / 2, r: Math.min(4.6, h / 2 - 1.6), cor: tinta, fundo: "#ffffff" }));
    });
  }

  if (c.material === "cartoes") {
    const col = 3, lin = 4, w = largura / col;
    const todos: [string, string][] = [...icones, ...Array<[string, string]>(6).fill(["", ""])];
    for (let i = 0; i < todos.length; i += col * lin) {
      const pg = f.pagina("Cartões", "Recorte e cole na ordem do dia, na parede ou na geladeira. Nos vazios, desenhe o que faltar.");
      const h = (f.limite - pg.y + 3) / lin;
      todos.slice(i, i + col * lin).forEach(([n, d], j) => {
        const x = f.m + j % col * w, y = pg.y - 3 + Math.floor(j / col) * h;
        pg.comandos.push({ tipo: "caixa", x, y, w, h, cor: "#a8b2bd", fundo: "#ffffff" });
        pg.comandos.push({ tipo: "caixa", x, y: y + h - 14, w, h: 14, cor: "#a8b2bd", fundo: f.fundo });
        if (d) icone(pg.comandos, d, x + w / 2 - 15.5, y + (h - 14) / 2 - 15.5, 31, f.destaque);
        if (n) escrever(pg.comandos, x + w / 2, y + h - 5.4, n, n.length > 19 ? 4.1 : 4.6, { peso: "bold", alinhar: "center" });
        else riscar(pg.comandos, [x + 8, y + h - 4.5], [x + w - 8, y + h - 4.5]);
      });
    }
  }

  const datas = c.datas ? datasDoAno(ano) : [];
  if (c.material === "mes") for (const m of mes ? [mes] : meses.map((_, i) => i + 1)) {
    const pg = f.pagina(meses[m - 1], "Anote aniversários, provas e passeios. Risque um dia por vez e conte quantos faltam.");
    const y0 = pg.y + 6, w = largura / 7, total = diasNoMes(ano, m), inicio = diaDaSemana(ano, m, 1), linhas = Math.ceil((total + inicio) / 7), topo = 8, h = (f.limite - y0 + 2 - topo) / linhas;
    escrever(pg.comandos, f.m, y0 - 3, meses[m - 1] + " de " + ano, 7, { peso: "bold", cor: f.destaque });
    semana.forEach((d, i) => {
      pg.comandos.push({ tipo: "caixa", x: f.m + i * w, y: y0, w, h: topo, cor: "#8d99a8", fundo: f.fundo });
      escrever(pg.comandos, f.m + (i + .5) * w, y0 + 5.6, d, 3.9, { peso: "bold", alinhar: "center", cor: f.destaque });
    });
    for (let i = 0; i < linhas * 7; i++) {
      const dia = i - inicio + 1, x = f.m + i % 7 * w, y = y0 + topo + Math.floor(i / 7) * h, vale = dia >= 1 && dia <= total;
      const especiais = datas.filter((d) => d.mes === m && d.dia === dia), feriado = especiais.some((d) => d.feriado);
      pg.comandos.push({ tipo: "caixa", x, y, w, h, cor: "#a8b2bd", fundo: !vale ? "#f1f4f7" : feriado ? (eco ? "#eeeeee" : "#fdeee6") : "#ffffff" });
      if (!vale) continue;
      escrever(pg.comandos, x + 2.5, y + 7, String(dia), 5.6, { peso: "bold", cor: feriado || i % 7 === 0 ? (eco ? tinta : "#b5472c") : tinta });
      especiais.flatMap((d) => quebrar(d.nome, 19)).slice(0, 3).forEach((l, k, todas) => escrever(pg.comandos, x + 2.5, y + h - 2.5 - (todas.length - 1 - k) * 3.4, l, 2.9, { cor: suave }));
    }
  }

  if (c.material === "ano") {
    const pg = f.pagina("Ano inteiro", c.datas ? "Os feriados nacionais estão em destaque. Confira também os feriados da sua cidade e do seu estado." : "Circule os aniversários da família e as férias da escola.");
    const w = (largura - 12) / 3, h = (f.limite - pg.y + 4 - (c.datas ? 28 : 0)) / 4, cel = w / 7;
    for (let m = 1; m <= 12; m++) {
      const x = f.m + (m - 1) % 3 * (w + 6), y = pg.y - 3 + Math.floor((m - 1) / 3) * h, passo = (h - 15) / 6;
      pg.comandos.push({ tipo: "caixa", x, y, w, h: 6.5, fundo: f.fundo });
      escrever(pg.comandos, x + w / 2, y + 4.7, meses[m - 1], 3.9, { peso: "bold", alinhar: "center", cor: f.destaque });
      [..."DSTQQSS"].forEach((d, i) => escrever(pg.comandos, x + (i + .5) * cel, y + 10.4, d, 2.8, { alinhar: "center", cor: suave, peso: "bold" }));
      for (let dia = 1; dia <= diasNoMes(ano, m); dia++) {
        const i = diaDaSemana(ano, m, 1) + dia - 1, cx = x + (i % 7 + .5) * cel, cy = y + 14.8 + Math.floor(i / 7) * passo, feriado = datas.some((d) => d.feriado && d.mes === m && d.dia === dia);
        if (feriado) pg.comandos.push({ tipo: "circulo", x: cx, y: cy - 1.15, r: 2.5, fundo: eco ? "#dddddd" : "#f8cdb9" });
        escrever(pg.comandos, cx, cy, String(dia), 3.2, { alinhar: "center", ...(feriado || i % 7 === 0 ? { peso: "bold" as const } : {}) });
      }
    }
    if (c.datas) datas.filter((d) => d.feriado).forEach((d, i) => escrever(pg.comandos, f.m + i % 3 * (w + 6), f.limite - 17 + Math.floor(i / 3) * 5.4, String(d.dia).padStart(2, "0") + "/" + String(d.mes).padStart(2, "0") + "  " + d.nome, 3.2));
  }
  return f.doc;
}
