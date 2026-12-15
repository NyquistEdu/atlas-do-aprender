"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { contar } from "@/lib/contagem";
import BaixarComLogin from "@/components/BaixarComLogin";
import { url } from "@/lib/seo";
import { DIFICULDADES, lerDesafio, TAMANHO_RODADA, type Dificuldade } from "@/lib/laboratorios/matematica";
import type { LaboratorioNovo } from "@/lib/laboratorios/catalogo";
import s from "./laboratorios.module.css";

type Evento = "visualizacao" | "categoria" | "inicio" | "modalidade" | "desafio_inicio" | "desafio_fim" | "professor" | "compartilhar" | "produto";
export const medirLab = (evento: Evento, detalhe: string) => contar(`lab_${evento}`, detalhe);

export function VisitaLab({ slug }: { slug: string }) {
  const registrado = useRef(false);
  useEffect(() => {
    if (registrado.current) return;
    registrado.current = true;
    medirLab("visualizacao", slug);
  }, [slug]);
  return null;
}

export function Compartilhar({ slug, href, desafio, professor = false }: { slug: string; href: string; desafio?: string; professor?: boolean }) {
  const [mensagem, setMensagem] = useState("");
  const [qr, setQr] = useState<{ link: string; src: string }>();
  const link = url(href) + (desafio ? `?desafio=${desafio}#simulador` : "");

  async function copiar() {
    try {
      await navigator.clipboard.writeText(link);
      setMensagem("Link copiado.");
      medirLab("compartilhar", slug + (desafio ? "/desafio" : "/copiar"));
    } catch {
      setMensagem("Copie o endereço no campo abaixo.");
    }
  }

  async function mostrarQr() {
    if (qr?.link === link) { setQr(undefined); return; }
    try {
      const { toDataURL } = await import("qrcode");
      setQr({ link, src: await toDataURL(link, { width: 220, margin: 3, errorCorrectionLevel: "M" }) });
      medirLab("compartilhar", slug + "/qr");
    } catch {
      setMensagem("O QR Code não abriu. Copie o link da atividade.");
    }
  }

  return <div className={s.share}>
    <div className={s.actions}>
      <button type="button" className={s.secondary} onClick={copiar}>{desafio ? "Copiar link do desafio" : "Copiar link"}</button>
      <a className={s.secondary} target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(link)}`}
        onClick={() => medirLab("compartilhar", slug + "/whatsapp")}>WhatsApp ↗</a>
      {professor && <button type="button" className={s.secondary} aria-expanded={qr?.link === link} onClick={mostrarQr}>QR Code</button>}
    </div>
    {mensagem && <p role="status">{mensagem}</p>}
    {mensagem.startsWith("Copie") && <input type="url" aria-label="Endereço para compartilhar" readOnly value={link} onFocus={(e) => e.currentTarget.select()} />}
    {professor && qr?.link === link && <div className={s.qr}>
      <img src={qr.src} width={164} height={164} alt="QR Code com o link da atividade" />
      <a href={link}>{desafio ? "Abrir este desafio" : "Abrir o laboratório"}</a>
    </div>}
  </div>;
}

export function PdfLab({ href, titulo, children }: { href: string; titulo: string; children: ReactNode }) {
  return <BaixarComLogin href={href} titulo={titulo} className={s.secondary}>{children}</BaixarComLogin>;
}

export function CompartilharIntegrado({ slug, href, plano }: { slug: string; href: string; plano: string }) {
  return <details className={s.integrated} onToggle={(e) => { if (e.currentTarget.open) medirLab("professor", slug); }}>
    <summary>Para usar com a turma</summary>
    <Compartilhar slug={slug} href={href} professor />
    <a className={s.textLink} href={plano}>Ver plano de aula</a>
  </details>;
}

export function ProdutoLab({ slug, href, children }: { slug: string; href: string; children: ReactNode }) {
  return <a className={s.textLink} href={href} onClick={() => medirLab("produto", slug + href)}>{children}</a>;
}

type Resultado = { certo: boolean; texto: string };
export type Desafio = {
  modo: string;
  nivel: Dificuldade;
  rodada: number;
  indice: number;
  professor: boolean;
  feedback: Resultado | null;
  verificar: (certo: boolean, explicacao: string, dica: string) => void;
};

export function Bancada({ lab, children }: { lab: LaboratorioNovo; children: (desafio: Desafio) => ReactNode }) {
  const modos = lab.modos;
  const [modo, setModo] = useState(modos[0].id);
  const [nivel, setNivel] = useState<Dificuldade>(0);
  const [rodada, setRodada] = useState(0);
  const [indice, setIndice] = useState(0);
  const [versao, setVersao] = useState(0);
  const [professor, setProfessor] = useState(false);
  const [feedback, setFeedback] = useState<Resultado | null>(null);
  const [revelar, setRevelar] = useState(false);
  const [expandida, setExpandida] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [aviso, setAviso] = useState("");
  const iniciou = useRef(false);
  const vinculou = useRef(false);
  const enviouConclusao = useRef(false);
  const secao = useRef<HTMLElement>(null);
  const botaoTela = useRef<HTMLButtonElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const livre = modo === "explorar" || modo === "padroes";
  const detalhe = lab.slug + "/" + modo;
  const emCurso = !livre && indice < TAMANHO_RODADA;
  const visivel = !professor || revelar;

  useEffect(() => {
    if (vinculou.current) return;
    vinculou.current = true;
    const salvo = lerDesafio(new URLSearchParams(location.search).get("desafio"), modos.map((m) => m.id));
    if (salvo && salvo.modo !== "explorar" && salvo.modo !== "padroes") {
      setModo(salvo.modo); setNivel(salvo.nivel); setRodada(salvo.rodada); setIndice(salvo.indice);
      medirLab("desafio_inicio", lab.slug + "/" + salvo.modo);
    }
  }, [lab.slug, modos]);

  useEffect(() => {
    const mudou = () => setExpandida(document.fullscreenElement === secao.current);
    document.addEventListener("fullscreenchange", mudou);
    return () => document.removeEventListener("fullscreenchange", mudou);
  }, []);

  useEffect(() => {
    if (!fallback) return;
    const corpo = document.body;
    const anterior = corpo.style.overflow;
    corpo.style.overflow = "hidden";
    const sair = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setFallback(false); botaoTela.current?.focus(); }
      if (e.key !== "Tab" || !secao.current) return;
      const focaveis = Array.from(secao.current.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), [tabindex="0"]'));
      const primeiro = focaveis[0];
      const ultimo = focaveis.at(-1);
      if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo?.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro?.focus(); }
    };
    window.addEventListener("keydown", sair);
    return () => { corpo.style.overflow = anterior; window.removeEventListener("keydown", sair); };
  }, [fallback]);

  function iniciar() {
    if (iniciou.current) return;
    iniciou.current = true;
    medirLab("inicio", lab.slug);
  }

  function limpar() {
    setFeedback(null);
    setRevelar(false);
    setAviso("");
    enviouConclusao.current = false;
  }

  function reiniciar() {
    limpar();
    setIndice(0);
    setVersao((v) => v + 1);
    setAviso("Atividade reiniciada.");
    if (!livre) medirLab("desafio_inicio", detalhe);
  }

  function selecionar(id: string) {
    if (id === modo) return;
    iniciar();
    limpar();
    setIndice(0);
    setModo(id);
    setRodada(0);
    medirLab("modalidade", lab.slug + "/" + id);
    if (id !== "explorar" && id !== "padroes") medirLab("desafio_inicio", lab.slug + "/" + id);
  }

  function verificar(certo: boolean, explicacao: string, dica: string) {
    if (feedback?.certo) return;
    iniciar();
    setFeedback({ certo, texto: certo ? explicacao : dica });
    setRevelar(false);
    if (certo && !enviouConclusao.current) {
      medirLab("desafio_fim", detalhe);
      enviouConclusao.current = true;
    }
  }

  function continuar() {
    limpar();
    setIndice((i) => i + 1);
    if (indice + 1 < TAMANHO_RODADA) medirLab("desafio_inicio", detalhe);
    palco.current?.focus();
  }

  function novaRodada() {
    limpar();
    setRodada((r) => (r + 1) % 1000);
    setIndice(0);
    medirLab("desafio_inicio", detalhe);
    palco.current?.focus();
  }

  async function telaCheia() {
    if (fallback) { setFallback(false); return; }
    if (document.fullscreenElement === secao.current) { await document.exitFullscreen(); return; }
    try {
      if (!secao.current?.requestFullscreen) throw new Error();
      await secao.current.requestFullscreen();
    } catch {
      setFallback(true);
    }
  }

  return <section className={`${s.bench} ${professor ? s.projection : ""} ${fallback ? s.expanded : ""}`} ref={secao} id="simulador"
    aria-label="Simulador interativo" role={fallback ? "dialog" : undefined} aria-modal={fallback || undefined}>
    <div className={s.toolbar}>
      <div><span className={s.eyebrow}>{professor ? "Em projeção" : "Simulador"}</span><strong>{professor ? lab.nome : "Escolha como explorar"}</strong></div>
      <div className={s.actions}>
        <button type="button" className={s.secondary} onClick={reiniciar}>Reiniciar</button>
        <button type="button" className={s.secondary} ref={botaoTela} onClick={telaCheia}>{expandida || fallback ? "Sair da tela cheia" : "Tela cheia"}</button>
        <button type="button" className={s.secondary} aria-pressed={professor} onClick={() => {
          setProfessor(!professor); setRevelar(false);
          if (!professor) medirLab("professor", lab.slug);
        }}>Modo Professor</button>
      </div>
    </div>
    <div className={s.modes} role="group" aria-label="Modalidades">
      {modos.map(({ id, nome }) => <button className={s.chip} type="button" key={id} aria-pressed={modo === id} onClick={() => selecionar(id)}>{nome}</button>)}
    </div>
    {!livre && <div className={s.round}>
      <label>Dificuldade <select value={nivel} onChange={(e) => {
        setNivel(Number(e.target.value) as Dificuldade); setIndice(0); setRodada(0); limpar();
        medirLab("desafio_inicio", detalhe);
      }}>{DIFICULDADES.map((d, i) => <option key={d} value={i}>{d}</option>)}</select></label>
      <div><span>{emCurso ? `Desafio ${indice + 1} de ${TAMANHO_RODADA}` : "Rodada concluída"}</span>
        <progress aria-label="Posição na rodada" value={Math.min(TAMANHO_RODADA, indice + 1)} max={TAMANHO_RODADA} /></div>
    </div>}
    <div className={s.stage} ref={palco} tabIndex={-1}>
      <p className={s.srOnly} role="status">{aviso}</p>
      {livre || emCurso ? <div key={`${modo}.${nivel}.${rodada}.${indice}.${versao}`}
        onPointerDownCapture={(e) => { if ((e.target as Element).closest("button, input, select, [data-manipular]")) iniciar(); }}
        onChangeCapture={iniciar} onClickCapture={(e) => { if ((e.target as Element).closest("button")) iniciar(); }}>
        {children({ modo, nivel, rodada, indice, professor, feedback: visivel ? feedback : null, verificar })}
      </div> : <div className={s.feedback}><h3>Rodada concluída!</h3><p>Você chegou ao fim desta rodada.</p><button type="button" className={s.primary} onClick={novaRodada}>Nova rodada</button></div>}
      {feedback && <div className={s.feedback} role="status" data-certo={visivel ? feedback.certo : undefined}>
        {visivel ? <p>{feedback.texto}</p> : <p>Resposta registrada. Revele o retorno quando a turma estiver pronta.</p>}
        {professor && !revelar && <button type="button" className={s.primary} onClick={() => setRevelar(true)}>Revelar retorno</button>}
        {feedback.certo && visivel && <button type="button" className={s.primary} onClick={continuar}>{indice === TAMANHO_RODADA - 1 ? "Concluir rodada" : "Próximo desafio"}</button>}
      </div>}
    </div>
    <div className={s.benchFoot}>
      {professor && <div className={s.actions}>
        <a href="#plano-de-aula" className={s.textLink} onClick={async (e) => {
          e.preventDefault();
          if (document.fullscreenElement === secao.current) await document.exitFullscreen();
          setFallback(false);
          location.hash = "plano-de-aula";
          document.getElementById("plano-de-aula")?.focus();
        }}>Ver plano de aula</a>
        {!livre && <button type="button" className={s.secondary} onClick={novaRodada}>Gerar novos desafios</button>}
      </div>}
      <Compartilhar slug={lab.slug} href={lab.href} desafio={emCurso ? `${modo}.${nivel}.${rodada}.${indice}` : undefined} professor={professor} />
    </div>
  </section>;
}

export function Resposta({ titulo, onAnswer, placeholder, tipo = "numeric" }: {
  titulo: string; onAnswer: (valor: string) => void; placeholder?: string; tipo?: "numeric" | "decimal" | "text";
}) {
  const [valor, setValor] = useState("");
  function enviar(e: FormEvent) { e.preventDefault(); if (valor.trim()) onAnswer(valor); }
  return <form className={s.answer} onSubmit={enviar}>
    <label>{titulo}<input value={valor} onChange={(e) => setValor(e.target.value)} inputMode={tipo} placeholder={placeholder} required /></label>
    <button type="submit" className={s.primary}>Conferir</button>
  </form>;
}

export function Solucao({ professor, children }: { professor: boolean; children: ReactNode }) {
  return professor ? <details className={s.solution}><summary>Revelar solução</summary><p>{children}</p></details> : null;
}

export function Contador({ nome, valor, atualizar, min = 0, max = 12 }: {
  nome: string; valor: number; atualizar: (valor: number) => void; min?: number; max?: number;
}) {
  return <div className={s.counter} role="group" aria-label={nome}>
    <span>{nome}</span>
    <div>
      <button type="button" className={s.secondary} aria-label={`Diminuir ${nome.toLowerCase()}`} disabled={valor <= min} onClick={() => atualizar(valor - 1)}>−</button>
      <output aria-label={nome}>{valor}</output>
      <button type="button" className={s.secondary} aria-label={`Aumentar ${nome.toLowerCase()}`} disabled={valor >= max} onClick={() => atualizar(valor + 1)}>+</button>
    </div>
  </div>;
}
