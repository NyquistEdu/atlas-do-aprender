"use client";

import { useEffect, useId, useRef } from "react";
import { FormAcesso } from "./Acesso";

export default function ModalAcesso({ titulo, texto, volta, origem, botao, fechar }: {
  titulo: string; texto: string; volta: string; origem: string; botao: string; fechar: () => void;
}) {
  const id = useId();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const modal = ref.current;
    const origemDoFoco = document.activeElement;
    modal?.showModal();
    return () => {
      modal?.close();
      if (origemDoFoco instanceof HTMLElement && origemDoFoco.isConnected) origemDoFoco.focus();
    };
  }, []);

  function dispensar() {
    ref.current?.close();
    fechar();
  }

  return (
    <dialog
      ref={ref}
      className="baixar-fundo"
      aria-labelledby={id}
      onCancel={(e) => { e.preventDefault(); dispensar(); }}
      onClick={(e) => { if (e.target === e.currentTarget) dispensar(); }}
    >
      <div className="baixar-caixa card">
        <button type="button" className="baixar-x" onClick={dispensar} aria-label="Fechar">✕</button>
        <h3 id={id} style={{ margin: 0 }}>{titulo}</h3>
        <p style={{ margin: 0 }}>{texto}</p>
        <FormAcesso volta={volta} origem={origem} botao={botao}
          notaConta="Na primeira vez, sua conta gratuita é criada automaticamente quando você abre o link." />
      </div>
    </dialog>
  );
}
