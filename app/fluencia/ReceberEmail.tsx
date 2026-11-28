"use client";
import { useState } from "react";
import Link from "next/link";

/** Caixa do fim do teste: recebe o resultado por e-mail e, nos dias seguintes, dicas para o perfil. */
export default function ReceberEmail({ perfil, ppm, emailInicial }: { perfil: string; ppm: number; emailInicial?: string }) {
  const [email, setEmail] = useState(emailInicial || "");
  const [aceito, setAceito] = useState(false);
  const [site, setSite] = useState("");
  const [estado, setEstado] = useState<"" | "enviando" | "ok" | "erro">("");

  async function pedir(e: React.FormEvent) {
    e.preventDefault();
    if (!aceito || estado === "enviando") return;
    setEstado("enviando");
    try {
      const r = await fetch("/api/fluencia/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, perfil, ppm, consentimento: true, site }) });
      const j = await r.json();
      if (!j.ok) throw new Error();
      setEstado("ok");
      try { (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "Lead", { content_name: `fluencia_${perfil}` }); } catch {}
    } catch { setEstado("erro"); }
  }

  if (estado === "ok") {
    return (
      <section className="card flu-email">
        <p className="eyebrow-i" style={{ margin: 0 }}>Pronto!</p>
        <h2 style={{ margin: 0 }}>O resultado está a caminho</h2>
        <p style={{ margin: 0 }}>Enviamos para <b>{email}</b>. Se não aparecer em alguns minutos, olhe a caixa de promoções ou de spam. Nos próximos dias chegam duas dicas para este perfil.</p>
      </section>
    );
  }
  return (
    <form className="card flu-email" onSubmit={pedir}>
      <p className="eyebrow-i" style={{ margin: 0 }}>Grátis</p>
      <h2 style={{ margin: 0 }}>Receba o resultado e duas dicas por e-mail</h2>
      <p style={{ margin: 0 }}>Mandamos o resultado agora, para você guardar e comparar no próximo teste, e duas dicas práticas para este perfil nos próximos dias. São no máximo quatro e-mails.</p>
      <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" aria-label="Seu e-mail" autoComplete="email" style={{ flex: "1 1 220px" }} />
        <input type="text" value={site} onChange={(e) => setSite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
        <button className="btn" type="submit" disabled={!aceito || estado === "enviando"}>{estado === "enviando" ? "Enviando…" : "Quero receber"}</button>
      </div>
      <label className="meta" style={{ display: "flex", gap: 8, alignItems: "flex-start", margin: 0 }}>
        <input type="checkbox" checked={aceito} onChange={(e) => setAceito(e.target.checked)} style={{ marginTop: 3 }} />
        <span>Aceito receber o resultado e até três e-mails com dicas e a indicação de um programa pago do Atlas. Posso parar de receber com um clique. <Link href="/privacidade">Privacidade</Link></span>
      </label>
      {estado === "erro" && <p className="meta" style={{ margin: 0, color: "#b3302a" }}>Não deu certo agora. Confira o e-mail e tente de novo.</p>}
    </form>
  );
}
