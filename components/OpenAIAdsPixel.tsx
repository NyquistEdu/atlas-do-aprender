"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useAtlas } from "@/components/Providers";
import {
  lerEscolhaPixel, limitarPixel, medirPaginaOpenAI, rotaComPixel, salvarEscolhaPixel, type EscolhaPixel,
} from "@/lib/pixelOpenAI";

const ABRIR = "atlas-preferencias-pixel-openai";

export function PreferenciasOpenAI() {
  return <button type="button" className="lnk" onClick={() => window.dispatchEvent(new Event(ABRIR))}>Preferências de anúncios da OpenAI</button>;
}

export default function OpenAIAdsPixel() {
  const path = usePathname();
  const { carregando, user } = useAtlas();
  const rotaDeVenda = rotaComPixel(path);
  const podeAceitar = rotaDeVenda && !carregando && !user;
  const [escolha, setEscolha] = useState<EscolhaPixel>(null);
  const [pronto, setPronto] = useState(false);
  const [aberto, setAberto] = useState(false);
  const ultimaPagina = useRef<string | null>(null);

  useEffect(() => {
    const sincronizar = () => setEscolha(lerEscolhaPixel());
    const abrir = () => setAberto(true);
    sincronizar();
    setPronto(true);
    window.addEventListener("storage", sincronizar);
    window.addEventListener(ABRIR, abrir);
    return () => {
      window.removeEventListener("storage", sincronizar);
      window.removeEventListener(ABRIR, abrir);
    };
  }, []);

  useLayoutEffect(() => {
    const autorizado = pronto && podeAceitar && escolha === "sim";
    limitarPixel(autorizado);
    if (!autorizado) {
      ultimaPagina.current = null;
    } else if (ultimaPagina.current !== path) {
      ultimaPagina.current = path;
      medirPaginaOpenAI(path);
    }
  }, [path, pronto, podeAceitar, escolha]);

  if (!pronto || (!aberto && !(podeAceitar && escolha === null))) return null;

  function decidir(valor: "sim" | "nao") {
    if (valor === "sim" && !podeAceitar) return;
    if (valor === "nao") limitarPixel(false);
    salvarEscolhaPixel(valor);
    setEscolha(valor);
    setAberto(false);
  }

  return (
    <div className="cookies" role="region" aria-label="Medição de anúncios da OpenAI">
      <p>
        Com a sua autorização, o Pixel da OpenAI usa cookies nas páginas de venda para medir visitas e cliques em Comprar
        após anúncios no ChatGPT. <Link href="/privacidade" onClick={() => setAberto(false)}>Saiba mais</Link>.
      </p>
      <div className="row">
        {podeAceitar && <button className="btn small" type="button" onClick={() => decidir("sim")}>Tenho 18 anos ou mais e aceito</button>}
        <button className="btn small ghost" type="button" onClick={() => decidir("nao")}>{escolha === "sim" ? "Desativar" : "Recusar"}</button>
        {aberto && <button className="lnk" type="button" onClick={() => setAberto(false)}>Fechar</button>}
      </div>
    </div>
  );
}
