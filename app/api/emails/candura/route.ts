import { NextResponse } from "next/server";
import { materialCandura19 } from "@/lib/candura19";
import { base, botao, p } from "@/lib/emails/modelos";
import { admin, enviar, ENVIO_LIGADO, linkDescadastro } from "@/lib/emails/servidor";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
export const maxDuration = 60;

export async function GET(req: Request) {
  const segredo = process.env.CRON_SECRET;
  if (!segredo || req.headers.get("authorization") !== `Bearer ${segredo}`) {
    return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });
  }

  const material = materialCandura19();
  if (!material || !ENVIO_LIGADO) return NextResponse.json({ enviados: 0 });
  const db = admin();
  if (!db || !process.env.BREVO_API_KEY) return NextResponse.json({ erro: "Envio de e-mail indisponível." }, { status: 503 });

  const { data, error } = await db.rpc("reservar_avisos_candura19");
  if (error) return NextResponse.json({ erro: "Lista de avisos indisponível." }, { status: 503 });

  let enviados = 0, falhas = 0;
  for (const aviso of (data ?? []) as { user_id: string; token: string; reservado_em: string }[]) {
    try {
      const { data: pendente } = await db.from("avisos_candura19").select("token")
        .eq("user_id", aviso.user_id).eq("reservado_em", aviso.reservado_em).maybeSingle();
      if (!pendente) continue;
      const { data: conta } = await db.auth.admin.getUserById(aviso.user_id);
      const email = conta.user?.email;
      if (!email) { falhas++; continue; }
      const assunto = "O material da Candura 19 chegou";
      const previa = "Veja o material do Atlas para a competição de É para o meu bem.";
      const html = base({ tipo: "candura", previa, kicker: "Olimpíada de Literatura", titulo: assunto,
        corpo: p("Você pediu um aviso quando o material de É para o meu bem saísse. Ele já está disponível no Atlas.")
          + botao("Ver o material da Candura 19", `/apostilas/${material.slug}`, "candura"),
        descadastro: linkDescadastro(aviso.token) });
      if (!await enviar(email, { assunto, previa, html }, "candura", aviso.token)) { falhas++; continue; }
      const { error: marcar } = await db.from("avisos_candura19").update({ enviado_em: new Date().toISOString() })
        .eq("user_id", aviso.user_id).eq("reservado_em", aviso.reservado_em);
      if (marcar) falhas++;
      else enviados++;
    } catch {
      falhas++;
    }
  }
  return NextResponse.json({ enviados, falhas });
}
