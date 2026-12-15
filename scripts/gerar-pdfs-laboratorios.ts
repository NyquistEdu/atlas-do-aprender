import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { jsPDF } from "jspdf";
import { toDataURL } from "qrcode";
import { novosPublicados, publico, type LaboratorioNovo } from "../lib/laboratorios/catalogo";
import { ponteiros } from "../lib/laboratorios/matematica";
import { url } from "../lib/seo";

type Exercício = { pergunta: string; resposta: string; relógios?: [number, number] };

const FICHAS: Record<string, Exercício[]> = {
  multiplicacao: [
    { pergunta: "Desenhe três cestos com quatro maçãs em cada. Escreva a soma de parcelas iguais e a multiplicação.", resposta: "4 + 4 + 4 = 12. São 3 grupos de 4: 3 × 4 = 12." },
    { pergunta: "Desenhe 4 linhas com 3 pontos em cada. Em seguida, desenhe 3 linhas com 4 pontos. O que mudou?", resposta: "Mudaram a quantidade de linhas e a quantidade em cada linha. Os dois desenhos têm 12 pontos." },
    { pergunta: "São 24 tampinhas em 6 grupos iguais. Quantas há em cada grupo? Escreva a divisão e confira com uma multiplicação.", resposta: "24 ÷ 6 = 4. Confira com 6 × 4 = 24." },
    { pergunta: "Complete 5, 10, 15, __, __, __. O que acrescentamos a cada passo?", resposta: "20, 25 e 30. Acrescentamos 5." },
    { pergunta: "Sem contar de um em um, use 5 × 7 para descobrir 6 × 7. Explique o passo.", resposta: "5 × 7 = 35. Mais um grupo de 7 dá 42." },
    { pergunta: "Desenhe dois arranjos de 18 pontos com números diferentes de linhas. Escreva as contas.", resposta: "Exemplos: 2 × 9 = 18 e 3 × 6 = 18. Outras disposições retangulares corretas também valem." },
  ],
  "relogio-interativo": [
    { pergunta: "Escreva o horário mostrado em cada relógio. Considere que os dois mostram horários da manhã.", relógios: [480, 570], resposta: "8h00 e 9h30." },
    { pergunta: "Às 7h30, onde fica o ponteiro curto? E para qual número o ponteiro longo aponta?", resposta: "O ponteiro curto está entre 7 e 8. O longo aponta para o 6." },
    { pergunta: "A aula começa às 8h e dura 45 minutos. A que horas termina?", resposta: "Às 8h45." },
    { pergunta: "A leitura começou às 10h50 e terminou às 11h15. Quantos minutos durou?", resposta: "25 minutos. São 10 minutos até as 11h e mais 15 depois." },
    { pergunta: "Coloque em ordem: jantar às 19h, lanchar às 15h30 e tomar café às 7h45.", resposta: "Café às 7h45, lanche às 15h30 e jantar às 19h." },
    { pergunta: "Uma criança saiu às 11h35 e chegou 40 minutos depois. Qual foi o horário de chegada?", resposta: "12h15. São 25 minutos até o meio-dia e mais 15 depois." },
  ],
  "mercadinho-virtual": [
    { pergunta: "Mostre dois jeitos de formar R$ 1,00 só com moedas de 25 e 50 centavos.", resposta: "Use duas moedas de 50 centavos ou quatro moedas de 25 centavos. Uma de 50 e duas de 25 também servem." },
    { pergunta: "Uma banana custa R$ 1,50 e uma maçã custa R$ 2,25. Qual custa menos? Qual é a diferença?", resposta: "A banana. A diferença é R$ 0,75." },
    { pergunta: "Some um pão de R$ 3,50 e uma maçã de R$ 2,25. Dá para comprar os dois com R$ 6,00?", resposta: "Sim. O total é R$ 5,75. Ainda cabem R$ 0,25 no orçamento." },
    { pergunta: "A compra custou R$ 3,75. Você pagou com R$ 5,00. Qual foi o troco?", resposta: "R$ 1,25. Confira: R$ 3,75 + R$ 1,25 = R$ 5,00." },
    { pergunta: "O caixa precisa devolver R$ 2,50. Mostre duas combinações de moedas e cédulas.", resposta: "Exemplos: uma cédula de R$ 2 e uma moeda de R$ 0,50, ou duas moedas de R$ 1 e duas de R$ 0,25." },
    { pergunta: "Você tem R$ 5,00. Escolha dois itens diferentes: leite R$ 4,75, cenoura R$ 1,75 ou maçã R$ 2,25. Quanto sobra?", resposta: "Cenoura e maçã custam R$ 4,00. Sobra R$ 1,00." },
  ],
};

