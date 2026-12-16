import { jsPDF } from "jspdf";
import QRCode from "qrcode";
import { url } from "../seo";
import type { Comando, Documento } from "./nucleo";

export type FontesPdf = { normal: string; bold: string };
let pendente: Promise<FontesPdf> | undefined;

function fontesLocais() {
  const carregar = async (estilo: string) => {
    const resposta = await fetch("/geradores/fontes/AtlasFolha-" + estilo + ".ttf");
    if (!resposta.ok) throw new Error("Não foi possível carregar a tipografia do PDF.");
    const bytes = new Uint8Array(await resposta.arrayBuffer());
    let dados = "";
    for (const byte of bytes) dados += String.fromCharCode(byte);
    return btoa(dados);
  };
  pendente ??= Promise.all([carregar("Regular"), carregar("Bold")]).then(([normal, bold]) => ({ normal, bold })).catch((erro) => { pendente = undefined; throw erro; });
  return pendente;
}

function desenhar(pdf: jsPDF, c: Comando, fonteIncorporada: boolean) {
  if (c.tipo === "texto") {
    pdf.setTextColor(c.cor).setFont(c.peso === "mono" ? "courier" : fonteIncorporada ? "AtlasFolha" : "helvetica", c.peso ? "bold" : "normal").setFontSize(c.tamanho * 72 / 25.4);
    const texto = c.texto.replace(/[^\u0020-\u017f\u2013-\u201d\u2022\u2026\u2212]/gu, "?");
    const valor = c.peso === "mono" || !fonteIncorporada ? texto.replace(/−/g, "-") : texto;
    pdf.text(valor, c.x, c.y, { align: c.alinhar ?? "left" });
    return;
  }
  if (c.cor) pdf.setDrawColor(c.cor);
  if ("fundo" in c && c.fundo) pdf.setFillColor(c.fundo);
  pdf.setLineWidth("espessura" in c && c.espessura ? c.espessura : .25);
  pdf.setLineDashPattern("traco" in c ? c.traco ?? [] : [], 0);
  pdf.setLineCap(c.tipo === "curva" || c.tipo === "linha" ? "round" : "butt");
  pdf.setLineJoin("round");
  const estilo = "fundo" in c && c.fundo ? c.cor ? "FD" : "F" : "S";
  if (c.tipo === "linha") pdf.line(...c.de, ...c.ate);
  if (c.tipo === "caixa") pdf.rect(c.x, c.y, c.w, c.h, estilo);
  if (c.tipo === "circulo") pdf.circle(c.x, c.y, c.r, estilo);
  if (c.tipo === "curva") {
    pdf.path(c.segmentos.map(({ op, p }) => ({ op, c: p })));
    if (estilo === "FD") pdf.fillStroke();
    else if (estilo === "F") pdf.fill();
    else pdf.stroke();
  }
}

export function montarPdf(doc: Documento, fontes?: FontesPdf) {
  const format = [doc.w, doc.h];
  const orientation = doc.w > doc.h ? "landscape" : "portrait";
  const pdf = new jsPDF({ unit: "mm", format, orientation, compress: true, putOnlyUsedFonts: true });
  pdf.setProperties({ title: doc.titulo, author: "Atlas do Aprender", subject: "Atividade educativa para imprimir" });
  if (fontes) {
    pdf.addFileToVFS("AtlasFolha-Regular.ttf", fontes.normal);
    pdf.addFileToVFS("AtlasFolha-Bold.ttf", fontes.bold);
    pdf.addFont("AtlasFolha-Regular.ttf", "AtlasFolha", "normal");
    pdf.addFont("AtlasFolha-Bold.ttf", "AtlasFolha", "bold");
  }
  const qr = QRCode.create(url(doc.href), { errorCorrectionLevel: "M" }).modules;
  doc.paginas.forEach((pg, i) => {
    if (i) pdf.addPage(format, orientation);
    pg.comandos.forEach((c) => desenhar(pdf, c, Boolean(fontes)));
    const x = doc.w - 42, y = doc.h - 15, lado = 10.7, ponto = lado / qr.size;
    pdf.setFillColor("#000000");
    for (let j = 0; j < qr.size; j++) for (let k = 0; k < qr.size; k++) {
      if (qr.get(j, k)) pdf.rect(x + k * ponto, y + j * ponto, ponto, ponto, "F");
    }
    pdf.link(x - 1, y - 1, lado + 2, lado + 2, { url: url(doc.href) });
    pdf.link(15, doc.h - 11, 46, 4, { url: url() });
  });
  return pdf;
}
export async function prepararPdf(doc: Documento) {
  return montarPdf(doc, await fontesLocais());
}
export async function baixarPdf(doc: Documento) {
  (await prepararPdf(doc)).save("atlas-" + doc.href.split("/").at(-1) + ".pdf");
}
