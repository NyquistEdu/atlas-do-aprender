/**
 * Webhook da Kiwify: cada pedido (aprovado, reembolsado, recusado...) chega aqui e vira uma linha em public.vendas.
 * Segurança: a Kiwify manda ?signature= com o HMAC-SHA1 do corpo, feito com o token do webhook (KIWIFY_TOKEN na Vercel).
 * Só guardamos pedido, produto, status, valores, método e origem da campanha. Da pessoa compradora, só um código
 * irreversível do e-mail (HMAC-SHA256), que serve para contar compradoras e compras repetidas sem saber quem é.
 */
import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { admin } from "@/lib/emails/servidor";

export const dynamic = "force-dynamic";

const num = (v: unknown) => { const n = Number(v); return Number.isFinite(n) ? n : null; };
const reais = (centavos: unknown) => { const n = num(centavos); return n === null ? null : Math.round(n) / 100; };
const txt = (v: unknown, max = 120) => (typeof v === "string" ? v.slice(0, max) : v == null ? null : String(v).slice(0, max));

export async function POST(req: Request) {
  const token = process.env.KIWIFY_TOKEN;
  if (!token) return NextResponse.json({ erro: "Falta KIWIFY_TOKEN na Vercel." }, { status: 503 });
  const corpo = await req.text();
  const assinatura = new URL(req.url).searchParams.get("signature") || "";
  const esperado = createHmac("sha1", token).update(corpo).digest("hex");
  const ok = assinatura.length === esperado.length && timingSafeEqual(Buffer.from(assinatura), Buffer.from(esperado));
  if (!ok) return NextResponse.json({ erro: "assinatura inválida" }, { status: 401 });

  let d: Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  try { d = JSON.parse(corpo); } catch { return NextResponse.json({ erro: "json inválido" }, { status: 400 }); }
  const pedido = txt(d.order_id || d.order_ref, 80);
  if (!pedido) return NextResponse.json({ ok: true, ignorado: "sem pedido" });

  const tr = d.TrackingParameters || {};
  const origem = [tr.utm_source, tr.utm_content || tr.utm_campaign].filter(Boolean).map((x: string) => String(x).toLowerCase().slice(0, 40)).join(" / ") || (tr.src ? `src ${String(tr.src).slice(0, 30)}` : null);
  const quando = String(d.approved_date || d.created_at || new Date().toISOString());
  const dia = new Date(quando.replace(" ", "T") + (/[zZ]|[+-]\d\d:?\d\d$/.test(quando) ? "" : "-03:00"));
  const linha = {
    pedido,
    dia: (isNaN(dia.getTime()) ? new Date() : dia).toLocaleDateString("en-CA", { timeZone: "America/Fortaleza" }),
    produto_id: txt(d.Product?.product_id, 80),
    produto: txt(d.Product?.product_name),
    status: txt(d.order_status || d.webhook_event_type, 40),
    valor: reais(d.Commissions?.charge_amount ?? d.Commissions?.product_base_price),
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