const verde = "#205d49";
const tinta = "#213a32";
const suave = "#52665e";
const largura = 210;
const margem = 16;

function titulo(doc: jsPDF, secao: string, lab: LaboratorioNovo) {
  doc.setFillColor("#e5f0e6");
  doc.roundedRect(margem, 14, largura - 2 * margem, 39, 4, 4, "F");
  doc.setFont("helvetica", "bold").setFontSize(10).setTextColor(verde);
  doc.text(`ATLAS DO APRENDER  /  ${secao.toUpperCase()}`, margem + 7, 23);
  doc.setFontSize(19).setTextColor(tinta);
  doc.text(lab.nome, margem + 7, 35, { maxWidth: largura - 2 * margem - 14 });
  doc.setFont("helvetica", "normal").setFontSize(10).setTextColor(suave);
  doc.text(`Matemática · ${publico(lab.anos)} do Ensino Fundamental`, margem + 7, 46);
}

function corpo(doc: jsPDF, texto: string, x: number, y: number, max: number, tamanho = 10.5, entrelinhas = 4.7) {
  doc.setFont("helvetica", "normal").setFontSize(tamanho).setTextColor(tinta);
  const linhas: string[] = doc.splitTextToSize(texto, max);
  linhas.forEach((linha, i) => doc.text(linha, x, y + i * entrelinhas));
  return y + linhas.length * entrelinhas;
}

function rotulo(doc: jsPDF, texto: string, x: number, y: number) {
  doc.setFont("helvetica", "bold").setFontSize(11).setTextColor(verde).text(texto, x, y);
}

function rodape(doc: jsPDF, lab: LaboratorioNovo, pagina: number) {
  doc.setDrawColor("#becfc2").line(margem, 280, largura - margem, 280);
  doc.setFont("helvetica", "normal").setFontSize(9).setTextColor(suave);
  doc.textWithLink(url(lab.href), margem, 286, { url: url(lab.href) });
  doc.text(String(pagina), largura - margem, 286, { align: "right" });
}

function mostrador(doc: jsPDF, cx: number, cy: number, tempo: number) {
  doc.setDrawColor(tinta).setLineWidth(.45).circle(cx, cy, 13);
  doc.setFont("helvetica", "bold").setFontSize(6).setTextColor(tinta);
  for (let h = 1; h <= 12; h++) {
    const angulo = h * Math.PI / 6;
    doc.text(String(h), cx + 10 * Math.sin(angulo), cy - 10 * Math.cos(angulo) + .7, { align: "center" });
  }
  const { horas, minutos } = ponteiros(tempo);
  for (const [graus, raio] of [[horas, 5], [minutos, 8]]) {
    const rad = graus * Math.PI / 180;
    doc.setLineWidth(raio === 5 ? .8 : .45).line(cx, cy, cx + raio * Math.sin(rad), cy - raio * Math.cos(rad));
  }
  doc.setFillColor(tinta).circle(cx, cy, .75, "F");
}

async function anexo(doc: jsPDF, lab: LaboratorioNovo, y: number) {
  const link = url(lab.href);
  const qr = await toDataURL(link, { margin: 2, errorCorrectionLevel: "M" });
  doc.addImage(qr, "PNG", margem, y, 21, 21);
  rotulo(doc, "Abra o simulador", margem + 25, y + 8);
  doc.setFont("helvetica", "normal").setFontSize(9).setTextColor(verde);
  doc.textWithLink(link, margem + 25, y + 13, { url: link });
}

