"use client";
import { useEffect } from "react";
import { contar } from "@/lib/contagem";

/** Conta cliques em recomendações: qualquer link com data-rec="onde" soma "onde > destino" nas estatísticas. */
export default function Rastro() {
  useEffect(() => {
    const ouvir = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[data-rec]") as HTMLAnchorElement | null;
      if (!a) return;
      const destino = (a.getAttribute("href") || "").replace(/^https?:\/\/[^/]+/, "").split("?")[0];
      contar("recomendacao", `${a.dataset.rec} > ${destino}`);
    };
    document.addEventListener("click", ouvir, { capture: true });
    return () => document.removeEventListener("click", ouvir, { capture: true });
  }, []);
  return null;
}
