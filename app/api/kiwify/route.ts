/**
 * Webhook da Kiwify: cada pedido (aprovado, reembolsado, recusado...) chega aqui e vira uma linha em public.vendas.
 * Segurança: a Kiwify manda ?signature= com o HMAC-SHA1 do corpo, feito com o token do webhook (KIWIFY_TOKEN na Vercel).
 * Só guardamos pedido, produto, status, valores, método e origem da campanha. Da pessoa compradora, só um código
 * irreversível do e-mail (HMAC-SHA256), que serve para contar compradoras e compras repetidas sem saber quem é.
 */
import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { lerUtms, rotuloAtribuicao } from "@/lib/atribuicao";
import { admin } from "@/lib/emails/servidor";

export const dynamic = "force-dynamic";

const reais = (centavos: unknown) => {
  if (typeof centavos !== "number" && (typeof centavos !== "string" || !/^-?\d+$/.test(centavos.trim()))) return null;
  const valor = Number(centavos);
  return Number.isSafeInteger(valor) ? valor / 100 : null;
};
const txt = (v: unknown, max = 120) => (typeof v === "string" ? v.slice(0, max) : v == null ? null : String(v).slice(0, max));

export async function POST(req: Request) {
  const token = process.env.KIWIFY_TOKEN;
  if (!token) return NextResponse.json({ erro: "Falta KIWIFY_TOKEN na Vercel." }, { status: 503 });
  const corpo = await req.text();
  const assinatura = new URL(req.url).searchParams.get("signature") || "";
  const esperado = createHmac("sha1", token).update(corpo).digest("hex");
  const ok = /^[a-f0-9]{40}$/.test(assinatura) && timingSafeEqual(Buffer.from(assinatura), Buffer.from(esperado));
  if (!ok) return NextResponse.json({ erro: "assinatura inválida" }, { status: 401 });

  let d: Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  try { d = JSON.parse(corpo); } catch { return NextResponse.json({ erro: "json inválido" }, { status: 400 }); }
  if (!d || typeof d !== "object" || Array.isArray(d)) return NextResponse.json({ erro: "pedido inválido" }, { status: 400 });
  const pedido = txt(d.order_id || d.order_ref, 80);
  if (!pedido) return NextResponse.json({ ok: true, ignorado: "sem pedido" });

  const tr = d.TrackingParameters || {};
  const rotulo = rotuloAtribuicao(lerUtms((campo) => tr[campo]));
  const src = lerUtms((campo) => campo === "utm_source" ? tr.src : null).utm_source;
  const origem = rotulo || (src ? `src ${src}` : null);
  const quando = String(d.approved_date || d.created_at || new Date().toISOString());
  const dia = new Date(quando.replace(" ", "T") + (/[zZ]|[+-]\d\d:?\d\d$/.test(quando) ? "" : "-03:00"));
  const linha = {
    pedido,
    dia: (isNaN(dia.getTime()) ? new Date() : dia).toLocaleDateString("en-CA", { timeZone: "America/Fortaleza" }),
    produto_id: txt(d.Product?.product_id, 80),
    produto: txt(d.Product?.product_name),
    status: txt(d.order_status || d.webhook_event_type, 40),
    valor: reais(d.Commissions?.charge_amount),
    liquido: reais(d.Commissions?.my_commission),
    metodo: txt(d.payment_method, 30),
    origem,
    comprador: typeof d.Customer?.email === "string" && d.Customer.email.includes("@")
      ? createHmac("sha256", token).update(d.Customer.email.trim().toLowerCase()).digest("hex").slice(0, 32) : null,
    atualizado: new Date().toISOString(),
  };
  const db = admin();
  if (!db) return NextResponse.json({ erro: "Falta SUPABASE_SERVICE_ROLE_KEY na Vercel." }, { status: 503 });
  const { error } = await db.from("vendas").upsert(linha, { onConflict: "pedido" });
  if (error) return NextResponse.json({ erro: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
