"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAtlas } from "@/components/Providers";
import { ADMIN_EMAIL } from "@/lib/admin";
import { supabase } from "@/lib/supabase";

type Conta = { id: string; email: string; total: number; distintos: number };
type Pdf = { arquivo: string; total: number };

function nomePdf(arquivo: string) {
  const nome = arquivo.split("/").pop() ?? arquivo;
  try { return decodeURIComponent(nome); } catch { return nome; }
}

function ArquivosDaConta({ conta }: { conta: Conta }) {
  const [arquivos, setArquivos] = useState<Pdf[] | null>(null);
  const [falha, setFalha] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    let vigente = true;
    void supabase.rpc("painel_pdfs_da_conta", { p_conta: conta.id }).then(({ data, error }) => {
      if (!vigente) return;
      if (error) setFalha(true);
      else setArquivos(data as Pdf[]);
    });
    return () => { vigente = false; };
  }, [conta.id]);

  return (
    <section className="card" aria-label="PDFs da conta">
      <h2 style={{ overflowWrap: "anywhere" }}>{conta.email}</h2>
      {falha ? <p role="alert">Não foi possível carregar os PDFs desta conta.</p> : !arquivos ? (
        <p role="status">Carregando PDFs…</p>
      ) : arquivos.length === 0 ? <p>Nenhum download de PDF registrado para esta conta.</p> : (
        <div className="pn-table-wrap">
          <table className="pn-table">
            <thead><tr><th scope="col">PDF</th><th scope="col">Downloads iniciados</th></tr></thead>
            <tbody>{arquivos.map(({ arquivo, total }) => (
              <tr key={arquivo}><td title={arquivo} style={{ overflowWrap: "anywhere" }}>{nomePdf(arquivo)}</td><td>{total.toLocaleString("pt-BR")}</td></tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default function Clientes() {
  const { user, carregando } = useAtlas();
  const admin = user?.email?.toLowerCase() === ADMIN_EMAIL;
  const [termo, setTermo] = useState("");
  const [filtro, setFiltro] = useState("");
  const [pagina, setPagina] = useState(0);
  const [contas, setContas] = useState<Conta[] | null>(null);
  const [selecionada, setSelecionada] = useState<Conta | null>(null);
  const [erro, setErro] = useState("");
  const [versao, setVersao] = useState(0);

  useEffect(() => {
    if (!admin || !supabase) return;
    let vigente = true;
    void supabase.rpc("painel_clientes_pdfs", { p_email: filtro, p_deslocamento: pagina * 30 }).then(({ data, error }) => {
      if (!vigente) return;
      if (error) setErro(error.code === "PGRST202" ? "Aplique a migração clientes-pdfs.sql para consultar as contas." : "Não foi possível consultar as contas.");
      else setContas(data as Conta[]);
    });
    return () => { vigente = false; };
  }, [admin, filtro, pagina, versao]);

  const carregar = (busca: string, numero: number) => {
    setSelecionada(null);
    setContas(null);
    setErro("");
    setFiltro(busca);
    setPagina(numero);
    setVersao((v) => v + 1);
  };

  return (
    <main className="wrap pn">
      <header className="pn-head">
        <div><Link href="/painel">← Painel do Atlas</Link><h1>Contas e PDFs</h1></div>
      </header>
      {carregando ? <p role="status">Verificando acesso…</p> : !admin ? (
        <p className="card">Área restrita à administradora. <Link href="/entrar?volta=/painel/clientes">Entrar</Link></p>
      ) : (
        <>
          <section className="card">
            <h2>Contas do Atlas</h2>
            <p className="meta">Inclui PDFs acionados com login desde a implantação. O histórico anterior é anônimo.</p>
            <form className="row" style={{ flexWrap: "wrap" }} onSubmit={(e) => {
              e.preventDefault();
              carregar(termo.trim(), 0);
            }}>
              <label>Buscar por e-mail <input type="search" value={termo} maxLength={254} onChange={(e) => setTermo(e.target.value)} /></label>
              <button type="submit" className="btn small">Buscar</button>
            </form>
            {erro ? <p role="alert">{erro}</p> : !contas ? <p role="status">Carregando contas…</p> : contas.length === 0 ? (
              <p>Nenhuma conta encontrada nesta página.</p>
            ) : (
              <div className="pn-table-wrap">
                <table className="pn-table">
                  <thead><tr><th scope="col">E-mail</th><th scope="col">Downloads iniciados</th><th scope="col">PDFs diferentes</th></tr></thead>
                  <tbody>{contas.slice(0, 30).map((conta) => (
                    <tr key={conta.id}>
                      <td><button type="button" className="link-btn" aria-expanded={selecionada?.id === conta.id}
                        onClick={() => setSelecionada(selecionada?.id === conta.id ? null : conta)}>{conta.email}</button></td>
                      <td>{conta.total.toLocaleString("pt-BR")}</td><td>{conta.distintos.toLocaleString("pt-BR")}</td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            )}
            {contas && (pagina > 0 || contas.length > 30) && (
              <nav className="row" aria-label="Páginas de contas">
                {pagina > 0 && <button type="button" className="btn small ghost" onClick={() => carregar(filtro, pagina - 1)}>Anterior</button>}
                <span>Página {pagina + 1}</span>
                {contas.length > 30 && <button type="button" className="btn small ghost" onClick={() => carregar(filtro, pagina + 1)}>Próxima</button>}
              </nav>
            )}
          </section>
          {selecionada && <ArquivosDaConta key={selecionada.id} conta={selecionada} />}
        </>
      )}
    </main>
  );
}
