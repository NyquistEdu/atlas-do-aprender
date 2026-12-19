"use client";
import Shell, { type Tela } from "@/components/viva/Shell";
import { Desafio, Resumo, type Questao } from "@/components/viva/Comuns";
import { Capa, Estacao, Laboratorio, NoMundo, Treino } from "./Telas";

const TELAS: Tela[] = [
  { n: 1, nome: "Capa", curto: "Capa", icone: "✨" },
  { n: 2, nome: "Oficina", curto: "Oficina", icone: "🧪" },
  { n: 3, nome: "Treino relâmpago", curto: "Treino", icone: "⚡" },
  { n: 4, nome: "A caça ao tesouro", curto: "Tesouro", icone: "🏴‍☠️" },
  { n: 5, nome: "No mundo", curto: "No mundo", icone: "🌍" },
  { n: 6, nome: "Desafio do chefão", curto: "Desafio", icone: "🦑" },
  { n: 7, nome: "Resumo", curto: "Resumo", icone: "📌" },
];
const QUESTOES: Questao[] = [
  { cena: "📄", texto: "O canto de uma folha de papel forma um ângulo…", op: ["reto", "menor que o reto", "maior que o reto"], certa: 0, hab: "angulo",
    passos: ["O canto da folha é “quadradinho”.", "Esse canto mede 90°.", "É um ângulo reto."] },
  { cena: "🧭 norte ↱ ↱", texto: "O robô olha para o norte e vira duas vezes à direita. Para onde ele olha?", op: ["leste", "sul", "oeste", "norte"], certa: 1, hab: "direcao",
    passos: ["Primeira virada à direita: leste.", "Segunda virada à direita: sul.", "Duas viradas = meia-volta."] },
  { cena: "A · F", texto: "Qual destas letras tem eixo de simetria vertical?", op: ["F", "A", "J", "S"], certa: 1, hab: "simetria",
    passos: ["Imagine uma linha de cima a baixo no meio.", "No A, os dois lados são iguais.", "F, J e S não são."] },
  { cena: "🗺️ B2", texto: "Na malha, a casa B2 fica na coluna… e na linha…", op: ["coluna B, linha 2", "coluna 2, linha B", "coluna B, linha B"], certa: 0, hab: "coordenada",
    passos: ["A letra diz a coluna.", "O número diz a linha.", "B2: coluna B, linha 2."] },
  { cena: "🦋", texto: "Se eu dobrar uma figura simétrica no eixo, os dois lados…", op: ["ficam um em cima do outro", "ficam diferentes", "somem"], certa: 0, hab: "simetria",
    passos: ["O eixo é como um espelho.", "Cada parte tem um par do outro lado.", "Dobrando, elas se encaixam."] },
];
const ITENS = [
  { t: "Ângulo reto", f: "90°, o canto quadradinho", ex: "Canto da folha, da porta, do azulejo." },
  { t: "Menor e maior", f: "mais fechado · mais aberto", ex: "Compare com o canto de uma folha dobrada." },
  { t: "Eixo de simetria", f: "a linha do espelho", ex: "Dobrando no eixo, os dois lados se encaixam." },
  { t: "Figura simétrica", f: "mesma distância do eixo", ex: "Cada quadradinho tem um par do outro lado." },
  { t: "Direita e esquerda", f: "↱ e ↰ giram um quarto de volta", ex: "Duas viradas iguais = meia-volta." },
  { t: "Localização", f: "letra = coluna · número = linha", ex: "C4: coluna C, linha 4." },
];
const PEGADINHAS = [
  { cor: "#f7d65a", d: "Virar não sai do lugar: o robô só anda com o comando ⬆️." },
  { cor: "#f4a6c0", d: "A direita do robô depende para onde ele olha. Se ele estiver de frente para você, a direita dele é a sua esquerda!" },
  { cor: "#a9d3f5", d: "Ângulo reto não depende da posição: um canto quadradinho virado de lado continua reto." },
];
const HABS: Record<string, string> = { angulo: "Ângulos", simetria: "Simetria", direcao: "Direções", coordenada: "Coordenadas", estacao: "Caça ao tesouro", mundo: "Geometria no mundo", lab: "Oficina" };

export default function CantosViva() {
  return (
    <Shell chave="viva-cantos-espelhos-e-caminhos" titulo="Cantos, Espelhos e Caminhos · Matemática · 4º ano" telas={TELAS} materia="mat" nomeFase="Cantos, Espelhos e Caminhos">
      {(t) => (
        <>
          {t === 1 && <Capa telas={TELAS} />}
          {t === 2 && <Laboratorio />}
          {t === 3 && <Treino />}
          {t === 4 && <Estacao />}
          {t === 5 && <NoMundo />}
          {t === 6 && <Desafio chefe="o Polvo Labirinto" emoji="🦑" sub="Ele embaralha os mapas! Use ângulos, espelhos e direções para escapar." questoes={QUESTOES} ouvir />}
          {t === 7 && <Resumo titulo="Cantos, Espelhos e Caminhos" itens={ITENS} pegadinhas={PEGADINHAS} habs={HABS} totalMissoes={9}
            links={[["/apostilas/cantos-espelhos-e-caminhos", "📘 Apostila Cantos, Espelhos e Caminhos"], ["/vivas/angulos", "📐 Laboratório de Ângulos"], ["/trilhas/matematica/4-ano#tema-5", "🗺️ A fase 5 na trilha de Matemática do 4º ano"], ["/vivas", "✨ Outros Laboratórios"]]} />}
        </>
      )}
    </Shell>
  );
}
