"use client";

import dynamic from "next/dynamic";
import type { LaboratorioNovo } from "@/lib/laboratorios/catalogo";
import { Bancada } from "./Experiencia";

const SIMULADORES = {
  multiplicacao: dynamic(() => import("./Multiplicacao")),
  "relogio-interativo": dynamic(() => import("./Relogio")),
  "mercadinho-virtual": dynamic(() => import("./Mercadinho")),
} as const;

export default function Simulador({ lab }: { lab: LaboratorioNovo }) {
  const Componente = SIMULADORES[lab.slug as keyof typeof SIMULADORES];
  return <Bancada lab={lab}>{(desafio) => <Componente {...desafio} />}</Bancada>;
}
