/**
 * Testes do motor de e-mails (sem banco e sem Brevo). Rodar: npm run testar-emails
 */
import assert from "node:assert/strict";
import { gruposDeDownload, planejar, type Pessoa } from "../lib/emails/motor";
import { materialDoArquivo, todosOsMateriais } from "../lib/emails/recomendacoes";
import { PREVIAS } from "../lib/emails/previas";
import { montarRelatorio, resultadoDosDados } from "../lib/relatorioFluencia";
import { emailPlano7 } from "../lib/emails/fluencia";
import { PLANOS } from "../lib/plano7dias";

const AGORA = new Date("2026-12-10T13:15:00Z");
const ctx = { agora: AGORA, hoje: "2026-12-10", limite: 150 };
const atras = (dias: number, horas = 0) => new Date(AGORA.getTime() - dias * 86400000 - horas * 3600000).toISOString();
const dia = (dias: number) => atras(dias).slice(0, 10);
const PDF = "/apostilas-pdf/brincar-com-as-palavras.pdf";

function conta(over: Partial<NonNullable<Pessoa["conta"]>> = {}, p: Partial<Pessoa> = {}): Pessoa {
  return {
    dest: "d".repeat(32), email: "familia@exemplo.com", historico: [], compras: { slugs: [], cliente: false },
    conta: { user_id: "u1", quer: true, token: "t1", origem: "site", inicio: atras(0, 1), criada_em: atras(0, 1), enviados: {}, usos: [], downloads: [], criancas: [], ...over },
    ...p,
  };
}
const escolha = (p: Pessoa) => planejar([p], ctx).planos[0]?.candidato.chave;
let n = 0;
const teste = (nome: string, f: () => void) => { f(); n++; console.log("✓", nome); };

teste("conta nova recebe as boas-vindas", () => assert.equal(escolha(conta()), "cad_d0"));
teste("dia 2 sem teste: e-mail dos testes", () => assert.equal(escolha(conta({ inicio: atras(2), enviados: { boas_vindas: dia(2) } })), "cad_d2"));
teste("dia 2 com diagnóstico feito: dispensa o e-mail dos testes", () =>
  assert.equal(escolha(conta({ inicio: atras(2), enviados: { boas_vindas: dia(2) }, usos: [{ tipo: "diagnostico", dia: dia(1) }] })), undefined));
teste("registro antigo (d2 enviado) não repete o assunto", () =>
  assert.equal(escolha(conta({ inicio: atras(3), enviados: { boas_vindas: dia(3), d2: dia(1) } })), undefined));
teste("limite de 24 horas", () =>
  assert.equal(escolha(conta({ inicio: atras(6), enviados: { boas_vindas: dia(6) } }, { historico: [{ chave: "x", fluxo: "cadastro", categoria: "marketing", status: "enviado", quando: atras(0, 20) }] })), undefined));
teste("limite de 3 por semana", () => {
  const h = [1, 3, 5].map((d) => ({ chave: `x${d}`, fluxo: "cadastro", categoria: "marketing" as const, status: "enviado" as const, quando: atras(d) }));
  assert.equal(escolha(conta({ inicio: atras(6), enviados: { boas_vindas: dia(6) } }, { historico: h })), undefined);
});
teste("transacional não conta no limite", () =>
  assert.equal(escolha(conta({ inicio: atras(6), enviados: { boas_vindas: dia(6) } }, { historico: [{ chave: "t", fluxo: "x", categoria: "transacional", status: "enviado", quando: atras(0, 2) }] })), "cad_d6"));
teste("descadastro no teste de fluência bloqueia a conta com o mesmo e-mail", () => {
  const p = conta({ inicio: atras(6), enviados: { boas_vindas: dia(6) } });
  p.lead = { id: "l1", quer: false, token: "t2", perfil: "iniciante", ppm: 50, inicio: atras(6), enviados: {}, marketing: true, formulario: "antigo" };
  assert.equal(escolha(p), undefined);
});
teste("conta criada há meses não recebe 'um mês de Atlas' mesmo com boas-vindas recentes", () =>
  assert.equal(escolha(conta({ inicio: atras(30), criada_em: atras(200), ultimo_acesso: atras(1), enviados: { boas_vindas: dia(30) } })), undefined));
teste("conta antiga não recomeça a sequência de cadastro", () =>
  assert.equal(escolha(conta({ inicio: atras(100), criada_em: atras(100), ultimo_acesso: atras(1), enviados: { boas_vindas: dia(100) } })), undefined));
