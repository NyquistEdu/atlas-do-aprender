/**
 * Funil depois de um download gratuito: dia 1 (como usar), dia 3 (para ir além) e dia 5 (o produto pago ligado).
 * Vários materiais do mesmo grupo (mesma matéria e série) viram um único funil.
 */
import { base, bloco, botao, p, type Email } from "./modelos";
import { amostras, botaoProduto, cartaoProduto, comoCompra, dentro } from "./vitrine";
import { nomeProduto, rotuloInteresse, temaDaTrilha, type MaterialBaixado } from "./recomendacoes";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const tabela = (linhas: string) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${linhas}</table>`;

/** Dica curta por matéria (princípios gerais, sem números inventados). */
const DICA: Record<string, string> = {
  por: "Leia em voz alta com a criança todos os dias, mesmo que sejam só cinco minutos, e converse sobre o que leram. Ouvir alguém lendo bem ensina ritmo, vocabulário e o prazer da história.",
  mat: "Antes da folha, use coisas de verdade: tampinhas, palitos, moedas, a fila do mercado. Quando a criança vê a quantidade com as mãos, o número no papel faz sentido.",
  cie: "Deixe a criança perguntar e tentar adivinhar antes de explicar: “o que você acha que vai acontecer?”. Depois, observem juntos se ela acertou. É assim que a ciência funciona.",
};

/** Dia 1: como usar o material (texto do próprio catálogo). */
export function dlComoUsar(desc: string, ms: MaterialBaixado[]): Email {
  const m = ms[0];
  const tipo = "dl_d1";
  const varios = ms.length > 1;
  const titulo = varios ? "Como usar os materiais que vocês baixaram" : `Como usar ${m.titulo}`;
  const previa = "Um jeito simples de tirar o máximo do material, em poucos minutos por dia.";
  const corpo = `${p(varios ? `Vi que vocês baixaram ${ms.length} materiais de ${esc(rotuloInteresse(m))}. Que bom! Algumas orientações para começar:` : `Vi que vocês baixaram <b>${esc(m.titulo)}</b>. Que bom! Algumas orientações para começar:`)}
${m.comoUsar.slice(0, 3).map((x) => p(esc(x))).join("")}
${p("Em geral, funciona melhor <b>uma folha por dia</b>, de 10 a 15 minutos, do que muitas de uma vez. Se a criança travar, volte uma etapa: não é atraso, é base.")}
${varios ? tabela(ms.slice(0, 4).map((x) => bloco("📄", x.titulo, "Abrir a página do material", x.href, tipo)).join("")) : botao("Abrir a página do material", m.href, tipo)}`;
  return { assunto: varios ? "Como usar os materiais que vocês baixaram" : `Como usar ${m.titulo}`, previa, html: base({ tipo, previa, kicker: "dica para começar", titulo, corpo, descadastro: desc }) };
}

/** Dia 3: dica pedagógica e atividades complementares do mesmo tema (trilha e Laboratório). */
export function dlAlem(desc: string, ms: MaterialBaixado[]): Email {
  const m = ms[0];
  const tipo = "dl_d3";
  const tema = temaDaTrilha(m);
  const blocos = [
    tema ? bloco("🗺️", tema.nome, "A fase no mapa, com livros, jogos, filmes e atividades do mesmo assunto.", tema.href, tipo) : "",
    m.viva ? bloco("🎮", "Laboratório interativo", "O mesmo assunto em forma de jogo, para a criança praticar na tela.", m.viva, tipo) : "",
  ].filter(Boolean).join("");
  const previa = "Uma dica e atividades para completar o material.";
  const corpo = `${p(`Como estão indo com ${ms.length > 1 ? "os materiais" : `<b>${esc(m.titulo)}</b>`}? Hoje, uma dica e algumas ideias para variar.`)}
${m.materia ? p(`💡 ${DICA[m.materia]}`) : ""}
${blocos ? tabela(blocos) : ""}
${p("Se tiverem qualquer dúvida sobre o material ou sobre a criança, é só responder este e-mail.")}
${botao(tema ? "Abrir a fase no mapa" : "Ver a página do material", tema ? tema.href : m.href, tipo)}`;
  return { assunto: "Uma dica e atividades para ir além", previa, html: base({ tipo, previa, kicker: "para ir além", titulo: "Para completar o que vocês começaram", corpo, descadastro: desc }) };
}

/** Dia 5: o produto pago ligado ao material (só quando o catálogo indica um). */
export function dlOferta(desc: string, ms: MaterialBaixado[]): Email | null {
  const m = ms.find((x) => x.oferta) || ms[0];
  if (!m.oferta) return null;
  const tipo = "dl_d5";
  const nome = nomeProduto(m.oferta);
  const previa = `${nome}: a continuação de ${m.titulo}.`;
  const corpo = `${p(`Para quem gostou de <b>${esc(m.titulo)}</b> e quer continuar, o próximo material é este:`)}
${cartaoProduto(m.oferta, tipo)}
${amostras(m.oferta)}
${dentro(m.oferta, 4)}
${botaoProduto(m.oferta, tipo)}
${comoCompra()}
${p('<span style="color:#56607a;font-size:14px">E se não for a hora, tudo bem: os materiais gratuitos continuam no site.</span>')}`;
  return { assunto: `A continuação de ${m.titulo}`, previa, html: base({ tipo, previa, kicker: "para continuar", titulo: `${nome}`, corpo, descadastro: desc }) };
}
