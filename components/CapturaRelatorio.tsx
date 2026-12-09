"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { contar } from "@/lib/contagem";

/** Eventos anônimos do funil da captura (nomes permitidos em contar, supabase/acessos.sql). */
export type EventosCaptura = {
  form: string; // a caixa ficou de fato na tela (60% visível por 1,5 s)
  preench: string; // tocou no campo de e-mail ou na caixa de autorização
  tentativa: string; // apertou o botão
  erro: string; // o envio falhou (detalhe = motivo: email, limite, envio, banco, rede…)
  captura: string; // deu certo
  marketing: string; // deu certo e autorizou marketing
};

/**
 * Caixa "receba por e-mail", reaproveitável em qualquer teste do Atlas.
 * O que foi pedido é entregue com ou sem autorização de marketing (caixa opcional, desmarcada).
 */
export default function CapturaRelatorio(props: {
  titulo: string;
  texto: string;
  beneficios: string[];
  botao: string;
  emailInicial?: string;
  /** Se informado, não há caixa de escolha: pedir já inclui os e-mails de marketing, e este aviso aparece junto do botão. */
  aceiteEmbutido?: string;
  detalhe: string; // vai junto dos eventos anônimos (ex.: o perfil); nunca dados pessoais
  eventos: EventosCaptura;
  pedir: (email: string, marketing: boolean) => Promise<{ ok: boolean; motivo?: string }>;
  enviado: (email: string, marketing: boolean) => void;
}) {
  const [email, setEmail] = useState(props.emailInicial || "");
  const [marketingMarcado, setMarketing] = useState(false);
  const marketing = !!props.aceiteEmbutido || marketingMarcado;
  const [site, setSite] = useState("");
  const [estado, setEstado] = useState<"" | "enviando" | "erro" | "limite">("");
  const ref = useRef<HTMLFormElement>(null);
  const visto = useRef(false);
  const comecou = useRef(false);
  const { eventos: ev, detalhe } = props;

  useEffect(() => {
    if (props.emailInicial && !email) setEmail(props.emailInicial);
  }, [props.emailInicial]); // eslint-disable-line react-hooks/exhaustive-deps

  // Visualização efetiva: pelo menos 60% da caixa na tela por 1,5 segundo.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    let t: ReturnType<typeof setTimeout> | undefined;
    const ob = new IntersectionObserver((es) => {
      const dentro = es.some((e) => e.intersectionRatio >= 0.6);
      if (dentro && !t && !visto.current) t = setTimeout(() => { visto.current = true; contar(ev.form, detalhe); ob.disconnect(); }, 1500);
      if (!dentro && t) { clearTimeout(t); t = undefined; }
    }, { threshold: [0, 0.6, 1] });
    ob.observe(el);
    return () => { ob.disconnect(); if (t) clearTimeout(t); };
  }, [ev.form, detalhe]);

  const comecar = () => { if (!comecou.current) { comecou.current = true; contar(ev.preench, detalhe); } };

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (estado === "enviando") return;
    comecar();
    setEstado("enviando");
    const robo = !!site;
    if (!robo) contar(ev.tentativa, detalhe);
    let r: { ok: boolean; motivo?: string };
    try { r = await props.pedir(email.trim(), marketing); } catch { r = { ok: false, motivo: "rede" }; }
    if (robo) return;
    if (!r.ok) {
      contar(ev.erro, r.motivo || "desconhecido");
      setEstado(r.motivo === "limite" ? "limite" : "erro");
      return;
    }
    contar(ev.captura, detalhe);
    if (marketing) contar(ev.marketing, detalhe);
    setEstado("");
    props.enviado(email.trim(), marketing);
  }

  return (
    <form ref={ref} className="card flu-email captura" onSubmit={enviar}>
      <p className="eyebrow-i" style={{ margin: 0 }}>Grátis</p>
      <h2 style={{ margin: 0 }}>{props.titulo}</h2>
      <p style={{ margin: 0 }}>{props.texto}</p>
      <ul className="captura-lista">{props.beneficios.map((b) => <li key={b}>{b}</li>)}</ul>
      <label className="captura-campo">
        <span>E-mail do responsável</span>
        <input type="email" required value={email} onInvalid={() => { comecar(); contar(ev.tentativa, detalhe); contar(ev.erro, "email_invalido"); }} onFocus={comecar} onChange={(e) => { comecar(); setEmail(e.target.value); }} placeholder="seu@email.com" autoComplete="email" inputMode="email" />
      </label>
      <input type="text" value={site} onChange={(e) => setSite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
      {!props.aceiteEmbutido && (
        <label className="meta captura-aceite">
          <input type="checkbox" checked={marketingMarcado} onChange={(e) => { comecar(); setMarketing(e.target.checked); }} />
          <span>Quero receber também dicas educativas, novidades e recomendações de materiais do Atlas do Aprender.</span>
        </label>
      )}
      <button className="btn captura-botao" type="submit" disabled={estado === "enviando"}>{estado === "enviando" ? "Enviando…" : props.botao}</button>
      {estado === "erro" && <p className="captura-erro" role="alert">Não conseguimos enviar agora. Confira o e-mail e toque no botão de novo: o resultado continua aqui.</p>}
      {estado === "limite" && <p className="captura-erro" role="alert">Este e-mail já recebeu vários envios hoje. Tente amanhã ou use outro endereço.</p>}
      <p className="meta" style={{ margin: 0 }}>{props.aceiteEmbutido || "Sem senha, sem cadastro e sem telefone. O plano chega mesmo sem marcar a caixa acima."} <Link href="/privacidade">Privacidade</Link></p>
    </form>
  );
}
