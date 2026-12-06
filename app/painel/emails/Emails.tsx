"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAtlas } from "@/components/Providers";
import { ADMIN_EMAIL } from "@/lib/admin";
import { supabase } from "@/lib/supabase";

type Modelo = { id: string; grupo: string; nome: string };
type Simulacao = {
  modo: string; hoje: string; pessoas: number; planejados: number;
  porFluxo: Record<string, number>; porChave: Record<string, number>; bloqueios: Record<string, number>;
  amostra?: { fluxo: string; chave: string; assunto: string; produto: string | null }[];
};

const FLUXO: Record<string, string> = { cadastro: "Sequência de cadastro", downloads: "Depois do download", fluencia: "Teste de fluência", mensal: "Novidades do mês", saudade: "Sentimos sua falta", campanha: "Campanha" };
const MODO: Record<string, string> = { simulacao: "Simulação (nada é enviado)", teste: "Teste (só para o seu e-mail)", ligado: "Ligado (envia para as famílias)" };

async function chamar(caminho: string, init?: RequestInit) {
  const { data } = await supabase!.auth.getSession();
  const r = await fetch(caminho, { ...init, headers: { ...(init?.headers || {}), authorization: `Bearer ${data.session?.access_token || ""}`, "content-type": "application/json" } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.erro || `Erro ${r.status}`);
  return j;
}

export default function Emails() {
  const { user, carregando } = useAtlas();
  const admin = user?.email?.toLowerCase() === ADMIN_EMAIL;
  const [modelos, setModelos] = useState<Modelo[]>([]);
  const [atual, setAtual] = useState<string>("");
  const [html, setHtml] = useState<{ assunto: string; html: string } | null>(null);
  const [sim, setSim] = useState<Simulacao | null>(null);
  const [msg, setMsg] = useState("");
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    if (!admin || !supabase) return;
    chamar("/api/emails/previa").then((l: Modelo[]) => { setModelos(l); setAtual(l[0]?.id || ""); }).catch((e) => setMsg(e.message));
  }, [admin]);
  useEffect(() => {
    if (!admin || !atual) return;
    setHtml(null);
    chamar(`/api/emails/previa?id=${atual}`).then(setHtml).catch((e) => setMsg(e.message));
  }, [admin, atual]);

  const simular = async () => {
    setOcupado(true); setMsg("");
    try { setSim(await chamar("/api/emails/motor")); } catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  };
  const testar = async () => {
    setOcupado(true); setMsg("");
    try { await chamar("/api/emails/previa", { method: "POST", body: JSON.stringify({ id: atual }) }); setMsg("Enviado para o seu e-mail, com [TESTE] no assunto."); }
    catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  };

  const grupos = [...new Set(modelos.map((m) => m.grupo))];
  return (
    <main className="wrap" style={{ display: "grid", gap: 18 }}>
      <header>
        <p className="meta"><Link href="/painel">← Painel</Link></p>
        <h1>E-mails automáticos</h1>
        <p className="meta">Veja o que o motor de e-mails enviaria hoje e como fica cada e-mail. A simulação não envia nada.</p>
      </header>
      {carregando ? <p role="status">Verificando acesso…</p> : !admin ? (
        <p className="card">Área restrita à administradora. <Link href="/entrar">Entrar no Atlas</Link></p>
      ) : (
        <>
          {msg && <p className="card" role="status">{msg}</p>}
          <section className="card" style={{ display: "grid", gap: 10 }}>
            <h2 style={{ margin: 0 }}>O que sairia hoje</h2>
            <div className="row"><button className="btn small" type="button" onClick={simular} disabled={ocupado}>{ocupado ? "Calculando…" : "Simular agora"}</button></div>
            {sim && (
              <div style={{ display: "grid", gap: 8 }}>
                <p style={{ margin: 0 }}>Modo do motor: <b>{MODO[sim.modo] || sim.modo}</b> · {sim.pessoas} pessoas na base · <b>{sim.planejados}</b> e-mails hoje</p>
                <ul style={{ margin: 0 }}>{Object.entries(sim.porFluxo).map(([k, n]) => <li key={k}>{FLUXO[k] || k}: {n}</li>)}</ul>
                {!!Object.keys(sim.porChave).length && <p className="meta" style={{ margin: 0 }}>{Object.entries(sim.porChave).map(([k, n]) => `${k}: ${n}`).join(" · ")}</p>}
                {!!Object.keys(sim.bloqueios).length && <p className="meta" style={{ margin: 0 }}>Não recebem hoje: {Object.entries(sim.bloqueios).map(([k, n]) => `${k} (${n})`).join(" · ")}</p>}
                {!!sim.amostra?.length && (
                  <details><summary>Ver os assuntos</summary>
                    <ul>{sim.amostra.map((a, i) => <li key={i}>{FLUXO[a.fluxo] || a.fluxo}: {a.assunto}</li>)}</ul>
                  </details>
                )}
              </div>
            )}
          </section>
          <section className="card" style={{ display: "grid", gap: 10 }}>
            <h2 style={{ margin: 0 }}>Prévia dos e-mails</h2>
            <label>Modelo{" "}
              <select value={atual} onChange={(e) => setAtual(e.target.value)}>
                {grupos.map((g) => <optgroup key={g} label={g}>{modelos.filter((m) => m.grupo === g).map((m) => <option key={m.id} value={m.id}>{m.nome}</option>)}</optgroup>)}
              </select>
            </label>
            {html && <p style={{ margin: 0 }}>Assunto: <b>{html.assunto}</b></p>}
            <div className="row"><button className="btn small ghost" type="button" onClick={testar} disabled={ocupado || !atual}>Enviar este exemplo para mim</button></div>
            {html ? <iframe title="Prévia do e-mail" srcDoc={html.html} style={{ width: "100%", height: 900, border: "1px solid var(--line)", borderRadius: 12, background: "#fff" }} /> : <p role="status">Carregando a prévia…</p>}
          </section>
        </>
      )}
    </main>
  );
}
