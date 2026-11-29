"use client";
import Shell, { type Tela } from "@/components/viva/Shell";
import { Desafio, Resumo, type Questao } from "@/components/viva/Comuns";
import { Capa, Estacao, Laboratorio, NoMundo, Treino } from "./Telas";

const TELAS: Tela[] = [
  { n: 1, nome: "Capa", curto: "Capa", icone: "✨" },
  { n: 2, nome: "Laboratório", curto: "Laboratório", icone: "🧪" },
  { n: 3, nome: "Treino relâmpago", curto: "Treino", icone: "⚡" },
  { n: 4, nome: "A estação das letras", curto: "Estação", icone: "🚂" },
  { n: 5, nome: "No mundo", curto: "No mundo", icone: "🌍" },
  { n: 6, nome: "Desafio do chefão", curto: "Desafio", icone: "🌪️" },
  { n: 7, nome: "Resumo", curto: "Resumo", icone: "📌" },
];

const QUESTOES: Questao[] = [
  { cena: "🐸", texto: "Com que letra começa a palavra SAPO?", op: ["S", "P", "A", "Z"], certa: 0, hab: "inicial",
    passos: ["Fale devagar e estique o começo: sss… apo.", "O som sss é da letra S.", "SAPO começa com S!"] },
  { cena: "🔠", texto: "Esta letra pequena é qual letra grande?  b", op: ["D", "B", "P", "Q"], certa: 1, hab: "minuscula",
    passos: ["Olhe a barriguinha: ela fica do lado direito, embaixo.", "Essa é a letra b minúscula.", "b pequeno é o B grande, de bola!"] },
  { cena: "🦛", texto: "HIPOPÓTAMO começa com o som do I. Mas qual é a primeira letra?", op: ["I", "O", "H", "P"], certa: 2, hab: "inicial",
    passos: ["Escutamos i… mas tem uma letra antes que não faz som.", "Essa letra é o H, que se chama agá.", "HIPOPÓTAMO começa com H, uma letra muda!"] },
  { cena: "🎵", texto: "Qual destas letras é uma vogal?", op: ["M", "E", "T", "R"], certa: 1, hab: "vogal",
    passos: ["As vogais são só cinco: A, E, I, O, U.", "Procure uma delas entre as opções.", "E é vogal!"] },
  { cena: "🔤", texto: "Qual palavra começa com a letra M?", op: ["🐒 macaco", "🦆 pato", "⚽ bola", "🍇 uva"], certa: 0, hab: "figura",
    passos: ["O M faz mmm, de boca fechada.", "Escute o começo de cada palavra.", "Mmm… macaco começa com M!"] },
];
const ITENS = [
  { t: "Nome e som", f: "cada letra tem os dois", ex: "A letra M se chama eme, mas o som dela é mmm. Para ler, usamos o som." },
  { t: "Maiúscula e minúscula", f: "a mesma letra, dois jeitos", ex: "A e a, B e b, M e m: grande e pequena, mesma letra." },
  { t: "Vogais", f: "A, E, I, O, U", ex: "A boca fica aberta e o som sai sozinho. Toda sílaba tem uma vogal." },
  { t: "Consoantes", f: "as outras 21 letras", ex: "B, C, D, F, G… Elas quase sempre andam junto com uma vogal: BA, MA, PA." },
  { t: "O som do começo", f: "diz a primeira letra", ex: "Pato começa com p… então a primeira letra é P." },
  { t: "Letras curiosas", f: "H, K, W e Y", ex: "O H sozinho não tem som (hipopótamo). K, W e Y aparecem em nomes e palavras de outras línguas." },
];
const PEGADINHAS = [
  { cor: "#f7d65a", d: "b, d, p e q parecem iguais, mas a barriguinha muda de lado ou de altura. Olhe com calma!" },
  { cor: "#f4a6c0", d: "O H não tem som: HORA e ORA soam igual. A letra está lá, mas não se ouve." },
  { cor: "#a9d3f5", d: "C e G mudam de som: CASA e CEBOLA, GATO e GELO. A letra é a mesma, o som muda com a vogal." },
];
const HABS: Record<string, string> = { inicial: "Som do começo", figura: "Letra e figura", minuscula: "Maiúscula e minúscula", vogal: "Vogais e consoantes", estacao: "Achar a letra", mundo: "Letras no mundo", lab: "Laboratório" };

export default function LetrasViva() {
  return (
    <Shell chave="viva-ouvir-as-letras" titulo="Ouvir as Letras · Português · Alfabetização" telas={TELAS} materia="por" nomeFase="Ouvir as Letras">
      {(t) => (
        <>
          {t === 1 && <Capa telas={TELAS} />}
          {t === 2 && <Laboratorio />}
          {t === 3 && <Treino />}
          {t === 4 && <Estacao />}
          {t === 5 && <NoMundo />}
          {t === 6 && <Desafio chefe="o Embaralha-Letras" emoji="🌪️" sub="Ele bagunçou o alfabeto! Escute e ponha cada letra no lugar." questoes={QUESTOES} ouvir />}
          {t === 7 && <Resumo titulo="Ouvir as Letras" itens={ITENS} pegadinhas={PEGADINHAS} habs={HABS} totalMissoes={9}
            links={[["/apostilas/ouvir-as-letras", "📘 Apostila Ouvir as Letras (alfabeto ilustrado e traçado)"], ["/apostilas/treino-ouvir-as-letras", "📝 Treino Diário · Ouvir as Letras (grátis)"], ["/trilhas/portugues/1-ano#tema-2", "🗺️ A fase 2 na trilha de Português da Alfabetização"], ["/vivas", "✨ Outras Fases Vivas"]]} />}
        </>
      )}
    </Shell>
  );
}
