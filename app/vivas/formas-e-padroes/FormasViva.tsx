"use client";
import Shell, { type Tela } from "@/components/viva/Shell";
import { Desafio, Resumo, type Questao } from "@/components/viva/Comuns";
import { Capa, Estacao, Laboratorio, NoMundo, Treino } from "./Telas";

const TELAS: Tela[] = [
  { n: 1, nome: "Capa", curto: "Capa", icone: "✨" },
  { n: 2, nome: "Oficina", curto: "Oficina", icone: "🧪" },
  { n: 3, nome: "Treino relâmpago", curto: "Treino", icone: "⚡" },
  { n: 4, nome: "O colar de contas", curto: "Colar", icone: "📿" },
  { n: 5, nome: "No mundo", curto: "No mundo", icone: "🌍" },
  { n: 6, nome: "Desafio do chefão", curto: "Desafio", icone: "🤖" },
  { n: 7, nome: "Resumo", curto: "Resumo", icone: "📌" },
];

const QUESTOES: Questao[] = [
  { cena: "🔺", texto: "Quantos lados tem o triângulo?", op: ["2", "3", "4", "5"], certa: 1, hab: "lados",
    passos: ["Passe o dedo em cada lado.", "Conte: um, dois, três.", "O triângulo tem 3 lados e 3 pontas."] },
  { cena: "🟦 ↻ 🔷", texto: "O robô girou um quadrado até ele ficar de ponta. Que forma ele é agora?", op: ["Triângulo", "Quadrado", "Círculo", "Retângulo"], certa: 1, hab: "nome",
    passos: ["Girar não muda os lados.", "Continuam 4 lados do mesmo tamanho.", "Continua sendo um quadrado!"] },
  { cena: "🔴 🟦 🔴 🟦 🔴 ❓", texto: "Qual forma vem depois?", op: ["🔴", "🟦", "🔺", "🟡"], certa: 1, hab: "padrao",
    passos: ["Ache a parte que se repete: 🔴 🟦.", "Depois do 🔴 sempre vem 🟦.", "Então vem 🟦!"] },
  { cena: "🚪", texto: "A porta tem dois lados compridos e dois lados curtos. Que forma ela tem?", op: ["Quadrado", "Retângulo", "Triângulo", "Círculo"], certa: 1, hab: "quadret",
    passos: ["Tem 4 lados: é quadrado ou retângulo.", "Os lados não são todos iguais.", "Dois compridos e dois curtos: retângulo!"] },
  { cena: "🔺 🔺 🟡 🔺 🔺 🟡 🔺 🔺 ❓", texto: "O que vem depois?", op: ["🔺", "🟡", "🟦", "🔴"], certa: 1, hab: "padrao",
    passos: ["A parte que se repete é 🔺 🔺 🟡.", "Já vieram dois triângulos.", "Agora vem 🟡!"] },
];
const ITENS = [
  { t: "Círculo", f: "redondo", ex: "Sem lados e sem pontas, como a moeda e o prato." },
  { t: "Triângulo", f: "3 lados · 3 pontas", ex: "Grande, fino ou de ponta-cabeça: continua triângulo." },
  { t: "Quadrado", f: "4 lados iguais", ex: "Todos os lados do mesmo tamanho e os cantos retinhos." },
  { t: "Retângulo", f: "4 lados: 2 compridos e 2 curtos", ex: "Como a porta, o livro e o celular." },
  { t: "Girou, continua igual", f: "a forma não muda", ex: "O quadrado de ponta continua quadrado." },
  { t: "Padrão", f: "a parte que se repete", ex: "🔴 🟦 🔴 🟦: a parte é 🔴 🟦. Depois do 🔴 vem 🟦." },
];
const PEGADINHAS = [
  { cor: "#f7d65a", d: "O quadrado de ponta não vira outra forma: girar não muda os lados. Continua quadrado." },
  { cor: "#f4a6c0", d: "Todo quadrado tem 4 lados, mas nem toda forma de 4 lados é quadrado: o retângulo tem lados de tamanhos diferentes." },
  { cor: "#a9d3f5", d: "Num padrão, ache primeiro a parte que se repete. Em 🔺 🔺 🟡, a parte tem 3 contas, não 2." },
];
const HABS: Record<string, string> = { nome: "Nomes das formas", lados: "Lados e pontas", quadret: "Quadrado ou retângulo", padrao: "Padrões", estacao: "Colar de contas", mundo: "Formas no mundo", lab: "Oficina" };

export default function FormasViva() {
  return (
    <Shell chave="viva-formas-e-padroes" titulo="Formas e Padrões · Matemática · Alfabetização" telas={TELAS} materia="mat" nomeFase="Formas e Padrões">
      {(t) => (
        <>
          {t === 1 && <Capa telas={TELAS} />}
          {t === 2 && <Laboratorio />}
          {t === 3 && <Treino />}
          {t === 4 && <Estacao />}
          {t === 5 && <NoMundo />}
          {t === 6 && <Desafio chefe="o Robô Quadradão" emoji="🤖" sub="Ele gira as formas e embaralha os colares! Responda para desligá-lo." questoes={QUESTOES} ouvir />}
          {t === 7 && <Resumo titulo="Formas e Padrões" itens={ITENS} pegadinhas={PEGADINHAS} habs={HABS} totalMissoes={9}
            links={[["/apostilas/formas-e-padroes", "📘 Apostila Formas e Padrões (com Tangram para recortar)"], ["/trilhas/matematica/1-ano#tema-4", "🗺️ A fase 4 na trilha de Matemática da Alfabetização"], ["/vivas", "✨ Outros Laboratórios"]]} />}
        </>
      )}
    </Shell>
  );
}
