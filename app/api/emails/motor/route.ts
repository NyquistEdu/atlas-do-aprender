import { NextResponse } from "next/server";
import { ADMIN_EMAIL } from "@/lib/admin";
import { prepararMensal } from "@/lib/emails/dadosMensal";
import { comDescadastro, diaFortaleza, planejar, type Pessoa, type Registro } from "@/lib/emails/motor";
import { produtoDoNome } from "@/lib/emails/recomendacoes";
import { admin, codigoEmail, enviarDetalhe, linkDescadastro, proximaFase, LIMITE_DIARIO, MOTOR_MODO, MOTOR_TESTE } from "@/lib/emails/servidor";
import type { PerfilId } from "@/lib/emails/fluencia";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
export const maxDuration = 60;

type Db = NonNullable<ReturnType<typeof admin>>;
const STATUS_COMPRA = /(paid|approved|aprovad|refund|reembols|charge)/i;

/**
 * Motor central dos e-mails (Vercel Cron). Decide no máximo um e-mail por pessoa e envia pelo Brevo.
 * - Chamado pelo cron (Authorization: Bearer CRON_SECRET): segue MOTOR_MODO (simulacao, teste ou ligado).
 * - Chamado pela administradora logada (Authorization: Bearer <sessão>): sempre só simula.
 */
export async function GET(req: Request) {
  const db = admin();
  if (!db) return NextResponse.json({ erro: "Falta SUPABASE_SERVICE_ROLE_KEY na Vercel." }, { status: 503 });
  const auth = req.headers.get("authorization") || "";
  const segredo = process.env.CRON_SECRET;
  let modo: "simulacao" | "teste" | "ligado";
  if (segredo && auth === `Bearer ${segredo}`) modo = MOTOR_MODO;
  else {
    const { data } = auth.startsWith("Bearer ") ? await db.auth.getUser(auth.slice(7)) : { data: null };
    if (data?.user?.email?.toLowerCase() !== ADMIN_EMAIL) return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });
    modo = "simulacao";
  }
  if (modo !== "simulacao" && !process.env.BREVO_API_KEY) return NextResponse.json({ erro: "Falta BREVO_API_KEY na Vercel." }, { status: 503 });

  // Só uma execução por vez (evita envio duplicado em rotinas simultâneas).
  if (modo !== "simulacao") {
    const { data: livre, error } = await db.rpc("emails_reservar_rotina", { p_segundos: 240 });
    if (error) return NextResponse.json({ erro: "Rode supabase/emails-motor.sql.", detalhe: error.message }, { status: 503 });
    if (!livre) return NextResponse.json({ ocupada: true });
  }
  try {
    return NextResponse.json(await rodar(db, modo));
  } catch (e) {
    return NextResponse.json({ erro: "Falha na rotina.", detalhe: String(e).slice(0, 300) }, { status: 500 });
  } finally {
    if (modo !== "simulacao") await db.rpc("emails_liberar_rotina");
  }
}

