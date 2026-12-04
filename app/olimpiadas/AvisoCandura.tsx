"use client";

import { useEffect, useState } from "react";
import { FormAcesso } from "@/components/Acesso";
import { useAtlas } from "@/components/Providers";
import { supabase } from "@/lib/supabase";
import styles from "./olimpiadas.module.css";

type Estado = "carregando" | "livre" | "inscrito" | "enviado" | "erro";
const VOLTA = "/olimpiadas?inscricao=individual&material=candura";

export default function AvisoCandura({ disponivel }: { disponivel: boolean }) {
  const { user, carregando, configurado } = useAtlas();
  const id = user?.id;
  const [estado, setEstado] = useState<Estado>("carregando");
  const [edicao, setEdicao] = useState(0);
  const [aberto, setAberto] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("material") === "candura") {
      document.getElementById("candura")?.scrollIntoView();
    }
  }, []);

  useEffect(() => {
    if (!id || !supabase) return;
    const db = supabase;
    let atual = true;
    setEstado("carregando");
    void db.from("avisos_candura19").select("enviado_em").eq("user_id", id).maybeSingle().then(({ data, error }) => {
      if (atual) setEstado(error ? "erro" : data?.enviado_em ? "enviado" : data ? "inscrito" : "livre");
    });
    return () => { atual = false; };
  }, [id, edicao]);

  async function alterarAviso() {
    if (!supabase || !id || salvando) return;
    const cancelar = estado === "inscrito";
    setSalvando(true);
    setMensagem("");
    try {
      const { error } = await (cancelar
        ? supabase.from("avisos_candura19").delete().eq("user_id", id)
        : supabase.from("avisos_candura19").insert({ user_id: id }));
      if (error && (cancelar || error.code !== "23505")) throw error;
      setEstado(cancelar ? "livre" : "inscrito");
      setMensagem(cancelar ? "Aviso cancelado." : "Pedido registrado. Vamos avisar no e-mail da sua conta quando o material sair.");
    } catch {
      setMensagem("Não conseguimos atualizar o aviso agora. Tente novamente.");
    } finally {
      setSalvando(false);
    }
  }

  if (disponivel && (!id || estado !== "inscrito")) return null;
  if (!configurado) return <p className="meta">O aviso por e-mail ficará disponível quando o cadastro estiver ativo.</p>;
  return (
    <div className={styles.aviso}>
      <p className="meta">Um aviso por e-mail quando o material sair. Você pode cancelar o pedido aqui.</p>
      {carregando || (id && estado === "carregando") ? <p role="status" className="meta">Carregando aviso…</p> : id ? (
        <>
          {estado === "erro" && <>
            <p className="meta" role="status">Não foi possível consultar o seu pedido de aviso agora.</p>
            <button type="button" className="btn small ghost" onClick={() => setEdicao((atual) => atual + 1)}>Tentar novamente</button>
          </>}
          {(estado === "livre" || estado === "inscrito") && (
            <button type="button" className={`btn small${estado === "inscrito" ? " ghost" : ""}`} onClick={alterarAviso} disabled={salvando}>
              {salvando ? "Salvando…" : estado === "inscrito" ? "Cancelar aviso" : "Avise-me quando estiver disponível"}
            </button>
          )}
          {estado === "inscrito" && !mensagem && <p className="meta">Você vai receber o aviso no e-mail da sua conta.</p>}
          {estado === "enviado" && <p className="meta">Este aviso já foi enviado.</p>}
          {mensagem && <p className="meta" role="status">{mensagem}</p>}
        </>
      ) : (
        <>
          <button type="button" className="btn small" aria-expanded={aberto} aria-controls="candura-acesso" onClick={() => setAberto(!aberto)}>
            Avise-me quando estiver disponível
          </button>
          <div id="candura-acesso" className={styles.acesso} hidden={!aberto}>
            {aberto && <>
              <p>Entre grátis com seu e-mail e confirme o pedido ao voltar.</p>
              <FormAcesso volta={VOLTA} origem="olimpiada-candura" botao="Enviar link de acesso" />
            </>}
          </div>
        </>
      )}
    </div>
  );
}
