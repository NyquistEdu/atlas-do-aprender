"use client";
import dynamic from "next/dynamic";
import { VivaAlfa, type DadosAlfa, type MissaoAlfa } from "@/components/viva/Alfa";
import EstacaoPecas, { type RodadaPecas } from "@/components/viva/EstacaoPecas";
import type { Bloco, CenaBlocos } from "@/components/viva/blocos";

const Blocos3D = dynamic(() => import("@/components/viva/Blocos3D"), { ssr: false, loading: () => <div className="viva-3d carregando" style={{ height: 380 }}>carregando os blocos 3D…</div> });
const b = (t: string, c: Bloco["c"] = "azul", e?: string): Bloco => ({ t, c, e });
const V: Bloco = { t: "?", vazio: true };
const C = (linhas: Bloco[][], rotulo?: string, legenda?: string): CenaBlocos => ({ linhas, rotulo, legenda });
const nada = { itens: [], marca: [] };
/* Rascunhos escritos para este Laboratório. Rosa: precisa de revisão. Verde: revisado. */
const e = (t: string) => b(t, "rosa"), o = (t: string) => b(t, "verde");
const CENAS: CenaBlocos[][] = [
  [C([[e("Os gato"), e("miou.")]]), C([[o("Os gatos"), e("miou.")]]), C([[o("Os gatos"), o("miaram.")]], "passado a limpo")],
  [C([[b("O livro"), b("das meninas", "cinza"), V]]), C([[b("O livro", "amarelo"), b("das meninas", "cinza"), V]], "quem sumiu?"), C([[b("O livro", "amarelo"), b("das meninas", "cinza"), o("sumiu.")]])],
  [C([[b("O cachorro fugiu.")], [e("O cachorro correu.")], [e("O cachorro voltou.")]]), C([[b("O cachorro fugiu.")], [o("Ele correu.")], [e("O cachorro voltou.")]]), C([[b("O cachorro fugiu.")], [o("Ele correu.")], [o("O fujão voltou.")]])],
  [C([[b("Fui à praia"), e("e aí"), b("nadei"), e("e aí"), b("comi.")]]), C([[b("Fui à praia"), o("."), o("Depois,"), b("nadei"), e("e aí"), b("comi.")]]), C([[b("Fui à praia"), o("."), o("Depois,"), b("nadei"), o("e"), b("comi.")]])],
  [C([[b("1. sentido"), V], [V, V]]), C([[b("1. sentido"), b("2. organização", "amarelo")], [V, V]]), C([[b("1. sentido"), b("2. organização", "amarelo")], [b("3. frases", "verde"), V]]), C([[b("1. sentido"), b("2. organização", "amarelo")], [b("3. frases", "verde"), b("4. palavras", "rosa")]])],
];
const MISSOES: MissaoAlfa[] = [
  { ...nada, id: "tl-concorda", hist: "No rascunho está escrito: Os gato miou. Leia em voz alta. O que soa estranho na escrita?", dica: "OS avisa: é mais de um.", passos: [
    { p: "OS pede plural. Como fica o nome?", op: ["Os gatos", "O gatos", "Os gato"], certa: "Os gatos", diz: "O artigo e o substantivo combinam." }, { p: "Quem miou? Os gatos. Então o verbo é…", op: ["miaram", "miou", "miamos"], certa: "miaram", diz: "Sujeito no plural, verbo no plural." }], fim: "Artigo, nome e verbo combinam: Os gatos miaram." },
  { ...nada, id: "tl-sujeito", hist: "Aqui mora uma armadilha: O livro das meninas… sumiu ou sumiram?", dica: "Pergunte ao verbo: quem sumiu?", passos: [
    { p: "Quem sumiu?", op: ["o livro", "as meninas"], certa: "o livro", diz: "DAS MENINAS só conta de quem é o livro." }, { p: "Então escrevemos…", op: ["sumiu", "sumiram"], certa: "sumiu", diz: "Um livro só: sumiu." }], fim: "O verbo combina com o sujeito, não com a palavra mais perto." },
  { ...nada, id: "tl-repete", hist: "O cachorro, o cachorro, o cachorro… O leitor já entendeu quem é!", dica: "Troque por pronome ou por outra expressão.", passos: [
    { p: "Troque a segunda repetição por um pronome.", op: ["Ele", "Ela", "Nós"], certa: "Ele", diz: "ELE retoma O CACHORRO." }, { p: "Na terceira, uma expressão que combine com um cão que escapou:", op: ["O fujão", "O gato", "A escola"], certa: "O fujão", diz: "O FUJÃO é o mesmo cachorro, dito de outro jeito." }], fim: "Pronomes e sinônimos evitam a repetição." },
  { ...nada, id: "tl-eai", hist: "Fui à praia e aí nadei e aí comi. Na conversa funciona; no texto, cansa.", dica: "Ponto, vírgula e palavras de tempo.", passos: [
    { p: "Como arrumar o primeiro E AÍ?", op: ["pôr ponto e começar com Depois,", "repetir mais uma vez", "apagar a praia"], certa: "pôr ponto e começar com Depois,", diz: "Fui à praia. Depois, nadei…" }, { p: "E o segundo?", op: ["trocar por E", "trocar por MAS", "pôr interrogação"], certa: "trocar por E", diz: "Depois, nadei e comi." }], fim: "Frase longa demais? Corte com ponto." },
  { ...nada, id: "tl-etapas", hist: "Quem revisa tudo ao mesmo tempo deixa escapar. Faça uma leitura para cada coisa. Primeiro: o texto faz sentido?", dica: "Do maior para o menor.", passos: [
    { p: "Na segunda leitura, olhamos…", op: ["a organização: parágrafos e ordem", "a cor da caneta", "o tamanho da letra"], certa: "a organização: parágrafos e ordem", diz: "Começo, meio, fim e parágrafos." }, { p: "Na terceira, as frases. O que conferir?", op: ["concordância e repetições", "a capa", "o nome da escola"], certa: "concordância e repetições", diz: "Sujeito e verbo combinam? Há repetição?" }, { p: "Por que as palavras ficam por último?", op: ["para não corrigir o que ainda vai ser apagado", "porque não importam", "porque são fáceis"], certa: "para não corrigir o que ainda vai ser apagado", diz: "Ortografia, acentos e pontuação fecham a revisão." }], fim: "Sentido, organização, frases e palavras." },
];
const R = (pedido: string, p: string, extras: string[], explica: string): RodadaPecas => ({ pedido, certas: p.split("|"), extras, explica, dica: "Pergunte ao verbo: quem? E veja se as palavras do grupo combinam." });
const RODADAS = [
  R("Passe a limpo: “As menina jogou bola.”", "As meninas|jogaram|bola.", ["jogou", "As menina"], "As meninas jogaram: tudo no plural."), R("Passe a limpo: “A caixa de lápis caíram.”", "A caixa|de lápis|caiu.", ["caíram."], "Quem caiu? A caixa, uma só."), R("Passe a limpo: “Nós foi ao cinema.”", "Nós|fomos|ao cinema.", ["foi"], "NÓS combina com FOMOS."),
  R("Passe a limpo: “Comprei dois pão quentinho.”", "Comprei|dois|pães|quentinhos.", ["pão", "quentinho."], "Pão, pães. O adjetivo acompanha: quentinhos."), R("Passe a limpo: “Chegou as cartas da vovó.”", "Chegaram|as cartas|da vovó.", ["Chegou"], "Quem chegou? As cartas: chegaram."), R("Passe a limpo: “A gente vamos à praia.”", "A gente|vai|à praia.", ["vamos"], "A GENTE pede verbo no singular: vai."),
];
const Estacao = () => <EstacaoPecas titulo="Jogo de contexto: a redação do jornal" sub="O jornal da turma sai hoje e as frases vieram com erro. Monte cada uma do jeito certo; as peças erradas ficam de fora." icone="🗞️" aoVivo="Blocos em 3D · passe a limpo" rodadas={RODADAS} colunas={2} cena={(s, n) => <Blocos3D cena={C([Array.from({ length: Math.max(3, s.length) }, (_, i) => (s[i] ? b(s[i], "verde") : V))])} altura={380} key={n} />} />;
const CAPA = [{ ...CENAS[0][0], legenda: "O rascunho: algo não combina." }, { ...CENAS[0][2], rotulo: undefined, legenda: "Passado a limpo: tudo combina." }, { ...CENAS[2][2], legenda: "Pronomes e sinônimos no lugar da repetição." }, { ...CENAS[4][3], legenda: "Uma leitura para cada coisa." }];

