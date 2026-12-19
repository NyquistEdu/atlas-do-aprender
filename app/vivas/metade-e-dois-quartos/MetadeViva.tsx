"use client";
import Shell, { type Tela } from "@/components/viva/Shell";
import { Desafio, Resumo, type Questao } from "@/components/viva/Comuns";
import { Capa, Estacao, Laboratorio, NoMundo, Treino } from "./Telas";

const TELAS: Tela[] = [
  { n: 1, nome: "Capa", curto: "Capa", icone: "✨" },
  { n: 2, nome: "Oficina", curto: "Oficina", icone: "🧪" },
  { n: 3, nome: "Treino relâmpago", curto: "Treino", icone: "⚡" },
  { n: 4, nome: "A confeitaria", curto: "Confeitaria", icone: "🎂" },
  { n: 5, nome: "No mundo", curto: "No mundo", icone: "🌍" },
  { n: 6, nome: "Desafio do chefão", curto: "Desafio", icone: "🐉" },
  { n: 7, nome: "Resumo", curto: "Resumo", icone: "📌" },
];
const QUESTOES: Questao[] = [
  { cena: "1/2 = ?/6", texto: "Que número falta em 1/2 = ?/6?", op: ["2", "3", "4", "6"], certa: 1, hab: "complete",
    passos: ["2 × 3 = 6: o de baixo foi multiplicado por 3.", "Faça o mesmo em cima: 1 × 3.", "1/2 = 3/6."] },
  { cena: "🍫 2/4 · 🍫 1/2", texto: "Duas barras iguais: uma tem 2/4 comidos, a outra 1/2. Qual tem mais comido?", op: ["2/4", "1/2", "As duas o mesmo tanto"], certa: 2, hab: "equiv",
    passos: ["Corte cada metade em 2.", "1/2 vira 2/4.", "É o mesmo tanto."] },
  { cena: "1/3 · 1/5", texto: "Qual fração é maior: 1/3 ou 1/5?", op: ["1/3", "1/5", "São iguais"], certa: 0, hab: "comparar",
    passos: ["Os dois têm 1 pedaço.", "Quem divide em menos partes tem pedaços maiores.", "1/3 é maior que 1/5."] },
  { cena: "2/3 de 15", texto: "Quanto é 2/3 de 15?", op: ["5", "10", "13", "30"], certa: 1, hab: "quantidade",
    passos: ["15 ÷ 3 = 5 em cada terço.", "Dois terços: 2 × 5.", "2/3 de 15 = 10."] },
  { cena: "1/4 · 1/2 · 1/3", texto: "Qual é a ordem do menor para o maior?", op: ["1/2, 1/3, 1/4", "1/4, 1/3, 1/2", "1/3, 1/4, 1/2"], certa: 1, hab: "comparar",
    passos: ["Todas têm 1 pedaço.", "Mais partes, pedaço menor.", "1/4 < 1/3 < 1/2."] },
];
const ITENS = [
  { t: "Frações equivalentes", f: "1/2 = 2/4 = 4/8", ex: "Mesmo tanto, com mais pedaços menores." },
  { t: "Como achar", f: "× o mesmo número", ex: "Multiplique em cima e embaixo: 1/3 = 2/6." },
  { t: "Mesmo denominador", f: "3/8 > 2/8", ex: "Pedaços iguais: ganha quem tem mais." },
  { t: "Mesmo numerador", f: "1/3 > 1/5", ex: "Menos partes, pedaços maiores." },
  { t: "Fração de quantidade", f: "2/3 de 12 = 8", ex: "Divida por 3, multiplique por 2." },
  { t: "Comparar com a metade", f: "3/8 < 1/2 < 5/8", ex: "A metade de 8 é 4: use como régua." },
];
const PEGADINHAS = [
  { cor: "#f7d65a", d: "1/5 não é maior que 1/3 só porque 5 é maior que 3: com 5 partes, cada pedaço é menor." },
  { cor: "#f4a6c0", d: "Para achar uma fração equivalente, multiplique em cima E embaixo pelo mesmo número. Somar não vale: 1/2 não é 2/3." },
  { cor: "#a9d3f5", d: "Mais pedaços não quer dizer mais comida: 4/8 e 1/2 são o mesmo tanto." },
];
const HABS: Record<string, string> = { equiv: "Frações equivalentes", complete: "Completar a equivalência", comparar: "Comparar frações", quantidade: "Fração de quantidade", estacao: "Confeitaria", mundo: "Frações no mundo", lab: "Oficina" };

export default function MetadeViva() {
  return (
    <Shell chave="viva-metade-e-dois-quartos" titulo="Metade é Dois Quartos · Matemática · 4º ano" telas={TELAS} materia="mat" nomeFase="Metade é Dois Quartos">
      {(t) => (
        <>
          {t === 1 && <Capa telas={TELAS} />}
          {t === 2 && <Laboratorio />}
          {t === 3 && <Treino />}
          {t === 4 && <Estacao />}
          {t === 5 && <NoMundo />}
          {t === 6 && <Desafio chefe="o Dragão Fatiador" emoji="🐉" sub="Ele corta tudo em pedaços diferentes para confundir. Mostre que o tanto é o mesmo!" questoes={QUESTOES} ouvir />}
          {t === 7 && <Resumo titulo="Metade é Dois Quartos" itens={ITENS} pegadinhas={PEGADINHAS} habs={HABS} totalMissoes={9}
            links={[["/apostilas/metade-e-dois-quartos", "📘 Apostila Metade é Dois Quartos"], ["/trilhas/matematica/4-ano#tema-2", "🗺️ A fase 2 na trilha de Matemática do 4º ano"], ["/vivas", "✨ Outros Laboratórios"]]} />}
        </>
      )}
    </Shell>
  );
}
