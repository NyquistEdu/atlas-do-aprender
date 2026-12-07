"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { contar } from "@/lib/contagem";

/**
 * Caixa "receba o relatório por e-mail", reaproveitável em qualquer teste do Atlas.
 * O relatório é entregue com ou sem autorização de marketing (caixa opcional, desmarcada).
 * Quem chama passa o envio (pedir) e os eventos do funil (prefixo, ex.: "flu").
 */
export default function CapturaRelatorio(props: {
  titulo: string;
  texto: string;
  beneficios: string[];
  botao: string;
  emailInicial?: string;
  detalhe: string; // vai junto dos eventos anônimos (ex.: o perfil); nunca dados pessoais
  eventos: { form: string; pedido: string; marketing: string };
  pedir: (email: string, marketing: boolean) => Promise<{ ok: boolean; motivo?: string }>;
  enviado: (email: string, marketing: boolean) => void;
}) {
  const [email, setEmail] = useState(props.emailInicial || "");
  const [marketing, setMarketing] = useState(false);
  const [site, setSite] = useState("");
  const [estado, setEstado] = useState<"" | "enviando" | "erro" | "limite">("");
  const ref = useRef<HTMLFormElement>(null);
  const visto = useRef(false);

  useEffect(() => {
    if (props.emailInicial && !email) setEmail(props.emailInicial);
  }, [props.emailInicial]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const ob = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting) && !visto.current) { visto.current = true; contar(props.eventos.form, props.detalhe); ob.disconnect(); }
    }, { threshold: 0.4 });
    ob.observe(el);
    return () => ob.disconnect();
  }, [props.eventos.form, props.detalhe]);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (estado === "enviando") return;
    setEstado("enviando");
    if (!site) { contar(props.eventos.pedido, props.detalhe); if (marketing) contar(props.eventos.marketing, props.detalhe); }
    try {
      const r = await props.pedir(email.trim(), marketing);
      if (!r.ok) { setEstado(r.motivo === "limite" ? "limite" : "erro"); return; }
      setEstado("");
      props.enviado(email.trim(), marketing);
    } catch { setEstado("erro"); }
  }

  return (
    <form ref={ref} className="card flu-email captura" onSubmit={enviar}>
      <p className="eyebrow-i" style={{ margin: 0 }}>Grátis</p>
      <h2 style={{ margin: 0 }}>{props.titulo}</h2>
      <p style={{ margin: 0 }}>{props.texto}</p>
      <ul className="captura-lista">{props.beneficios.map((b) => <li key={b}>{b}</li>)}</ul>
      <label className="captura-campo">
        <span>E-mail do responsável</span>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" autoComplete="email" inputMode="email" />
      </label>
      <input type="text" value={site} onChange={(e) => setSite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
      <label className="meta captura-aceite">
        <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
        <span>Quero receber também dicas educativas, novidades e recomendações de materiais do Atlas do Aprender.</span>
      </label>
      <button className="btn captura-botao" type="submit" disabled={estado === "enviando"}>{estado === "enviando" ? "Enviando…" : props.botao}</button>
      {estado === "erro" && <p className="captura-erro" role="alert">Não conseguimos enviar agora. Confira o e-mail e toque no botão de novo: o resultado continua aqui.</p>}
      {estado === "limite" && <p className="captura-erro" role="alert">Este e-mail já recebeu vários relatórios hoje. Tente amanhã ou use outro endereço.</p>}
      <p className="meta" style={{ margin: 0 }}>Sem senha, sem cadastro e sem telefone. O relatório chega mesmo sem marcar a caixa acima. <Link href="/privacidade">Privacidade</Link></p>
    </form>
  );
}