async function rodar(db: Db, modo: "simulacao" | "teste" | "ligado") {
  const inicioExec = Date.now();
  const agora = new Date();
  const hoje = diaFortaleza(agora);

  // Contas
  const usuarios: { id: string; email: string; created_at: string; last_sign_in_at?: string }[] = [];
  for (let pagina = 1; pagina < 50; pagina++) {
    const { data } = await db.auth.admin.listUsers({ page: pagina, perPage: 1000 });
    data?.users.forEach((u) => u.email && usuarios.push({ id: u.id, email: u.email, created_at: u.created_at, last_sign_in_at: u.last_sign_in_at }));
    if (!data || data.users.length < 1000) break;
  }
  const ids = usuarios.map((u) => u.id);
  const desde40 = new Date(agora.getTime() - 40 * 86400000).toISOString();
  const [prefs, leads, hist, usos, progresso, criancas, diario, pdfs, vendas] = await Promise.all([
    db.from("preferencias_email").select("user_id,quer,token,enviados,inicio,origem"),
    db.from("leads_fluencia").select("id,email,perfil,ppm,quer,token,enviados,inicio,marketing,formulario"),
    db.from("emails_envios").select("dest,chave,fluxo,categoria,status,produto,criado_em,enviado_em"),
    db.from("uso_familia").select("user_id,tipo,dia").in("user_id", ids),
    db.from("progresso").select("user_id,crianca,chave,feito_em").in("user_id", ids),
    db.from("criancas").select("user_id,nome,criado_em").in("user_id", ids).order("criado_em"),
    db.from("diario").select("user_id,criado_em").in("user_id", ids).order("criado_em", { ascending: false }),
    db.from("cliente_pdfs").select("conta,arquivo,primeiro_em,ultimo_em").gte("ultimo_em", desde40),
    db.from("vendas").select("comprador,produto,status"),
  ]);
  if (prefs.error || leads.error) throw new Error(prefs.error?.message || leads.error?.message);
  if (hist.error && modo !== "simulacao") throw new Error("Rode supabase/emails-motor.sql: " + hist.error.message);

  // Compras por pessoa (inclui reembolsos: não oferecer de novo o que a pessoa já teve)
  const compras = new Map<string, { slugs: string[]; cliente: boolean }>();
  for (const v of vendas.data || []) {
    if (!v.comprador || !STATUS_COMPRA.test(v.status || "")) continue;
    const c = compras.get(v.comprador) || { slugs: [], cliente: false };
    const slug = produtoDoNome(v.produto);
    if (slug && !c.slugs.includes(slug)) c.slugs.push(slug);
    if (/(paid|approved|aprovad)/i.test(v.status || "")) c.cliente = true;
    compras.set(v.comprador, c);
  }
  const historico = new Map<string, Registro[]>();
  for (const h of hist.data || []) {
    const l = historico.get(h.dest) || [];
    l.push({ chave: h.chave, fluxo: h.fluxo, categoria: h.categoria, status: h.status, quando: h.enviado_em || h.criado_em, produto: h.produto });
    historico.set(h.dest, l);
  }
  const por = <T extends { user_id: string }>(xs: T[] | null) => {
    const m = new Map<string, T[]>();
    (xs || []).forEach((x) => m.set(x.user_id, [...(m.get(x.user_id) || []), x]));
    return m;
  };
  const prefPor = new Map((prefs.data || []).map((p) => [p.user_id, p]));
  const usosPor = por(usos.data), progPor = por(progresso.data), criPor = por(criancas.data), diaPor = por(diario.data);
  const pdfPor = new Map<string, { arquivo: string; primeiro_em: string | null; ultimo_em: string | null }[]>();
  (pdfs.data || []).forEach((x) => pdfPor.set(x.conta, [...(pdfPor.get(x.conta) || []), x]));

  const pessoas = new Map<string, Pessoa>();
  const pessoa = (email: string) => {
    const dest = codigoEmail(email);
    let p = pessoas.get(dest);
    if (!p) { p = { dest, email: email.trim().toLowerCase(), historico: historico.get(dest) || [], compras: compras.get(dest) || { slugs: [], cliente: false } }; pessoas.set(dest, p); }
    return p;
  };
  for (const u of usuarios) {
    const pref = prefPor.get(u.id);
    const prog = progPor.get(u.id) || [];
    const recente = [...prog].sort((a, b) => b.feito_em.localeCompare(a.feito_em))[0]?.crianca;
    const crianca = recente || criPor.get(u.id)?.[0]?.nome;
    const us = usosPor.get(u.id) || [];
    const ultimas = [diaPor.get(u.id)?.[0]?.criado_em, prog.reduce((m, x) => (x.feito_em > m ? x.feito_em : m), ""), us.reduce((m, x) => (x.dia > m ? x.dia : m), "")].filter(Boolean).sort();
    pessoa(u.email).conta = {
      user_id: u.id, quer: pref ? pref.quer : null, token: pref?.token, origem: pref?.origem,
      inicio: pref?.inicio || u.created_at, criada_em: u.created_at, ultimo_acesso: u.last_sign_in_at,
      enviados: (pref?.enviados || {}) as Record<string, string>,
      usos: us.map((x) => ({ tipo: x.tipo, dia: x.dia })), downloads: pdfPor.get(u.id) || [],
      criancas: (criPor.get(u.id) || []).map((c) => c.nome),
      criancaDaFase: crianca, fase: crianca ? proximaFase(prog.filter((x) => x.crianca === crianca)) : undefined,
      ultimaAtividade: ultimas.pop() as string | undefined,
    };
  }
  for (const l of leads.data || []) {
    pessoa(l.email).lead = { id: l.id, quer: l.quer, token: l.token, perfil: l.perfil as PerfilId, ppm: l.ppm, inicio: l.inicio, enviados: (l.enviados || {}) as Record<string, string>,
      marketing: l.marketing !== false, formulario: l.formulario === "v2" ? "v2" : "antigo" };
  }

  // Limite diário global: desconta o que já saiu hoje pelo motor.
  const jaHoje = (hist.data || []).filter((h) => h.status === "enviado" && h.enviado_em && diaFortaleza(new Date(h.enviado_em)) === hoje).length;
  const mensal = Number(hoje.slice(8, 10)) <= 5 ? await prepararMensal(db, agora.getTime(), hoje.slice(0, 7)) : undefined;
  const { planos, bloqueios } = planejar([...pessoas.values()], { agora, hoje, limite: Math.max(0, LIMITE_DIARIO - jaHoje), mensal });

  const porFluxo: Record<string, number> = {}, porChave: Record<string, number> = {};
  for (const p of planos) {
    porFluxo[p.candidato.fluxo] = (porFluxo[p.candidato.fluxo] || 0) + 1;
    const k = p.candidato.chave.replace(/^dl:[^:]+:[^:]+:/, "dl:").replace(/^flu:[^:]+:/, "flu:").replace(/^saudade:.*/, "saudade").replace(/^mensal_.*/, "mensal");
    porChave[k] = (porChave[k] || 0) + 1;
  }
  const resumo = { modo, hoje, pessoas: pessoas.size, planejados: planos.length, porFluxo, porChave, bloqueios,
    amostra: planos.slice(0, 40).map((p) => ({ fluxo: p.candidato.fluxo, chave: p.candidato.chave, assunto: p.email.assunto, produto: p.candidato.produto || null })) };
  if (modo === "simulacao") return resumo;

  let enviados = 0, falhas = 0, pulados = 0;
  for (const p of planos) {
    if (Date.now() - inicioExec > 45000) { pulados += 1; continue; } // o resto fica para a próxima execução
    if (modo === "teste" && !MOTOR_TESTE.includes(p.pessoa.email)) { pulados++; continue; }
    let token = p.token;
    const conta = p.pessoa.conta;
    if (!token && p.via === "conta" && conta) {
      // conta que nunca respondeu: cria a preferência (com o código de descadastro) antes do primeiro e-mail
      const { data } = await db.from("preferencias_email").upsert({ user_id: conta.user_id, quer: true, origem: "sem_resposta", inicio: conta.inicio }, { onConflict: "user_id", ignoreDuplicates: true }).select("token,quer").maybeSingle();
      const { data: atual } = data ? { data } : await db.from("preferencias_email").select("token,quer").eq("user_id", conta.user_id).maybeSingle();
      if (!atual?.quer) { pulados++; continue; }
      token = atual.token;
    }
    if (!token) { pulados++; continue; }
    const reserva = await db.from("emails_envios").insert({
      dest: p.pessoa.dest, user_id: conta?.user_id || null, lead_id: p.pessoa.lead?.id || null,
      fluxo: p.candidato.fluxo, chave: p.candidato.chave, categoria: "marketing", produto: p.candidato.produto || null, status: "reservado",
    }).select("id").single();
    if (reserva.error || !reserva.data) { pulados++; continue; } // outra execução já reservou este e-mail
    const r = await enviarDetalhe(p.pessoa.email, comDescadastro(p.email, linkDescadastro(token)), p.candidato.fluxo, token);
    await db.from("emails_envios").update(r.ok
      ? { status: "enviado", enviado_em: new Date().toISOString(), brevo_id: r.id || null }
      : { status: "falhou", erro: r.erro || "erro" }).eq("id", reserva.data.id);
    if (r.ok) enviados++; else falhas++;
  }
  return { ...resumo, amostra: undefined, enviados, falhas, pulados };
}
