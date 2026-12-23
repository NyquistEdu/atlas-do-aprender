"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAtlas } from "./Providers";
import { ADMIN_EMAIL } from "@/lib/admin";

// Menu agrupado pelo que a família quer fazer. O logo leva ao início, a lupa abre a busca
// e a Conta reúne Meu plano e Diário. Essencial, Habilidades e Especial seguem no ar, fora do menu.
type Grupo = { nome: string; itens: [string, string][] };
const GRUPOS: Grupo[] = [
  { nome: "Aprender", itens: [
    ["/trilhas/portugues/1-ano", "Trilhas por ano"],
    ["/diagnostico", "Diagnóstico"],
    ["/fluencia", "Teste de fluência"],
    ["/consciencia-fonologica", "Consciência fonológica"],
    ["/olhar-atento", "Olhar Atento"],
    ["/planejamento", "Planejamento grátis"],
  ] },
  { nome: "Praticar", itens: [
    ["/geradores", "Geradores"],
    ["/laboratorios", "Laboratórios"],
    ["/vivas", "Fases Vivas"],
    ["/mao-na-massa", "Mão na massa"],
  ] },
  { nome: "Materiais", itens: [
    ["/apostilas", "Apostilas"],
    ["/livros", "Livros"],
    ["/jogos", "Jogos"],
    ["/tematicas", "Temáticas"],
    ["/olimpiadas", "Olimpíadas"],
  ] },
  { nome: "Para famílias", itens: [
    ["/guia-dos-pais", "Guia dos Pais"],
    ["/duvidas", "Pergunte à professora"],
    ["/comunidade", "Comunidade"],
  ] },
];
const PAGINAS: [string, string][] = [["/", "Início"], ...GRUPOS.flatMap((g) => g.itens), ["/loja", "Loja"], ["/busca", "Buscar"], ["/meu-plano", "Meu plano"], ["/diario", "Diário"], ["/essencial", "Essencial"], ["/habilidades", "Habilidades"], ["/especial", "Especial"]];

function Tema() {
  const [escuro, setEscuro] = useState(false);
  useEffect(() => {
    // Sempre claro, a não ser que a pessoa tenha escolhido o escuro no botão.
    setEscuro(document.documentElement.getAttribute("data-theme") === "dark");
  }, []);
  const trocar = () => {
    const n = escuro ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", n);
    try { localStorage.setItem("tema", n); } catch {}
    setEscuro(!escuro);
  };
  return (
    <button className="tema" type="button" onClick={trocar} aria-label="Mudar entre fundo claro e escuro">
      <i></i><span>{escuro ? "Fundo claro" : "Fundo escuro"}</span>
    </button>
  );
}

