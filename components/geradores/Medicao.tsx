"use client";
import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { PARAM_GERADOR } from "@/lib/geradores/atribuicao";
import { medirGerador } from "@/lib/geradores/analytics";
import type { IdGerador } from "@/lib/geradores/catalogo";

export function VisitaGerador({ id }: { id: IdGerador | "central" }) {
  useEffect(() => {
    medirGerador("visualizacao", id);
    try {
      const chave = "atlas-gerador-aberto/" + id;
      if (!sessionStorage.getItem(chave)) { sessionStorage.setItem(chave, "1"); medirGerador("sessao", id); }
    } catch { /* A contagem de aberturas continua disponível. */ }
  }, [id]);
  return null;
}
export function Recurso({ id, tipo, href, children }: { id: IdGerador; tipo: "apostila" | "produto" | "viva" | "laboratorio" | "trilha"; href: string; children: ReactNode }) {
  const destino = tipo === "apostila" ? href + "?" + PARAM_GERADOR + "=" + id : href;
  return <Link href={destino} onClick={() => medirGerador(tipo, id, href.split("/").at(-1))}>{children}</Link>;
}
