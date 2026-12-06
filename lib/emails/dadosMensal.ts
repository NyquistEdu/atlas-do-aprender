/** Conteúdo do e-mail do mês: desafio, conquistas mais aplaudidas, novidades e a última pergunta respondida. */
import type { SupabaseClient } from "@supabase/supabase-js";
import { desafioAtual } from "@/lib/desafios";
import { NOVIDADES } from "@/lib/novidades";
import type { DadosMensal } from "./modelos";

export async function prepararMensal(db: SupabaseClient, agora: number, mesId: string): Promise<DadosMensal> {
  const d = desafioAtual();
  const desde = new Date(agora - 45 * 86400000).toISOString();
  const { data: cs } = await db.from("conquistas").select("id,texto,autor").eq("status", "aprovada").gte("criado_em", desde).limit(200);
  const { data: ps } = cs?.length ? await db.from("palmas").select("conquista_id").in("conquista_id", cs.map((c) => c.id)) : { data: [] };
  const n = new Map<string, number>();
  (ps || []).forEach((p: { conquista_id: string }) => n.set(p.conquista_id, (n.get(p.conquista_id) || 0) + 1));
  const top = (cs || []).sort((a, b) => (n.get(b.id) || 0) - (n.get(a.id) || 0)).slice(0, 3).map((c) => ({ texto: c.texto, autor: c.autor }));
  const { data: r } = await db.from("perguntas").select("id,titulo").eq("publica", true).eq("status", "respondida").neq("titulo", "").order("respondida_em", { ascending: false }).limit(1);
  return { mes: d.mes, desafio: { titulo: d.titulo, resumo: d.resumo, emoji: d.emoji }, conquistas: top, novidades: NOVIDADES[mesId] || [], resposta: r?.[0] ? { id: r[0].id, titulo: r[0].titulo } : undefined };
}
