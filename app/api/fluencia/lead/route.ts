import { NextResponse } from "next/server";
import { admin, codigoEmail, enviarDetalhe, ENVIO_LIGADO } from "@/lib/emails/servidor";
import { emailPlano7 } from "@/lib/emails/fluencia";
import { SITE } from "@/lib/emails/modelos";
import { resultadoDosDados } from "@/lib/relatorioFluencia";
import { perfil as perfilDe, porMinuto } from "@/lib/fluencia";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;
const hoje = () => new Date().toISOString().slice(0, 10);
const MAX_POR_DIA = 3; // planos por endereço por dia (vários filhos, novas tentativas), sem virar abuso

/**
 * Pedido do plano gratuito de 7 dias no fim do teste de fluência (o resultado completo já aparece na tela).
 * O plano é o que a família pediu: sai mesmo sem autorização de marketing.
 * "marketing" (caixa opcional, desmarcada) só decide se o e-mail entra na sequência de dicas e oferta.
 */
export async function POST(req: Request) {
  const db = admin();
  if (!db) return NextResponse.json({ ok: false, motivo: "indisponivel" }, { status: 503 });
  let b: { email?: string; dados?: unknown; marketing?: boolean; site?: string };
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false, motivo: "pedido" }, { status: 400 }); }
  if (b.site) return NextResponse.json({ ok: true, enviado: true }); // armadilha para robôs: campo invisível preenchido
  const email = String(b.email || "").trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) return NextResponse.json({ ok: false, motivo: "email" }, { status: 400 });
  const r = resultadoDosDados(b.dados);
  if (!r) return NextResponse.json({ ok: false, motivo: "dados" }, { status: 400 });
  const perfil = perfilDe(r).id;
  const ppm = Math.max(0, Math.min(400, perfil === "pre" ? porMinuto(r.palavras) : porMinuto(r.texto)));
  const marketing = b.marketing === true;

  const agora = new Date().toISOString();
  const { data: atual } = await db.from("leads_fluencia").select("id,perfil,token,enviados,marketing,quer").eq("email", email).maybeSingle();
  let token: string, enviados: Record<string, string>;
  if (!atual) {
    const { data, error } = await db.from("leads_fluencia").insert({
      email, perfil, ppm, quer: true, inicio: agora, consentimento_em: agora, formulario: "v2",
      marketing, marketing_em: marketing ? agora : null,
    }).select("token,enviados").single();
    if (error || !data) return NextResponse.json({ ok: false, motivo: "banco" }, { status: 503 });
    token = data.token; enviados = {};
  } else {
    // A sequência de marketing só recomeça quando a pessoa autoriza de novo. Não marcar a caixa não é revogar:
    // quem quiser parar usa o link de descadastro.
    const env = (atual.enviados || {}) as Record<string, string>;
    const recomeca = marketing && (atual.perfil !== perfil || !!env.oferta || !atual.marketing);
    enviados = recomeca ? Object.fromEntries(Object.entries(env).filter(([k]) => k === "resultado" || k === "ultimo" || k === "relatorios")) : env;
    await db.from("leads_fluencia").update({
      perfil, ppm, atualizado_em: agora, formulario: "v2",
      ...(marketing ? { marketing: true, marketing_em: agora, quer: true, consentimento_em: agora } : {}),
      ...(recomeca ? { inicio: agora, enviados } : {}),
    }).eq("id", atual.id);
    token = atual.token;
  }

  // Limite por endereço e por dia (o plano é transacional, mas não pode virar um jeito de mandar e-mails a terceiros).
  const [dia, n] = (enviados.relatorios || "").split("|");
  const usados = dia === hoje() ? Number(n) || 0 : 0;
  if (usados >= MAX_POR_DIA) return NextResponse.json({ ok: false, motivo: "limite" }, { status: 429 });
  if (!ENVIO_LIGADO) return NextResponse.json({ ok: false, motivo: "envio" }, { status: 503 });

  const res = await enviarDetalhe(email, emailPlano7(perfil, ppm, { marketing, descadastro: `${SITE}/api/descadastrar?t=${token}` }), "fluencia", token);
  const dest = codigoEmail(email);
  await db.from("emails_envios").insert({
    dest, lead_id: atual?.id || null, fluxo: "fluencia", chave: `flu:plano:${Date.now()}`, categoria: "transacional",
    status: res.ok ? "enviado" : "falhou", enviado_em: res.ok ? agora : null, erro: res.ok ? null : (res.erro || "erro").slice(0, 300), brevo_id: res.id || null,
  });
  if (!res.ok) return NextResponse.json({ ok: false, motivo: "envio" }, { status: 502 });
  await db.from("leads_fluencia").update({ enviados: { ...enviados, resultado: hoje(), ultimo: enviados.ultimo || hoje(), relatorios: `${hoje()}|${usados + 1}` } }).eq("email", email);
  await db.rpc("contar", { p_evento: "flu_enviado", p_detalhe: perfil, p_origem: "" });
  return NextResponse.json({ ok: true, enviado: true });
}