function salvar(doc: jsPDF, lab: LaboratorioNovo, arquivo: string) {
  const pasta = join("public", "laboratorios", lab.slug);
  mkdirSync(pasta, { recursive: true });
  writeFileSync(join(pasta, arquivo), Buffer.from(doc.output("arraybuffer")));
}

async function gerarFicha(lab: LaboratorioNovo) {
  const doc = new jsPDF({ compress: true });
  doc.setProperties({ title: `Atividades · ${lab.nome}`, author: "Atlas do Aprender" });
  titulo(doc, "Atividades para imprimir", lab);
  let y = corpo(doc, lab.slug === "mercadinho-virtual"
    ? "Resolva no papel. Os valores são fictícios e servem para a brincadeira."
    : "Resolva no papel e use o simulador para conferir sua estratégia.", margem, 62, 175);
  for (const [i, item] of FICHAS[lab.slug].entries()) {
    y += 5;
    y = corpo(doc, `${i + 1}. ${item.pergunta}`, margem, y, 174);
    if (item.relógios) {
      item.relógios.forEach((tempo, n) => mostrador(doc, margem + 23 + n * 42, y + 13, tempo));
      y += 29;
    }
    const linhas = lab.slug === "multiplicacao" && [0, 1, 5].includes(i) ? 3 : 1;
    for (let linha = 0; linha < linhas; linha++) {
      y += 5;
      doc.setLineWidth(.2).setDrawColor("#b6c4b9").line(margem, y, largura - margem, y);
    }
    y += 3;
  }
  if (y > 255) throw new Error(`Atividades ultrapassaram a área útil: ${lab.slug}`);
  rodape(doc, lab, 1);
  doc.addPage();
  titulo(doc, "Gabarito comentado", lab);
  y = 65;
  for (const [i, item] of FICHAS[lab.slug].entries()) y = corpo(doc, `${i + 1}. ${item.resposta}`, margem, y, 174, 11) + 8;
  await anexo(doc, lab, y + 8);
  rodape(doc, lab, 2);
  salvar(doc, lab, "atividades.pdf");
}

async function gerarPlano(lab: LaboratorioNovo) {
  const doc = new jsPDF({ compress: true });
  doc.setProperties({ title: `Plano de aula · ${lab.nome}`, author: "Atlas do Aprender" });
  titulo(doc, "Plano de aula", lab);
  rotulo(doc, `Duração sugerida: ${lab.plano.duracao}`, margem, 63);
  let y = corpo(doc, lab.objetivos.join(" "), margem, 69, 175) + 5;
  const blocos = [
    ["Materiais", lab.plano.materiais], ["Sondagem inicial", lab.plano.sondagem],
    ["Exploração", lab.plano.exploracao], ["Discussão coletiva", lab.plano.discussao],
    ["Desafio", lab.plano.desafio], ["Avaliação formativa", lab.plano.avaliacao],
    ["Adaptação", lab.plano.adaptacao], ["Continuidade", lab.plano.continuidade],
  ];
  for (let i = 0; i < blocos.length; i += 2) {
    const colunas = blocos.slice(i, i + 2).map(([nome, texto], c) => {
      const x = margem + c * 92;
      rotulo(doc, nome, x, y);
      return corpo(doc, texto, x, y + 6, 82);
    });
    y = Math.max(...colunas) + 5;
  }
  rotulo(doc, "Habilidades da BNCC", margem, y);
  y = corpo(doc, lab.habilidades.map(({ codigo }) => codigo).join("  ·  "), margem, y + 6, 174);
  if (y > 250) throw new Error(`Plano ultrapassou a área útil: ${lab.slug}`);
  await anexo(doc, lab, y + 4);
  rodape(doc, lab, 1);
  salvar(doc, lab, "plano.pdf");
}

async function main() {
  for (const lab of novosPublicados) {
    await gerarFicha(lab);
    await gerarPlano(lab);
  }
}

main().catch((erro) => { console.error(erro); process.exitCode = 1; });
