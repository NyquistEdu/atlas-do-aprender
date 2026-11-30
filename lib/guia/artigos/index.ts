/**
 * Artigos novos do Guia dos Pais: um arquivo por artigo, registrado aqui.
 * Eles ficam em /duvidas/<slug>. Veja lib/guia/LEIA-ME.md.
 */
import type { Artigo } from "../tipos";
import ferias from "./atividades-educativas-para-as-ferias";
import proximoAno from "./preparar-para-o-proximo-ano";

export const NOVOS: Artigo[] = [ferias, proximoAno];
