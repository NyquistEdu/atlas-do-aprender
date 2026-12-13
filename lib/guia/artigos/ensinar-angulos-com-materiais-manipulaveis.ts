import type { Artigo } from "../tipos";
import { guiaDeAngulo } from "@/lib/angulos";

export default {
  ...guiaDeAngulo(3),
  pergunta: "Como ensinar ângulos usando materiais manipuláveis",
  titulo: "Como ensinar ângulos com materiais manipuláveis",
  descricao: "Escolha entre dobradura, tiras articuladas, setores de papel e peças 3D para ensinar ângulos. Veja como passar do encaixe ao desenho.",
  resposta: "Escolha o material pela ideia que quer mostrar. A dobradura ajuda a conferir 90°, as tiras articuladas mostram como a abertura muda e os setores circulares mostram quanto falta para completar uma volta.",
  explicacao: [
    { h: "Escolha um material para cada objetivo", cards: [
      ["Canto de papel", "Sobreponha o canto a um vértice de um polígono para testar se os lados coincidem. Funciona para a proposta de reconhecimento da EF04MA18."],
      ["Tiras de papel", "Una duas tiras numa ponta. Varie o comprimento de uma delas e preserve a direção de ambas. Compare antes e depois para separar comprimento de abertura."],
      ["Setores circulares", "Corte partes de círculos com o mesmo raio. Encoste os vértices no centro e alinhe um lado ao outro, sem sobrepor. Compare 120° + 240° com 90° + 270°."],
    ] },
    { h: "Estação com as peças físicas", numerada: [
      "Comece com 60°, 90° e 120°. Sem ler a inscrição, ordene as peças da menor abertura à maior. Confira encostando os vértices e alinhando um lado.",
      "Use o quadrado e o hexágono regular do kit. Descubra qual das três peças coincide com um canto interno de cada moldura. Vire uma moldura e repita o teste.",
      "Coloque 240° junto a 120° na moldura circular, sem sobreposição. Peça à criança que registre 240° + 120° = 360°. Repita com 270° e 90°.",
    ] },
  ],
  exemplos: { h: "Passe do objeto ao desenho", p: ["Trace os dois lados que saem do vértice e desenhe um arco no lado da abertura que a criança observou. Na peça de 240°, o arco passa de meia volta. Deixe que ela explique em voz alta o que o arco representa antes de anotar os graus."] },
  faq: [["Posso adaptar as peças com papel?", "Sim. Com um transferidor, desenhe setores do mesmo raio. Para 240°, marque os 120° do setor menor e use a parte restante do círculo."]],
} satisfies Artigo;
