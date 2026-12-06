import { NextResponse } from "next/server";
import { admin, enviar, ENVIO_LIGADO, LIMITE_DIARIO, SO_PARA, MOTOR_MODO } from "@/lib/emails/servidor";
import { emailDica, emailOferta, type PerfilId } from "@/lib/emails/fluencia";
import { SITE, type Email } from "@/lib/emails/modelos";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const DIA = 86400000;
const hoje = () => new Date().toISOString().slice(0, 10);

/**
 * Rotina diária (Vercel Cron) da sequência do teste de fluência:
 * dica 1 no dia 2, dica 2 no dia 4 e o programa do perfil no dia 6. No máximo um e-mail por dia para cada pessoa.
 */
export async function GET(req: Request) {
  const segredo = process.env.CRON_SECRET;
  if (segredo && req.headers.get("authorization") !== `Bearer ${segredo}`) return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });
  // Com o motor central ligado, esta rotina antiga não envia mais nada (o motor assume este fluxo).
  if (MOTOR_MODO === "ligado") return NextResponse.json({ substituida_pelo_motor: true });
  const db = admin();
  if (!db) return NextResponse.json({ erro: "Falta SUPABASE_SERVICE_ROLE_KEY na Vercel." }, { status: 503 });
  const { data: leads, error } = await db.from("leads_fluencia").select("email,perfil,token,enviados,inicio").eq("quer", true);
  if (error) return NextResponse.json({ erro: "Tabela indisponível. Rode supabase/leads-fluencia.sql.", detalhe: error.message }, { status: 503 });

  const agora = Date.now(), dia = hoje();
  const plano: Record<string, number> = {};
  let enviados = 0, falhas = 0;
  for (const l of leads || []) {
    if (enviados >= LIMITE_DIARIO) break;
    const env = (l.enviados || {}) as Record<string, string>;
    if (env.ultimo === dia) continue;
    const dias = Math.floor((agora - new Date(l.inicio).getTime()) / DIA);
    const desc = `${SITE}/api/descadastrar?t=${l.token}`;
    const perfil = l.perfil as PerfilId;
    let tipo = "", email: Email | null = null;
    if (!env.dica1 && dias >= 2 && dias <= 14) { tipo = "dica1"; email = emailDica(perfil, 1, desc); }
    else if (env.dica1 && !env.dica2 && dias >= 4 && dias <= 18) { tipo = "dica2"; email = emailDica(perfil, 2, desc); }
    else if (env.dica2 && !env.oferta && dias >= 6 && dias <= 25) { tipo = "oferta"; email = emailOferta(perfil, desc); }
    if (!email) continue;
    plano[tipo] = (plano[tipo] || 0) + 1;
    if (!ENVIO_LIGADO || (SO_PARA.length && !SO_PARA.includes(l.email))) continue;
    const ok = await enviar(l.email, email, `flu_${tipo}`, l.token);
    if (!ok) { falhas++; continue; }
    enviados++;
    await db.from("leads_fluencia").update({ enviados: { ...env, [tipo]: dia, ultimo: dia } }).eq("email", l.email);
  }
  return NextResponse.json({ ligado: ENVIO_LIGADO, pessoas: leads?.length || 0, plano, enviados, falhas });
}
