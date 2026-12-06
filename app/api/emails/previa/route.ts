import { NextResponse } from "next/server";
import { ADMIN_EMAIL } from "@/lib/admin";
import { PREVIAS } from "@/lib/emails/previas";
import { admin, enviarDetalhe } from "@/lib/emails/servidor";

export const dynamic = "force-dynamic";

/** Só a administradora logada. */
async function autorizado(req: Request) {
  const db = admin();
  const auth = req.headers.get("authorization") || "";
  if (!db || !auth.startsWith("Bearer ")) return false;
  const { data } = await db.auth.getUser(auth.slice(7));
  return data?.user?.email?.toLowerCase() === ADMIN_EMAIL;
}

/** Lista de modelos, ou o HTML de um modelo (?id=cad_d8). */
export async function GET(req: Request) {
  if (!(await autorizado(req))) return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json(PREVIAS.map(({ id, grupo, nome }) => ({ id, grupo, nome })));
  const e = PREVIAS.find((x) => x.id === id)?.montar();
  if (!e) return NextResponse.json({ erro: "Modelo não encontrado." }, { status: 404 });
  return NextResponse.json({ assunto: e.assunto, previa: e.previa, html: e.html });
}

/** Envia um modelo de exemplo só para a administradora (teste; não entra no histórico). */
export async function POST(req: Request) {
  if (!(await autorizado(req))) return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });
  const { id } = (await req.json().catch(() => ({}))) as { id?: string };
  const e = PREVIAS.find((x) => x.id === id)?.montar();
  if (!e) return NextResponse.json({ erro: "Modelo não encontrado." }, { status: 404 });
  const r = await enviarDetalhe(ADMIN_EMAIL, { ...e, assunto: `[TESTE] ${e.assunto}` }, "teste", "00000000-0000-0000-0000-000000000000");
  return NextResponse.json(r.ok ? { ok: true } : { ok: false, erro: r.erro });
}
