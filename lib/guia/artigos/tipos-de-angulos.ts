import type { Artigo } from "../tipos";
import { guiaDeAngulo, TIPOS_ANGULOS } from "@/lib/angulos";

export default {
  ...guiaDeAngulo(4),
  pergunta: "Tipos de ângulos: agudo, reto, obtuso, raso, reflexo e completo",
  titulo: "Tipos de ângulos: agudo, reto, obtuso, raso e mais",
  descricao: "Compare ângulos agudos, retos, obtusos, rasos, reflexos e completos. Veja medidas em graus, diagramas e exercícios para classificar.",
  resposta: "Um ângulo de abertura maior que 0° e menor que 90° é agudo. Exatamente 90° é reto; acima de 90° e abaixo de 180° é obtuso. A partir de meia volta, 180° é raso, entre 180° e 360° é reflexo e 360° é completo.",
  explicacao: [
    { h: "Classificação de 0° a 360°", lista: TIPOS_ANGULOS.map(({ nome, exemplo, explicacao }) => nome + " (" + exemplo + "° como exemplo). " + explicacao) },
    { h: "Como ler a abertura num desenho", p: ["O arco indica qual abertura está sendo considerada. Os mesmos dois lados podem delimitar 120° de um lado e 240° do outro. No laboratório, siga o arco no sentido anti-horário a partir do lado fixo.", "Em 0° e 360°, os dois raios aparecem sobrepostos. Em 0° não houve giro. Em 360°, a haste percorreu toda a volta e voltou ao ponto de partida."] },
  ],
  exemplos: { h: "Teste sua classificação", numerada: [
    "Classifique 89°, 90° e 91°. Resposta: agudo, reto e obtuso.",
    "Classifique 180°, 181° e 360°. Resposta: raso, reflexo e completo.",
    "Encontre a abertura que falta num giro de 300°. A outra é 60°, um ângulo agudo. No kit, alinhe essas duas peças no mesmo centro para verificar.",
  ] },
  faq: [["Um ângulo de 270° é obtuso?", "É reflexo. O obtuso é maior que 90° e menor que 180°. Em 270° o giro já passou da meia volta."]],
} satisfies Artigo;
