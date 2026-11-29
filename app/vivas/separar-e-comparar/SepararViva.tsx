"use client";
import Shell, { type Tela } from "@/components/viva/Shell";
import { Desafio, Resumo, type Questao } from "@/components/viva/Comuns";
import { Capa, Estacao, Laboratorio, NoMundo, Treino } from "./Telas";

const TELAS: Tela[] = [
  { n: 1, nome: "Capa", curto: "Capa", icone: "✨" },
  { n: 2, nome: "Laboratório", curto: "Laboratório", icone: "🧪" },
  { n: 3, nome: "Treino relâmpago", curto: "Treino", icone: "⚡" },
  { n: 4, nome: "A festa dos pares", curto: "Festa", icone: "🧁" },
  { n: 5, nome: "No mundo", curto: "No mundo", icone: "🌍" },
  { n: 6, nome: "Desafio do chefão", curto: "Desafio", icone: "🐙" },
  { n: 7, nome: "Resumo", curto: "Resumo", icone: "📌" },
];

const QUESTOES: Questao[] = [
  { cena: "🔴🔵🔴🔵🔴", texto: "Tem mais bolinhas vermelhas ou azuis?", op: ["🔴 vermelhas", "🔵 azuis", "🟰 igual"], certa: 0, hab: "comparar",
    passos: ["Ligue cada vermelha com uma azul.", "Duas vermelhas acham par, uma fica sozinha.", "Sobrou vermelha: tem mais vermelhas!"] },
  { cena: "🍎🍎🍎 · 🍌🍌🍌🍌🍌", texto: "Quantas bananas a mais do que maçãs?", op: ["1", "2", "3", "5"], certa: 1, hab: "comparar",
    passos: ["Ligue cada maçã com uma banana.", "3 maçãs acham par; sobram bananas sem par.", "Sobraram 2 bananas: 2 a mais!"] },
  { cena: "⚽🏀🎾🧸", texto: "Qual é o intruso?", op: ["⚽", "🏀", "🎾", "🧸"], certa: 3, hab: "intruso",
    passos: ["Descubra a regra: o que quase todos são?", "Bola, bola, bola… são bolas!", "O ursinho não é bola: é o intruso."] },
  { cena: "7 · 2 · 5", texto: "Colocando do MENOR para o MAIOR, qual número vem primeiro?", op: ["7", "2", "5"], certa: 1, hab: "ordem",
    passos: ["O primeiro é o menor de todos.", "Conte: 2 vem antes de 5, e 5 vem antes de 7.", "Em ordem: 2, 5, 7. O primeiro é o 2!"] },
  { cena: "🏁 🐱 🐶 🐇 🐢", texto: "A fila começa na bandeira. Quem é o 2º?", op: ["🐱", "🐶", "🐇", "🐢"], certa: 1, hab: "ordem",
    passos: ["Comece a contar perto da bandeira.", "1º gato, 2º cachorro…", "O cachorro é o 2º!"] },
];
const ITENS = [
  { t: "Separar por atributo", f: "cor, forma ou tamanho", ex: "As mesmas peças podem ser separadas de jeitos diferentes: depende da regra." },
  { t: "A regra e o intruso", f: "o que todos têm igual?", ex: "Bola, bola, bola, ursinho: a regra é ser bola, o ursinho é o intruso." },
  { t: "Ligar um a um", f: "quem fica sem par?", ex: "Quem sobrar sem par tem mais. Se ninguém sobrar, é igual." },
  { t: "Quantos a mais", f: "conte só os sem par", ex: "5 bananas e 3 maçãs: sobram 2 bananas, são 2 a mais." },
  { t: "Ordenar", f: "do menor para o maior", ex: "Ache o menor de todos, depois o menor dos que sobraram, e assim por diante." },
  { t: "1º, 2º, 3º", f: "a posição na fila", ex: "Conte a partir de onde a fila começa: 1º, 2º, 3º…" },
];
const PEGADINHAS = [
  { cor: "#f7d65a", d: "Fileira mais comprida não quer dizer mais coisas! Peças espalhadas ocupam mais espaço. Ligue um a um ou conte." },
  { cor: "#f4a6c0", d: "Separar pela cor e pela forma ao mesmo tempo confunde. Escolha uma regra só por vez." },
  { cor: "#a9d3f5", d: "Na fila, o 1º é quem está na frente, perto de onde a fila começa, e não quem chegou por último." },
];
const HABS: Record<string, string> = { regra: "Descobrir a regra", intruso: "Achar o intruso", comparar: "Mais, menos ou igual", ordem: "Ordem e posição", estacao: "Sobra ou falta", mundo: "Matemática de casa", lab: "Laboratório" };

export default function SepararViva() {
  return (
    <Shell chave="viva-separar-e-comparar" titulo="Separar e Comparar · Matemática · Alfabetização" telas={TELAS} materia="mat" nomeFase="Separar e Comparar">
      {(t) => (
        <>
          {t === 1 && <Capa telas={TELAS} />}
          {t === 2 && <Laboratorio />}
          {t === 3 && <Treino />}
          {t === 4 && <Estacao />}
          {t === 5 && <NoMundo />}
          {t === 6 && <Desafio chefe="o Polvo Bagunceiro" emoji="🐙" sub="Com oito braços, ele bagunça tudo! Separe, compare e arrume de novo." questoes={QUESTOES} ouvir />}
          {t === 7 && <Resumo titulo="Separar e Comparar" itens={ITENS} pegadinhas={PEGADINHAS} habs={HABS} totalMissoes={9}
            links={[["/apostilas/separar-e-comparar", "📘 Apostila Separar e Comparar (grátis, com 24 peças para recortar)"], ["/apostilas/treino-separar-e-comparar", "📝 Treino Diário · Separar e Comparar"], ["/trilhas/matematica/1-ano#tema-2", "🗺️ A fase 2 na trilha de Matemática da Alfabetização"], ["/vivas", "✨ Outras Fases Vivas"]]} />}
        </>
      )}
    </Shell>
  );
}
