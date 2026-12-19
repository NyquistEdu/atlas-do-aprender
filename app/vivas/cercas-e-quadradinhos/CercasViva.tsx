"use client";
import Shell, { type Tela } from "@/components/viva/Shell";
import { Desafio, Resumo, type Questao } from "@/components/viva/Comuns";
import { Capa, Estacao, Laboratorio, NoMundo, Treino } from "./Telas";

const TELAS: Tela[] = [
  { n: 1, nome: "Capa", curto: "Capa", icone: "✨" },
  { n: 2, nome: "Oficina", curto: "Oficina", icone: "🧪" },
  { n: 3, nome: "Treino relâmpago", curto: "Treino", icone: "⚡" },
  { n: 4, nome: "O jardineiro", curto: "Jardim", icone: "🌱" },
  { n: 5, nome: "No mundo", curto: "No mundo", icone: "🌍" },
  { n: 6, nome: "Desafio do chefão", curto: "Desafio", icone: "🐛" },
  { n: 7, nome: "Resumo", curto: "Resumo", icone: "📌" },
];
const QUESTOES: Questao[] = [
  { cena: "▭ 5 × 3", texto: "Um retângulo tem 5 de largura e 3 de altura. Qual é a área?", op: ["8", "15", "16", "30"], certa: 1, hab: "retangulo",
    passos: ["Área é quantos quadradinhos cobrem.", "3 fileiras de 5.", "5 × 3 = 15."] },
  { cena: "▭ 5 × 3", texto: "E o perímetro desse retângulo de 5 por 3?", op: ["8", "15", "16", "13"], certa: 2, hab: "perimetro",
    passos: ["Perímetro é a volta toda.", "5 + 3 + 5 + 3.", "16."] },
  { cena: "🟩🟩🟩🟩", texto: "Uma fileira de 4 quadradinhos. Qual é o perímetro?", op: ["4", "8", "10", "16"], certa: 2, hab: "perimetro",
    passos: ["Em cima: 4 ladinhos. Embaixo: 4.", "Um em cada ponta: 2.", "4 + 4 + 2 = 10."] },
  { cena: "⬛ 2 × 6 · ⬛ 3 × 4", texto: "Um canteiro de 2 × 6 e outro de 3 × 4. Qual tem mais área?", op: ["2 × 6", "3 × 4", "Os dois igual"], certa: 2, hab: "compara",
    passos: ["2 × 6 = 12.", "3 × 4 = 12.", "Mesma área!"] },
  { cena: "🏠 rodapé", texto: "Para saber quantos metros de rodapé comprar, eu calculo…", op: ["a área", "o perímetro", "a altura"], certa: 1, hab: "compara",
    passos: ["O rodapé vai em volta da sala.", "Contorno é perímetro.", "Perímetro!"] },
];
const ITENS = [
  { t: "Área", f: "quantos quadradinhos cobrem", ex: "Piso, tapete, grama: cobrir é área." },
  { t: "Perímetro", f: "a medida do contorno", ex: "Cerca, rodapé, moldura: em volta é perímetro." },
  { t: "Retângulo: área", f: "largura × altura", ex: "4 × 3 = 12." },
  { t: "Retângulo: perímetro", f: "soma dos 4 lados", ex: "4 + 3 + 4 + 3 = 14." },
  { t: "Mesma área", f: "perímetros diferentes", ex: "2 × 6 e 3 × 4 têm área 12; perímetros 16 e 14." },
  { t: "Contar na malha", f: "dentro × fora", ex: "Área: quadradinhos de dentro. Perímetro: ladinhos de fora." },
];
const PEGADINHAS = [
  { cor: "#f7d65a", d: "Área e perímetro não são a mesma coisa: um quadrado 4 × 4 tem área 16 e perímetro 16, mas isso é coincidência!" },
  { cor: "#f4a6c0", d: "No perímetro, os ladinhos de dentro (entre dois quadradinhos pintados) não contam: só os de fora." },
  { cor: "#a9d3f5", d: "Duas figuras com a mesma área podem ter perímetros diferentes. A mais espichada tem mais cerca." },
];
const HABS: Record<string, string> = { area: "Contar área", perimetro: "Contar perímetro", retangulo: "Retângulos", compara: "Comparar figuras", estacao: "Jardineiro", mundo: "Área no mundo", lab: "Oficina" };

export default function CercasViva() {
  return (
    <Shell chave="viva-cercas-e-quadradinhos" titulo="Cercas e Quadradinhos · Matemática · 4º ano" telas={TELAS} materia="mat" nomeFase="Cercas e Quadradinhos">
      {(t) => (
        <>
          {t === 1 && <Capa telas={TELAS} />}
          {t === 2 && <Laboratorio />}
          {t === 3 && <Treino />}
          {t === 4 && <Estacao />}
          {t === 5 && <NoMundo />}
          {t === 6 && <Desafio chefe="a Lagarta Comilona" emoji="🐛" sub="Ela come os canteiros! Calcule área e perímetro para salvar o jardim." questoes={QUESTOES} ouvir />}
          {t === 7 && <Resumo titulo="Cercas e Quadradinhos" itens={ITENS} pegadinhas={PEGADINHAS} habs={HABS} totalMissoes={9}
            links={[["/apostilas/cercas-e-quadradinhos", "📘 Apostila Cercas e Quadradinhos"], ["/trilhas/matematica/4-ano#tema-4", "🗺️ A fase 4 na trilha de Matemática do 4º ano"], ["/vivas", "✨ Outros Laboratórios"]]} />}
        </>
      )}
    </Shell>
  );
}