teste("download de ontem: e-mail de como usar, com prioridade sobre o cadastro", () =>
  assert.equal(escolha(conta({ inicio: atras(6), enviados: { boas_vindas: dia(6) }, downloads: [{ arquivo: PDF, primeiro_em: atras(1), ultimo_em: atras(1) }] }))?.endsWith(":d1"), true));
teste("dois materiais do mesmo grupo viram um funil só", () => {
  const p = conta({ downloads: [{ arquivo: PDF, primeiro_em: atras(2), ultimo_em: atras(2) }, { arquivo: "/treinos/treino-t-ou-d.pdf", primeiro_em: atras(1), ultimo_em: atras(1) }] });
  const t = todosOsMateriais().find((m) => m.titulo.includes("T ou D"));
  if (t) p.conta!.downloads[1].arquivo = t.arquivo;
  assert.equal(gruposDeDownload(p, AGORA).length, 1);
});
teste("dia 5 do download oferece o produto ligado", () => {
  const p = conta({ inicio: atras(40), criada_em: atras(40), ultimo_acesso: atras(1), enviados: { boas_vindas: dia(40) }, downloads: [{ arquivo: PDF, primeiro_em: atras(5), ultimo_em: atras(5) }] },
    { historico: [{ chave: `dl:por1:${dia(5)}:d1`, fluxo: "downloads", categoria: "marketing", status: "enviado", quando: atras(4) }, { chave: `dl:por1:${dia(5)}:d3`, fluxo: "downloads", categoria: "marketing", status: "enviado", quando: atras(2) }] });
  const pl = planejar([p], ctx).planos[0];
  assert.equal(pl?.candidato.chave.endsWith(":d5"), true);
  assert.equal(pl?.candidato.produto, materialDoArquivo(PDF)?.oferta?.item.slug);
});
teste("não oferece produto já comprado", () => {
  const oferta = materialDoArquivo(PDF)!.oferta!.item.slug;
  const p = conta({ inicio: atras(40), criada_em: atras(40), ultimo_acesso: atras(1), enviados: { boas_vindas: dia(40) }, downloads: [{ arquivo: PDF, primeiro_em: atras(5), ultimo_em: atras(5) }] },
    { compras: { slugs: [oferta], cliente: true }, historico: [{ chave: `dl:por1:${dia(5)}:d1`, fluxo: "downloads", categoria: "marketing", status: "enviado", quando: atras(4) }, { chave: `dl:por1:${dia(5)}:d3`, fluxo: "downloads", categoria: "marketing", status: "enviado", quando: atras(2) }] });
  assert.equal(escolha(p), undefined);
});
teste("fluência: registro antigo de dica1 libera a dica2 no dia 4", () => {
  const p: Pessoa = { dest: "e".repeat(32), email: "x@y.com", historico: [], compras: { slugs: [], cliente: false },
    lead: { id: "l", quer: true, token: "t", perfil: "pre", ppm: 10, inicio: atras(4), enviados: { resultado: dia(4), dica1: dia(2) }, marketing: true, formulario: "antigo" } };
  assert.equal(escolha(p), `flu:${atras(4).slice(0, 10)}:dica2`);
});
teste("fluência: oferta não sai para quem comprou o kit", () => {
  const p: Pessoa = { dest: "e".repeat(32), email: "x@y.com", historico: [], compras: { slugs: ["leitor-30-dias"], cliente: true },
    lead: { id: "l", quer: true, token: "t", perfil: "iniciante", ppm: 40, inicio: atras(7), enviados: { resultado: dia(7), dica1: dia(5), dica2: dia(3) }, marketing: true, formulario: "antigo" } };
  assert.equal(escolha(p), undefined);
});
teste("fluência: dia 30 só sai pelo formulário novo", () => {
  const p: Pessoa = { dest: "e".repeat(32), email: "x@y.com", historico: [], compras: { slugs: [], cliente: false },
    lead: { id: "l", quer: true, token: "t", perfil: "fluente", ppm: 90, inicio: atras(30), enviados: { resultado: dia(30), dica1: dia(28), dica2: dia(26), oferta: dia(24) }, marketing: true, formulario: "antigo" } };
  assert.equal(escolha(p), undefined);
  p.lead!.formulario = "v2";
  assert.equal(escolha(p), `flu:${atras(30).slice(0, 10)}:refazer`);
});
teste("fluência: sem autorização de marketing, nenhuma dica nem oferta", () => {
  const p: Pessoa = { dest: "e".repeat(32), email: "x@y.com", historico: [], compras: { slugs: [], cliente: false },
    lead: { id: "l", quer: true, token: "t", perfil: "pre", ppm: 10, inicio: atras(2), enviados: { resultado: dia(2) }, marketing: false, formulario: "v2" } };
  assert.equal(escolha(p), undefined);
});
teste("resultado completo e plano de 7 dias, com e sem marketing", () => {
  const dados = { nivel: "1", forma: "A", palavras: { lidas: 30, seg: 60, erros: { "2": "troca", "5": "troca" } }, pseudo: { lidas: 10, seg: 60, erros: {} }, texto: { lidas: 40, seg: 60, erros: { "1": "pulou" } }, prosodia: 2, comp: [true, false, true], ano: "2" };
  const r = resultadoDosDados(dados)!;
  assert.ok(r);
  const rel = montarRelatorio(r);
  assert.equal(rel.perfil.id, "iniciante");
  assert.equal(rel.atividades.length, 3);
  assert.ok(rel.materiais.some((m) => m.gratis));
  assert.ok(rel.materiais.filter((m) => !m.gratis).every((m) => m.preco), "material pago sempre com preço");
  const com = emailPlano7("iniciante", 40, { marketing: true, descadastro: "#d" }).html, sem = emailPlano7("iniciante", 40, { marketing: false, descadastro: "#d" }).html;
  assert.ok(com.includes("Leitor em 30 Dias") && !sem.includes("Conhecer o programa"), "programa só com autorização");
  assert.ok(sem.includes("Dia 7") && !/undefined|NaN/.test(com));
  assert.equal(resultadoDosDados({ ...dados, nivel: "9" }), null);
  assert.equal(resultadoDosDados({ ...dados, texto: { lidas: 9999, seg: 60, erros: {} } }), null);
});
teste("planos de 7 dias: três perfis diferentes, 7 dias cada, passo a passo", () => {
  const ps = Object.values(PLANOS);
  assert.equal(ps.length, 3);
  ps.forEach((p) => { assert.equal(p.dias.length, 7); p.dias.forEach((d) => assert.ok(d.passos.length >= 2 && d.minutos > 0)); });
  assert.equal(new Set(ps.flatMap((p) => p.dias.map((d) => d.t))).size, 21, "sem dia repetido entre perfis");
});
teste("dia 11 só mostra o produto que saiu no dia 8", () => {
  const base = { inicio: atras(11), enviados: { boas_vindas: dia(11) } };
  assert.equal(escolha(conta(base)), "cad_d8"); // o dia 8 atrasado ainda sai; o 11 depende dele
  assert.equal(escolha(conta(base, { historico: [{ chave: "cad_d8", fluxo: "cadastro", categoria: "marketing", status: "enviado", quando: atras(3), produto: "leitor-30-dias" }] })), "cad_d11");
});
teste("e-mail que falhou 3 vezes não é tentado de novo", () => {
  const h = [1, 2, 3].map(() => ({ chave: "cad_d6", fluxo: "cadastro", categoria: "marketing" as const, status: "falhou" as const, quando: atras(0, 3) }));
  assert.notEqual(escolha(conta({ inicio: atras(6), enviados: { boas_vindas: dia(6) } }, { historico: h })), "cad_d6");
});
teste("conta parada há 3 semanas recebe o 'sentimos sua falta'", () =>
  assert.equal(escolha(conta({ inicio: atras(100), criada_em: atras(100), ultimo_acesso: atras(30), enviados: { boas_vindas: dia(100) } })), "saudade:2026-12-10"));
teste("campanha vencida não sai", () => assert.equal(escolha(conta({ inicio: atras(100), criada_em: atras(100), ultimo_acesso: atras(1), enviados: { boas_vindas: dia(100) } })), undefined));
teste("limite diário global", () => {
  const ps = [1, 2, 3].map((i) => ({ ...conta(), dest: String(i).repeat(32) }));
  const r = planejar(ps, { ...ctx, limite: 2 });
  assert.equal(r.planos.length, 2);
});
teste("todos os modelos montam, com descadastro e sem 'undefined'", () => {
  for (const m of PREVIAS) {
    const e = m.montar();
    assert.ok(e, m.id);
    assert.ok(e!.html.includes("#descadastro"), m.id);
    assert.ok(!/undefined|NaN|\[object/.test(e!.html + e!.assunto), m.id);
    assert.ok(!/totalmente gratuito|todo gratuito|é todo grátis/i.test(e!.html), m.id);
  }
});
console.log(`\n${n} testes passaram.`);
