import { CENTRAL_GERADORES } from "./nucleo";

export const TITULO_GERADORES = "Geradores de Atividades Educativas Gratuitas para Imprimir";
export const DESCRICAO_GERADORES = "Crie atividades personalizadas de Matemática, tabuada, caligrafia, nome pontilhado, cruzadinha e outros jogos em poucos segundos.";
export const BNCC_GERADORES = "https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf";
export const AVISO_CONTA_GERADORES = "Para baixar ou imprimir o PDF, entre com seu e-mail. A conta é gratuita, igual à das apostilas.";
export const PRIVACIDADE_GERADORES = "Nos geradores, somamos ações como geração, download, impressão e cliques em materiais. Os totais podem incluir a opção de conteúdo, o ano escolar e a origem da visita. Nomes, palavras, frases, respostas e PDFs são processados no navegador e ficam fora dessa contagem.";

export const geradores = [
  { id: "matematica", slug: "atividades-de-matematica", nome: "Atividades de Matemática", titulo: "Gerador de Atividades de Matemática Grátis para Imprimir",
    descricao: "Crie listas de exercícios, problemas matemáticos e atividades personalizadas de acordo com o ano escolar.",
    publico: "1º ao 5º ano", cor: "#9a451c", fundo: "#fff0de", categoria: "Matemática",
    objetivo: "Praticar estratégias de cálculo e resolver problemas com números, medidas e situações do cotidiano.",
    aplicacao: "Use uma folha curta para sondar o que a turma já sabe. Peça que duas crianças expliquem estratégias diferentes para o mesmo problema.",
    exemplo: "No 2º ano, experimente uma lista de adição com números ausentes. No 4º ano, compare a conta armada com uma decomposição em dezenas e unidades.",
    habilidades: [["EF01MA07", "Compor e decompor números de até duas ordens"], ["EF02MA05", "Usar fatos básicos da adição e da subtração"], ["EF03MA07", "Interpretar parcelas iguais e arranjos retangulares"], ["EF04MA03", "Resolver problemas de adição e subtração"], ["EF05MA01", "Ler, escrever e ordenar números naturais"]],
    artigo: "como-criar-atividades-de-matematica", links: [["apostila", "/apostilas/juntar-e-tirar", "Apostila Juntar e Tirar"], ["trilha", "/trilhas", "Trilhas de aprendizagem"]] },
  { id: "caligrafia", slug: "caligrafia", nome: "Caligrafia Personalizada", titulo: "Gerador de Caligrafia Cursiva e Pontilhada Grátis para Imprimir",
    descricao: "Transforme nomes, palavras e frases em atividades de escrita com letra bastão ou cursiva.",
    publico: "1º e 2º ano", cor: "#633b85", fundo: "#f3ebfe", categoria: "Alfabetização",
    objetivo: "Distinguir os formatos das letras e praticar o traçado, a ligação entre minúsculas e o espaço entre palavras.",
    aplicacao: "Comece com palavras familiares. Mostre o movimento da caneta no papel, deixe a criança cobrir os pontos e convide-a a escrever uma vez na pauta livre.",
    exemplo: "Use a frase «O cachorro brinca no jardim.» com cursiva natural. Escolha a pauta de quatro linhas para observar as letras que descem abaixo da base.",
    habilidades: [["EF01LP11", "Relacionar letras de imprensa e cursivas, maiúsculas e minúsculas"], ["EF02LP07", "Escrever palavras, frases e textos curtos em imprensa e cursiva"]],
    artigo: "como-ensinar-letra-cursiva", links: [["viva", "/vivas/ouvir-as-letras", "Fase Viva Ouvir as Letras"], ["apostila", "/apostilas/ouvir-as-letras", "Apostila Ouvir as Letras"]] },
  { id: "palavras", slug: "caca-palavras", nome: "Caça-Palavras", titulo: "Gerador de Caça-Palavras Personalizado Grátis para Imprimir",
    descricao: "Crie caça-palavras personalizados com os assuntos e palavras que você quiser.",
    publico: "1º ao 5º ano", cor: "#1b6651", fundo: "#e7f6ea", categoria: "Leitura",
    objetivo: "Localizar sequências de letras, consolidar a grafia de palavras e retomar o vocabulário de um tema.",
    aplicacao: "Leia as palavras com o grupo antes de distribuir. Depois do jogo, peça que a criança escolha uma palavra e a use em uma frase.",
    exemplo: "Escolha Ortografia e mantenha o gabarito. Depois de localizar CHUVA e CHAVE, compare os sons e procure outras palavras escritas com CH.",
    habilidades: [["EF01LP08", "Relacionar partes sonoras de palavras a registros escritos"], ["EF01LP09", "Comparar sons de sílabas iniciais"]],
    artigo: "como-criar-caca-palavras-educativos", links: [["viva", "/vivas/brincar-com-as-palavras", "Fase Viva Brincar com as Palavras"], ["apostila", "/apostilas/ouvir-as-letras", "Apostila de alfabetização"], ["trilha", "/tematicas", "Apostilas temáticas"]] },
  { id: "bingo", slug: "bingo-matematico", nome: "Bingo Matemático", titulo: "Gerador de Bingo Matemático com Cartelas Grátis para Imprimir",
    descricao: "Gere cartelas diferentes para toda a turma e ensine Matemática brincando.",
    publico: "1º ao 5º ano", cor: "#265696", fundo: "#e6f1fd", categoria: "Jogo para a turma",
    objetivo: "Associar uma chamada ao seu resultado e ampliar a fluência de cálculo mental em situação de jogo.",
    aplicacao: "Combine o critério de vitória antes da rodada. Dê alguns segundos para o cálculo e deixe a turma explicar uma chamada após revelá-la.",
    exemplo: "Com uma cartela de multiplicação, a chamada 6 × 4 pode ser marcada no 24. Use o sorteador da própria versão para projetar cada chamada.",
    habilidades: [["EF02MA05", "Construir fatos básicos de adição e subtração"], ["EF03MA03", "Usar fatos básicos da adição e da multiplicação"]],
    artigo: "como-fazer-bingo-matematico", links: [["laboratorio", "/laboratorios/multiplicacao", "Laboratório da Multiplicação"], ["produto", "/loja/giragenio", "GiraGênio da Tabuada"], ["apostila", "/apostilas/tabuada-sem-decoreba", "Tabuada sem Decoreba"]] },
  { id: "fracoes", slug: "atividades-de-fracoes", nome: "Atividades de Frações", titulo: "Gerador de Atividades de Frações com Figuras e Gabarito",
    descricao: "Crie exercícios ilustrados de representação, comparação e equivalência de frações.",
    publico: "3º ao 5º ano", cor: "#9b4035", fundo: "#ffede8", categoria: "Matemática",
    objetivo: "Reconhecer as partes de um inteiro, interpretar a escrita fracionária e comparar representações de mesmo tamanho.",
    aplicacao: "Peça à criança que identifique primeiro o inteiro. Ao comparar frações, coloque os inteiros lado a lado e discuta o tamanho de cada parte.",
    exemplo: "No 5º ano, escolha equivalência e investigue por que 2/3 e 4/6 marcam o mesmo ponto numa reta numérica.",
    habilidades: [["EF03MA09", "Associar divisões exatas às ideias de metade, terça, quarta, quinta e décima partes"], ["EF04MA09", "Reconhecer frações unitárias usando a reta numérica"], ["EF05MA03", "Identificar e representar frações menores e maiores que a unidade"], ["EF05MA04", "Identificar frações equivalentes"], ["EF05MA05", "Comparar e ordenar números racionais positivos"]],
    artigo: "como-criar-atividades-de-fracoes-ilustradas", links: [["laboratorio", "/vivas/fracoes", "Laboratório de Frações"], ["viva", "/vivas/pedaco-por-pedaco", "Fase Viva Pedaço por Pedaço"], ["apostila", "/apostilas/pedaco-por-pedaco", "Apostila Pedaço por Pedaço"]] },
  { id: "nome", slug: "nome-pontilhado", nome: "Nome Pontilhado", titulo: "Gerador de Nome Pontilhado para Imprimir, com Crachá e Etiqueta",
    descricao: "Digite o nome da criança e imprima a folha para cobrir os pontos, o crachá e as etiquetas de caderno. Serve também para a turma inteira.",
    publico: "Educação Infantil e 1º ano", cor: "#7a3d5c", fundo: "#fdeaf2", categoria: "Alfabetização",
    objetivo: "Reconhecer o próprio nome, observar a ordem das letras e escrevê-lo com cada vez menos apoio.",
    aplicacao: "Leia o nome com a criança, apontando cada letra. Deixe-a cobrir os pontos sem pressa e só depois tentar sozinha nas linhas vazias.",
    exemplo: "Escreva os nomes da turma, um por linha. Cada criança recebe a sua folha, e os crachás e as etiquetas saem agrupados para recortar.",
    habilidades: [["EI03EF09", "Levantar hipóteses sobre a escrita e registrar palavras por escrita espontânea"], ["EF01LP11", "Relacionar letras de imprensa e cursivas, maiúsculas e minúsculas"]],
    artigo: "como-alfabetizar-meu-filho-em-casa", links: [["viva", "/vivas/escrever-o-nome", "Fase Viva Escrever o Nome"], ["apostila", "/apostilas/escrever-o-nome", "Apostila Escrever o Nome"]] },
  { id: "tabuada", slug: "tabuada", nome: "Tabuada para Imprimir", titulo: "Gerador de Tabuada para Imprimir: Contas, Cartões e Quadro",
    descricao: "Escolha as tabuadas que a criança precisa treinar e imprima contas misturadas, cartões de recortar, tabelas para completar ou para consulta.",
    publico: "2º ao 5º ano", cor: "#7d5200", fundo: "#fff5d6", categoria: "Matemática",
    objetivo: "Lembrar os fatos básicos da multiplicação e da divisão e perceber como uma conta ajuda a descobrir a outra.",
    aplicacao: "Treine poucas tabuadas por vez, em sessões curtas. Quando a criança travar, peça que parta de uma conta que ela já sabe, como 6 × 5 para chegar a 6 × 6.",
    exemplo: "Imprima os cartões das tabuadas do 2 ao 5 em frente e verso. Separe em dois montes: os que a criança responde na hora e os que ainda precisam voltar amanhã.",
    habilidades: [["EF02MA07", "Resolver problemas de multiplicação por 2, 3, 4 e 5 com parcelas iguais"], ["EF03MA03", "Usar fatos básicos da adição e da multiplicação"], ["EF03MA07", "Resolver problemas de multiplicação por 2, 3, 4, 5 e 10"], ["EF04MA05", "Usar as propriedades das operações para calcular"]],
    artigo: "como-ensinar-a-tabuada", links: [["laboratorio", "/laboratorios/multiplicacao", "Laboratório da Multiplicação"], ["apostila", "/apostilas/tabuada-sem-decoreba", "Tabuada sem Decoreba"], ["produto", "/loja/giragenio", "GiraGênio da Tabuada"]] },
  { id: "cruzadinha", slug: "cruzadinha", nome: "Cruzadinha", titulo: "Gerador de Cruzadinha para Imprimir, com Dicas e Gabarito",
    descricao: "Escolha um tema pronto ou escreva suas palavras e dicas. A cruzadinha é montada na hora, com gabarito.",
    publico: "1º ao 5º ano", cor: "#1d5a73", fundo: "#e3f4fa", categoria: "Leitura e escrita",
    objetivo: "Ler uma dica, descobrir a palavra e escrevê-la letra por letra, conferindo a grafia nos cruzamentos.",
    aplicacao: "No 1º e 2º ano, deixe a lista de palavras e a primeira letra. Do 3º ano em diante, experimente só as dicas e peça que a turma crie as próximas.",
    exemplo: "Escolha Palavras com CH, LH e NH e resolva em dupla: uma criança lê a dica e a outra escreve. Depois, troquem.",
    habilidades: [["EF02LP03", "Ler e escrever palavras com correspondências regulares entre letras e sons"], ["EF35LP13", "Memorizar a grafia de palavras de uso frequente com relações irregulares entre letras e sons"]],
    artigo: "como-criar-caca-palavras-educativos", links: [["viva", "/vivas/brincar-com-as-palavras", "Fase Viva Brincar com as Palavras"], ["trilha", "/tematicas", "Apostilas temáticas"]] },
] as const;
export type Gerador = typeof geradores[number];
export type IdGerador = Gerador["id"];
export const caminhoGerador = (slug: string) => CENTRAL_GERADORES + "/" + slug;
export const arteGerador = (id: IdGerador) => CENTRAL_GERADORES + "/" + id + ".webp";

export function perguntas(g: Gerador): [string, string][] {
  return [
    ["Como baixar e imprimir a atividade?", "Escolha as opções, clique em Gerar atividade e confira as páginas. Entre com seu e-mail, depois use Baixar PDF para guardar o arquivo ou Imprimir para enviar o material à impressora."],
    ["Preciso criar uma conta?", "Você pode gerar e visualizar à vontade, sem conta. " + AVISO_CONTA_GERADORES],
    ["Para quais anos a atividade é indicada?", "Público recomendado: " + g.publico + (g.id === "nome" ? ". " : " do Ensino Fundamental. ") + g.aplicacao],
    ["Como criar uma segunda versão?", g.id === "nome" ? "Troque o nome, o tipo de letra ou o material e gere de novo. Em Gerar outra versão, mudam as letras que faltam na brincadeira." : g.id === "caligrafia" ? "Altere o texto, as pautas ou o modo de escrita e gere novamente. Palavras de um banco podem ser diferentes em outra versão." : "Use Gerar outra versão. A ferramenta sorteia uma nova seed com as mesmas opções da atividade."],
  ];
}
