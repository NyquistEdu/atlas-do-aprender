/**
 * Artigos novos do Guia dos Pais: um arquivo por artigo, registrado aqui.
 * Eles ficam em /duvidas/<slug>. Veja lib/guia/LEIA-ME.md.
 */
import type { Artigo } from "../tipos";
import ferias from "./atividades-educativas-para-as-ferias";
import proximoAno from "./preparar-para-o-proximo-ano";
import palavrasPorMinuto from "./quantas-palavras-por-minuto";
import estaAlfabetizado from "./como-saber-se-meu-filho-esta-alfabetizado";
import alfabetizarEmCasa from "./como-alfabetizar-meu-filho-em-casa";
import bED from "./meu-filho-confunde-b-e-d";
import adicaoSubtracao from "./como-ensinar-adicao-e-subtracao";
import sensoNumerico from "./senso-numerico";
import tabuada from "./como-ensinar-a-tabuada";
import dificuldadeMatematica from "./dificuldade-em-matematica";

export const NOVOS: Artigo[] = [
  ferias, proximoAno,
  alfabetizarEmCasa, estaAlfabetizado, palavrasPorMinuto, bED,
  adicaoSubtracao, sensoNumerico, tabuada, dificuldadeMatematica,
];
