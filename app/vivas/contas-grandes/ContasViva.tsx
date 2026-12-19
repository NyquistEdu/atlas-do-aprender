"use client";
import Shell, { type Tela } from "@/components/viva/Shell";
import { Desafio, Resumo, type Questao } from "@/components/viva/Comuns";
import { Capa, Estacao, Laboratorio, NoMundo, Treino } from "./Telas";

const TELAS: Tela[] = [
  { n: 1, nome: "Capa", curto: "Capa", icone: "✨" },
  { n: 2, nome: "Oficina", curto: "Oficina", icone: "🧪" },
  { n: 3, nome: "Treino relâmpago", curto: "Treino", icone: "⚡" },
  { n: 4, nome: "A fábrica de caixas", curto: "Fábrica", icone: "🏭" },
  { n: 5, nome: "No mundo", curto: "No mundo", icone: "🌍" },
  { n: 6, nome: "Desafio do chefão", curto: "Desafio", icone: "🦍" },
  { n: 7, nome: "Resumo", curto: "Resumo", icone: "📌" },
];
const QUESTOES: Questao[] = [
  { cena: "26 × 3", texto: "Quanto é 26 × 3?", op: ["68", "78", "618", "29"], certa: 1, hab: "separar",
    passos: ["Separe: 26 = 20 + 6.", "20 × 3 = 60 e 6 × 3 = 18.", "60 + 18 = 78."] },
  { cena: "40 × 7", texto: "Quanto é 40 × 7?", op: ["28", "47", "280", "2 800"], certa: 2, hab: "dezenas",
    passos: ["4 × 7 = 28.", "40 é 4 dezenas.", "Acrescente o zero: 280."] },
  { cena: "75 ÷ 5", texto: "Quanto é 75 ÷ 5?", op: ["13", "15", "25", "70"], certa: 1, hab: "dividir",
    passos: ["Separe: 75 = 50 + 25.", "50 ÷ 5 = 10 e 25 ÷ 5 = 5.", "10 + 5 = 15. Confira: 15 × 5 = 75."] },
  { cena: "📦 = 24 🖍️", texto: "Uma caixa tem 24 lápis de cor. Quantos lápis há em 4 caixas?", op: ["28", "86", "96", "84"], certa: 2, hab: "proporcao",
    passos: ["São 4 caixas iguais: 24 × 4.", "20 × 4 = 80 e 4 × 4 = 16.", "80 + 16 = 96 lápis."] },
  { cena: "🚐 = 9 lugares", texto: "50 crianças vão passear em vans de 9 lugares. Quantas vans são necessárias?", op: ["5", "6", "7", "9"], certa: 1, hab: "dividir",
    passos: ["5 vans levam 45 crianças.", "Sobram 5 crianças sem lugar.", "Precisa de mais uma van: 6."] },
];
const ITENS = [
  { t: "Separar em pedaços", f: "23 × 4 = 20 × 4 + 3 × 4", ex: "Dezenas e unidades: 80 + 12 = 92." },
  { t: "Vezes dezenas", f: "40 × 7 = 280", ex: "Faça 4 × 7 = 28 e acrescente o zero." },
  { t: "Retângulo", f: "fileiras × colunas", ex: "A multiplicação vira um retângulo de quadradinhos." },
  { t: "Dividir em pedaços", f: "84 ÷ 4 = 80 ÷ 4 + 4 ÷ 4", ex: "20 + 1 = 21." },
  { t: "Conferir", f: "21 × 4 = 84", ex: "A multiplicação confere a divisão." },
  { t: "Proporção", f: "1 caixa: 12 · 5 caixas: 60", ex: "Se uma tem 12, cinco têm 5 × 12." },
];
const PEGADINHAS = [
  { cor: "#f7d65a", d: "23 × 4 não é 20 × 4 + 3. As duas partes precisam ser multiplicadas: 20 × 4 + 3 × 4." },
  { cor: "#f4a6c0", d: "Quando sobra na divisão, pense na pergunta: 50 crianças em vans de 9 precisam de 6 vans, não de 5." },
  { cor: "#a9d3f5", d: "Ao multiplicar por 40, não esqueça o zero: 40 × 7 é 280, não 28." },
];
const HABS: Record<string, string> = { separar: "Separar e multiplicar", dezenas: "Vezes dezenas", dividir: "Dividir", proporcao: "Proporção", estacao: "Fábrica de caixas", mundo: "Contas no mundo", lab: "Oficina" };

export default function ContasViva() {
  return (
    <Shell chave="viva-contas-grandes" titulo="Contas Grandes · Matemática · 4º ano" telas={TELAS} materia="mat" nomeFase="Contas Grandes">
      {(t) => (
        <>
          {t === 1 && <Capa telas={TELAS} />}
          {t === 2 && <Laboratorio />}
          {t === 3 && <Treino />}
          {t === 4 && <Estacao />}
          {t === 5 && <NoMundo />}
          {t === 6 && <Desafio chefe="o Gorila das Contas" emoji="🦍" sub="Ele só deixa passar quem faz contas grandes em pedaços!" questoes={QUESTOES} ouvir />}
          {t === 7 && <Resumo titulo="Contas Grandes" itens={ITENS} pegadinhas={PEGADINHAS} habs={HABS} totalMissoes={9}
            links={[["/apostilas/contas-grandes-sem-medo", "📘 Apostila Contas Grandes sem Medo"], ["/trilhas/matematica/4-ano#tema-1", "🗺️ A fase 1 na trilha de Matemática do 4º ano"], ["/vivas", "✨ Outros Laboratórios"]]} />}
        </>
      )}
    </Shell>
  );
}
