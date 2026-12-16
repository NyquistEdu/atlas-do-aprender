/**
 * Artigos novos do Guia dos Pais: um arquivo por artigo, registrado aqui.
 * Eles ficam em /duvidas/<slug>. Veja lib/guia/LEIA-ME.md.
 */
import type { Artigo } from "../tipos";
import ferias from "./atividades-educativas-para-as-ferias";
import proximoAno from "./preparar-para-o-proximo-ano";
import revisar2 from "./o-que-revisar-nas-ferias-antes-do-2-ano";
import revisar3 from "./o-que-revisar-nas-ferias-antes-do-3-ano";
import revisar4 from "./o-que-revisar-nas-ferias-antes-do-4-ano";
import revisar5 from "./o-que-revisar-nas-ferias-antes-do-5-ano";
import palavrasPorMinuto from "./quantas-palavras-por-minuto";
import estaAlfabetizado from "./como-saber-se-meu-filho-esta-alfabetizado";
import alfabetizarEmCasa from "./como-alfabetizar-meu-filho-em-casa";
import bED from "./meu-filho-confunde-b-e-d";
import adicaoSubtracao from "./como-ensinar-adicao-e-subtracao";
import sensoNumerico from "./senso-numerico";
import tabuada from "./como-ensinar-a-tabuada";
import horas from "./como-ensinar-as-horas";
import dinheiroTroco from "./como-ensinar-dinheiro-e-troco";
import dificuldadeMatematica from "./dificuldade-em-matematica";

import ensinarAngulos from "./como-ensinar-angulos-para-criancas";
import atividadesAngulos from "./atividades-sobre-angulos-4-ano";
import planoAngulos from "./plano-de-aula-angulos-4-ano";
import materiaisAngulos from "./ensinar-angulos-com-materiais-manipulaveis";
import tiposAngulos from "./tipos-de-angulos";

import ensinarFracoes from "./como-ensinar-fracoes";
import fracoes3 from "./atividades-fracoes-3-ano";
import fracoes4 from "./atividades-fracoes-4-ano";
import fracoes5 from "./atividades-fracoes-5-ano";
import equivalentes from "./como-ensinar-fracoes-equivalentes";
import planoFracoes from "./plano-de-aula-fracoes";

import gerador1 from "./como-criar-atividades-de-matematica";
import gerador2 from "./como-ensinar-letra-cursiva";
import gerador3 from "./como-criar-caca-palavras-educativos";
import gerador4 from "./como-fazer-bingo-matematico";
import gerador5 from "./como-criar-atividades-de-fracoes-ilustradas";

export const NOVOS: Artigo[] = [
  gerador1, gerador2, gerador3, gerador4, gerador5,
  horas, dinheiroTroco,
  ensinarFracoes, fracoes3, fracoes4, fracoes5, equivalentes, planoFracoes,
  ensinarAngulos, atividadesAngulos, planoAngulos, materiaisAngulos, tiposAngulos,
  ferias, proximoAno, revisar2, revisar3, revisar4, revisar5,
  alfabetizarEmCasa, estaAlfabetizado, palavrasPorMinuto, bED,
  adicaoSubtracao, sensoNumerico, tabuada, dificuldadeMatematica,
];