export default function Header() {
  const path = usePathname() || "/";
  const { configurado, user, criancas, crianca, setCrianca } = useAtlas();
  const [aberto, setAberto] = useState(false);
  const [grupo, setGrupo] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const botaoDoGrupo = useRef<HTMLButtonElement>(null);
  const fecharMenu = useCallback(() => {
    setAberto(false);
    setGrupo(null);
  }, []);
  useEffect(fecharMenu, [path, fecharMenu]);
  useEffect(() => {
    if (!grupo) return;
    const fora = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setGrupo(null); };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const botao = botaoDoGrupo.current;
      if (botao?.parentElement?.contains(document.activeElement)) botao.focus();
      setGrupo(null);
    };
    document.addEventListener("mousedown", fora);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", fora); document.removeEventListener("keydown", esc); };
  }, [grupo]);
  const ativa = (href: string) => {
    if (href === "/") return path === "/";
    if (href === "/comunidade" && (path.startsWith("/mural") || path.startsWith("/desafio"))) return true;
    const base = "/" + href.split("/")[1];
    return path === href || path.startsWith(base + "/") || path === base;
  };
  const atual = PAGINAS.find(([h]) => ativa(h))?.[1];
  const admin = user?.email?.toLowerCase() === ADMIN_EMAIL;
  const conta: [string, string][] = user ? [["/meu-plano", "Meu plano"], ["/diario", "Diário"], ...(admin ? [["/painel", "Painel"] as [string, string]] : [])] : [];
  const lista = (nome: string, itens: [string, string][]) => {
    const ativo = itens.some(([h]) => ativa(h));
    const id = "grp-" + nome.toLowerCase().replace(/[^a-z]+/g, "-");
    return (
      <div className="grp" key={nome}>
        <button ref={grupo === nome ? botaoDoGrupo : undefined} type="button" className={`grp-bt${ativo ? " ativo" : ""}`} aria-expanded={grupo === nome} aria-controls={id} onClick={() => setGrupo(grupo === nome ? null : nome)}>
          {nome} <span aria-hidden="true">▾</span>
        </button>
        {grupo === nome && (
          <div className="grp-lista" id={id}>
            {itens.map(([href, n]) => <Link key={href} href={href} aria-current={ativa(href) ? "page" : undefined}>{n}</Link>)}
          </div>
        )}
      </div>
    );
  };
  return (
    <header className="top" onClick={(e) => {
      if (e.target instanceof Element && e.target.closest("a[href]")) fecharMenu();
    }}>
      <div className="wrap largo">
        <div className="brand">
          <p className="logo"><Link href="/" style={{ textDecoration: "none" }}><span className="logo-dots" aria-hidden="true"><i style={{ background: "#e0675a" }} /><i style={{ background: "#6f97e0" }} /><i style={{ background: "#5fb37f" }} /></span>Atlas do Aprender</Link> <small>da alfabetização ao 5º ano</small></p>
          <div className="brand-r">
            {user && criancas.length > 0 && (
              <div className="kids so-pc" aria-label="Criança">
                <span className="lbl">Criança</span>
                {criancas.map((n) => (
                  <button key={n} className="chip" aria-pressed={n === crianca} onClick={() => setCrianca(n)}>{n}</button>
                ))}
              </div>
            )}
            <Link className="lupa" href="/busca" aria-label="Buscar no Atlas" aria-current={ativa("/busca") ? "page" : undefined}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
            </Link>
            {configurado && !user && <Link className="btn small so-pc" href={`/entrar?volta=${encodeURIComponent(path)}&origem=header`}>Entrar</Link>}
            <Tema />
            <button type="button" className="menu-bt" aria-expanded={aberto} aria-controls="secoes" onClick={aberto ? fecharMenu : () => setAberto(true)}>
              <i aria-hidden="true"><b /><b /><b /></i>{aberto ? "Fechar" : "Menu"}
            </button>
          </div>
        </div>
        {user && criancas.length > 0 && (
          <div className="kids kids-cel so-cel" aria-label="Criança">
            <span className="lbl">Criança</span>
            {criancas.map((n) => (
              <button key={n} className="chip" aria-pressed={n === crianca} onClick={() => setCrianca(n)}>{n}</button>
            ))}
          </div>
        )}
        {atual && !aberto && <p className="menu-atual">Você está em: <b>{atual}</b></p>}
        <nav id="secoes" ref={navRef} className={`tabs agrupado${aberto ? " aberto" : ""}`} aria-label="Seções">
          {GRUPOS.map((g) => lista(g.nome, g.itens))}
          <Link className="aba-loja" href="/loja" aria-current={ativa("/loja") ? "page" : undefined}>Loja</Link>
          <Link className="so-cel" href="/busca" aria-current={ativa("/busca") ? "page" : undefined}>Buscar</Link>
          {user && <div className="aba-conta">{lista("Conta", conta)}</div>}
          {configurado && !user && <Link className="so-cel menu-extra" href={`/entrar?volta=${encodeURIComponent(path)}&origem=menu`}>Entrar na conta</Link>}
        </nav>
      </div>
    </header>
  );
}
