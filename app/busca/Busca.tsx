"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { buscar, type ItemBusca } from "@/lib/busca";
import { contar } from "@/lib/contagem";

const EXEMPLOS = ["meu filho lê devagar", "troca o T pelo D", "não junta as sílabas", "tabuada", "frações", "experimentos de ciências", "Natal"];

export default function Busca({ itens }: { itens: ItemBusca[] }) {
  const [q, setQ] = useState("");
  useEffect(() => { try { const v = new URL(location.href).searchParams.get("q"); if (v) setQ(v); } catch {} }, []);
  const res = useMemo(() => buscar(itens, q), [itens, q]);
  useEffect(() => {
    if (q.trim().length < 3) return;
    const t = setTimeout(() => { contar("busca", q.trim().toLowerCase()); try { history.replaceState(null, "", `/busca?q=${encodeURIComponent(q.trim())}`); } catch {} }, 1200);
    return () => clearTimeout(t);
  }, [q]);
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <input className="busca-in" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ex.: meu filho lê devagar, tabuada, Natal…" aria-label="Buscar no Atlas" autoFocus />
      {!q.trim() && <div className="busca-ex">{EXEMPLOS.map((e) => <button key={e} type="button" onClick={() => setQ(e)}>{e}</button>)}</div>}
      {q.trim() && !res.length && <p className="meta">Nada encontrado para “{q}”. Tente outras palavras, ou <Link href="/duvidas">pergunte à professora</Link>.</p>}
      <ol className="busca-res">
        {res.map((r) => (
          <li key={r.h + r.t}><Link href={r.h}><small>{r.tipo}</small><b>{r.t}</b><span>{r.d}</span></Link></li>
        ))}
      </ol>
    </div>
  );
}
