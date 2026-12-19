"use client";
import Shell, { type Tela } from "@/components/viva/Shell";
import { Desafio, Resumo, type Questao } from "@/components/viva/Comuns";
import { Capa, Estacao, Laboratorio, NoMundo, Treino } from "./Telas";

const TELAS: Tela[] = [
  { n: 1, nome: "Capa", curto: "Capa", icone: "✨" },
  { n: 2, nome: "Oficina", curto: "Oficina", icone: "🧪" },
  { n: 3, nome: "Treino relâmpago", curto: "Treino", icone: "⚡" },
  { n: 4, nome: "O caixa do mercadinho", curto: "Caixa", icone: "🛒" },
  { n: 5, nome: "No mundo", curto: "No mundo", icone: "🌍" },
  { n: 6, nome: "Desafio do chefão", curto: "Desafio", icone: "🦝" },
  { n: 7, nome: "Resumo", curto: "Resumo", icone: "📌" },
];
const QUESTOES: Questao[] = [
  { cena: "3 reais e 5 centavos", texto: "Como se escreve 3 reais e 5 centavos?", op: ["R$ 3,5", "R$ 3,05", "R$ 3,50", "R$ 35,00"], certa: 1, hab: "contar",
    passos: ["Os centavos têm sempre 2 algarismos.", "5 centavos = 05.", "R$ 3,05."] },
  { cena: "0,8 · 0,45", texto: "Qual é maior: 0,8 ou 0,45?", op: ["0,8", "0,45", "São iguais"], certa: 0, hab: "comparar",
    passos: ["Iguale as casas: 0,8 = 0,80.", "80 centésimos e 45 centésimos.", "0,8 é maior."] },
  { cena: "🧾 R$ 2,75 + R$ 1,50", texto: "Quanto dá R$ 2,75 + R$ 1,50?", op: ["R$ 3,25", "R$ 4,25", "R$ 4,15", "R$ 3,75"], certa: 1, hab: "somar",
    passos: ["Reais: 2 + 1 = 3.", "Centavos: 75 + 50 = 125 = 1 real e 25 centavos.", "3 + 1,25 = R$ 4,25."] },
  { cena: "💵 R$ 10 · 🧃 R$ 6,40", texto: "Comprei um suco de R$ 6,40 e paguei com R$ 10. Qual é o troco?", op: ["R$ 4,60", "R$ 3,60", "R$ 4,40", "R$ 3,40"], certa: 1, hab: "troco",
    passos: ["De 6,40 até 7,00 faltam 60 centavos.", "De 7,00 até 10,00 faltam 3 reais.", "Troco: R$ 3,60."] },
  { cena: "▦ 0,3", texto: "Na grade de 100, quantos quadradinhos mostram 0,3?", op: ["3", "30", "300", "13"], certa: 1, hab: "comparar",
    passos: ["0,3 são 3 décimos.", "Cada décimo é uma coluna de 10.", "3 × 10 = 30 quadradinhos."] },
];
const ITENS = [
  { t: "O real", f: "R$ 1,00 = 100 centavos", ex: "4 moedas de 25 centavos formam 1 real." },
  { t: "Décimo", f: "0,1 = 1/10", ex: "Uma coluna da grade, 10 centavos." },
  { t: "Centésimo", f: "0,01 = 1/100", ex: "Um quadradinho da grade, 1 centavo." },
  { t: "O zero conta", f: "3,05 ≠ 3,5", ex: "3 reais e 5 centavos não é 3 reais e 50." },
  { t: "Comparar", f: "0,8 = 0,80 > 0,45", ex: "Iguale as casas antes de comparar." },
  { t: "Troco", f: "pago − preço", ex: "Conte do preço até o valor pago." },
];
const PEGADINHAS = [
  { cor: "#f7d65a", d: "0,45 não é maior que 0,8 só porque tem mais algarismos: 0,8 = 0,80." },
  { cor: "#f4a6c0", d: "5 centavos se escreve R$ 0,05, com zero. R$ 0,5 seria 50 centavos." },
  { cor: "#a9d3f5", d: "Nas contas, alinhe vírgula embaixo de vírgula: centavos com centavos, reais com reais." },
];
const HABS: Record<string, string> = { contar: "Contar dinheiro", comparar: "Comparar decimais", somar: "Somar preços", troco: "Troco", estacao: "Caixa do mercadinho", mundo: "Decimais no mundo", lab: "Oficina" };

export default function CentavosViva() {
  return (
    <Shell chave="viva-centavos-e-virgulas" titulo="Centavos e Vírgulas · Matemática · 4º ano" telas={TELAS} materia="mat" nomeFase="Centavos e Vírgulas">
      {(t) => (
        <>
          {t === 1 && <Capa telas={TELAS} />}
          {t === 2 && <Laboratorio />}
          {t === 3 && <Treino />}
          {t === 4 && <Estacao />}
          {t === 5 && <NoMundo />}
          {t === 6 && <Desafio chefe="o Guaxinim do Troco" emoji="🦝" sub="Ele tenta passar troco errado. Confira cada centavo!" questoes={QUESTOES} ouvir />}
          {t === 7 && <Resumo titulo="Centavos e Vírgulas" itens={ITENS} pegadinhas={PEGADINHAS} habs={HABS} totalMissoes={9}
            links={[["/apostilas/centavos-e-virgulas", "📘 Apostila Centavos e Vírgulas"], ["/trilhas/matematica/4-ano#tema-3", "🗺️ A fase 3 na trilha de Matemática do 4º ano"], ["/vivas", "✨ Outros Laboratórios"]]} />}
        </>
      )}
    </Shell>
  );
}
