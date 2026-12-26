import { REF, type Artigo } from "../tipos";

const artigo: Artigo = {
  slug: "como-ensinar-dinheiro-e-troco",
  caminho: "/duvidas/como-ensinar-dinheiro-e-troco",
  tema: "matematica",
  emoji: "🛒",
  pergunta: "Como ensinar dinheiro e troco brincando de mercado?",
  titulo: "Como ensinar dinheiro, preços e troco com um mercadinho",
  descricao: "Monte um mercadinho para praticar reais e centavos, comparar preços, escolher um carrinho com orçamento e conferir o troco.",
  resposta: "Use embalagens vazias, etiquetas e dinheiro de brincadeira. Primeiro componha o mesmo valor com peças diferentes. Depois proponha uma pequena compra. A criança confere o troco somando o que recebeu de volta ao preço pago.",
  explicacao: [
    { h: "Monte um real de vários jeitos", p: ["Duas moedas de 50 centavos e quatro de 25 centavos valem o mesmo que uma moeda de 1 real. Peça à criança para montar cada opção e contar as moedas e o valor separadamente."] },
    { h: "Planeje antes de passar no caixa", p: ["Dê R$ 6,00 de orçamento para dois itens. Se o pão custa R$ 3,50 e o leite custa R$ 4,75, a soma passa do limite. A criança pode trocar um item e conferir quanto ainda cabe no orçamento."] },
    { h: "Confira o troco por dois caminhos", p: ["Para uma compra de R$ 3,75 com pagamento de R$ 5,00, conte 25 centavos para completar R$ 4,00 e mais R$ 1,00 até R$ 5,00. O troco de R$ 1,25 também aparece quando subtraímos R$ 3,75 de R$ 5,00."] },
  ],
  exemplos: { h: "Troque o papel de cada participante", lista: ["Quem compra escolhe dois itens e diz como pretende pagar.", "Quem atende soma os preços, recebe o dinheiro e confere o troco.", "Depois de trocar de papel, tentem formar o mesmo troco com outras moedas."] },
  teste: { href: "/laboratorios/mercadinho-virtual", botao: "Abrir o Mercadinho Virtual", texto: "Compare a prateleira, faça uma compra com orçamento e experimente ser a pessoa do caixa." },
  emCasa: ["Comece com preços em reais inteiros. Introduza centavos quando a criança já conseguir compor R$ 1,00.", "Peça que a criança explique a escolha de um produto e mostre a soma do carrinho."],
  recomendados: ["mao:mercadinho-em-casa", "contar-ate-cem", "ferias-4-ano"],
  faq: [
    ["Quantidade de moedas e valor são a mesma coisa?", "Quatro moedas de 25 centavos formam R$ 1,00. Duas de R$ 1,00 juntas valem R$ 2,00. Compare a soma dos valores."],
    ["Quando introduzir o troco?", "Comece depois que a criança conseguir ler e compor os preços usados na brincadeira. Use valores inteiros nas primeiras compras."],
  ],
  referencias: [REF.bncc, REF.dinheiroBrasileiro],
  publicado: "2026-12-15",
  atualizado: "2026-12-15",
  relacionados: ["/geradores/dinheiro-e-troco", "/laboratorios/mercadinho-virtual", "/duvidas/como-ensinar-adicao-e-subtracao", "/mao-na-massa/mercadinho-em-casa"],
};

export default artigo;
