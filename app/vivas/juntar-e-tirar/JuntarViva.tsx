"use client";
import Shell, { type Tela } from "@/components/viva/Shell";
import { Desafio, Resumo, type Questao } from "@/components/viva/Comuns";
import { Capa, Estacao, Laboratorio, NoMundo, Treino } from "./Telas";

const TELAS: Tela[] = [
  { n: 1, nome: "Capa", curto: "Capa", icone: "✨" },
  { n: 2, nome: "Laboratório", curto: "Laboratório", icone: "🧪" },
  { n: 3, nome: "Treino relâmpago", curto: "Treino", icone: "⚡" },
  { n: 4, nome: "O ônibus da escola", curto: "Ônibus", icone: "🚌" },
  { n: 5, nome: "No mundo", curto: "No mundo", icone: "🌍" },
  { n: 6, nome: "Desafio do chefão", curto: "Desafio", icone: "🐸" },
  { n: 7, nome: "Resumo", curto: "Resumo", icone: "📌" },
];

const QUESTOES: Questao[] = [
  { cena: "🐞🐞🐞🐞 + 🐞🐞🐞", texto: "Quantas joaninhas ao todo?", op: ["6", "7", "8", "4"], certa: 1, hab: "somar",
    passos: ["Guarde o 4 na cabeça.", "Conte mais 3 nos dedos: cinco, seis, sete.", "4 + 3 = 7 joaninhas!"] },
  { cena: "🍓🍓🍓🍓🍓🍓🍓🍓", texto: "Tinha 8 morangos. O sapo comeu 3. Quantos sobraram?", op: ["5", "11", "4", "3"], certa: 0, hab: "tirar",
    passos: ["Comeu: a conta é de menos.", "Do 8, conte 3 para trás: sete, seis, cinco.", "8 − 3 = 5 morangos!"] },
  { cena: "🔟", texto: "Qual número junto com 6 dá 10?", op: ["3", "4", "5", "6"], certa: 1, hab: "dez",
    passos: ["Levante 6 dedos.", "Conte os dedos abaixados.", "6 + 4 = 10. São amigos do 10!"] },
  { cena: "🐸 ➡️ 0 1 2 3 4 5 6 7 8 9 10", texto: "O sapo está no 3 e pula 4 casas para a frente. Onde ele para?", op: ["6", "7", "8", "1"], certa: 1, hab: "qual",
    passos: ["Para a frente: aumenta.", "Do 3, pule: quatro, cinco, seis, sete.", "3 + 4 = 7!"] },
  { cena: "🎈🎈🎈🎈🎈 · 🎈🎈", texto: "Leo tem 5 balões e Mia tem 2. Quantos Leo tem a mais?", op: ["7", "3", "2", "5"], certa: 1, hab: "qual",
    passos: ["Ligue cada balão de Mia com um de Leo.", "Sobram balões de Leo sem par.", "5 − 2 = 3 a mais!"] },
];
const ITENS = [
  { t: "Juntar", f: "a + b", ex: "3 bolas aqui e 2 ali: juntando, 3 + 2 = 5." },
  { t: "Acrescentar", f: "chegou mais", ex: "Tinha 4 ovos, a galinha botou mais 3: 4 + 3 = 7." },
  { t: "Tirar", f: "a − b", ex: "Tinha 7 balas, comi 2: 7 − 2 = 5." },
  { t: "Comparar", f: "quantos a mais?", ex: "8 e 5: ligando um a um, sobram 3. 8 − 5 = 3." },
  { t: "Guardar o maior na cabeça", f: "e contar o resto", ex: "6 + 2: guardo o 6 e conto sete, oito." },
  { t: "Amigos do 10", f: "pares que fazem 10", ex: "1 e 9, 2 e 8, 3 e 7, 4 e 6, 5 e 5." },
];
const PEGADINHAS = [
  { cor: "#f7d65a", d: "Ao contar para a frente, não conte o número onde você começa: 5 + 2 é seis, sete (e não cinco, seis)." },
  { cor: "#f4a6c0", d: "“Ganhou”, “chegou”, “subiu” aumentam: conta de mais. “Comeu”, “perdeu”, “desceu” diminuem: conta de menos." },
  { cor: "#a9d3f5", d: "Na subtração, a ordem importa: 7 − 2 dá 5, mas não dá para tirar 7 de 2 com bolinhas." },
];
const HABS: Record<string, string> = { somar: "Juntar", tirar: "Tirar", dez: "Amigos do 10", qual: "Problemas", estacao: "Reta numérica", mundo: "Contas do dia a dia", lab: "Laboratório" };

export default function JuntarViva() {
  return (
    <Shell chave="viva-juntar-e-tirar" titulo="Juntar e Tirar · Matemática · Alfabetização" telas={TELAS} materia="mat" nomeFase="Juntar e Tirar">
      {(t) => (
        <>
          {t === 1 && <Capa telas={TELAS} />}
          {t === 2 && <Laboratorio />}
          {t === 3 && <Treino />}
          {t === 4 && <Estacao />}
          {t === 5 && <NoMundo />}
          {t === 6 && <Desafio chefe="o Sapo Pula-Conta" emoji="🐸" sub="Ele pula na reta e come morangos! Resolva as contas para pegá-lo." questoes={QUESTOES} ouvir />}
          {t === 7 && <Resumo titulo="Juntar e Tirar" itens={ITENS} pegadinhas={PEGADINHAS} habs={HABS} totalMissoes={9}
            links={[["/apostilas/juntar-e-tirar", "📘 Apostila Juntar e Tirar (grátis, com quadros de dez e reta numérica)"], ["/apostilas/treino-juntar-e-tirar", "📝 Treino Diário · Juntar e Tirar"], ["/trilhas/matematica/1-ano#tema-3", "🗺️ A fase 3 na trilha de Matemática da Alfabetização"], ["/vivas", "✨ Outras Fases Vivas"]]} />}
        </>
      )}
    </Shell>
  );
}
