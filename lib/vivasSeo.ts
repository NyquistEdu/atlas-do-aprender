import type { Metadata } from "next";

/** Texto fixo de cada Laboratório para quem busca no Google (e para a família entender antes de jogar). */
export type VivaSeo = {
  slug: string; nome: string; titulo: string; descricao: string; materia: string; ano: string; idade: [number, number];
  apostila: string; trilha: string; intro: string; aprende: string[]; bncc: [string, string][]; faq: [string, string][];
};

export const VIVAS_SEO: VivaSeo[] = [
  {
    slug: "brincar-com-as-palavras", nome: "Brincar com as Palavras", materia: "Português", ano: "Alfabetização (1º ano)", idade: [5, 7],
    titulo: "Jogo de sílabas e rimas online grátis · consciência fonológica para a alfabetização",
    descricao: "Jogo grátis de consciência fonológica: a criança bate palmas nas sílabas no trem 3D, acha rimas na estação, brinca com parlendas e trava-línguas. Com voz para quem ainda não lê. BNCC EF01LP06 e EF12LP07.",
    apostila: "brincar-com-as-palavras", trilha: "/trilhas/portugues/1-ano#tema-1",
    intro: "Antes de ler, a criança precisa perceber que as palavras são feitas de pedaços (sílabas) e que algumas terminam com o mesmo som (rimas). Neste Laboratório ela escuta cada palavra, bate uma palma para cada sílaba e vê um vagão chegar no trem para cada palma. Na estação das rimas, ajuda o passageiro certo a embarcar. Tudo tem figura e voz, então dá para brincar mesmo sem saber ler.",
    aprende: ["Separar palavras em sílabas batendo palmas (MA-CA-CO)", "Contar quantas sílabas tem uma palavra", "Perceber que o tamanho da palavra não é o tamanho da coisa (BOI e FORMIGUINHA)", "Reconhecer rimas (gato, pato, rato)", "Identificar palavras que começam com o mesmo pedaço (BOla, BOta)", "Brincar com parlendas e trava-línguas da tradição oral"],
    bncc: [["EF01LP06", "Segmentar oralmente palavras em sílabas."], ["EF12LP07", "Identificar e (re)produzir, em cantigas, quadras, parlendas, trava-línguas e canções, rimas, aliterações e o ritmo de fala."]],
    faq: [
      ["O que é consciência fonológica?", "É a capacidade de perceber e brincar com os sons da fala: separar sílabas, achar rimas, notar que palavras começam com o mesmo som. Ela vem antes da leitura e ajuda muito na alfabetização."],
      ["Como ensinar sílabas para criança em casa?", "Fale a palavra devagar e bata uma palma em cada pedaço: SA-PA-TO, três palmas. Faça com nomes da família, objetos da casa e comidas. No trem das sílabas, cada palma vira um vagão, o que deixa a ideia bem concreta."],
      ["Com que idade a criança começa a perceber rimas?", "Muitas crianças brincam com rimas entre 4 e 6 anos, principalmente se ouvem parlendas, cantigas e livros rimados. Na alfabetização (1º ano), a escola trabalha isso de forma sistemática."],
    ],
  },
  {
    slug: "ouvir-as-letras", nome: "Ouvir as Letras", materia: "Português", ano: "Alfabetização (1º ano)", idade: [5, 7],
    titulo: "Jogo do alfabeto online grátis · letras e seus sons para a alfabetização",
    descricao: "Jogo grátis para aprender o alfabeto: a criança monta palavras letra por letra no trem 3D, descobre o som do começo das palavras, liga maiúscula e minúscula e separa vogais e consoantes. Com voz para quem ainda não lê. BNCC EF01LP04, EF01LP05 e EF01LP07.",
    apostila: "ouvir-as-letras", trilha: "/trilhas/portugues/1-ano#tema-2",
    intro: "Para ler, a criança precisa reconhecer cada letra e saber que som ela representa. Neste Laboratório ela ouve a palavra, toca nas letras na ordem certa e vê cada letra virar um vagão do trem. Depois descobre a primeira letra pelo som do começo, liga letras grandes e pequenas, separa vogais e consoantes e procura letras em placas, mochilas e embalagens. Tudo tem figura e voz, então dá para brincar mesmo sem saber ler.",
    aprende: ["Reconhecer as 26 letras do alfabeto", "Diferenciar o nome da letra (eme) do som que ela representa (mmm)", "Descobrir a primeira letra de uma palavra pelo som do começo", "Relacionar letras maiúsculas e minúsculas, com cuidado com b, d, p e q", "Separar vogais (A, E, I, O, U) e consoantes", "Conhecer as letras curiosas: o H mudo, o K, o W e o Y"],
    bncc: [["EF01LP04", "Distinguir as letras do alfabeto de outros sinais gráficos."], ["EF01LP05", "Reconhecer o sistema de escrita alfabética como representação dos sons da fala."], ["EF01LP07", "Identificar fonemas e sua representação por letras."], ["EF01LP10", "Nomear as letras do alfabeto e recitá-lo na ordem das letras."], ["EF01LP11", "Conhecer, diferenciar e relacionar letras em formato imprensa e cursiva, maiúsculas e minúsculas."]],
    faq: [
      ["Devo ensinar o nome ou o som da letra?", "Os dois, mas para ler o que importa é o som. A letra M se chama eme, mas o som dela é mmm. Quando a criança junta eme com a, sai emea; quando junta mmm com a, sai ma. Ao ajudar, fale sempre o som."],
      ["Qual a ordem para ensinar as letras?", "Comece pelas vogais e por consoantes de som que dá para esticar, como M, L, S, F, V e N. Depois venha para P, B, T, D, e deixe para o fim as letras de som variável (C, G, R, S entre vogais) e as curiosas (H, K, W, Y, X)."],
      ["É normal trocar b, d, p e q?", "Sim, é muito comum até uns 7 ou 8 anos, porque são a mesma forma virada. Ajuda falar a palavra-chave de cada uma (b de bola, d de dado), traçar com o dedo e sempre olhar de que lado fica a barriguinha."],
    ],
  },
  {
    slug: "contar-ate-cem", nome: "Contar até Cem", materia: "Matemática", ano: "Alfabetização (1º ano)", idade: [5, 7],
    titulo: "Jogo de contagem até 100 online grátis · dezenas e unidades para o 1º ano",
    descricao: "Jogo grátis para aprender a contar até 100: material dourado em 3D em que 10 cubinhos viram 1 dezena, quadro dos 100, caminhão da feira com caixas de 10 e contagem de 2 em 2, 5 em 5 e 10 em 10. Com voz. BNCC EF01MA04 e EF01MA07.",
    apostila: "contar-ate-cem", trilha: "/trilhas/matematica/1-ano#tema-1",
    intro: "Contar até 100 é muito mais do que decorar a sequência: a criança precisa entender que 10 unidades formam 1 dezena. Neste Laboratório ela junta cubinhos de material dourado em 3D e vê 10 deles virarem uma barra, monta números no quadro dos 100 e carrega o caminhão da feira com caixas de 10 laranjas.",
    aprende: ["Contar quantidades até 100", "Agrupar de 10 em 10: 10 unidades = 1 dezena", "Ler um número pelas dezenas e unidades (34 = 30 + 4)", "Encontrar antecessor e sucessor (antes e depois)", "Comparar números (qual é maior?)", "Contar em saltos de 2, de 5 e de 10"],
    bncc: [["EF01MA04", "Contar a quantidade de objetos de coleções até 100 unidades e apresentar o resultado por registros verbais e simbólicos."], ["EF01MA05", "Comparar números naturais de até duas ordens em situações cotidianas."], ["EF01MA07", "Compor e decompor número de até duas ordens, por meio de diferentes adições, com o suporte de material manipulável."], ["EF01MA10", "Descrever, após o reconhecimento e a explicitação de um padrão, elementos ausentes em sequências de números naturais."]],
    faq: [
      ["Como ensinar dezena e unidade para criança?", "Use objetos de verdade: palitos amarrados de 10 em 10, caixas de ovos, cubinhos. Quando juntar 10 soltos, troque por um grupo de 10. O material dourado do Laboratório faz exatamente essa troca na tela."],
      ["Com que idade a criança conta até 100?", "Na BNCC, contar coleções até 100 é habilidade do 1º ano (6 a 7 anos). Muitas crianças recitam até 100 antes disso, mas entender dezenas e unidades leva mais tempo e prática."],
      ["Para que serve o quadro dos 100?", "Ele mostra os números de 1 a 100 em linhas de 10. Fica fácil ver padrões: descendo uma linha soma 10, as colunas terminam com o mesmo algarismo, e contar de 10 em 10 vira descer a última coluna."],
    ],
  },
  {
    slug: "separar-e-comparar", nome: "Separar e Comparar", materia: "Matemática", ano: "Alfabetização (1º ano)", idade: [5, 7],
    titulo: "Jogo de classificar, comparar e ordenar online grátis · matemática para a alfabetização",
    descricao: "Jogo grátis para o 1º ano: a criança separa peças 3D por cor, forma e tamanho, acha o intruso, compara quantidades ligando um a um (mais, menos ou igual), descobre quantos faltam e coloca em ordem. Com voz. BNCC EF01MA01, EF01MA03 e EF01MA09.",
    apostila: "separar-e-comparar", trilha: "/trilhas/matematica/1-ano#tema-2",
    intro: "Antes de fazer contas, a criança precisa aprender a olhar com atenção: o que estas coisas têm de igual? Quem tem mais? Qual vem primeiro? Neste Laboratório ela arruma uma gaveta bagunçada de peças em 3D, separando por cor, forma e tamanho, descobre a peça intrusa, liga um a um para ver quem tem mais e coloca torres em ordem. Na festa dos pares, decide se sobra ou falta bolinho para as crianças.",
    aprende: ["Separar objetos por cor, por forma e por tamanho", "Descobrir a regra de um grupo e achar o intruso", "Comparar quantidades ligando um a um: mais, menos ou igual", "Descobrir quantos a mais e quantos faltam", "Ordenar do menor para o maior", "Usar 1º, 2º e 3º para dizer a posição numa fila"],
    bncc: [["EF01MA01", "Utilizar números naturais como indicador de quantidade ou de ordem em diferentes situações cotidianas."], ["EF01MA03", "Estimar e comparar quantidades de objetos de dois conjuntos, por estimativa e/ou por correspondência (um a um, dois a dois), para indicar “tem mais”, “tem menos” ou “tem a mesma quantidade”."], ["EF01MA09", "Organizar e ordenar objetos familiares ou representações por figuras, por meio de atributos, tais como cor, forma e medida."]],
    faq: [
      ["Por que separar e comparar vem antes das contas?", "Classificar, comparar e ordenar são a base do pensamento matemático. A criança aprende a olhar um atributo de cada vez, a perceber regras e a comparar quantidades sem precisar contar, ligando um a um. Isso prepara a soma, a subtração e até a leitura de gráficos."],
      ["Como ensinar mais e menos para criança pequena?", "Ponha duas fileiras de objetos, uma em cima da outra, e ligue um a um com o dedo (ou com barbante). Quem ficar sem par tem mais. Se ninguém sobrar, é igual. Depois conte só os que sobraram: esse é o quanto tem a mais."],
      ["Minha filha acha que a fileira mais comprida tem mais. É normal?", "Sim, é muito comum nessa idade. Ela ainda se guia pelo espaço que as coisas ocupam. Espalhe e junte as mesmas peças na frente dela e peça que ligue um a um ou conte: aos poucos ela percebe que a quantidade não muda."],
    ],
  },
  {
    slug: "juntar-e-tirar", nome: "Juntar e Tirar", materia: "Matemática", ano: "Alfabetização (1º ano)", idade: [5, 7],
    titulo: "Jogo de adição e subtração online grátis · somar e subtrair até 10 para o 1º ano",
    descricao: "Jogo grátis de adição e subtração para o 1º ano: quadro de dez com bolinhas, mesa 3D, ônibus da escola na reta numérica, amigos do 10 e problemas para decidir se a conta é de mais ou de menos. Com voz. BNCC EF01MA06, EF01MA07 e EF01MA08.",
    apostila: "juntar-e-tirar", trilha: "/trilhas/matematica/1-ano#tema-3",
    intro: "Somar e subtrair começa com as mãos. Neste Laboratório a criança coloca e tira bolinhas no quadro de dez, vê a conta acontecer numa mesa 3D e descobre quanto falta para 10. No ônibus da escola, sobe e desce gente a cada parada, e ela responde tocando na reta numérica, pulando para a frente ou para trás. No fim, aprende a ler um probleminha e decidir: a conta é de mais ou de menos?",
    aprende: ["Juntar dois grupos e acrescentar (adição)", "Tirar e descobrir quanto sobra (subtração)", "Comparar e descobrir quantos a mais", "Guardar o número maior na cabeça e contar o resto", "Os amigos do 10 (pares que somam 10)", "Pular na reta numérica para a frente e para trás", "Decidir se um problema é de mais ou de menos"],
    bncc: [["EF01MA06", "Construir fatos básicos da adição e utilizá-los em procedimentos de cálculo para resolver problemas."], ["EF01MA07", "Compor e decompor número de até duas ordens, por meio de diferentes adições, com o suporte de material manipulável."], ["EF01MA08", "Resolver e elaborar problemas de adição e de subtração, envolvendo números de até dois algarismos, com os significados de juntar, acrescentar, separar e retirar, com o suporte de imagens e/ou material manipulável."]],
    faq: [
      ["Pode contar nos dedos?", "Pode e deve, no começo. Os dedos são um material que a criança sempre tem à mão. Aos poucos, incentive a guardar o número maior na cabeça e contar só o resto nos dedos (6 + 2: sete, oito). Com o tempo, os fatos mais usados ficam de memória."],
      ["O que são os amigos do 10?", "São os pares de números que juntos fazem 10: 1 e 9, 2 e 8, 3 e 7, 4 e 6, 5 e 5. Saber esses pares de cor ajuda muito nas contas maiores, como 8 + 5 (8 + 2 = 10, e mais 3 dá 13)."],
      ["Como ajudar a criança a saber se a conta é de mais ou de menos?", "Peça que ela imagine a história: a quantidade aumentou ou diminuiu? Chegou, ganhou e subiu aumentam; comeu, perdeu e desceu diminuem. Representar com objetos ou desenhos antes de fazer a conta ajuda muito."],
    ],
  },
  {
    slug: "formas-e-padroes", nome: "Formas e Padrões", materia: "Matemática", ano: "Alfabetização (1º ano)", idade: [5, 7],
    titulo: "Jogo de formas geométricas online grátis · círculo, quadrado, triângulo, retângulo e sequências para o 1º ano",
    descricao: "Jogo grátis de formas geométricas e padrões para o 1º ano: desenhe triângulos e quadrados na malha de pontos, veja as formas em 3D, conte lados e pontas, diferencie quadrado e retângulo e continue o colar de contas. Com voz. BNCC EF01MA10 e EF01MA14.",
    apostila: "formas-e-padroes", trilha: "/trilhas/matematica/1-ano#tema-4",
    intro: "Reconhecer uma forma é perceber os lados e as pontas, e não a posição em que ela está. Neste Laboratório a criança desenha triângulos, quadrados e retângulos tocando nos pontos de uma malha e vê a forma que fez aparecer numa mesa 3D. Descobre que o quadrado de ponta continua quadrado e que o triângulo de ponta-cabeça continua triângulo. Depois monta colares de contas seguindo padrões cada vez mais difíceis e procura formas no relógio, no sanduíche, na porta e na calçada.",
    aprende: ["Reconhecer e nomear círculo, quadrado, triângulo e retângulo", "Contar lados e pontas", "Perceber que girar não muda a forma (quadrado de ponta continua quadrado)", "Diferenciar quadrado (4 lados iguais) de retângulo (2 compridos e 2 curtos)", "Achar a parte que se repete num padrão", "Continuar sequências de cores e formas (AB, AAB, ABB, ABC)", "Encontrar formas em objetos do dia a dia"],
    bncc: [["EF01MA10", "Descrever, após o reconhecimento e a explicitação de um padrão (ou regularidade), os elementos ausentes em sequências recursivas de números naturais, objetos ou figuras."], ["EF01MA14", "Identificar e nomear figuras planas (círculo, quadrado, retângulo e triângulo) em desenhos apresentados em diferentes disposições ou em contornos de faces de sólidos geométricos."]],
    faq: [
      ["Como ensinar formas geométricas para criança?", "Comece pelo concreto: recorte formas de papel, deixe a criança pegar, girar e passar o dedo nos lados. Conte juntos os lados e as pontas. Depois saiam à caça de formas pela casa: o prato é círculo, a porta é retângulo, o azulejo pode ser quadrado."],
      ["Por que a criança diz que o quadrado de ponta é um losango?", "Porque ela ainda liga o nome à posição em que costuma ver a figura. Gire uma forma de papel na frente dela e conte os lados de novo: se os 4 lados continuam iguais, continua quadrado. Ver a mesma forma em várias posições ajuda muito."],
      ["O que é um padrão (sequência) em matemática?", "É uma sequência em que uma parte se repete sempre na mesma ordem, como vermelho, azul, vermelho, azul. Para continuar, a criança precisa achar a parte que se repete. Colares de contas, palmas e passos de dança são ótimos para treinar em casa."],
    ],
  },
  {
    slug: "divide-ai", nome: "Divide Aí!", materia: "Matemática", ano: "3º ano", idade: [8, 9],
    titulo: "Jogo de divisão online grátis para o 3º ano · repartir e agrupar",
    descricao: "Jogo grátis de divisão para o 3º ano: reparta biscoitos nos pratos em 3D, encha as vans do passeio, descubra o resto e enfrente o chefão. Modo sozinho e modo família. BNCC EF03MA08.",
    apostila: "divide-ai", trilha: "/trilhas/matematica/3-ano#tema-2",
    intro: "Dividir tem dois sentidos que a criança precisa conhecer: repartir igualmente (quanto fica para cada um?) e agrupar (quantos grupos dá para formar?). Neste Laboratório ela reparte biscoitos nos pratos em 3D, descobre o que sobra e decide quantas vans a escola precisa chamar para o passeio, onde o resto faz toda a diferença.",
    aprende: ["Repartir em partes iguais (quanto fica para cada um)", "Agrupar (quantos grupos cabem)", "Entender o resto da divisão", "Relacionar divisão e multiplicação", "Resolver problemas em que o resto muda a resposta (as vans do passeio)"],
    bncc: [["EF03MA08", "Resolver e elaborar problemas de divisão de um número natural por outro (até 10), com resto zero e com resto diferente de zero, com os significados de repartição equitativa e de medida."]],
    faq: [
      ["Como ensinar divisão para criança do 3º ano?", "Comece com objetos: reparta biscoitos ou lápis em pratos, um de cada vez, até acabar. Depois faça o contrário: forme grupos de 3, de 4. Só então passe para a conta. A Laboratório mostra os dois jeitos lado a lado."],
      ["O que é o resto da divisão?", "É o que sobra quando não dá para repartir mais sem quebrar. 14 biscoitos em 4 pratos: 3 em cada prato e sobram 2. Às vezes o resto pede mais um grupo, como nas vans: 30 crianças em vans de 8 lugares precisam de 4 vans, não de 3."],
      ["Divisão é ensinada em que ano?", "As ideias de repartir e agrupar aparecem no 2º ano, e a divisão com resto entra no 3º ano, segundo a BNCC."],
    ],
  },
  {
    slug: "pedaco-por-pedaco", nome: "Pedaço por Pedaço", materia: "Matemática", ano: "3º ano", idade: [8, 9],
    titulo: "Jogo de frações online grátis · metade, terço e quarto para o 3º ano",
    descricao: "Jogo grátis de frações: corte pizza e chocolate em partes iguais em 3D, monte pedidos na pizzaria, compare pedaços e use meia dúzia, meia hora e meio litro. BNCC EF03MA09.",
    apostila: "pedaco-por-pedaco", trilha: "/trilhas/matematica/3-ano#tema-5",
    intro: "Fração começa com uma ideia simples: partes iguais. Neste Laboratório a criança corta uma pizza ou uma barra de chocolate em 3D, coloca pedaços no prato e vê a fração se formar. Na pizzaria, monta pedidos como \"três quartos da pizza\" e descobre que 2/4 é o mesmo tanto que a metade.",
    aprende: ["Dividir um inteiro em partes iguais", "Ler e escrever frações (o número de cima e o de baixo)", "Os nomes: metade, terço, quarto, quinto, décimo", "Comparar pedaços: quanto mais partes, menor o pedaço", "Calcular fração de uma quantidade (metade de 12)", "Usar frações do dia a dia: meia dúzia, meia hora, meio litro"],
    bncc: [["EF03MA09", "Associar o quociente de uma divisão com resto zero de um número natural por 2, 3, 4, 5 e 10 às ideias de metade, terça, quarta, quinta e décima partes."]],
    faq: [
      ["Como explicar fração para criança?", "Use comida: corte uma pizza ou um bolo em partes iguais e pergunte quantos pedaços tem e quantos você pegou. O número de baixo é em quantas partes iguais cortou; o de cima, quantas pegou."],
      ["Por que 1/8 é menor que 1/4?", "Porque o inteiro foi cortado em mais partes. Uma pizza dividida em 8 tem pedaços menores que uma dividida em 4. Essa é a pegadinha mais comum das frações."],
      ["Fração é conteúdo de que ano?", "As ideias de metade, terça, quarta, quinta e décima partes estão no 3º ano da BNCC. No 4º e 5º ano elas são aprofundadas."],
    ],
  },
  {
    slug: "detetives-de-dados", nome: "Detetives de Dados", materia: "Matemática", ano: "3º ano", idade: [8, 9],
    titulo: "Jogo de tabelas e gráficos online grátis para o 3º ano · pesquisa e gráfico de barras",
    descricao: "Jogo grátis de estatística para o 3º ano: faça uma pesquisa, marque votos com risquinhos, veja o gráfico de barras crescer, leia pictogramas e tabelas de dupla entrada. BNCC EF03MA26, EF03MA27 e EF03MA28.",
    apostila: "detetives-de-dados", trilha: "/trilhas/matematica/3-ano#tema-4",
    intro: "Tabelas e gráficos aparecem no jornal, na escola e no supermercado. Neste Laboratório a criança faz uma pesquisa de verdade, marca os votos com risquinhos de 5 em 5, monta a tabela e vê o gráfico de barras crescer quadradinho por quadradinho. Depois monta o mural da cantina e decide qual lanche comprar.",
    aprende: ["Fazer uma pesquisa com pergunta e opções", "Registrar votos com risquinhos (feixes de 5)", "Organizar dados numa tabela", "Ler e construir gráficos de barras", "Usar escala e legenda (cada figura vale 2, 5, 10)", "Ler tabelas de dupla entrada"],
    bncc: [["EF03MA26", "Resolver problemas cujos dados estão apresentados em tabelas de dupla entrada, gráficos de barras ou de colunas."], ["EF03MA27", "Ler, interpretar e comparar dados apresentados em tabelas de dupla entrada, gráficos de barras ou de colunas."], ["EF03MA28", "Realizar pesquisa envolvendo variáveis categóricas e organizar os dados em listas, tabelas e gráficos de colunas simples."]],
    faq: [
      ["Como ensinar gráfico de barras para criança?", "Faça uma pesquisa em casa (comida preferida, por exemplo), marque os votos e pinte um quadradinho por voto no caderno quadriculado. A barra mais alta é a mais votada."],
      ["O que é tabela de dupla entrada?", "É uma tabela com linhas e colunas ao mesmo tempo, como brincadeira preferida por turma. A resposta está no cruzamento da linha com a coluna."],
      ["O que é pictograma?", "É um gráfico feito com figuras. Cada figura pode valer mais de 1, por isso é preciso ler a legenda antes de contar."],
    ],
  },
  {
    slug: "medir-o-mundo", nome: "Medir o Mundo", materia: "Matemática", ano: "3º ano", idade: [8, 9],
    titulo: "Jogo de medidas online grátis · comprimento, massa e capacidade para o 3º ano",
    descricao: "Jogo grátis de medidas para o 3º ano: régua, balança e jarra em 3D, metro e centímetro, quilo e grama, litro e mililitro, receita da vovó e estimativas. BNCC EF03MA19 e EF03MA20.",
    apostila: "medir-o-mundo", trilha: "/trilhas/matematica/3-ano#tema-3",
    intro: "Medir é comparar com uma unidade. Neste Laboratório a criança usa régua, balança e jarra em 3D, aprende quando usar metro, quilo ou litro, faz a receita da vovó medindo leite e farinha e treina estimar antes de medir.",
    aprende: ["Medir comprimento com metro e centímetro", "Medir massa com quilograma e grama", "Medir capacidade com litro e mililitro", "Escolher a unidade certa para cada coisa", "Estimar antes de medir", "Converter: 1 m = 100 cm, 1 kg = 1000 g, 1 L = 1000 mL"],
    bncc: [["EF03MA19", "Estimar, medir e comparar comprimentos, utilizando unidades de medida não padronizadas e padronizadas mais usuais."], ["EF03MA20", "Estimar e medir capacidade e massa, utilizando unidades de medida não padronizadas e padronizadas mais usuais."]],
    faq: [
      ["Como ensinar medidas para criança?", "Na cozinha e na rua: medir a altura com fita métrica, pesar frutas no mercado, usar copo medidor numa receita. Antes de medir, peça um palpite; estimar treina o senso de medida."],
      ["Qual a diferença entre massa e capacidade?", "Massa é quanto algo pesa (quilo, grama). Capacidade é quanto cabe dentro de um recipiente (litro, mililitro)."],
      ["Medidas é conteúdo de que ano?", "Comprimento, massa e capacidade com unidades padronizadas são trabalhados no 3º ano pela BNCC, depois de experiências com medidas não padronizadas nos anos anteriores."],
    ],
  },
  {
    slug: "olhar-o-ceu", nome: "Olhar o Céu", materia: "Ciências", ano: "3º ano", idade: [8, 9],
    titulo: "Jogo de astronomia para crianças online grátis · dia e noite, fases da Lua e estrelas (3º ano)",
    descricao: "Jogo grátis de ciências para o 3º ano: gire a Terra e veja o dia e a noite, mude as fases da Lua, use um relógio de sol em 3D e ache o Cruzeiro do Sul num céu noturno de planetário. BNCC EF03CI08.",
    apostila: "olhar-o-ceu", trilha: "/trilhas/ciencias/3-ano#tema-4",
    intro: "Por que existe dia e noite? Por que a Lua muda de forma? Neste Laboratório a criança gira a Terra em 3D, acompanha as fases da Lua, usa a sombra de um cabo de vassoura como relógio de sol e explora um céu noturno de planetário para achar o Cruzeiro do Sul e as Três Marias.",
    aprende: ["O dia e a noite pela rotação da Terra", "As fases da Lua", "Sombras e a posição do Sol ao longo do dia", "Diferença entre estrela, planeta e satélite", "Reconhecer o Cruzeiro do Sul e as Três Marias"],
    bncc: [["EF03CI08", "Observar, identificar e registrar os períodos diários (dia e/ou noite) em que o Sol, demais estrelas, Lua e planetas estão visíveis no céu."], ["EF02CI07", "Descrever as posições do Sol em diversos horários do dia e associá-las ao tamanho da sombra projetada (revisão)."]],
    faq: [
      ["Como explicar dia e noite para criança?", "Com uma lanterna (o Sol) e uma bola (a Terra) num quarto escuro: o lado iluminado é dia, o outro é noite. Girando a bola, o dia e a noite se revezam. A Laboratório faz isso em 3D."],
      ["Como achar o Cruzeiro do Sul no céu?", "Em noites sem nuvens, olhe para o sul e procure 4 estrelas brilhantes em forma de cruz (ou pipa). Prolongando o braço maior da cruz, você chega perto do polo sul do céu."],
      ["Por que a Lua muda de forma?", "A Lua não tem luz própria: ela reflete a luz do Sol. Conforme ela gira em volta da Terra, vemos partes diferentes do lado iluminado. Daí as fases nova, crescente, cheia e minguante."],
    ],
  },
  {
    slug: "nomear-e-descrever", nome: "Nomear e Descrever", materia: "Português", ano: "3º ano", idade: [8, 9],
    titulo: "Jogo de substantivo e adjetivo online grátis para o 3º ano · concordância",
    descricao: "Jogo grátis de substantivos e adjetivos: monte personagens 3D com palavras e veja cada adjetivo mudar o monstro, a coruja ou o robô, com concordância de gênero e número. Inclui comum e próprio e achados e perdidos.",
    apostila: "nomear-e-descrever", trilha: "/trilhas/portugues/3-ano#tema-5",
    intro: "O substantivo dá o nome; o adjetivo dá o jeito. Neste Laboratório a criança monta personagens numa fábrica em 3D: escolhe o substantivo (monstro, coruja, robô), a quantidade e os adjetivos (grande, azul, peludo, bravo), e vê o personagem mudar a cada palavra, com a concordância certinha: \"duas corujas peludas e bravas\".",
    aprende: ["Reconhecer substantivos (nomes de pessoas, bichos, coisas, lugares)", "Diferenciar substantivo comum e próprio", "Reconhecer adjetivos (palavras que dizem como é)", "Concordância de gênero e número (coruja brava, corujas bravas)", "Achar adjetivos em textos reais: cartazes, anúncios e placas"],
    bncc: [["EF04LP07", "Identificar em textos e usar na produção textual a concordância entre artigo, substantivo e adjetivo (concordância no grupo nominal). A fase prepara essa habilidade."]],
    faq: [
      ["Qual a diferença entre substantivo e adjetivo?", "Substantivo é o nome (gato, escola, Maria). Adjetivo é a palavra que diz como ele é (gato preguiçoso, escola grande). Um bom teste: dá para colocar \"o\" ou \"a\" antes do substantivo."],
      ["O que é substantivo próprio?", "É o nome de um só, escrito com letra maiúscula: Aracaju, Brasil, Ana. Cidade, país e menina são substantivos comuns."],
      ["O que é concordância nominal?", "É quando o artigo e o adjetivo combinam com o substantivo em gênero e número: o monstro bravo, a coruja brava, as corujas bravas."],
    ],
  },
  {
    slug: "textos-do-dia-a-dia", nome: "Textos do Dia a Dia", materia: "Português", ano: "4º ano", idade: [9, 10],
    titulo: "Jogo de gêneros textuais online grátis · notícia, carta e receita para o 4º ano",
    descricao: "Jogo grátis de gêneros textuais para o 4º ano: monte notícia, carta e receita parte por parte numa mesa 3D, separe trechos no correio da escola e treine fato e opinião e linguagem formal e informal. BNCC EF04LP10, EF04LP13 e EF04LP14.",
    apostila: "textos-do-dia-a-dia", trilha: "/trilhas/portugues/4-ano#tema-1",
    intro: "Cada texto tem um jeito e uma função: a notícia informa, a carta conversa, a receita ensina. Neste Laboratório a criança monta uma notícia, uma carta e uma receita parte por parte numa prancheta em 3D (manchete, lide, saudação, despedida, ingredientes, modo de preparo) e depois separa trechos no correio da escola.",
    aprende: ["Reconhecer notícia, carta e receita e para que servem", "As partes da notícia: manchete, linha fina e lide (o quê, quem, quando, onde)", "As partes da carta: local e data, saudação, mensagem, despedida e assinatura", "As partes da receita: ingredientes e modo de preparo com verbos de ordem", "Diferenciar fato de opinião", "Diferenciar linguagem formal e informal"],
    bncc: [["EF04LP14", "Identificar, em notícias, fatos, participantes, local e momento/tempo da ocorrência do fato noticiado."], ["EF04LP15", "Distinguir fatos de opiniões em textos informativos e jornalísticos."], ["EF04LP10", "Ler e compreender cartas, de acordo com as convenções do gênero carta."], ["EF04LP13", "Identificar e reproduzir, em textos injuntivos instrucionais, a formatação própria desses textos (verbos no imperativo, indicação de passos)."]],
    faq: [
      ["O que é gênero textual?", "É o tipo de texto que usamos para cada necessidade do dia a dia: notícia para informar, carta para conversar com quem está longe, receita para ensinar a fazer. Cada um tem partes e um jeito de escrever."],
      ["Quais são as partes de uma notícia?", "Manchete (o título), linha fina (completa o título), lide (o primeiro parágrafo, que conta o quê, quem, quando e onde) e o desenvolvimento com mais detalhes."],
      ["Qual a diferença entre fato e opinião?", "Fato dá para conferir: \"300 pessoas foram à festa\". Opinião é o que alguém acha: \"foi a melhor festa do ano\". A notícia deve trazer fatos."],
    ],
  },
];

export const seoDe = (slug: string) => VIVAS_SEO.find((x) => x.slug === slug)!;
export function metaViva(slug: string): Metadata {
  const s = seoDe(slug);
  return {
    title: s.titulo,
    description: s.descricao,
    alternates: { canonical: `/vivas/${slug}` },
    openGraph: { title: `${s.nome} · Laboratório grátis do Atlas do Aprender`, description: s.descricao, images: [`/apostilas/${s.apostila}/capa.webp`] },
  };
}
