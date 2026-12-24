/**
 * Conteúdo programático de cada material (apostilas, treinos diários, kits e gratuitos).
 * Cada bloco tem um título (parte da apostila ou nível do treino) e os conteúdos trabalhados.
 * Os treinos seguem os títulos das folhas do PDF; as apostilas, as partes do PDF.
 */
export type Bloco = { titulo: string; itens: string[] };
export type Programa = { blocos: Bloco[]; nota?: string };

export const PROGRAMA: Record<string, Programa> = {
  // ---------- Treinos diários ----------
  "treino-contar-ate-cem": { blocos: [
    { titulo: "Nível A · Contar e escrever até 30 (folhas 1 a 10)", itens: ["Contar objetos e escrever a quantidade", "Escrever os números de 1 a 30", "Completar sequências numéricas", "O número que vem antes e o que vem depois", "O dez e as barrinhas de dez"] },
    { titulo: "Nível B · Números até 100 (folhas 11 a 20)", itens: ["Escrever os números de 31 a 100", "O quadro dos 100", "Antes, depois e entre dois números", "Virar a dezena (29, 30, 31…)", "Dezenas e unidades"] },
    { titulo: "Nível C · Contar em saltos e comparar (folhas 21 a 30)", itens: ["Contar de 10 em 10, de 5 em 5 e de 2 em 2", "Descobrir a regra de uma sequência", "Maior e menor, do menor para o maior", "Separar dezena e unidade", "Andar no quadro dos 100", "Desafio final: escrever de 1 a 100"] },
  ] },
  "treino-cem-dez-e-um": { blocos: [
    { titulo: "Nível A · Dezenas e unidades (folhas 1 a 10)", itens: ["Montinhos de 10", "Barras e cubinhos", "Dezenas e unidades viram número e número vira dezenas e unidades", "No quadro", "Do extenso para o número e do número para o extenso", "Sequências e circular grupos de 10"] },
    { titulo: "Nível B · A centena (folhas 11 a 20)", itens: ["Placas, barras e cubinhos", "Centenas, dezenas e unidades", "O zero guarda o lugar", "Extenso e algarismos", "Quanto vale cada algarismo?", "Compor e decompor", "Pulos grandes"] },
    { titulo: "Nível C · Comparar e trocar (folhas 21 a 30)", itens: ["Maior, menor ou igual", "Vizinhos: antecessor e sucessor", "Ordem crescente e decrescente", "Na reta numérica", "Trocas e dinheiro", "O maior e o menor, charadas e desafio final"] },
  ] },
  "treino-dez-vira-um": { blocos: [
    { titulo: "Nível A · Somar com troca (folhas 1 a 10)", itens: ["Dez viram um e arrumando o número", "Material dourado sem troca e com troca", "Somar sem troca", "O vai um e mais vai um", "Vai ou não vai?", "Completar a dezena"] },
    { titulo: "Nível B · Subtrair com troca (folhas 11 a 20)", itens: ["Um vira dez", "Tirar sem troca e com troca", "Troca ou não troca?", "Zero em cima", "Mais ou menos?", "Somar e tirar com centenas e trocas grandes"] },
    { titulo: "Nível C · Usar as contas (folhas 21 a 30)", itens: ["Problemas de juntar e de tirar", "Quanto a mais? Quanto falta?", "Conferir com a conta inversa", "Detetive de erros", "Mais ou menos que 100? e números escondidos", "Problemas com centenas, invente problemas e desafio final"] },
  ] },
  "treino-no-cofrinho": { blocos: [
    { titulo: "Nível A · Conhecer e contar (folhas 1 a 10)", itens: ["Quanto vale a nota? E a moeda?", "Qual vale mais? Em ordem", "Contar dinheiro e arrumar e contar", "De 2 em 2, de 5 em 5, de 10 em 10", "Quem tem mais?", "Os bichos das notas"] },
    { titulo: "Nível B · Trocar e centavos (folhas 11 a 20)", itens: ["Trocas e dois jeitos", "Com poucas notas", "Contar centavos e moedas que valem 1 real", "Quanto falta para 1 real?", "Ler preços", "Notas e moedas juntas e comparar quantias"] },
    { titulo: "Nível C · Comprar e troco (folhas 21 a 30)", itens: ["Quanto custa tudo? Dá ou não dá?", "Calcular o troco e contar para frente", "Conferir o troco", "Problemas de compra", "Cofrinho e preciso ou quero?", "Orçamento de festa e desafio final"] },
  ] },
  "treino-que-horas-sao": { blocos: [
    { titulo: "Nível A · Calendário (folhas 1 a 10)", itens: ["Dias da semana e ontem, hoje, amanhã", "Os meses em ordem e o número do mês", "Lendo o calendário", "Uma semana depois", "Escrevendo datas", "Quantos dias faltam?"] },
    { titulo: "Nível B · Relógio (folhas 11 a 20)", itens: ["Hora exata e meia hora", "Em ponto ou e meia?", "Desenhe a hora exata e a meia hora", "Digital: manhã, tarde e noite", "Escreva no digital", "Ponteiros e digital"] },
    { titulo: "Nível C · Duração e problemas (folhas 21 a 30)", itens: ["Quanto tempo durou? Durações com meia hora", "Que horas termina? Que horas começou?", "Que unidade usar?", "Rotina de Rui", "Problemas do calendário e do relógio", "Detetive de erros e desafio final"] },
  ] },
  "treino-formas-que-rolam": { blocos: [
    { titulo: "Nível A · Reconhecer (folhas 1 a 10)", itens: ["Plana ou espacial?", "Nomes das figuras", "Objetos e figuras e qual combina?", "Qual é diferente? Conte as figuras", "Caça às formas em casa", "Plano × espacial"] },
    { titulo: "Nível B · Partes e propriedades (folhas 11 a 20)", itens: ["Faces do cubo e do bloco", "A pirâmide", "Corpos redondos", "Rola ou não rola? Empilha bem?", "Carimbos e quem carimbou?", "Verdadeiro ou falso"] },
    { titulo: "Nível C · Comparar e montar (folhas 21 a 30)", itens: ["Quem sou eu?", "Parecidos e diferentes", "Planificação do cubo e contando faces", "Por que tem essa forma?", "Detetive de erros, robô de formas e classifique", "Construa e conte e desafio final"] },
  ] },
  "treino-era-uma-vez": { blocos: [
    { titulo: "Nível A · Conhecer os contos (folhas 1 a 10)", itens: ["Parece conto de fadas?", "Objetos mágicos", "Herói, vilão ou ajudante?", "Começos e finais", "Como é por dentro e por fora", "Quem atrapalha? Quem ajuda?"] },
    { titulo: "Nível B · Entender a história (folhas 11 a 20)", itens: ["Começo, meio ou fim?", "Problema e solução", "Onde acontece? Palavras de tempo", "Na ordem", "Perguntas da história", "O mapa da história"] },
    { titulo: "Nível C · Recontar e criar (folhas 21 a 30)", itens: ["Palavras de ligação e adeus, “e aí”", "Duas versões e e se…?", "Pelo olho do vilão", "Complete o conto e reconto curto", "Detetive de erros", "Meu conto de fadas e desafio final"] },
  ] },
  "treino-recado-dado": { blocos: [
    { titulo: "Nível A · Conhecer os textos (folhas 1 a 10)", itens: ["Que texto usar?", "Intruso na lista e dê um título", "Minha lista e lista em grupos", "Partes do bilhete", "O que falta no bilhete?", "Formal ou informal?"] },
    { titulo: "Nível B · Completar e corrigir (folhas 11 a 20)", itens: ["Lendo um convite", "O que falta no convite? Complete o convite", "Lendo um aviso", "Bilhete ou aviso?", "Para que é o cartão? O envelope", "Deixe formal e maiúscula e ponto"] },
    { titulo: "Nível C · Escrever de verdade (folhas 21 a 30)", itens: ["Bilhete que ninguém entende", "Lista do passeio e convite da escola", "Aviso para a casa e cartão de obrigado", "Detetive de erros", "Responda ao bilhete e recado por telefone", "Planeje e escreva e desafio final"] },
  ] },
  "treino-pausa-e-ponto": { blocos: [
    { titulo: "Nível A · Fim da frase (folhas 1 a 10)", itens: ["Maiúscula e ponto", "Nomes próprios", "Quantas frases? Separe as frases", ". ? ou !", "Vire pergunta e palavras de pergunta", "Que emoção? Mesma frase, sentidos diferentes"] },
    { titulo: "Nível B · Dentro da frase (folhas 11 a 20)", itens: ["Vírgula nas listas", "Vírgula ao chamar", "Vírgula de tempo e lugar", "A vírgula muda tudo", "Dois-pontos, travessão e verbos de fala", "Pontue o diálogo e do balão para o texto"] },
    { titulo: "Nível C · Textos inteiros (folhas 21 a 30)", itens: ["Onde começa o parágrafo? Parágrafos em ordem", "Escreva em parágrafos", "Detetive da pontuação", "Bilhete e história sem pontuação", "Meu diálogo e leitura em voz alta", "Revise seu texto e desafio final"] },
  ] },
  "treino-moral-da-historia": { blocos: [
    { titulo: "Nível A · Conhecer (folhas 1 a 10)", itens: ["É de fábula?", "O jeito dos bichos", "Personagens da fábula e quem disse?", "Títulos de fábulas", "Bicho com jeito de gente", "Fábula ou conto de fadas?"] },
    { titulo: "Nível B · Interpretar (folhas 11 a 20)", itens: ["Conflito e desfecho", "Qual é a moral?", "Resumo ou moral?", "Descubra a moral", "Os fabulistas e duas versões", "Moral e ditado"] },
    { titulo: "Nível C · Opinar e criar (folhas 21 a 30)", itens: ["Concordo ou discordo?", "A moral na vida real", "Nova moral e troque os animais", "Detetive de erros", "Complete a fábula", "Planeje e escreva sua fábula e desafio final"] },
  ] },
  "treino-tabuada-sem-decoreba": { blocos: [
    { titulo: "Nível A · Entender (folhas 1 a 10)", itens: ["Grupos iguais e da soma para a multiplicação", "Linhas e colunas", "A ordem não muda", "Dobro e triplo", "Tabuadas do 2, do 10 e do 5", "Contar pulando"] },
    { titulo: "Nível B · As tabuadas (folhas 11 a 20)", itens: ["Tabuada do 4: dobro do dobro", "Tabuada do 3: dobro e mais um", "De 3 em 3 e de 4 em 4", "Complete a tabela", "O número escondido", "Vezes 1, vezes 0 e tudo misturado"] },
    { titulo: "Nível C · Usar (folhas 21 a 30)", itens: ["Quebrar em partes e conta vizinha", "Retângulos na malha", "Problemas de grupos, de fileiras e com dinheiro", "Certo ou errado? e qual dá mais?", "Charadas e desafio final"] },
  ] },
  "treino-detetive-da-ortografia": { blocos: [
    { titulo: "Nível A · Ouvir e escolher (folhas 1 a 10)", itens: ["Som forte ou fraco? R ou RR?", "Uma letra muda tudo (caro e carro)", "Um R só e um S só", "Som de S ou de Z? S ou SS?", "M ou N?", "Qual é a diferente?"] },
    { titulo: "Nível B · Escrever palavras (folhas 11 a 20)", itens: ["Nomes de figuras com R/RR, S/SS e M/N", "No diminutivo", "Corrija as palavras", "Cada palavra na sua casa", "Complete as frases e palavra puxa palavra", "Ditado de palavras"] },
    { titulo: "Nível C · Frases e textos (folhas 21 a 30)", itens: ["Complete o texto", "Caça aos erros no bilhete", "Uma frase para cada par", "Ditado de frases", "Lista do mercado e explique a regra", "Detetive de placas, adivinhas e meu texto revisado"] },
  ] },
  "treino-eu-acho-que-porque": { blocos: [
    { titulo: "Nível A · Reconhecer (folhas 1 a 10)", itens: ["Fato ou opinião? e pistas de opinião", "Tese ou argumento? Opinião e razão", "Forte ou fraco?", "Que tipo de argumento? Qual é o problema?", "Conectivo certo e para que serve o conectivo"] },
    { titulo: "Nível B · Ler e analisar (folhas 11 a 20)", itens: ["Lendo um texto de opinião e qual é a tese", "As partes do texto e parágrafos em ordem", "Lendo uma carta de leitor", "Os dois lados", "O que a propaganda quer?", "Tem contra-argumento? e discordar com respeito"] },
    { titulo: "Nível C · Escrever (folhas 21 a 30)", itens: ["Eu acho que… porque… e dê um exemplo", "De fraco a forte e pontes entre as ideias", "Responda ao outro lado", "Começo e fim", "Minha carta de leitor e preparando o debate", "Revise o texto e desafio final: meu texto"] },
  ] },
  "treino-texto-passado-a-limpo": { blocos: [
    { titulo: "Nível A · Concordância (folhas 1 a 10)", itens: ["Qual verbo combina? e quem fez?", "Do singular para o plural e conserte o verbo", "Grupos no plural e do masculino para o feminino", "A palavra que destoa e casos que enganam", "Monte a frase e certo ou errado?"] },
    { titulo: "Nível B · Frases claras (folhas 11 a 20)", itens: ["Troque a repetição e outro jeito de dizer", "Quem é “ele”?", "Que sinal falta? e coloque as vírgulas", "Adeus, “e aí” e pontue o diálogo", "Onde começa o parágrafo?", "Palavras que confundem e caça ao erro de palavra"] },
    { titulo: "Nível C · Revisar textos (folhas 21 a 30)", itens: ["Bilhete para a vizinha e notícia da escola", "O passeio de bicicleta e a receita da avó", "O dia do susto e o revisor em dupla", "Diálogo para revisar e do rascunho ao final", "Meu texto, minha revisão e desafio final"] },
  ] },
  "treino-cronica-de-todo-dia": { blocos: [
    { titulo: "Nível A · Reconhecer (folhas 1 a 10)", itens: ["Crônica, notícia ou conto?", "Quem conta? e troque o narrador", "Qual é o tom?", "Daria uma crônica?", "Quem é quem no Sítio? e os cronistas", "Qual é o truque de humor?, verdadeiro ou falso e agora é com você"] },
    { titulo: "Nível B · Ler com atenção (folhas 11 a 20)", itens: ["Minicrônicas: O controle remoto, A árvore da praça, Primeiro dia e A avó digital", "Entendendo a ironia e fábrica de exageros", "A crítica escondida", "Visitando Lobato e Emília e eu", "A crônica inteira"] },
    { titulo: "Nível C · Escrever (folhas 21 a 30)", itens: ["Títulos curiosos e bons começos", "Um final para pensar e troca de tom", "De notícia a crônica e o olhar do cronista", "Crônica com crítica e crônica lírica", "Planejar e escrever e desafio final"] },
  ] },
  "treino-do-tema-a-plateia": { blocos: [
    { titulo: "Nível A · Perguntar e escolher fontes (folhas 1 a 10)", itens: ["Fechando o funil", "Pergunta boa ou ruim? e melhorando perguntas", "Minhas perguntas", "Confio ou desconfio? e sinais de alerta", "Comparando fontes e anotando a fonte", "Verdadeiro ou falso e onde eu procuro?"] },
    { titulo: "Nível B · Ler e resumir (folhas 11 a 20)", itens: ["Palavras-chave", "Textos: O tatu-bola, As abelhas sem ferrão e O arco-íris", "Encurtando frases e cópia ou resumo?", "Usando aspas e ficha de leitura", "Resumo com livro fechado e a ideia principal"] },
    { titulo: "Nível C · Organizar e apresentar (folhas 21 a 30)", itens: ["Aberturas que chamam atenção e conclusões", "Ordene o roteiro e meu roteiro", "Rascunho do cartaz e fichas de apoio", "Fala de 1 minuto e perguntas da plateia", "Avaliando a apresentação e desafio final"] },
  ] },
  "treino-mais-ou-menos-mil": { blocos: [
    { titulo: "Nível A · Ler e escrever (folhas 1 a 10)", itens: ["Cubos, placas e barras", "O ponto dos milhares", "Por extenso e com algarismos", "No quadro de ordens", "Sequências, milhares e vizinhos", "Revisão"] },
    { titulo: "Nível B · Valor, comparar e arredondar (folhas 11 a 20)", itens: ["Quanto vale o algarismo?", "Decompor e compor", "Maior, menor e em ordem", "Na reta", "Arredondar", "Revisão"] },
    { titulo: "Nível C · Estimar e resolver (folhas 21 a 30)", itens: ["Estimar contas", "Detetive das contas", "O dinheiro dá?", "Tabela e exato ou aproximado", "Charadas e certo ou errado", "Crie problemas e desafio final"] },
  ] },
  "treino-quanto-cabe": { blocos: [
    { titulo: "Nível A · Volume com cubinhos (folhas 1 a 10)", itens: ["Quantos cubinhos?", "Pilhas e escondidos", "Vista de cima", "Camadas", "Volume da caixa e cm³", "A medida que falta e revisão"] },
    { titulo: "Nível B · Litro e mililitro (folhas 11 a 20)", itens: ["Litro ou mililitro?", "O copo medidor", "Converter", "Comparar e ordenar", "Frações do litro e quantos copos", "cm³ e mL e revisão"] },
    { titulo: "Nível C · Problemas (folhas 21 a 30)", itens: ["Garrafas e copos", "Na cozinha", "Aquários", "No mercado", "Certo ou errado e quem tem razão", "Charadas, desafios e desafio final"] },
  ] },
  "treino-qual-a-chance": { blocos: [
    { titulo: "Nível A · Pode acontecer? (folhas 1 a 10)", itens: ["Certo, possível ou impossível?", "Sair azul?", "Na escala", "Qual cor é mais provável?", "Roletas e pinte o pote", "Pequenos problemas e revisão"] },
    { titulo: "Nível B · Resultados e frações (folhas 11 a 20)", itens: ["Todos os resultados", "Tabela de combinações", "É justo?", "Chance no dado e no pote", "Simplifique e compare", "Monte o pote e revisão"] },
    { titulo: "Nível C · Problemas (folhas 21 a 30)", itens: ["Sorteios", "Experimentos com moeda e dado", "Previsão do tempo", "Somas de dois dados", "Pedra, papel e tesoura e certo ou errado", "Charadas e desafio final"] },
  ] },
  "treino-pistas-no-mapa": { blocos: [
    { titulo: "Nível A · Malhas e pontos (folhas 1 a 10)", itens: ["Onde está? Pinte as casas", "Leia os pontos", "Marque os pontos", "Anda e sobe", "Ligue os pontos", "O vértice que falta e revisão"] },
    { titulo: "Nível B · Caminhos e ampliações (folhas 11 a 20)", itens: ["Saindo da origem", "De um ponto a outro", "Descreva o caminho e labirinto", "Giros", "Dobro, triplo e metade", "Ampliar, reduzir e revisão"] },
    { titulo: "Nível C · Lógica (folhas 21 a 30)", itens: ["Quem é quem?", "Filas e comparações", "Descubra a regra", "Padrões de palitos", "Teste com organização e de trás para a frente", "Charadas e desafio final"] },
  ] },
  "treino-tres-jeitos-de-dizer-metade": { blocos: [
    { titulo: "Nível A · Frações e decimais (folhas 1 a 10)", itens: ["Que fração está pintada?", "Fração de quantidade e fração é divisão", "Décimos e centésimos", "Com algarismos e em reais", "Maior, menor ou igual", "Em ordem e na reta"] },
    { titulo: "Nível B · Os três jeitos (folhas 11 a 20)", itens: ["De fração para decimal e de decimal para fração", "Porcentagem na grade e pinte a porcentagem", "Fração e porcentagem", "Os três jeitos", "10% é dividir por 10, 50% e 25%", "Monte com blocos: 75%, 20% e 5%"] },
    { titulo: "Nível C · Problemas (folhas 21 a 30)", itens: ["Quanto vou pagar?", "Qual desconto vale mais?", "Pesquisas e na cozinha", "Gráfico de setores", "Bateria e carregamento", "Certo ou errado, crie problemas, charadas e desafio final"] },
  ] },
  "treino-contas-grandes-sem-medo": { blocos: [
    { titulo: "Nível A · Cálculo mental (folhas 1 a 10)", itens: ["Vezes 10, 100 e 1000", "Dezenas e centenas exatas", "Dividido por 10, 100 e 1000", "Separar em partes", "Dobro e metade, atalhos do 4 e do 8", "Tabelas de proporção e dividir em partes"] },
    { titulo: "Nível B · Contas armadas (folhas 11 a 20)", itens: ["Multiplicação armada com 2 e 3 algarismos", "O método da grade", "Divisão por estimativa", "Divisão na chave, sem e com resto", "Confira com a multiplicação", "O número escondido e tudo misturado"] },
    { titulo: "Nível C · Problemas (folhas 21 a 30)", itens: ["Problemas de proporção", "O encarte do mercado", "Estimar antes", "E o resto, o que vira?", "Problemas de dois passos e qual conta resolve", "Certo ou errado, crie problemas, charadas e desafio final"] },
  ] },
  "treino-metade-e-dois-quartos": { blocos: [
    { titulo: "Nível A · Ler e ver (folhas 1 a 10)", itens: ["Que fração está pintada?", "Escrever e pintar frações", "Frações na reta e complete a reta", "Tiras iguais", "É a metade? Iguais ou diferentes?", "Muro de frações e revisão"] },
    { titulo: "Nível B · Contas (folhas 11 a 20)", itens: ["Multiplicar em cima e embaixo", "Complete a equivalente", "Simplificar e famílias de frações", "Comparar com o mesmo denominador e o mesmo numerador", "Comparar com denominadores diferentes e em ordem", "Fração de quantidade e revisão"] },
    { titulo: "Nível C · Problemas (folhas 21 a 30)", itens: ["Na cozinha", "No relógio", "Na pizzaria e quem fez mais?", "Repartindo quantidades", "A barra de chocolate", "Certo ou errado, crie problemas, charadas e desafio final"] },
  ] },
  "treino-centavos-e-virgulas": { blocos: [
    { titulo: "Nível A · Ler e ver (folhas 1 a 10)", itens: ["Quanto dinheiro? Escrever em reais", "Décimos na tira e centésimos na grade", "Pinte o decimal", "Decimais na reta e complete a reta", "Quadro de valores", "Escrever com algarismos e revisão"] },
    { titulo: "Nível B · Contas (folhas 11 a 20)", itens: ["Maior, menor ou igual? Comparar preços", "Em ordem", "Somar sem trocar e com troca", "Subtrair e troco contando para cima", "Decimais nas medidas", "Estimar e conferir e revisão"] },
    { titulo: "Nível C · Problemas (folhas 21 a 30)", itens: ["No mercado", "Na lanchonete", "O troco está certo? Quem tem mais?", "Medidas no dia a dia", "O cofrinho", "Certo ou errado, crie problemas, charadas e desafio final"] },
  ] },
  "treino-cercas-e-quadradinhos": { blocos: [
    { titulo: "Nível A · Contar e ver (folhas 1 a 10)", itens: ["Quantos quadradinhos? Quantos ladinhos?", "Área e perímetro e figuras grandes", "Fileiras e colunas", "Qual cobre mais? Meios quadradinhos", "Cobre ou contorna?", "Desenhe na malha e revisão"] },
    { titulo: "Nível B · Calcular (folhas 11 a 20)", itens: ["Área e perímetro do retângulo", "O lado que falta", "Mesma área e mesmo perímetro", "Dividir em retângulos", "Qual unidade? Área com meios", "Complete a tabela e revisão"] },
    { titulo: "Nível C · Problemas (folhas 21 a 30)", itens: ["O piso novo", "Rodapé e cerca", "A horta e a planta da casa", "Certo ou errado? Quem tem razão?", "Desafios de desenho e charadas", "Crie problemas e desafio final"] },
  ] },
  "treino-cantos-espelhos-e-caminhos": { blocos: [
    { titulo: "Nível A · Ver e reconhecer (folhas 1 a 10)", itens: ["Reto, menor ou maior? Cantos retos nas figuras", "Para onde a seta aponta? Giros e ângulos retos", "É eixo de simetria? Letras no espelho", "Complete a simetria", "Onde está? Marque na malha", "Revisão"] },
    { titulo: "Nível B · Construir e seguir (folhas 11 a 20)", itens: ["Eixo deitado e simetria com espaços", "Siga e escreva o caminho", "Comandos de robô e a direita do robô", "Paralelas ou perpendiculares?", "Ângulos no relógio e quantas casas?", "Revisão"] },
    { titulo: "Nível C · Problemas (folhas 21 a 30)", itens: ["O mapa do parque", "O croqui do bairro", "Caça ao tesouro", "Certo ou errado? Quem tem razão?", "Invente, charadas e batalha na malha", "Crie instruções e desafio final"] },
  ] },
  "treino-sabia-sabia-sabia": { blocos: [
    { titulo: "Nível A · Reconhecer (folhas 1 a 10)", itens: ["Separe e circule a tônica", "Chame a palavra", "Oxítona, paroxítona ou proparoxítona?", "Aberto ou fechado? Til ou cedilha?", "Avó ou avô? E ou é? O acento muda o sentido", "Monossílabos fortes ou fracos e revisão"] },
    { titulo: "Nível B · Regras (folhas 11 a 20)", itens: ["Proparoxítonas", "Oxítonas e monossílabos fortes", "Paroxítonas", "Terminadas em L e R; em I, IS e ÃO", "Qual é a regra? Ponha o acento que falta", "Certo ou errado? e revisão"] },
    { titulo: "Nível C · Usar (folhas 21 a 30)", itens: ["Sabia, sábia, sabiá", "E ou é? Esta ou está?", "Revise o bilhete e a notícia", "Ditado e caça-acentos", "Frases com acento e escreva um bilhete", "Charadas e desafio final"] },
  ] },
  "treino-ler-nas-entrelinhas": { blocos: [
    { titulo: "Nível A · Ler e localizar (folhas 1 a 10)", itens: ["As partes do livro e lendo um sumário", "Quem, onde, quando", "A ordem dos fatos", "Uma frase por capítulo", "Achar a informação e conhecer o personagem", "Verdadeiro ou falso? O que o título promete? Revisão"] },
    { titulo: "Nível B · Deduzir (folhas 11 a 20)", itens: ["Onde estão? Quando é?", "Como se sente? Por que fez isso?", "O que aconteceu antes?", "Palavras e expressões pelo contexto", "Escrito ou deduzido?", "Pista falsa e revisão"] },
    { titulo: "Nível C · Prever, opinar e criar (folhas 21 a 30)", itens: ["O que vem depois? Prever e conferir", "Outro final", "A ideia principal", "Opinião com porquê e ficha de leitura", "Escreva com pistas e bilhete-enigma", "Charadas de detetive e desafio final"] },
  ] },
  "treino-versos-de-bolso": { blocos: [
    { titulo: "Nível A · Reconhecer (folhas 1 a 10)", itens: ["Poema ou prosa? Versos e estrofes", "Rima ou não rima? Ache o par e feche a rima", "Esquema de rimas (AABB, ABAB, ABCB)", "Caça-onomatopeia e qual som se repete", "Comparação, metáfora ou coisa que ganha vida"] },
    { titulo: "Nível B · Ler e analisar (folhas 11 a 20)", itens: ["Lendo um poema e bater o ritmo", "Refrão e o que o poeta quis dizer", "Versos em ordem e que palavra se esconde (acróstico)", "Lendo classificados poéticos", "O mapa da leitura: pausas e voz para declamar", "Que formato é?"] },
    { titulo: "Nível C · Escrever (folhas 21 a 30)", itens: ["Três rimas e complete com uma rima", "Comparações e coisas que ganham vida", "De comparação para metáfora", "Meus acrósticos e minha quadrinha", "Classificados poéticos e poema de lista", "Desafio final: meu poema"] },
  ] },
  "treino-textos-do-dia-a-dia": { blocos: [
    { titulo: "Nível A · Reconhecer (folhas 1 a 10)", itens: ["Que gênero é? Para que serve? Onde aparece?", "As partes da notícia, da carta e da receita", "Fato ou opinião?", "O jeito de receita: verbos que dão ordem", "Formal ou informal?"] },
    { titulo: "Nível B · Ler e analisar (folhas 11 a 20)", itens: ["Lendo uma notícia: o lide", "A melhor manchete", "Lendo uma carta e cartas em ordem", "O envelope: remetente e destinatário", "Lendo uma receita, passos em ordem e medidas", "Gênero e pista"] },
    { titulo: "Nível C · Escrever (folhas 21 a 30)", itens: ["Faça a manchete e escreva o lide", "Tire a opinião", "Complete a carta e deixe a carta formal", "Escreva os passos e monte a receita", "Um assunto, três textos", "Desafio final: o jornal da minha casa"] },
  ] },
  "treino-juntar-e-tirar": { blocos: [
    { titulo: "Nível A · Juntar e acrescentar (folhas 1 a 10)", itens: ["Juntar dois grupos", "Somar no quadro de dez", "Guardar o maior na cabeça", "Pular para a frente na reta numérica", "Mais 1 e mais 2", "A ordem não muda", "Os dobros", "Somas até 10", "Problemas de juntar"] },
    { titulo: "Nível B · Tirar e comparar (folhas 11 a 20)", itens: ["Riscar e contar", "Tirar no quadro de dez", "Pular para trás na reta numérica", "Menos 1 e menos 2", "Subtrações até 10", "Quantos a mais", "Quanto falta", "Problemas de tirar e de comparar"] },
    { titulo: "Nível C · Amigos do 10 e problemas (folhas 21 a 30)", itens: ["Quanto falta para 10", "Os amigos do 10", "Mais ou menos?", "O número escondido", "Passando do 10", "Família de contas", "Que conta eu faço?", "Desafio final: o mercadinho"] },
  ] },
  "treino-ontem-hoje-e-amanha": { blocos: [
    { titulo: "Nível A · Reconhecer (folhas 1 a 10)", itens: ["Achar o verbo", "Ação, estado ou fenômeno", "O infinitivo", "-AR, -ER ou -IR", "Quem faz a ação", "O verbo combina (concordância)", "Ontem, hoje ou amanhã", "Dançar nos três tempos", "A palavra de tempo"] },
    { titulo: "Nível B · Conjugar e escolher (folhas 11 a 20)", itens: ["Conjugar no presente, no passado e no futuro", "Brinquei ou brincava?", "Quando o vovô era menino (imperfeito)", "Irregulares: ser, estar, ter, ir", "Irregulares: fazer, ver, dizer, trazer", "Cantaram ou cantarão?", "-AM ou -ÃO?"] },
    { titulo: "Nível C · Usar no texto (folhas 21 a 30)", itens: ["Passar para o passado e para o futuro", "O verbo fora do tempo", "Completar a história", "O que eu fiz ontem", "Como era antigamente", "Planos para as férias", "Troque o “disse”", "Desafio final: diário de três dias"] },
  ] },
  "treino-quem-mora-aqui": { blocos: [
    { titulo: "Nível A · Vivo ou não vivo (folhas 1 a 10)", itens: ["Vivo ou não vivo?", "O que todo ser vivo faz", "Por que é vivo?", "Do que precisam?", "A planta e a luz", "Cuidando de um bicho"] },
    { titulo: "Nível B · Ambientes (folhas 11 a 20)", itens: ["Terra ou água?", "O que é ambiente?", "Corpo e ambiente", "Ambientes do Brasil", "Mandacaru e Caatinga", "Abrigos e bichos do quintal"] },
    { titulo: "Nível C · Relações e cuidado (folhas 21 a 30)", itens: ["Quem come quem?", "Uns ajudam os outros", "Se um sumir…", "Protege ou prejudica?", "Animal silvestre e planta no escuro", "Detetive de erros e desafio final"] },
  ] },
  "treino-da-semente-a-flor": { blocos: [
    { titulo: "Nível A · Partes da planta (folhas 1 a 10)", itens: ["Nomes das partes", "Para que serve?", "Desenhe e nomeie", "Raiz ou caule?", "A receita da folha", "O caminho da água"] },
    { titulo: "Nível B · Flor, fruto e necessidades (folhas 11 a 20)", itens: ["Da flor à semente", "É fruto?", "Sementes viajantes", "O que falta?", "Germinação", "Diário do feijão"] },
    { titulo: "Nível C · Plantas e nós (folhas 21 a 30)", itens: ["Que parte eu como?", "Salada das seis partes", "Com ou sem luz", "Flor colorida", "Cuidando de um vaso", "Minha horta e desafio final"] },
  ] },
  "treino-brincando-com-a-sombra": { blocos: [
    { titulo: "Nível A · Luz (folhas 1 a 10)", itens: ["Natural ou artificial?", "Tem luz própria? A Lua brilha?", "Deixa a luz passar?", "Teste da lanterna", "Para que serve?", "No escuro"] },
    { titulo: "Nível B · Sombras (folhas 11 a 20)", itens: ["Como nasce a sombra", "Grande ou pequena?", "Teste da sombra", "Sombra e horário", "Sombra no giz e lado da sombra", "Sombras de mão e o ratinho gigante"] },
    { titulo: "Nível C · O Sol (folhas 21 a 30)", itens: ["Esquenta mais ou menos?", "Preto ou branco? Gelo no Sol e na sombra", "Cuidados com o Sol", "Mochila da praia", "Detetive de erros", "Meu teatro de sombras e desafio final"] },
  ] },
  "treino-pelo-pena-ou-escama": { blocos: [
    { titulo: "Nível A · Características (folhas 1 a 10)", itens: ["O que cobre o corpo?", "Como se move? O corpo ajuda", "Herbívoro, carnívoro ou onívoro?", "Dentes e bicos", "Ovo ou barriga?", "Ficha do meu bicho"] },
    { titulo: "Nível B · Grupos (folhas 11 a 20)", itens: ["Em que grupo?", "Quem sou eu?", "Pegadinhas", "A vida do sapo e a borboleta", "Inseto ou aranha?", "Tabela dos grupos"] },
    { titulo: "Nível C · Usar o que aprendeu (folhas 21 a 30)", itens: ["Doméstico ou silvestre?", "Cuidar de um bicho", "Animal silvestre não é pet", "Adivinhas do Brasil e compare dois bichos", "Detetive de erros e animal inventado", "Ameaçados e desafio final"] },
  ] },
  "treino-nascer-e-crescer": { blocos: [
    { titulo: "Nível A · Ciclo e nascimento (folhas 1 a 10)", itens: ["As etapas", "Parecido ou muda de forma?", "Ovíparo ou vivíparo?", "Por que tantos ovos?", "Quanto vive?", "Ovo de galinha e compare"] },
    { titulo: "Nível B · Ciclos dos animais (folhas 11 a 20)", itens: ["Ciclo da borboleta", "Que fase?", "Ciclo do sapo e girino × sapo", "Ciclo da galinha e contando dias", "Gestações", "O mosquito da dengue"] },
    { titulo: "Nível C · Nós e os ciclos (folhas 21 a 30)", itens: ["O ciclo humano", "Minha história", "Entrevista com um idoso", "Quem sou eu?", "Detetive de erros e caça ao foco da dengue", "Cuidado dos pais e desafio final"] },
  ] },
  "treino-terra-agua-e-ar": { blocos: [
    { titulo: "Nível A · O solo (folhas 1 a 10)", itens: ["O que tem no solo?", "Como o solo se forma", "Qual solo?", "Compare os solos", "O que é húmus?", "Para que serve? e a bolinha de terra"] },
    { titulo: "Nível B · Água e ar (folhas 11 a 20)", itens: ["Permeabilidade", "A corrida da água", "Por que a poça?", "Provas do ar", "O papel que não molha", "Terra que borbulha"] },
    { titulo: "Nível C · Cuidar do solo (folhas 21 a 30)", itens: ["Erosão", "Ajuda ou atrapalha?", "Chuva na bandeja", "Quem mora no solo e a fábrica de húmus", "Safári no quintal e diário do terrário", "Problemas do jardim e desafio final"] },
  ] },
  "treino-ouvir-o-mundo": { blocos: [
    { titulo: "Nível A · Vibração e viagem (folhas 1 a 10)", itens: ["O que vibra?", "Sem vibração...", "Sinta a sua voz e arroz que dança", "Por onde o som viajou?", "A orelha na mesa", "No espaço"] },
    { titulo: "Nível B · Grave, agudo, forte e fraco (folhas 11 a 20)", itens: ["Grave ou agudo?", "A régua que canta", "Xilofone de copos", "Do fraco ao forte", "As duas coisas e não confunda!", "Eco"] },
    { titulo: "Nível C · Ouvir e cuidar (folhas 21 a 30)", itens: ["O caminho do som", "Para que serve cada parte?", "Duas orelhas", "Bem ou mal para o ouvido?", "Telefone de lata e detetive de erros", "Mapa dos sons, invente um instrumento e desafio final"] },
  ] },
  "treino-quem-come-quem": { blocos: [
    { titulo: "Nível A · Quem produz e quem consome (folhas 1 a 10)", itens: ["De onde vem a energia?", "É produtor?", "A receita da folha", "H, C ou O?", "Do prato à planta", "Primário ou secundário?"] },
    { titulo: "Nível B · Cadeias e decompositores (folhas 11 a 20)", itens: ["Monte a cadeia", "Corrija a seta", "Por que tão poucas onças?", "Qual é o papel?", "O ciclo da matéria", "Diário da composteira"] },
    { titulo: "Nível C · Teias e equilíbrio (folhas 21 a 30)", itens: ["Lendo e desenhando a teia", "E se sumir?", "Sem predador", "Protege ou prejudica?", "Teia no quintal e animal ameaçado", "O lago poluído e desafio final"] },
  ] },
  "treino-pequenos-invisiveis": { blocos: [
    { titulo: "Nível A · Invisíveis e úteis (folhas 1 a 10)", itens: ["O que são?", "Vivem aqui?", "Do que gostam?", "Feito com micróbios?", "A bexiga do fermento", "Fermentação e outros usos"] },
    { titulo: "Nível B · Decomposição e doenças (folhas 11 a 20)", itens: ["Por que estraga?", "Diário do saquinho", "Os recicladores", "Como passa?", "Água segura e saneamento", "Água parada"] },
    { titulo: "Nível C · Proteção (folhas 21 a 30)", itens: ["Lavar as mãos", "Pimenta que foge", "Na cozinha", "Como a vacina funciona", "Antibióticos e detetive de erros", "Amigo ou vilão? e desafio final"] },
  ] },
  "treino-mistura-e-transforma": { blocos: [
    { titulo: "Nível A · Misturas (folhas 1 a 10)", itens: ["Homogênea ou heterogênea?", "O que é mistura?", "Como separar?", "Separar em etapas", "Solúvel ou insolúvel?", "O açúcar sumiu? e teste dos copos"] },
    { titulo: "Nível B · Calor e frio (folhas 11 a 20)", itens: ["Os três estados", "Qual mudança?", "Calor ou frio?", "Corrida do gelo", "O copo que sua e roupa no varal", "Derreter × dissolver"] },
    { titulo: "Nível C · Volta ou não volta? (folhas 21 a 30)", itens: ["Volta ou não volta?", "Como fazer voltar?", "Sinais de transformação", "A ferrugem", "Na cozinha e o bolo", "Salina de pires e desafio final"] },
  ] },
  "treino-rumo-ao-norte": { blocos: [
    { titulo: "Nível A · Direções (folhas 1 a 10)", itens: ["Os quatro rumos", "Os opostos", "Os colaterais", "De frente para o norte", "Desenhe a rosa e no mapa", "Nascente e poente"] },
    { titulo: "Nível B · Sombras e instrumentos (folhas 11 a 20)", itens: ["Para onde vai a sombra?", "Sombra no giz", "O gnômon", "Lendo o gnômon", "A bússola", "Bússola de rolha"] },
    { titulo: "Nível C · Terra, Lua e tempo (folhas 21 a 30)", itens: ["Rotação e translação", "Quem se mexe?", "Fases da Lua e diário da Lua", "De onde vem o calendário?", "Contas da Lua e detetive de erros", "Mapa do tesouro e desafio final"] },
  ] },
  "treino-maquina-viva": { blocos: [
    { titulo: "Nível A · Digestão (folhas 1 a 10)", itens: ["Qual sistema?", "Caminho do alimento", "Quem faz?", "Os ajudantes", "Absorção", "Estômago de saquinho"] },
    { titulo: "Nível B · Respiração e circulação (folhas 11 a 20)", itens: ["Caminho do ar", "Nos alvéolos", "O diafragma", "Contando respirações", "Coração e vasos e meu pulso", "Os rins"] },
    { titulo: "Nível C · Tudo junto e saúde (folhas 21 a 30)", itens: ["A equipe", "Siga o nutriente", "Siga o oxigênio", "Na corrida", "Grupos de alimentos e meu prato", "Hábitos saudáveis e desafio final"] },
  ] },
  "treino-viagem-da-gota": { blocos: [
    { titulo: "Nível A · Estados da água (folhas 1 a 10)", itens: ["Qual estado?", "Nome da mudança", "Calor ou frio?", "Que mudança é?", "Temperaturas e a fumacinha", "Corrida da evaporação"] },
    { titulo: "Nível B · O ciclo (folhas 11 a 20)", itens: ["O ciclo e complete o ciclo", "As nuvens", "Chuva, granizo e neve", "Chuva na tigela", "Depois da chuva", "Água do planeta"] },
    { titulo: "Nível C · Cuidar da água (folhas 21 a 30)", itens: ["A floresta faz chover", "Mata ciliar", "Tratamento da água", "Economiza ou desperdiça?", "Conta de água e contas de economia", "História de uma gota e desafio final"] },
  ] },
  "treino-vizinhos-do-sol": { blocos: [
    { titulo: "Nível A · O Sol e os planetas (folhas 1 a 10)", itens: ["O Sol", "Em ordem", "Qual planeta?", "Rochoso ou gigante?", "Frase para lembrar", "A Terra é especial"] },
    { titulo: "Nível B · Escala e outros astros (folhas 11 a 20)", itens: ["Modelo em escala", "Contas de distância", "Tamanhos", "Que astro é?", "Plutão, cometas e meteoros", "A gravidade"] },
    { titulo: "Nível C · Céu e instrumentos (folhas 21 a 30)", itens: ["Constelações", "Em que meses?", "Caça às estrelas", "O céu gira?", "Fases da Lua e prevendo a Lua", "Qual instrumento? e desafio final"] },
  ] },
  "treino-liga-acende": { blocos: [
    { titulo: "Nível A · Energia e materiais (folhas 1 a 10)", itens: ["Formas de energia", "A elétrica vira...", "Transformações", "Duro ou elástico?", "Flutua ou afunda?", "O ímã atrai?"] },
    { titulo: "Nível B · Calor e circuito (folhas 11 a 20)", itens: ["Calor: conduz ou isola?", "Corrida das colheres", "O agasalho", "Partes do circuito", "Aberto ou fechado?", "Eletricidade: conduz ou isola?"] },
    { titulo: "Nível C · Segurança e economia (folhas 21 a 30)", itens: ["Pode ou não pode?", "Por que é perigoso?", "As usinas", "Energia no Brasil", "Economiza ou desperdiça? e ronda da energia", "Conserte o circuito e desafio final"] },
  ] },
  "treino-lixo-tem-jeito": { blocos: [
    { titulo: "Nível A · Recursos e destino (folhas 1 a 10)", itens: ["De onde vem?", "Renovável ou não?", "Que tipo de lixo?", "Detetive do lixo", "Lixão ou aterro?", "O chorume e quem cuida do lixo"] },
    { titulo: "Nível B · Erres e separação (folhas 11 a 20)", itens: ["Os erres", "Qual erre?", "Reduzir primeiro e novo uso", "As cores", "Cada lixo na sua cor", "Lixos especiais"] },
    { titulo: "Nível C · Compostagem e futuro (folhas 21 a 30)", itens: ["Pode na composteira?", "Quem faz o adubo?", "Plástico no mar", "Sustentabilidade", "Detetive de erros e contas do lixo", "Plano de ação e desafio final"] },
  ] },
  "treino-olhar-o-ceu": { blocos: [
    { titulo: "Nível A · O céu, o Sol e o dia (folhas 1 a 10)", itens: ["De dia ou de noite?", "Luz própria ou reflete?", "Verdadeiro ou falso sobre o Sol", "Leste ou oeste?", "Sombra comprida ou curta", "Rotação e translação", "Onde é dia, onde é noite", "Explicar com as próprias palavras"] },
    { titulo: "Nível B · A Lua (folhas 11 a 20)", itens: ["A luz da Lua", "Qual é a fase?", "A roda das fases", "O calendário da Lua", "Crescente ou minguante?", "Onde está a Lua?", "O diário da Bia", "Desenhar as fases"] },
    { titulo: "Nível C · Estrelas e constelações (folhas 21 a 30)", itens: ["Estrela ou planeta?", "Por que as estrelas piscam", "Cruzeiro do Sul e Três Marias", "Ligar as estrelas e inventar uma constelação", "Do olho ao telescópio", "Linha do tempo do céu", "Palavras do céu", "Desafio final: noite de observação"] },
  ] },
  "treino-formas-e-padroes": { blocos: [
    { titulo: "Nível A · Reconhecer (folhas 1 a 10)", itens: ["Qual é o nome?", "Contar lados e pontas", "Pintar e contar", "Ache os triângulos", "Ache os quadrados", "Quadrado ou retângulo?", "Adivinhas", "O intruso"] },
    { titulo: "Nível B · Formas no mundo e figuras (folhas 11 a 20)", itens: ["Formas nos objetos", "O carimbo", "O trem e o foguete de formas", "Que forma aparece?", "Desmontar formas", "Copiar na malha", "Completar a forma", "Desafios do Tangram"] },
    { titulo: "Nível C · Padrões (folhas 21 a 30)", itens: ["Padrão AB", "Padrões AAB, ABB e ABC", "Padrões de posição", "A parte que se repete", "Ache o erro", "O que falta no meio?", "Padrões que crescem", "Sons, letras e números", "Desafio final"] },
  ] },
  "treino-alem-do-ba-be-bi": { blocos: [
    { titulo: "Nível A · Encontros com R e L (folhas 1 a 10)", itens: ["BR, PR, TR, CR, DR, FR, GR", "Ponha um R", "R ou L?", "BL, CL, FL, GL, PL", "Juntar as sílabas", "Qual está certa?", "Sílabas embaralhadas", "Ditado de encontros"] },
    { titulo: "Nível B · NH, LH e CH (folhas 11 a 20)", itens: ["NH, LH e CH", "NH ou LH?", "Uma letra muda tudo", "Separar as sílabas", "Desafio: CH ou X?", "A galinha Chiquinha", "Ditado de NH, LH e CH"] },
    { titulo: "Nível C · Finalzinho e regras (folhas 21 a 30)", itens: ["Não esqueça o finalzinho", "M ou N?", "R ou RR?", "S ou SS?", "QU ou GU?", "Separar e contar", "Fábrica de palavras", "Corrija o Duda", "Desafio final"] },
  ] },
  "treino-ler-bonito": { blocos: [
    { titulo: "Nível A · Frases e textos curtos (folhas 1 a 10)", itens: ["Leitura em eco por blocos", "A voz sobe, desce ou fica forte", "Colocar a pontuação", "Ordem dos acontecimentos", "Bilhete e convite", "Poema com rimas"] },
    { titulo: "Nível B · Diálogos e compreensão (folhas 11 a 20)", itens: ["Falas de personagens", "Fábula", "Quem, quando e onde", "Palavras novas", "Receita", "Teatro de leitura", "Notícia", "Verdadeiro ou falso", "Carta"] },
    { titulo: "Nível C · Textos maiores (folhas 21 a 30)", itens: ["Conto", "Fábula", "Texto informativo", "Poema", "Palavras novas", "Diário", "Instruções de um jogo", "Mistério", "Conto de “por que”", "Desafio final com reconto"] },
  ] },
  "treino-separar-e-comparar": { blocos: [
    { titulo: "Nível A · Separar (folhas 1 a 10)", itens: ["Contar por cor", "Reconhecer cores e formas (círculo, quadrado, triângulo, retângulo)", "Contar as formas", "Grande ou pequeno", "Achar o intruso e a forma intrusa", "Descobrir a regra do grupo: cor, forma ou tamanho", "Desenhar um que combina"] },
    { titulo: "Nível B · Comparar (folhas 11 a 20)", itens: ["Mais, menos ou igual, ligando um a um", "Qual grupo tem mais e qual tem menos", "É igual? Sim ou não", "Juntinho ou espalhado: a quantidade não muda", "Desenhar a mesma quantidade", "Quantos a mais", "Desenhar ou riscar para ficar igual"] },
    { titulo: "Nível C · Ordenar (folhas 21 a 30)", itens: ["Do menor para o maior e do maior para o menor", "Do mais curto para o mais comprido", "1º, 2º, 3º e último da fila", "O que vem depois na sequência", "Ordenar quantidades", "Os números em fila", "Problemas de comparar", "Desafio final: a festa da bicharada"] },
  ] },
  "treino-t-ou-d": { blocos: [
    { titulo: "Nível A · Ouvir e sentir (folhas 1 a 10)", itens: ["A mão na garganta: D vibra, T não vibra", "T ou D no começo da palavra", "Pintar as figuras que começam com T ou com D", "Pares mínimos: o adulto diz, a criança circula (gato e gado, tia e dia, roda e rota)", "T ou D no meio da palavra", "Igual ou diferente?", "A primeira sílaba: TA ou DA, TE ou DE…"] },
    { titulo: "Nível B · Ler e escrever (folhas 11 a 20)", itens: ["Completar com T ou D no começo e no meio", "Completar com a sílaba: TA TE TI TO TU · DA DE DI DO DU", "Ler o par e circular a figura certa", "Uma letra muda tudo", "Qual está escrita certo?", "Caça ao erro", "Ditado de palavras", "Palavras com T e com D juntos (dente, tarde, tomada)"] },
    { titulo: "Nível C · Frases e textos (folhas 21 a 30)", itens: ["Completar a frase pelo sentido (tia ou dia, gato ou gado)", "Frases malucas: achar e corrigir a troca", "Sílabas embaralhadas", "Ditado de frases", "Uma pequena história para completar", "Caça-palavras do T e do D", "Troque o T pelo D e descubra a nova palavra", "Desafio final"] },
  ] },
  "treino-detetives-de-dados": { blocos: [
    { titulo: "Nível A · Contar e organizar (folhas 1 a 10)", itens: ["Contar e desenhar risquinhos de 5 em 5", "Das respostas para a tabela", "Completar e ler tabelas", "Verdadeiro ou falso com tabela", "Achar erros de contagem", "Total ou diferença", "Boas perguntas de pesquisa"] },
    { titulo: "Nível B · Gráficos de barras (folhas 11 a 20)", itens: ["Ler o valor de cada barra", "Responder perguntas com o gráfico", "Do gráfico para a tabela", "Fazer gráficos na malha a partir de tabelas e risquinhos", "Qual gráfico combina com a tabela?", "Gráfico de 2 em 2 e pictograma de 5 em 5", "Problemas com gráfico"] },
    { titulo: "Nível C · Dupla entrada e problemas (folhas 21 a 30)", itens: ["Cruzar linha e coluna", "Completar os totais", "Comparar na dupla entrada", "Desenhar pictograma e gráfico de 2 em 2", "Problemas com tabela e com gráfico", "A minha pesquisa", "Desafio final: o diário do feijão"] },
  ] },
  "treino-pedaco-por-pedaco": { blocos: [
    { titulo: "Nível A · Partes iguais e frações (folhas 1 a 10)", itens: ["Reconhecer partes iguais", "Em quantas partes o inteiro foi dividido", "A metade", "Ler e pintar frações em barras e pizzas", "Escrever frações com números (um terço = 1/3)", "A parte que ficou sem pintar"] },
    { titulo: "Nível B · Comparar frações (folhas 11 a 20)", itens: ["Qual pedaço é maior", "Comparar frações com o mesmo número de partes", "Ordenar frações do menor para o maior", "Quantos pedaços formam o inteiro", "Frações que valem o mesmo (equivalentes)", "Mais ou menos que a metade"] },
    { titulo: "Nível C · Frações de quantidades e no dia a dia (folhas 21 a 30)", itens: ["A metade de uma quantidade, no papel e de cabeça", "Terço, quarto e quinto de um número", "Mais de um pedaço (2/3 de 12)", "Meio e meia no dia a dia", "Meia hora e quarto de hora", "Problemas com frações"] },
  ] },
  "treino-medir-o-mundo": { blocos: [
    { titulo: "Nível A · Medir e escolher a unidade (folhas 1 a 10)", itens: ["Medir com quadradinhos e com a régua", "Desenhar segmentos com a régua", "Escolher a unidade certa: centímetro, metro, grama, quilograma, mililitro, litro", "Ler a jarra medidora", "Comparar medidas: maior ou menor"] },
    { titulo: "Nível B · Conversões (folhas 11 a 20)", itens: ["Reais e centavos como ponto de partida", "Metros em centímetros e centímetros em metros", "Metros e centímetros juntos (1 m e 20 cm)", "Quilos e gramas", "Litros e mililitros", "Meio e um quarto (de quilo, de litro)", "Quilômetros e metros", "Comparar medidas escritas em unidades diferentes"] },
    { titulo: "Nível C · Problemas com medidas (folhas 21 a 30)", itens: ["Somar medidas", "Quanto falta para completar", "Somar e converter", "Receita pela metade e em dobro", "Ordenar medidas", "Quantos cabem", "Problemas de medidas"] },
  ] },
  "treino-ouvir-as-letras": { blocos: [
    { titulo: "Nível A · Vogais e consoantes (folhas 1 a 10)", itens: ["As vogais maiúsculas e minúsculas", "Com que vogal começa a palavra", "As consoantes B, C, D, F, G, J, L, M, N, P, R, S, T, V e Z"] },
    { titulo: "Nível B · O alfabeto (folhas 11 a 20)", itens: ["Letra maiúscula e minúscula", "A letra que começa cada palavra", "As letras diferentes: H, Q, X e K", "A ordem do alfabeto", "A letra que vem antes e a que vem depois"] },
    { titulo: "Nível C · As letras dentro das palavras (folhas 21 a 30)", itens: ["Achar a letra dentro da palavra", "Completar palavras e a vogal que falta", "Figuras que começam com a mesma letra", "Contar as letras de uma palavra", "Copiar palavras e escrever os nomes da família", "Desafio final: o alfabeto inteiro"] },
  ] },
  "treino-brincar-com-as-palavras": { blocos: [
    { titulo: "Nível A · Rimas (folhas 1 a 10)", itens: ["Reconhecer palavras que rimam", "Achar a que não rima", "Famílias de rimas (pão, mão, cão…)", "Terminar e inventar rimas"] },
    { titulo: "Nível B · Sílabas (folhas 11 a 20)", itens: ["Contar sílabas com palmas, de uma a quatro", "Comparar o tamanho das palavras", "Palavras que começam com a mesma sílaba", "Juntar sílabas para formar palavras", "Palavras que terminam com a mesma sílaba"] },
    { titulo: "Nível C · Sons e palavras (folhas 21 a 30)", itens: ["O primeiro som da palavra", "Achar a palavra que começa com som diferente", "Contar as palavras de uma frase", "A palavra não é a coisa: coisa grande, palavra pequena", "Trava-línguas", "Trocar o primeiro som e formar outra palavra"] },
  ], nota: "Tudo com figuras, para quem ainda não lê." },
  "treino-nomear-e-descrever": { blocos: [
    { titulo: "Nível A · Substantivos (folhas 1 a 10)", itens: ["Reconhecer os nomes (substantivos)", "Achar o substantivo na frase", "Substantivo comum e próprio", "Letra maiúscula nos nomes próprios", "Coletivos"] },
    { titulo: "Nível B · Plural, masculino e feminino (folhas 11 a 20)", itens: ["Plural com S", "Plural das palavras terminadas em -ão, em R, Z e S, e em L", "Masculino e feminino", "Femininos diferentes (boi, vaca)", "Passar frases para o plural e para o feminino"] },
    { titulo: "Nível C · Adjetivos e concordância (folhas 21 a 30)", itens: ["Reconhecer os adjetivos", "Adjetivos contrários", "Escolher o adjetivo que combina", "Concordância entre substantivo e adjetivo", "Completar descrições", "Descrever um personagem"] },
  ] },

  "treino-ler-o-que-eu-sei": { blocos: [
    { titulo: "Nível A · Ler com o dedo (folhas 1 a 10)", itens: ["Ler apontando parlendas que já sabe de cor", "Contar as palavras de cada verso", "Achar a palavra escrita igual", "Achar palavras no texto pela primeira letra", "Ligar palavra e figura", "Palavras que grudaram: separar e contar", "Completar versos e comparar versos iguais e diferentes"] },
    { titulo: "Nível B · Pistas para ler (folhas 11 a 20)", itens: ["A primeira letra como pista", "Palavras parecidas: PATO, PRATO, RATO", "Ligar e completar rimas", "Versos em ordem: Borboletinha e O sapo não lava o pé", "A palavra intrusa e o nome da lista", "Ler frases e ligar à figura"] },
    { titulo: "Nível C · Ler sozinho (folhas 21 a 30)", itens: ["Ler e desenhar", "Perguntas de sim ou não", "Dois textos novos com perguntas", "Completar frases e montar frases", "A lista do piquenique", "Desafio final: ler uma cantiga sozinho, com observação do adulto"] },
  ] },
  "treino-escrever-o-nome": { blocos: [
    { titulo: "Nível A · O meu nome (folhas 1 a 10)", itens: ["Escrever o próprio nome com e sem modelo", "Achar o nome escrito igual", "Contar as letras de um nome", "Comparar palavras: o tamanho da palavra não é o tamanho da coisa", "Letras fora do lugar", "Nomes e palavras que começam igual", "Palavras de carinho: MAMÃE, PAPAI, VOVÓ…"] },
    { titulo: "Nível B · Ouvir para escrever (folhas 11 a 20)", itens: ["Contar os pedaços (sílabas) com palmas", "A vogal que falta", "A consoante que falta", "O pedaço que falta", "Escrever palavras de duas sílabas e de três letras nos quadradinhos", "Ler e ligar palavra e figura"] },
    { titulo: "Nível C · Escrever de verdade (folhas 21 a 30)", itens: ["Escrever palavras sem quadradinhos", "Palavras de três sílabas", "Ditado", "Lista, etiquetas e bilhete", "Completar frases", "Separar as palavras de uma frase", "Desafio final: o mesmo ditado do começo da apostila"] },
  ] },

  // ---------- Apostilas ----------
  "nomear-e-descrever": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Tudo tem um nome", "Parte 2 · Nome de todos e nome de um só (comum e próprio)", "Parte 3 · Um ou muitos? Masculino ou feminino?", "Parte 4 · Como é? O adjetivo", "Parte 5 · O adjetivo combina com o substantivo (concordância)", "Parte 6 · Descrever: pintar com palavras"] },
    { titulo: "Para praticar", itens: ["Leitura original", "Treino diário de 5 dias", "Jogo Quem sou eu? e caixa misteriosa", "Gabarito"] },
  ] },
  "textos-do-dia-a-dia": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Cada texto tem um jeito: o que é gênero textual", "Parte 2 · A notícia: manchete, lide, corpo, legenda, fato e opinião", "Parte 3 · A carta: local e data, saudação, corpo, despedida, assinatura e envelope", "Parte 4 · A receita: ingredientes, modo de preparo e verbos que dão ordem", "Parte 5 · Os três lado a lado", "Parte 6 · Escrever: minha notícia, minha carta e minha receita"] },
    { titulo: "Para praticar", itens: ["Erros comuns e exercícios guiados", "Treino diário de 5 dias", "Leitura: o jornal da família", "Jogo Que gênero é? e mão na massa", "Gabarito"] },
  ] },
  "detetives-de-dados": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Perguntar e contar: a pesquisa e os risquinhos de 5 em 5", "Parte 2 · Organizar em tabela: título, linhas, colunas e total", "Parte 3 · Ler um gráfico de barras", "Parte 4 · Fazer um gráfico de barras na malha", "Parte 5 · Pictograma e escala de 2 em 2", "Parte 6 · Tabela de dupla entrada", "Parte 7 · Gráficos e tabelas no dia a dia"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e problemas", "5 treinos diários", "Leitura: A horta da escola", "Malha para gráficos e jogo Corrida dos dados", "Pesquisas para fazer em casa e gabarito"] },
  ] },
  "detetive-da-ortografia": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · R ou RR entre vogais: som forte ou fraco", "Parte 2 · Um R só: no começo, depois de consoante e no fim da sílaba", "Parte 3 · S ou SS entre vogais: som de S ou de Z", "Parte 4 · Um S só: no começo e depois de consoante", "Parte 5 · M antes de P e B; N antes das outras consoantes", "Parte 6 · Revisar o próprio texto, uma regra por rodada", "Parte 7 · Ortografia no dia a dia"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O carrinho do Seu Rosário", "Palavras para recortar, caderno de regras e jogo Bingo das regras", "Mão na massa, certificado e gabarito"] },
  ] },
  "versos-de-bolso": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · O que é um poema: verso, estrofe, título e poema × prosa", "Parte 2 · A rima: sons que voltam (esquemas AABB e ABAB)", "Parte 3 · O ritmo: palmas, repetição e refrão", "Parte 4 · Sons que brincam: aliteração, trava-língua e onomatopeia", "Parte 5 · A imagem: comparação, metáfora e coisas que ganham vida", "Parte 6 · Poemas que brincam com a forma: quadrinha, acróstico, poema visual, classificado poético e poema de lista", "Parte 7 · Ler em voz alta: declamar"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias com leitura em voz alta", "Leitura: A caixa de palavras do Téo", "Oficina do poeta e jogo Memória das rimas", "Mão na massa, certificado e gabarito"] },
  ] },
  "cem-dez-e-um": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Contar agrupando de 10 em 10", "Parte 2 · Dezenas e unidades (material dourado e quadro)", "Parte 3 · A centena e os números até 999", "Parte 4 · Cada algarismo no seu lugar e o zero", "Parte 5 · Compor e decompor de vários jeitos (trocas e dinheiro)", "Parte 6 · Maior, menor e em ordem (antecessor, sucessor e reta numérica)", "Parte 7 · Números no dia a dia"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: As tampinhas da turma", "Material dourado e fichas para recortar e jogo Nunca 10", "Mão na massa, certificado e gabarito"] },
  ] },
  "dez-vira-um": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Contas sem troca", "Parte 2 · 10 unidades viram 1 dezena (material dourado)", "Parte 3 · O vai um na conta armada", "Parte 4 · 1 dezena vira 10 unidades", "Parte 5 · Subtração com troca", "Parte 6 · Trocas com a centena", "Parte 7 · Pensar, calcular e conferir"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A feira de figurinhas", "Material dourado de papel e jogo Do zero ao cem", "Mão na massa, certificado e gabarito"] },
  ] },
  "no-cofrinho": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · O dinheiro do Brasil: notas e moedas", "Parte 2 · Contar dinheiro começando pela nota maior", "Parte 3 · Trocas que valem o mesmo", "Parte 4 · 1 real tem 100 centavos", "Parte 5 · Dá para comprar?", "Parte 6 · O troco", "Parte 7 · Guardar e escolher"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O cofrinho de Téo", "Dinheiro de brincadeira para recortar e jogo Lojinha", "Mão na massa, certificado e gabarito"] },
  ] },
  "que-horas-sao": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Dia, semana, mês e ano", "Parte 2 · Lendo o calendário e escrevendo datas", "Parte 3 · O relógio de ponteiros: hora exata", "Parte 4 · Meia hora: o ponteiro grande no 6", "Parte 5 · O relógio digital", "Parte 6 · Quanto tempo dura?", "Parte 7 · Manhã, tarde e noite: a rotina"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O relógio da vovó", "Relógio de papel para montar e jogo Corrida das Horas", "Mão na massa, certificado e gabarito"] },
  ] },
  "formas-que-rolam": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Formas ao nosso redor: planas e espaciais", "Parte 2 · Cubo e bloco retangular: faces, arestas e vértices", "Parte 3 · A pirâmide", "Parte 4 · Esfera, cilindro e cone", "Parte 5 · Rola ou não rola? Empilha?", "Parte 6 · As marcas das faces (carimbos)", "Parte 7 · Montar e desmontar: a planificação"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A cidade de sucata", "Cubo de papel para montar e jogo Saco Misterioso", "Mão na massa, certificado e gabarito"] },
  ] },
  "era-uma-vez": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Era uma vez: o que é um conto de fadas", "Parte 2 · Herói, vilão e ajudante", "Parte 3 · Começo, meio e fim", "Parte 4 · Onde e quando", "Parte 5 · Recontar em ordem (palavras de ligação)", "Parte 6 · A mesma história, outro jeito (versões e novos finais)", "Parte 7 · Recontar escrevendo"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A sopa de pedra", "Cenas para recortar e jogo Dado das Histórias", "Mão na massa, certificado e gabarito"] },
  ] },
  "recado-dado": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Todo texto tem um leitor: para quem e para quê", "Parte 2 · A lista", "Parte 3 · O bilhete", "Parte 4 · O convite", "Parte 5 · O aviso", "Parte 6 · O cartão e o envelope", "Parte 7 · Planejar, escrever e revisar"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A caixa de correio", "Modelos para recortar e jogo Correio da Família", "Mão na massa, certificado e gabarito"] },
  ] },
  "pausa-e-ponto": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Os sinais que falam", "Parte 2 · Ponto final e letra maiúscula", "Parte 3 · Perguntar e se emocionar (? e !)", "Parte 4 · A vírgula", "Parte 5 · Dois-pontos e travessão: o diálogo", "Parte 6 · O parágrafo", "Parte 7 · A pontuação muda o sentido: revisar"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O papagaio da feira", "Cartas de sinais para recortar e jogo Leitura Maluca", "Mão na massa, certificado e gabarito"] },
  ] },
  "moral-da-historia": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Histórias que ensinam: o que é fábula", "Parte 2 · Os animais e seu jeito", "Parte 3 · O conflito", "Parte 4 · A moral", "Parte 5 · Esopo, La Fontaine e Monteiro Lobato", "Parte 6 · Concordo ou discordo?", "Parte 7 · A minha fábula"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A capivara e o tamanduá", "Cartas de animais e morais e jogo Que Moral?", "Mão na massa, certificado e gabarito"] },
  ] },
  "tabuada-sem-decoreba": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Grupos iguais: da soma de parcelas iguais à multiplicação", "Parte 2 · Linhas e colunas (a ordem não muda o resultado)", "Parte 3 · O sinal ×, dobro, triplo, vezes 1 e vezes 0", "Parte 4 · Tabuadas do 2, do 5 e do 10 pelos padrões", "Parte 5 · Tabuadas do 3 e do 4: o dobro e mais um, o dobro do dobro", "Parte 6 · Estratégias: quebrar em partes, conta vizinha e trocar a ordem", "Parte 7 · Multiplicação no dia a dia"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A horta em fileiras", "Malha, cartas da tabuada, tabela da multiplicação e jogo Captura de retângulos", "Mão na massa, certificado e gabarito"] },
  ] },
  "treino-maos-limpas-dentes-fortes": { blocos: [
    { titulo: "Nível A · Reconhecer (folhas 1 a 10)", itens: ["A mão pegou micróbios? Hora de lavar as mãos?", "Ligue ao que serve e posso emprestar?", "É de higiene? Sobre os micróbios", "Comida do dia a dia", "Pinte o que cuida e espirro e tosse", "Revisão"] },
    { titulo: "Nível B · Entender (folhas 11 a 20)", itens: ["Lavar as mãos, passo a passo, e esfregue tudo", "Bom para os dentes? Como escovar", "No banho e prato colorido", "Hora de dormir e corpo em movimento", "Água, sim!", "Revisão"] },
    { titulo: "Nível C · Cuidar todo dia (folhas 21 a 30)", itens: ["A minha manhã e a minha noite", "Fez bem ou fez mal? Verdade ou mentira?", "Adivinha: quem sou eu? O que fazer?", "O cartaz da pia", "A minha semana saudável e visita ao médico e ao dentista", "Desafio final"] },
  ] },
  "treino-de-que-e-feito": { blocos: [
    { titulo: "Nível A · Reconhecer (folhas 1 a 10)", itens: ["De que é feito? Ligue ao material", "Objeto ou material? Natural ou fabricado?", "Duro ou mole? Liso ou áspero?", "Qual pesa mais? Dá para ver através?", "Pinte pelo material", "Revisão"] },
    { titulo: "Nível B · Prever e testar (folhas 11 a 20)", itens: ["Flutua ou afunda? Eu acho… eu testei!", "O ímã puxa? Chupa a água?", "Quebra, dobra ou estica?", "O material certo e por que é assim?", "Lixeira certa e os três porquinhos", "Revisão"] },
    { titulo: "Nível C · Investigar (folhas 21 a 30)", itens: ["Caça aos materiais", "Um mesmo objeto, vários materiais e adivinhas", "Verdade ou mentira? O barquinho de massinha", "A casa nova do porquinho e a caixa misteriosa", "Eu inventei! Cada lixo no seu lugar", "Desafio final"] },
  ] },
  "treino-de-dia-e-de-noite": { blocos: [
    { titulo: "Nível A · Observar (folhas 1 a 10)", itens: ["De dia ou de noite? Ligue ao céu", "Bichos do dia e da noite", "O Sol, a Lua e as estrelas", "Pinte o que é do céu", "O caminho do Sol e as caras da Lua", "Revisão"] },
    { titulo: "Nível B · Entender (folhas 11 a 20)", itens: ["A Terra gira e dia e noite na bola", "Sombras e a sombra no chão", "Que fase é?", "Manhã, tarde ou noite? Os dias da semana", "Ontem, hoje e amanhã e dois céus", "Revisão"] },
    { titulo: "Nível C · Usar no dia a dia (folhas 21 a 30)", itens: ["O meu dia e o meu calendário", "Adivinha e verdade ou mentira?", "O que fazer?", "Caça à Lua de dia e a minha constelação", "A coruja e o galo e teatro de sombras", "Desafio final"] },
  ] },
  "treino-meu-corpo-meus-sentidos": { blocos: [
    { titulo: "Nível A · O corpo (folhas 1 a 10)", itens: ["É parte do corpo? e conte no seu corpo", "Cabeça, tronco ou membros?", "Quem faz o quê? e que parte eu uso?", "Primeira letra e complete o rosto", "Por dentro do corpo e corpo em movimento"] },
    { titulo: "Nível B · Os sentidos (folhas 11 a 20)", itens: ["Os cinco sentidos e qual sentido?", "Detetive da visão e som alto ou baixo", "Como é ao tocar? e o nariz avisa", "Que gosto tem?", "Um dia na praia e adivinha!"] },
    { titulo: "Nível C · Cuidar e respeitar (folhas 21 a 30)", itens: ["Para que serve? e hora de lavar as mãos", "Lavar as mãos, passo a passo", "Dentes fortes e hábitos saudáveis", "Tudo sobre mim e todo mundo merece respeito", "Parecidos e diferentes, charadas e desafio final"] },
  ] },
  "maos-limpas-dentes-fortes": { blocos: [
    { titulo: "Partes da apostila", itens: ["Para o adulto · O que a criança aprende e a observação inicial", "Parte 1 · Os micróbios: pequenos demais para ver", "Parte 2 · Lavar as mãos: quando e como", "Parte 3 · Dentes fortes: escovar e cuidar", "Parte 4 · Banho, cabelo e unhas", "Parte 5 · Comer bem e beber água", "Parte 6 · Dormir e brincar", "Parte 7 · Cuidar de todo mundo: espirro, vacina e médico"] },
    { titulo: "Para praticar", itens: ["Ideias que confundem e exercícios guiados", "Treino diário de 5 dias", "Leitura: A Nina e o sabão", "Cartas da memória dos hábitos e tabelas da semana", "Mão na massa, certificado e gabarito"] },
  ] },
  "de-dia-e-de-noite": { blocos: [
    { titulo: "Partes da apostila", itens: ["Para o adulto · O que a criança aprende e a observação inicial", "Parte 1 · Dia e noite: o que muda", "Parte 2 · O Sol: a estrela mais perto da gente", "Parte 3 · Por que existe a noite? A Terra gira", "Parte 4 · As sombras: compridas e curtas", "Parte 5 · A Lua: ela muda de forma", "Parte 6 · As estrelas: o céu da noite", "Parte 7 · O tempo passa: manhã, tarde, noite e a semana"] },
    { titulo: "Para praticar", itens: ["Ideias que confundem e exercícios guiados", "Treino diário de 5 dias", "Leitura: A coruja e o galo", "Cartas Dia ou Noite e diário da Lua", "Mão na massa, certificado e gabarito"] },
  ] },
  "meu-corpo-meus-sentidos": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · As partes do corpo: cabeça, tronco, braços e pernas", "Parte 2 · O que cada parte faz", "Parte 3 · Visão e audição", "Parte 4 · Tato, olfato e paladar", "Parte 5 · Os sentidos trabalham juntos", "Parte 6 · Cuidar do corpo: higiene e saúde", "Parte 7 · Todo mundo é diferente"] },
    { titulo: "Para praticar", itens: ["Ideias que confundem, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O piquenique", "Desenho do meu corpo, cartas e jogo Memória dos sentidos", "Mão na massa, certificado e gabarito"] },
  ] },
  "eu-acho-que-porque": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Fato ou opinião e as pistas de opinião", "Parte 2 · A opinião precisa de razões: tese e argumento", "Parte 3 · Argumentos fortes (exemplo, dado, consequência, comparação, experiência) e fracos", "Parte 4 · Conectivos: palavras que ligam ideias", "Parte 5 · Respeitar o outro lado: contra-argumento e discordar com respeito", "Parte 6 · As partes do texto de opinião e a carta de leitor", "Parte 7 · Debate e propaganda"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: Celular no jantar?", "Cartas de temas e de conectivos e jogo Defenda se puder!", "Mão na massa, certificado e gabarito"] },
  ] },
  "texto-passado-a-limpo": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Todo texto tem rascunho: por que revisar", "Parte 2 · Concordância verbal: o verbo combina com quem faz", "Parte 3 · Concordância nominal: palavras que andam juntas", "Parte 4 · Sem repetir: pronomes e sinônimos", "Parte 5 · Pontuação e parágrafos", "Parte 6 · Palavras que confundem: mas e mais, mal e mau, por que e porque, há e a", "Parte 7 · Revisar em etapas com a lista de checagem"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O jornal da turma", "Lista de checagem e cartas para recortar, jogo Detetive do texto", "Mão na massa, certificado e gabarito"] },
  ] },
  "cronica-de-todo-dia": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · O que é crônica", "Parte 2 · Quem conta e como conta: narrador e tom", "Parte 3 · Rir e pensar: humor e crítica", "Parte 4 · Cronistas brasileiros", "Parte 5 · Monteiro Lobato e o Sítio do Picapau Amarelo", "Parte 6 · Emília e as personagens de hoje", "Parte 7 · Como nasce uma crônica"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O guarda-chuva esquecido", "Cartas do cronista para recortar, jogo Roda do cronista", "Mão na massa, certificado e gabarito"] },
  ] },
  "do-tema-a-plateia": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Do tema à pergunta", "Parte 2 · Fontes confiáveis", "Parte 3 · Palavras-chave e fichas de leitura", "Parte 4 · Resumir sem copiar", "Parte 5 · O roteiro e o cartaz", "Parte 6 · Falar em público", "Parte 7 · Ouvir, perguntar e avaliar"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Texto do mandacaru e leitura: A apresentação da Bia", "Fichas de leitura e cartas para recortar, jogo Especialista em 1 minuto", "Mão na massa, certificado e gabarito"] },
  ] },
  "mais-ou-menos-mil": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Os milhares e o ponto", "Parte 2 · Até as centenas de milhar: ordens e classes", "Parte 3 · Valor do algarismo, decompor e compor", "Parte 4 · Comparar, ordenar e a reta numérica", "Parte 5 · Arredondar para a dezena, a centena e o milhar", "Parte 6 · Estimar o resultado das contas", "Parte 7 · Números grandes no dia a dia"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A rifa da escola", "Quadro de ordens e fichas para recortar, jogo O maior ganha", "Mão na massa, certificado e gabarito"] },
  ] },
  "quanto-cabe": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · O que é volume", "Parte 2 · Contar cubinhos, até os escondidos", "Parte 3 · Caixas: camada por camada e cm³", "Parte 4 · Capacidade: litro e mililitro", "Parte 5 · Converter e comparar capacidades", "Parte 6 · Volume e capacidade juntos: 1 cm³ = 1 mL", "Parte 7 · Garrafas, receitas e aquários"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O aquário do Téo", "Molde do cubo para recortar, jogo Corrida das garrafas", "Mão na massa, certificado e gabarito"] },
  ] },
  "qual-a-chance": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Certo, possível ou impossível", "Parte 2 · Mais provável e menos provável", "Parte 3 · Todos os resultados possíveis", "Parte 4 · Mesma chance ou não? Jogo justo", "Parte 5 · A chance como fração", "Parte 6 · Previsão e experimento", "Parte 7 · Sorteios, jogos e previsão do tempo"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O sorteio da excursão", "Roletas para recortar, jogo Corrida dos cavalos", "Mão na massa, certificado e gabarito"] },
  ] },
  "pistas-no-mapa": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Localizar em malhas com letras e números", "Parte 2 · O plano cartesiano: eixos, origem e pares", "Parte 3 · Marcar pontos e desenhar figuras", "Parte 4 · Caminhos e giros no plano", "Parte 5 · Ampliar e reduzir na malha", "Parte 6 · Lógica: quem é quem?", "Parte 7 · Padrões e raciocínio passo a passo"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O mapa do sótão", "Malhas para desenhar, jogo Caça ao tesouro", "Mão na massa, certificado e gabarito"] },
  ] },
  "tres-jeitos-de-dizer-metade": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Frações: parte do inteiro, de uma quantidade e como divisão", "Parte 2 · Décimos e centésimos, o quadro com vírgula e o dinheiro", "Parte 3 · Comparar e ordenar decimais, e a reta numérica", "Parte 4 · De fração para decimal", "Parte 5 · O que é porcentagem: de cada 100", "Parte 6 · Calcular 10%, 25%, 50% e 75% de cabeça", "Parte 7 · Descontos e gráficos de setores"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O sábado das promoções", "Grades de 100, cartas para recortar e jogo Trinca dos iguais", "Mão na massa, certificado e gabarito"] },
  ] },
  "metade-e-dois-quartos": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Partes iguais e frações unitárias", "Parte 2 · Frações na reta numérica", "Parte 3 · Frações equivalentes com tiras", "Parte 4 · Achar equivalentes e simplificar", "Parte 5 · Comparar frações", "Parte 6 · Ordenar e fração de uma quantidade", "Parte 7 · Frações no dia a dia"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A barra de chocolate", "Muro de frações e peças para recortar, jogo Dominó das frações", "Mão na massa, certificado e gabarito"] },
  ] },
  "centavos-e-virgulas": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Reais e centavos", "Parte 2 · Décimos: o inteiro em 10 partes", "Parte 3 · Centésimos e o quadro com vírgula", "Parte 4 · Ler e escrever números com vírgula e preços", "Parte 5 · Comparar e ordenar", "Parte 6 · Somar, subtrair e dar o troco", "Parte 7 · Decimais nas medidas e nas compras"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A lista da feira", "Dinheirinho e etiquetas de preço para recortar, jogo Feira do troco", "Mão na massa, certificado e gabarito"] },
  ] },
  "cercas-e-quadradinhos": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Área: contar quadradinhos", "Parte 2 · Perímetro: medir o contorno", "Parte 3 · Retângulos: largura × altura", "Parte 4 · Mesma área, perímetros diferentes", "Parte 5 · Meios quadradinhos e estimativas", "Parte 6 · Unidades: cm, m, cm² e m²", "Parte 7 · Planta baixa e horta"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A horta da escola", "Malha de 1 cm e peças para recortar, jogo Território", "Mão na massa, certificado e gabarito"] },
  ] },
  "cantos-espelhos-e-caminhos": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Ângulos: cantos retos, menores e maiores", "Parte 2 · Giros: ¼ de volta, meia-volta, volta inteira", "Parte 3 · Simetria: o eixo do espelho", "Parte 4 · Completar figuras simétricas na malha", "Parte 5 · Localização: letra e número", "Parte 6 · Caminhos: direita, esquerda e giros", "Parte 7 · Ruas paralelas, perpendiculares e cruzamentos"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O mapa do avô", "Malhas para espelhar e mapear, tabuleiros do jogo Caça na Malha", "Mão na massa, certificado e gabarito"] },
  ] },
  "sabia-sabia-sabia": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · A sílaba forte (tônica)", "Parte 2 · Oxítona, paroxítona e proparoxítona", "Parte 3 · Os sinais: agudo, circunflexo, til e cedilha", "Parte 4 · Regras 1: proparoxítonas, monossílabos e oxítonas", "Parte 5 · Regras 2: as paroxítonas", "Parte 6 · O acento muda o sentido (sabia, sábia, sabiá)", "Parte 7 · Revisar o próprio texto"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O sabiá que sabia", "Cartelas e fichas do Bingo da sílaba forte", "Mão na massa, certificado e gabarito"] },
  ] },
  "ler-nas-entrelinhas": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · O livro por dentro: capa, quarta capa, sumário e capítulos", "Parte 2 · Um capítulo por dia e o diário de leitura", "Parte 3 · Ler nas entrelinhas: pista + o que eu sei = inferência", "Parte 4 · Por que ele fez isso? Sentimentos e intenções", "Parte 5 · Palavras pelo contexto", "Parte 6 · Prever o próximo capítulo e as pistas falsas", "Parte 7 · A ideia principal e a minha opinião"] },
    { titulo: "Para praticar", itens: ["A novela O Bilhete na Lancheira, em 5 capítulos", "Erros comuns, exercícios guiados e 5 treinos diários", "Capítulo extra: O bilhete de Bruno", "Diário de leitura, marcadores de página e jogo Detetive das pistas", "Mão na massa, certificado e gabarito"] },
  ] },
  "contas-grandes-sem-medo": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Multiplicar por 10, por 100 e por dezenas exatas", "Parte 2 · Multiplicar separando em partes e o método da grade", "Parte 3 · A conta armada da multiplicação e o “vai um”", "Parte 4 · Proporção com tabela", "Parte 5 · Dividir separando em partes e por estimativa", "Parte 6 · A conta armada da divisão (chave) e o resto", "Parte 7 · Estimar e resolver problemas"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: As compras do mês", "Malha quadriculada, tabela da multiplicação e jogo Alvo certeiro", "Mão na massa, certificado e gabarito"] },
  ] },
  "divide-ai": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Repartir em partes iguais", "Parte 2 · Agrupar: quantos grupos cabem?", "Parte 3 · O sinal da divisão: uma conta, duas histórias", "Parte 4 · Divisão e multiplicação são parceiras (família de contas, reta numérica e tabuada)", "Parte 5 · Divisão com resto e o que fazer com o que sobra", "Parte 6 · Dividir números maiores separando dezenas e unidades", "Parte 7 · Divisão no dia a dia"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e problemas", "Treino diário de 5 dias", "Leitura: O piquenique dos primos", "Pratinhos e fichas para recortar e jogo Mancala", "Mão na massa, certificado e gabarito"] },
  ] },
  "pedaco-por-pedaco": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Repartir de um jeito justo (partes iguais)", "Parte 2 · A metade", "Parte 3 · Terço, quarto e outras partes", "Parte 4 · Qual pedaço é maior? (comparar frações)", "Parte 5 · Metade de uma quantidade", "Parte 6 · Terça, quarta, quinta e décima parte de uma quantidade", "Parte 7 · Frações no dia a dia: meia dúzia, meio litro, meia hora"] },
    { titulo: "Para praticar", itens: ["Treino diário de 5 dias", "Barra e discos de frações para recortar", "Dominó de frações e receitas pela metade", "Gabarito"] },
  ] },
  "brincar-com-as-palavras": { blocos: [
    { titulo: "O que a criança trabalha", itens: ["Perceber que as palavras são feitas de sons", "Sílabas: uma palma para cada pedaço", "Rimas: o fim que soa igual", "Parlendas e trava-línguas da tradição oral", "Brincar de trocar sons e formar novas palavras"] },
    { titulo: "Para praticar", itens: ["5 revisões diárias em que a ajuda vai diminuindo", "Trilha das palmas, bingo e memória das rimas", "Atividades mão na massa e gabarito"] },
  ], nota: "Quase tudo é falado: ainda não precisa ler nem escrever." },
  "ouvir-as-letras": { blocos: [
    { titulo: "O que a criança trabalha", itens: ["O alfabeto ilustrado", "Letras maiúsculas e minúsculas", "Vogais e consoantes", "O som do começo das palavras", "As letras curiosas", "O traçado de A a Z, com ponto de início e ordem dos traços", "As letras que se confundem: b, d, p e q"] },
    { titulo: "Para praticar", itens: ["5 revisões diárias", "Caça-letra, bingo e jogo da memória", "Alfabeto móvel para recortar", "Gabarito"] },
  ] },
  "escrever-o-nome": { blocos: [
    { titulo: "Partes da apostila", itens: ["Para o adulto · Como a criança pensa a escrita, com ditado inicial", "Parte 1 · Meu nome tem letras: a primeira letra e a ordem das letras", "Parte 2 · Nomes curtos e nomes compridos: contar letras", "Parte 3 · Os nomes de quem eu gosto: a agenda da família", "Parte 4 · Usar palavras que eu já sei para escrever outras", "Parte 5 · Quantas e quais letras? Falar, bater palmas, escutar e escrever", "Parte 6 · Escrever para alguém: listas, etiquetas e bilhetes"] },
    { titulo: "Para praticar", itens: ["Escrita do meu jeito e erros que são pistas", "5 treinos diários", "Cartões de dobrar e alfabeto móvel para recortar", "Forca da flor e stop dos nomes", "Gabarito"] },
  ] },
  "ler-o-que-eu-sei": { blocos: [
    { titulo: "Partes da apostila", itens: ["Para o adulto · Como a criança lê antes de ler, com leitura inicial", "Parte 1 · Ler o que eu sei de cor: o dedo junto com a voz", "Parte 2 · Onde está escrito? As pistas da primeira letra, do tamanho e do final", "Parte 3 · Versos em ordem: Ciranda e O sapo não lava o pé", "Parte 4 · Rimas que ajudam a ler: Um, dois, feijão com arroz", "Parte 5 · Listas: uma palavra embaixo da outra", "Parte 6 · Ler sozinho frases curtas"] },
    { titulo: "Para praticar", itens: ["Erros que são pistas e exercícios guiados", "5 treinos diários", "Dominó de palavra e figura, memória e tiras de versos para recortar", "Varal de poesias e livrinho dobrado", "Gabarito"] },
  ] },
  "juntar-e-tirar": { blocos: [
    { titulo: "Partes da apostila", itens: ["Para o adulto · O que a criança aprende e a observação inicial", "Parte 1 · Juntar: os sinais + e =", "Parte 2 · Acrescentar: guardar o maior na cabeça e a reta numérica", "Parte 3 · Tirar: riscar e o sinal −", "Parte 4 · Comparar: quantos a mais e quanto falta", "Parte 5 · Os amigos do 10", "Parte 6 · Problemas: que conta eu faço?"] },
    { titulo: "Para praticar", itens: ["Erros que são pistas e exercícios guiados", "5 treinos diários", "Leitura: O piquenique da Formiga Fifi", "Quadros de dez, cartas e reta numérica para recortar", "Jogo Corrida até 20, mão na massa e gabarito"] },
  ] },
  "de-que-e-feito": { blocos: [
    { titulo: "Partes da apostila", itens: ["Para o adulto · O que a criança aprende e a observação inicial", "Parte 1 · De que é feito? Objeto e material", "Parte 2 · Natural ou fabricado? E a reciclagem", "Parte 3 · Sentir com as mãos: duro, liso, pesado", "Parte 4 · Ver através, quebrar, dobrar e molhar", "Parte 5 · Flutua ou afunda?", "Parte 6 · O que o ímã atrai?", "Parte 7 · O material certo para cada uso"] },
    { titulo: "Para praticar", itens: ["Erros que são pistas e exercícios guiados", "5 treinos diários", "Leitura: Os três porquinhos e os materiais", "16 cartas e 6 placas para recortar e 4 jogos", "Mão na massa e gabarito"] },
  ] },
  "formas-e-padroes": { blocos: [
    { titulo: "Partes da apostila", itens: ["Para o adulto · O que a criança aprende e a observação inicial", "Parte 1 · As quatro formas: lados e pontas", "Parte 2 · Girou, continua igual", "Parte 3 · Quadrado ou retângulo?", "Parte 4 · Formas na casa", "Parte 5 · Juntar e desmontar formas", "Parte 6 · Padrões: o que se repete", "Parte 7 · Criar padrões"] },
    { titulo: "Para praticar", itens: ["Erros que são pistas e exercícios guiados", "5 treinos diários", "Leitura: O robô de formas da Nina", "Tangram para recortar, desafios e jogos", "Mão na massa e gabarito"] },
  ] },
  "alem-do-ba-be-bi": { blocos: [
    { titulo: "Partes da apostila", itens: ["Para o adulto · O que a criança aprende e o ditado inicial", "Parte 1 · Nem toda sílaba é ba-be-bi", "Parte 2 · Encontros com R: BR, CR, DR, FR, GR, PR, TR, VR", "Parte 3 · Encontros com L: BL, CL, FL, GL, PL", "Parte 4 · NH, LH e CH: duas letras, um som", "Parte 5 · Consoante no fim da sílaba e M antes de P e B", "Parte 6 · R ou RR, S ou SS, QU e GU", "Parte 7 · Separar, contar e trocar sílabas"] },
    { titulo: "Para praticar", itens: ["Erros que são pistas e exercícios guiados", "5 treinos diários", "Leitura: Bráulio, o dragão que espirrava", "40 fichas de sílabas e jogos", "Mão na massa e gabarito"] },
  ] },
  "ler-bonito": { blocos: [
    { titulo: "Partes da apostila", itens: ["Para o adulto · O que a criança aprende e a observação de 1 minuto", "Parte 1 · O que é ler bem", "Parte 2 · Ler em blocos e leitura em eco", "Parte 3 · A pontuação manda na voz", "Parte 4 · A voz dos personagens e teatro de leitura", "Parte 5 · Ler e entender: quem, onde, quando, o que aconteceu", "Parte 6 · Palavras novas pelas pistas do texto", "Parte 7 · Ler de novo e melhorar, com gráfico da leitura por minuto"] },
    { titulo: "Para praticar", itens: ["Erros que são pistas e exercícios guiados", "5 treinos diários com leitura repetida", "Leitura: A sopa de pedra", "Cartões de voz, régua de leitura e jogos", "Mão na massa e gabarito"] },
  ] },
  "separar-e-comparar": { blocos: [
    { titulo: "Partes da apostila", itens: ["Para o adulto · O que a criança aprende e a observação inicial", "Parte 1 · Separar por cor", "Parte 2 · Separar por forma e tamanho", "Parte 3 · Qual é a regra? O intruso", "Parte 4 · Mais, menos ou igual, ligando um a um", "Parte 5 · Colocar em ordem", "Parte 6 · Quantos a mais? Deixar igual"] },
    { titulo: "Para praticar", itens: ["Erros que são pistas e exercícios guiados", "5 treinos diários", "Leitura: A gaveta bagunçada", "24 peças para separar e jogo Batalha dos números", "Arrumar a casa por critério e gabarito"] },
  ] },
  "contar-ate-cem": { blocos: [
    { titulo: "O que a criança trabalha", itens: ["As regras da contagem: contar de verdade, não de cor", "Escrever os números, com traçado de 0 a 9", "Comparar quantidades", "Formar dezenas com palitos e material dourado", "Contar em saltos", "Os padrões do quadro dos 100"] },
    { titulo: "Para praticar", itens: ["Quadro de dez, reta numérica e material dourado desenhados", "5 revisões diárias", "Bingo, jogo da memória e mercadinho com dinheiro de brincadeira", "Gabarito"] },
  ] },
  "medir-o-mundo": { blocos: [
    { titulo: "O que a criança trabalha", itens: ["Comprimento: metro, centímetro e quilômetro", "Massa: quilograma e grama", "Capacidade: litro e mililitro", "Conversões, partindo do dinheiro: 1 real = 100 centavos, 1 metro = 100 centímetros", "O quadro das trocas"] },
    { titulo: "Para praticar", itens: ["5 treinos diários em que a ajuda vai diminuindo", "Jogo da memória das medidas", "Mão na massa na cozinha", "Gabarito"] },
  ] },
  "quem-mora-aqui": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Vivo ou não vivo?", "Parte 2 · Do que os seres vivos precisam", "Parte 3 · Cada um no seu ambiente", "Parte 4 · Ambientes do Brasil", "Parte 5 · Safári no quintal", "Parte 6 · Uns precisam dos outros", "Parte 7 · Cuidar dos ambientes"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O safári de Nina", "Fichas para recortar e jogo Quem Mora Onde?", "Mão na massa, certificado e gabarito"] },
  ] },
  "da-semente-a-flor": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · As partes da planta", "Parte 2 · Raiz e caule", "Parte 3 · A folha, a cozinha da planta", "Parte 4 · Flor, fruto e semente", "Parte 5 · Do que a planta precisa", "Parte 6 · Da semente à planta (germinação)", "Parte 7 · Plantas que comemos"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O pé de feijão da Lia", "Cartas para recortar e jogo Que Parte Eu Como?", "Mão na massa, certificado e gabarito"] },
  ] },
  "brincando-com-a-sombra": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Fontes de luz", "Parte 2 · Deixa a luz passar? (transparente, translúcido e opaco)", "Parte 3 · Como nasce a sombra", "Parte 4 · Sombra grande, sombra pequena", "Parte 5 · A sombra ao longo do dia", "Parte 6 · O Sol aquece", "Parte 7 · Cuidados com o Sol"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O teatro de sombras", "Bonecos de sombra e jogo Adivinhe a Sombra", "Mão na massa, certificado e gabarito"] },
  ] },
  "pelo-pena-ou-escama": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · O que cobre o corpo", "Parte 2 · Como se movem", "Parte 3 · O que comem", "Parte 4 · Ovo ou barriga da mãe?", "Parte 5 · Os grandes grupos", "Parte 6 · Bichinhos sem esqueleto", "Parte 7 · Domésticos e silvestres"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: Um dia no zoológico", "Cartas e jogo Trunfo dos Bichos", "Mão na massa, certificado e gabarito"] },
  ] },
  "nascer-e-crescer": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · O ciclo da vida", "Parte 2 · Ovíparos e vivíparos", "Parte 3 · De lagarta a borboleta", "Parte 4 · De girino a sapo", "Parte 5 · Do ovo ao pintinho", "Parte 6 · Dentro da barriga (mamíferos)", "Parte 7 · O ciclo humano"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e o ciclo do mosquito da dengue", "Treino diário de 5 dias", "Leitura: As lagartas da Clara", "Cartas dos ciclos e jogo Memória dos Ciclos", "Mão na massa, certificado e gabarito"] },
  ] },
  "terra-agua-e-ar": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · De que é feito o solo", "Parte 2 · Arenoso, argiloso e humoso", "Parte 3 · A água e o solo (permeabilidade)", "Parte 4 · O ar existe!", "Parte 5 · Bolhas na terra (ar no solo)", "Parte 6 · Quando o solo vai embora (erosão)", "Parte 7 · Quem mora no solo"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A horta do seu Dito", "Cartas e jogo Trilha do Solo", "Terrário de pote, certificado e gabarito"] },
  ] },
  "quem-come-quem": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Todo ser vivo come", "Parte 2 · Quem faz o próprio alimento (produtores)", "Parte 3 · Quem come outros seres (consumidores)", "Parte 4 · A cadeia alimentar", "Parte 5 · Os recicladores da natureza (decompositores)", "Parte 6 · Teias alimentares", "Parte 7 · Quando um elo some"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O lago da fazenda", "Cartas para recortar e jogo Monte a Cadeia", "Composteira de garrafa, certificado e gabarito"] },
  ] },
  "pequenos-invisiveis": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Seres que não vemos", "Parte 2 · Em quase todo lugar", "Parte 3 · Pão, iogurte e queijo (fermentação)", "Parte 4 · Decompondo restos", "Parte 5 · Quando eles fazem mal", "Parte 6 · Como nos proteger", "Parte 7 · Vacinas e remédios"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A bexiga que encheu sozinha", "Cartas para recortar e jogo Amigo ou Vilão?", "Iogurte caseiro, certificado e gabarito"] },
  ] },
  "mistura-e-transforma": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · O que é mistura", "Parte 2 · Separando misturas", "Parte 3 · O que dissolve?", "Parte 4 · Derreter, congelar, evaporar", "Parte 5 · Mudanças que voltam (reversíveis)", "Parte 6 · Mudanças que não voltam (irreversíveis)", "Parte 7 · Transformações na cozinha"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O mistério da água salgada", "Cartas para recortar e jogo Volta ou Não Volta?", "Filtro de garrafa, certificado e gabarito"] },
  ] },
  "rumo-ao-norte": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Os pontos cardeais", "Parte 2 · O Sol nasce e se põe", "Parte 3 · A sombra que gira", "Parte 4 · A vareta que acha o norte (gnômon)", "Parte 5 · A agulha que aponta (bússola)", "Parte 6 · Dia e noite (rotação e translação)", "Parte 7 · A Lua e os calendários"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: Perdidos na trilha", "Cartas para recortar e jogo Caça ao Tesouro Cardeal", "Relógio de sol de prato, certificado e gabarito"] },
  ] },
  "maquina-viva": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · O corpo em equipe (sistemas)", "Parte 2 · A viagem do alimento", "Parte 3 · Onde o nutriente entra (intestinos)", "Parte 4 · O caminho do ar", "Parte 5 · Coração e sangue", "Parte 6 · Os rins e a equipe", "Parte 7 · Alimentação e saúde"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: O dia em que Davi correu", "Cartas para recortar e jogo Corrida do Nutriente", "Pulmão de garrafa, certificado e gabarito"] },
  ] },
  "viagem-da-gota": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · Sólida, líquida e gasosa", "Parte 2 · A gota sobe (evaporação)", "Parte 3 · Condensação e chuva", "Parte 4 · A viagem completa (ciclo da água)", "Parte 5 · Quanta água doce?", "Parte 6 · Florestas e rios", "Parte 7 · Da torneira ao uso consciente"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A cisterna da escola", "Cartas para recortar e jogo A Viagem da Gota", "Pluviômetro e água de reúso, certificado e gabarito"] },
  ] },
  "vizinhos-do-sol": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · O Sol, uma estrela", "Parte 2 · Os oito planetas", "Parte 3 · Tamanhos e distâncias", "Parte 4 · Luas, anões e cometas", "Parte 5 · Estrelas e constelações", "Parte 6 · O céu gira e a Lua muda", "Parte 7 · Lupas, lunetas e telescópios"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A noite do apagão", "Cartas para recortar e jogo Trunfo dos Planetas", "Planetário de lata, certificado e gabarito"] },
  ] },
  "liga-acende": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · O que é energia", "Parte 2 · Propriedades dos materiais", "Parte 3 · Conduz ou isola o calor?", "Parte 4 · O circuito simples", "Parte 5 · Deixa a corrente passar?", "Parte 6 · Eletricidade com cuidado", "Parte 7 · De onde vem e como economizar"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A lanterna do acampamento", "Cartas para recortar e jogo Conduz ou Isola?", "Quadro de perguntas que acende, certificado e gabarito"] },
  ] },
  "lixo-tem-jeito": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · De onde vêm as coisas", "Parte 2 · Quanto lixo fazemos?", "Parte 3 · Para onde vai o lixo", "Parte 4 · Reduzir, reutilizar, reciclar (os erres)", "Parte 5 · Coleta seletiva e reciclagem", "Parte 6 · O orgânico vira adubo (compostagem)", "Parte 7 · O lixo no mar e o futuro"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e pense antes de responder", "Treino diário de 5 dias", "Leitura: A praia da Nana", "Cartas para recortar e jogo Cada Lixo no Seu Lugar", "Oficina de reutilização, certificado e gabarito"] },
  ] },
  "ouvir-o-mundo": { blocos: [
    { titulo: "Partes da apostila", itens: ["Antes de começar · Como um cientista investiga", "Parte 1 · Todo som é uma vibração", "Parte 2 · O som viaja: pelo ar, pela água e pelos sólidos", "Parte 3 · Grave e agudo: tamanho, esticado e grossura", "Parte 4 · Forte e fraco: a força da vibração e a distância", "Parte 5 · Como a gente ouve", "Parte 6 · Cuidar dos ouvidos", "Instrumentos musicais e ideias erradas sobre o som"] },
    { titulo: "Para praticar", itens: ["Exercícios guiados", "5 treinos diários", "Leitura: O telefone de lata do vovô", "Bingo dos sons", "Telefone de lata e a banda de casa", "Gabarito"] },
  ] },
  "olhar-o-ceu": { blocos: [
    { titulo: "O que a criança trabalha", itens: ["O caminho do Sol e as sombras", "O dia e a noite", "As fases da Lua", "As estrelas", "Constelações: Cruzeiro do Sul e Três Marias"] },
    { titulo: "Para praticar", itens: ["Diário da Lua para 15 noites", "Experimentos com lanterna e biscoito", "5 revisões diárias", "Caça-palavras, jogo da memória e constelação na lata", "Gabarito"] },
  ] },

  "ontem-hoje-e-amanha": { blocos: [
    { titulo: "Partes da apostila", itens: ["Parte 1 · O que é verbo: ação, estado e fenômeno da natureza", "Parte 2 · O infinitivo e os grupos -AR, -ER e -IR", "Parte 3 · Quem faz a ação: as pessoas do verbo e a concordância", "Parte 4 · Ontem, hoje e amanhã: passado, presente e futuro", "Parte 5 · Dois jeitos de contar o passado: pretérito perfeito e imperfeito", "Parte 6 · Verbos irregulares: ser, estar, ter, ir, fazer, ver, dizer, trazer", "Parte 7 · -AM ou -ÃO? (cantaram × cantarão)", "Parte 8 · Um tempo só no texto: coerência verbal"] },
    { titulo: "Para praticar", itens: ["Erros comuns, exercícios guiados e desafios", "5 treinos diários", "Leitura: A caixa de lata", "Cartas de mímica e dados do tempo para montar", "Produção de texto, mão na massa e gabarito"] },
  ] },

  // ---------- Kits e outros gratuitos ----------
  "duende-tico": { blocos: [
    { titulo: "Nas 24 atividades do Advento", itens: ["Português: leitura, rimas e entrevista", "Matemática: problemas e contas", "Ciências: pequenos experimentos", "Arte, jogos e gentileza"] },
    { titulo: "Na caça ao presente", itens: ["Ler e seguir 6 pistas pela casa", "Juntar os números do código do cadeado", "Montar a Frase Secreta com as letras dos 24 dias"] },
  ], nota: "Atividades de 10 a 20 minutos, para crianças de 6 a 10 anos." },
  "olimpiada-gato-de-botas": { blocos: [
    { titulo: "A história", itens: ["O conto em 6 partes, cada uma com conversa e atividade", "Personagens e ordem da história", "Palavras do conto"] },
    { titulo: "Para a prova", itens: ["Jeito de contar e moral da história", "Jogos e desafios", "3 simulados no formato da prova", "Véspera e dia da prova", "Gabarito"] },
  ] },
  "olimpiada-enquanto-ana-espera": { blocos: [
    { titulo: "O livro", itens: ["Ficha do livro e mapa das quatro visitas", "Uma página para cada visita de Ana à Grande Árvore", "Ana e Eliseu, o fruto e o caminho", "Ordem da história e palavras do livro"] },
    { titulo: "Para a prova", itens: ["Jeito de contar, reflexão e jogos", "3 simulados de 10 questões, com relógio", "Véspera e dia da prova", "Gabarito"] },
  ] },
  "a-caminho-do-presepio": { blocos: [
    { titulo: "Textos e tradições", itens: ["A história do primeiro Natal", "Por que chamamos de presépio? (São Francisco em Greccio, 1223)", "O que o presépio nos ensina", "O Advento e a coroa de quatro velas", "A estrela de Belém e os Magos com seus presentes", "A árvore, a guirlanda e as cores do Natal", "São Nicolau, de bispo a Papai Noel", "O Natal no Brasil: presépio de barro, Pastoril, Folia de Reis e Missa do Galo", "Oração e bênção do presépio em família"] },
    { titulo: "Poemas, histórias e arte", itens: ["Soneto de Natal, de Machado de Assis, e quatro poemas para dizer em família", "Histórias: O burrinho de Belém e O presente do pastorzinho", "Como olhar uma obra de arte e fichas de Giotto, La Tour, Gentile da Fabriano e Botticelli"] },
    { titulo: "Oficinas", itens: ["Vitrais para colorir", "Presépio de desenhar e dobrar", "Estrela de papel", "Caminho dos Magos, do Natal ao Dia de Reis", "Meu vitral e o registro do Natal da família"] },
  ] },
  "bruxa-matilda": { blocos: [
    { titulo: "O que as crianças trabalham na caça ao tesouro", itens: ["Leitura: pistas com 1 ou 2 palavras e desenho, e uma palavra no espelho", "Números: achar os morcegos e montar o código do cadeado", "Lógica: decifrar uma mensagem em símbolos", "Ciência: mensagem invisível e poção que espuma", "Corpo e sentidos: atravessar a teia sem tocar os sinos e a caixa de tato", "Cooperação: cada criança tem um papel, e ninguém é eliminado"] },
  ] },
  "caderno-de-conversa": { blocos: [
    { titulo: "Para cada livro", itens: ["A lição principal e um resumo para o adulto", "O que a criança pode aprender", "Dez perguntas com respostas: de compreensão, de interpretação e pessoais", "Uma atividade para fazer junto e o que ler depois"] },
    { titulo: "As 4 partes", itens: ["Português: rimas, letras, contos, fábulas, poesia, romances e crônicas", "Matemática: contagem, formas, dinheiro, divisão, mapas e lógica", "Ciências: corpo, plantas, bichos, som, céu, água e energia", "Estante de Formação: sentimentos, Brasil, mundo, mitos, literatura e arte"] },
  ] },
};
