/** Vitrine de um produto pago nos e-mails: capa, páginas de amostra, o que vem dentro, preço e botão. */
import { SITE, botao, p } from "./modelos";
import { hrefProduto, nomeProduto, type Produto } from "./recomendacoes";

const F = "font-family:'Atkinson Hyperlegible',Arial,Helvetica,sans-serif;";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const imagem = (slug: string, qual: "capa" | "p1" | "p2") => `${SITE}/emails/produtos/${slug}-${qual}.jpg`;

/** Capa ao lado do nome, do subtítulo e do preço. */
export function cartaoProduto(prod: Produto, tipo: string) {
  const it = prod.item;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 16px;background:#FFF8EC;border:2px solid #1d2433;border-radius:16px"><tr>
<td width="130" valign="top" style="padding:14px 0 14px 14px"><a href="${SITE}${hrefProduto(prod)}?utm_source=email&utm_medium=email&utm_campaign=${tipo}"><img src="${imagem(it.slug, "capa")}" width="116" alt="Capa de ${esc(nomeProduto(prod))}" style="display:block;width:116px;height:auto;border:1px solid #d8d2c4;border-radius:8px"></a></td>
<td valign="top" style="padding:14px 16px 14px 14px">
<p style="${F}font-size:19px;font-weight:800;line-height:1.2;color:#1d2433;margin:0 0 6px">${esc(nomeProduto(prod))}</p>
<p style="${F}font-size:14px;line-height:1.45;color:#56607a;margin:0 0 10px">${esc(it.subtitulo)}</p>
<p style="${F}font-size:15px;font-weight:700;color:#1d2433;margin:0">${esc(it.preco)} · PDF para imprimir</p>
</td></tr></table>`;
}

/** Duas páginas de amostra lado a lado. */
export function amostras(prod: Produto) {
  const it = prod.item;
  const leg = it.amostras.slice(0, 2);
  const cel = (q: "p1" | "p2", i: number) => `<td width="50%" valign="top" style="padding:0 ${i ? 0 : 6}px 0 ${i ? 6 : 0}px">
<img src="${imagem(it.slug, q)}" width="250" alt="${esc(leg[i] || "Página de amostra")}" style="display:block;width:100%;max-width:250px;height:auto;border:1px solid #d8d2c4;border-radius:8px">
${leg[i] ? `<p style="${F}font-size:12.5px;line-height:1.4;color:#56607a;margin:6px 0 0">${esc(leg[i])}</p>` : ""}</td>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 16px"><tr>${cel("p1", 0)}${cel("p2", 1)}</tr></table>`;
}

/** O que vem dentro (até `n` itens). */
export const dentro = (prod: Produto, n = 5) => p(prod.item.dentro.slice(0, n).map((x) => `✔️ ${esc(x)}`).join("<br>"));

export const botaoProduto = (prod: Produto, tipo: string, texto?: string) => botao(texto || `Conhecer ${nomeProduto(prod)}`, hrefProduto(prod), tipo);

/** Como a compra funciona, sem promessa que o catálogo não sustenta. */
export const comoCompra = () =>
  p('<span style="color:#56607a;font-size:14px">É um PDF para imprimir em casa, quantas cópias precisar para as crianças da sua casa. O pagamento é feito na Kiwify, e o arquivo fica na área de membros logo depois.</span>');
