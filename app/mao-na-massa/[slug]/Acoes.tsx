"use client";

import BaixarComLogin from "@/components/BaixarComLogin";
import { ParaDiario } from "@/components/Registrar";
import { marcarUso } from "@/lib/contagem";

/** Botões da ficha: imprimir e guardar a descoberta no diário. */
export default function Acoes({ area, titulo, guiaPdf }: { area: string; titulo: string; guiaPdf?: string }) {
  return (
    <div className="row no-print">
      <button type="button" className="btn" onClick={() => { marcarUso("impressao"); window.print(); }}>Imprimir a ficha</button>
      {guiaPdf && <BaixarComLogin href={guiaPdf} titulo={titulo} className="btn small ghost">Baixar o guia de recorte</BaixarComLogin>}
      <ParaDiario area={area} tipo="Experimento" titulo={titulo} texto="Guardar a descoberta no diário" />
    </div>
  );
}
