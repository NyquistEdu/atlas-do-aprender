"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import BaixarComLogin from "@/components/BaixarComLogin";
import ModalAcesso from "@/components/ModalAcesso";
import { useAtlas } from "@/components/Providers";
import { ParaDiario } from "@/components/Registrar";
import { marcarUso } from "@/lib/contagem";
import styles from "./ficha.module.css";

/** Controla também a ficha que o navegador apresenta no menu Imprimir. */
export function FichaComLogin({ className, estacao, children }: { className: string; estacao: string; children: ReactNode }) {
  const { user } = useAtlas();
  return (
    <div className={user ? className : `${className} ${styles.impressaoBloqueada}`} data-e={estacao}>
      <p className={styles.avisoImpresso}>A ficha é grátis. Entre ou crie sua conta gratuita no Atlas do Aprender e use o botão “Imprimir a ficha”.</p>
      {children}
    </div>
  );
}

/** Botões da ficha: imprimir e guardar a descoberta no diário. */
export default function Acoes({ area, titulo, guiaPdf, guiaPdfRotulo = "Baixar o guia de recorte" }: {
  area: string; titulo: string; guiaPdf?: string; guiaPdfRotulo?: string;
}) {
  const { user, carregando } = useAtlas();
  const path = usePathname() || "/mao-na-massa";
  const [mostrarAcesso, setMostrarAcesso] = useState(false);

  function imprimir() {
    if (!user) {
      setMostrarAcesso(true);
      return;
    }
    marcarUso("impressao");
    window.print();
  }

  return (
    <div className={`no-print ${styles.acoes}`}>
      {!user && !carregando && (
        <p className="meta">
          {guiaPdf ? "A impressão e o download são grátis." : "A impressão é grátis."} Entre ou crie sua conta gratuita com um link por e-mail, sem senha.
        </p>
      )}
      <div className="row">
        <button type="button" className="btn" disabled={carregando} aria-haspopup={user ? undefined : "dialog"} onClick={imprimir}>Imprimir a ficha</button>
        {guiaPdf && <BaixarComLogin exigirConta href={guiaPdf} titulo={titulo} className="btn small ghost">{guiaPdfRotulo}</BaixarComLogin>}
        <ParaDiario area={area} tipo="Experimento" titulo={titulo} texto="Guardar a descoberta no diário" />
      </div>
      {mostrarAcesso && !user && (
        <ModalAcesso
          titulo="Imprima a ficha grátis"
          texto="Entre ou crie sua conta gratuita com um link por e-mail, sem senha. Quando voltar à ficha, toque em “Imprimir a ficha”."
          volta={path} origem="imprimir-ficha" botao="Enviar link de acesso" fechar={() => setMostrarAcesso(false)}
        />
      )}
    </div>
  );
}
