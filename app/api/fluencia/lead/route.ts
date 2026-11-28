import { NextResponse } from "next/server";
import { admin, enviar, ENVIO_LIGADO } from "@/lib/emails/servidor";
import { emailResultado, PERFIS, type PerfilId } from "@/lib/emails/fluencia";
import { SITE } from "@/lib/emails/modelos";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;
const hoje = () => new Date().toISOString().slice(0, 10);

/**
 * Recebe o pedido "quero o resultado por e-mail" do fim do teste de fluência.
 * Guarda o e-mail com o consentimento e envia o resultado na hora. A rotina diária manda as dicas e a oferta.
 */
export async function POST(req: Request) {
  const db = admin();
  if (!db) return NextResponse.json({ ok: false, motivo: "indisponivel" }, { status: 503 });
  let b: { email?: string; perfil?: string; ppm?: number; consentimento?: boolean; site?: string };
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false, motivo: "pedido" }, { status: 400 }); }
  if (b.site) return NextResponse.json({ ok: true }); // armadilha para robôs: campo invisível preenchido
  const email = String(b.email || "").trim().toLowerCase();
  const perfil = String(b.perfil || "") as PerfilId;
  const ppm = Math.max(0, Math.min(400, Math.round(Number(b.ppm) || 0)));
  if (!EMAIL.test(email) || email.length > 254) return NextResponse.json({ ok: false, motivo: "email" }, { status: 400 });
  if (!PERFIS.includes(perfil)) return NextResponse.json({ ok: false, motivo: "perfil" }, { status: 400 });
  if (b.consentimento !== true) return NextResponse.json({ ok: false, motivo: "consentimento" }, { status: 400 });

  const agora = new Date().toISOString();
  const { data: atual } = await db.from("leads_fluencia").select("id,perfil,token,enviados").eq("email", email).maybeSingle();
  let token: string, enviados: Record<string, string>;
  if (!atual) {
    const { data, error } = await db.from("leads_fluencia").insert({ email, perfil, ppm, quer: true, inicio: agora, consentimento_em: agora }).select("token,enviados").single();
    if (error || !data) return NextResponse.json({ ok: false, motivo: "banco", detalhe: error?.message }, { status: 503 });
    token = data.token; enviados = {};
  } else {
    // novo teste: recomeça a sequência se o perfil mudou ou se a anterior já terminou
    const env = (atual.enviados || {}) as Record<string, string>;
    const recomeca = atual.perfil !== perfil || !!env.oferta;
    enviados = recomeca ? (env.resultado === hoje() ? { resultado: env.resultado, ultimo: env.ultimo } : {}) : env;
    await db.from("leads_fluencia").update({ perfil, ppm, quer: true, consentimento_em: agora, atualizado_em: agora, ...(recomeca ? { inicio: agora, enviados } : {}) }).eq("id", atual.id);
    token = atual.token;
  }
  // um e-mail de resultado por dia, no máximo (evita abuso com o mesmo endereço)
  if (enviados.resultado === hoje() || !ENVIO_LIGADO) return NextResponse.json({ ok: true, enviado: false });
  const ok = await enviar(email, emailResultado(perfil, ppm, `${SITE}/api/descadastrar?t=${token}`), "flu_resultado", token);
  if (ok) await db.from("leads_fluencia").update({ enviados: { ...enviados, resultado: hoje(), ultimo: hoje() } }).eq("email", email);
  return NextResponse.json({ ok: true, enviado: ok });
}