const DADOS: DadosAlfa = {
  slug: "texto-passado-a-limpo", titulo: "Texto Passado a Limpo", kick: "Português · 5º ano · Fase 2", materia: "por", serie: "5º ano",
  formula: "rascunho → revisão → leitor", mao: "concordância, repetição, pontuação e palavras que confundem",
  desc: { 2: "frases em revisão, em 3D", 3: "4 jogos relâmpago", 4: "a redação do jornal", 5: "cartaz, mensagem, convite e dupla", 6: "5 desafios do chefão", 7: "resumo e pegadinhas" },
  telaEstacao: { nome: "Redação do jornal", curto: "Redação", icone: "🗞️" }, capa: [], capaCena: (leg) => <Blocos3D cena={CAPA[0]} casos={CAPA} onCaso={(c) => leg(c.legenda || "")} altura={420} />,
  oficina: { titulo: "Oficina: do rascunho ao texto limpo", sub: "Rosa precisa de revisão. Verde já está pronto para o leitor.", missoes: MISSOES, aoVivo: "Frases em 3D · revise", cena: (mi, pi) => <Blocos3D cena={CENAS[mi][Math.min(pi, CENAS[mi].length - 1)]} altura={380} /> },
  jogos: [
    { id: "verbo", titulo: "O verbo combina?", sub: "Pergunte: quem?", icone: "🏃", hab: "verbo", banco: [
      ["🐦", "Os pássaros da praça ___ cedo.", "cantam", ["canta", "cantamos"], "Quem canta? Os pássaros."], ["👧", "Eu e Lia ___ no mesmo time.", "jogamos", ["joga", "jogam"], "Eu e Lia = nós."], ["🔑", "O molho de chaves ___ na mesa.", "ficou", ["ficaram", "ficamos"], "Quem ficou? O molho."], ["🌟", "___ muitas estrelas no céu.", "Brilhavam", ["Brilhava", "Brilhamos"], "As estrelas brilhavam: vire a frase."], ["👨‍👩‍👧", "A turma ___ animada.", "chegou", ["chegaram", "chegamos"], "TURMA é uma só."]] },
    { id: "nome", titulo: "O grupo combina?", sub: "Gênero e número.", icone: "🎨", hab: "nome", banco: [
      ["🏠", "Qual está certa?", "as casas amarelas", ["as casa amarela", "as casas amarela"], "O S aparece em todas."], ["😴", "Ela está ___ cansada.", "meio", ["meia"], "MEIO = um pouco: não muda."], ["🍕", "Comi ___ pizza.", "meia", ["meio"], "MEIA = metade: combina com pizza."], ["✋", "O plural de MÃO é…", "mãos", ["mães", "mões"], "Mão, mãos."], ["💍", "O plural de ANEL é…", "anéis", ["anels", "anéu"], "Anel, anéis."]] },
    { id: "retoma", titulo: "Quem é quem?", sub: "Pronomes e sinônimos.", icone: "🔄", hab: "retoma", banco: [
      ["👵", "A vovó chegou. ___ trouxe bolo.", "Ela", ["Ele", "Elas"], "ELA retoma A VOVÓ."], ["🏖️", "Fomos à praia. ___ vimos um caranguejo.", "Lá", ["Ela", "Ele"], "LÁ retoma o lugar."], ["🐈", "“O gato sumiu. O bichano estava no telhado.” O bichano é…", "o gato", ["outro bicho", "o telhado"], "É outro nome para o gato."], ["❓", "“Bia e Lara brigaram porque ela pegou o lápis.” Qual é o problema?", "não dá para saber quem pegou", ["falta um ponto", "nenhum"], "ELA pode ser as duas: use o nome."]] },
    { id: "palavra", titulo: "Palavras que confundem", sub: "Mas ou mais? Mal ou mau?", icone: "🤯", hab: "palavra", banco: [
      ["➕", "Quero ___ suco.", "mais", ["mas"], "O contrário de menos: MAIS."], ["🔀", "Queria ir, ___ choveu.", "mas", ["mais"], "MAS = porém."], ["🐺", "O lobo ___ soprou a casa.", "mau", ["mal"], "O contrário de bom: MAU."], ["🤒", "Acordei passando ___.", "mal", ["mau"], "O contrário de bem: MAL."], ["🏡", "Moro aqui ___ dois anos.", "há", ["a"], "Tempo que passou: HÁ."], ["❔", "___ você riu?", "Por que", ["Porque"], "Pergunta: separado."]] },
  ],
  estacao: () => <Estacao />,
  mundo: { titulo: "No mundo: cartaz, mensagem, convite e dupla", sub: "Texto claro evita confusão. Acertar de primeira vale 3 estrelas.", selo: "revisão de verdade", mao: "Pegue um texto seu de alguns dias atrás. Faça quatro leituras, uma para cada coisa: sentido, organização, frases e palavras. Marque a lápis e passe a limpo só no fim.",
    situs: [
      { id: "cartaz", e: "🪧", titulo: "O cartaz", lido: "No cartaz: Vende-se bolos caseiro.", texto: <p className="g4-conta">bolos caseiro</p>, p: "Como fica o par BOLOS + CASEIRO?", op: ["bolos caseiros", "bolo caseiros", "está certo"], certa: "bolos caseiros", explica: "O adjetivo acompanha o substantivo. Na escrita formal, o verbo também vai para o plural: vendem-se bolos." },
      { id: "mensagem", e: "📱", titulo: "A mensagem", lido: "Mais eu já fui embora, escreveu Davi.", texto: <p className="g4-conta">Mais eu já fui embora.</p>, p: "O que ele queria escrever?", op: ["Mas", "Más", "Mais mesmo"], certa: "Mas", explica: "MAS = porém." },
      { id: "convite", e: "🎈", titulo: "O convite", lido: "O convite diz: Pedro e Rui convida você.", texto: <p className="g4-conta">Pedro e Rui convida você.</p>, p: "Como se corrige?", op: ["Pedro e Rui convidam você.", "Pedro e Rui convidamos você.", "Pedro e Rui convido você."], certa: "Pedro e Rui convidam você.", explica: "Pedro e Rui = eles: convidam." },
      { id: "dupla", e: "👯", titulo: "Revisão em dupla", lido: "Maya vai revisar o texto de Téo.", texto: <p>um texto do colega</p>, p: "Como ela pode ajudar melhor?", op: ["elogiar algo e dar poucas sugestões", "reescrever tudo sozinha", "rir dos erros"], certa: "elogiar algo e dar poucas sugestões", explica: "O texto é do autor: ele decide o que muda." }] },
  desafio: { chefe: "o Borrão", emoji: "🫟", sub: "Ele suja os textos com confusão! Passe tudo a limpo.", questoes: [
    { cena: "🏃", texto: "Qual está certa?", op: ["A lista de nomes sumiram.", "A lista de nomes sumiu.", "As lista sumiu."], certa: 1, hab: "verbo", passos: ["Quem sumiu?", "A lista, uma só.", "Sumiu!"] },
    { cena: "🎨", texto: "Comprei uma saia e uma blusa ___.", op: ["novas", "novo", "novos"], certa: 0, hab: "nome", passos: ["São duas peças: plural.", "As duas são femininas.", "Novas!"] },
    { cena: "🔄", texto: "Ana viu o filme e adorou ___.", op: ["a história", "o filme o filme", "eles"], certa: 0, hab: "retoma", passos: ["Repetir FILME cansa.", "ELES é plural e não combina.", "Adorou a história!"] },
    { cena: "🤯", texto: "Qual está certa?", op: ["Cheguei tarde por que choveu.", "Cheguei tarde, mais avisei.", "Cheguei tarde porque choveu."], certa: 2, hab: "palavra", passos: ["Resposta e explicação: junto.", "MAIS é quantidade.", "…porque choveu."] },
    { cena: "📋", texto: "Ao revisar, o que olhamos primeiro?", op: ["os acentos", "o sentido do texto", "a letra bonita"], certa: 1, hab: "palavra", passos: ["Do maior para o menor.", "Palavras ficam por último.", "O sentido!"] }] },
  resumo: { itens: [
    { t: "Revisar", f: "deixar claro para o leitor", ex: "Não é só caçar erros." }, { t: "Verbo", f: "combina com o sujeito", ex: "Pergunte: quem?" }, { t: "Nome", f: "manda no grupo", ex: "As casas amarelas." }, { t: "Repetição", f: "pronome ou sinônimo", ex: "O cachorro → ele → o fujão." }, { t: "Confundem", f: "mas = porém; mais ≠ menos", ex: "Mal ≠ bem; mau ≠ bom." }, { t: "Etapas", f: "sentido, organização, frases, palavras", ex: "Uma leitura para cada coisa." }],
    pegadinhas: [{ cor: "#f7d65a", d: "A caixa de lápis CAIU: quem caiu foi a caixa." }, { cor: "#f4a6c0", d: "A GENTE vai, NÓS vamos. Não misture os dois." }, { cor: "#a9d3f5", d: "Ela está MEIO cansada: meio não muda quando quer dizer um pouco." }],
    habs: { verbo: "Concordância verbal", nome: "Concordância nominal", retoma: "Pronomes e sinônimos", palavra: "Palavras que confundem", estacao: "Redação do jornal", mundo: "Revisão no mundo", lab: "Oficina" },
    links: [["/apostilas/texto-passado-a-limpo", "📘 Apostila Texto Passado a Limpo, com o treino diário"], ["/trilhas/portugues/5-ano#tema-2", "🗺️ A fase 2 na trilha de Português do 5º ano"], ["/vivas/pausa-e-ponto", "🔧 Laboratório Pausa e Ponto (3º ano)"], ["/vivas", "✨ Outros Laboratórios"]] },
};
export default function RevisaoViva() { return <VivaAlfa d={DADOS} />; }
