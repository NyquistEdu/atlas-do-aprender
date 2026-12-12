import type { Materia } from "./data";

/**
 * Apostilas à venda.
 *
 * Para começar a vender uma apostila:
 *  1. Cadastre o produto na plataforma de pagamento (Kiwify, Eduzz ou Hotmart) e envie o PDF por lá.
 *  2. Copie o link do checkout para `checkout` e escreva o preço em `preco` (ex.: "R$ 19,90").
 * Enquanto `checkout` estiver vazio, o botão aparece como "Em breve".
 */
export type Apostila = {
  slug: string;
  titulo: string;
  subtitulo: string;
  materia: Materia;
  ano: string; // chave do ano nas trilhas ("1" = alfabetização)
  tema: number; // número do tema na trilha (1, 2, 3…)
  nomeTema: string;
  paginas: number;
  preco: string;
  checkout: string;
  resumo: string;
  dentro: string[];
  amostras: string[]; // legenda de cada página de amostra (pagina-1.webp, pagina-2.webp…)
  viva?: string; // Laboratório interativo deste tema (/vivas/...)
  arquivo?: string; // apostila liberada de graça: caminho do PDF em /public (o botão vira "Baixar grátis")
  nomeArquivo?: string;
  /** Título (até ~60 caracteres, com o que os pais buscam) e descrição (até ~155) para o Google. Se faltar, o site monta um padrão. */
  seo?: { titulo: string; descricao: string };
};

export const APOSTILAS: Apostila[] = [
  {
    slug: "brincar-com-as-palavras",
    seo: { titulo: "Apostila de Consciência Fonológica: Rimas e Sílabas – Grátis", descricao: "Apostila grátis para a alfabetização: rimas, sílabas e sons das palavras antes de ler, com jogos, exercícios e gabarito. PDF para imprimir em casa." },
    titulo: "Brincar com as Palavras",
    subtitulo: "Rimas, sílabas e sons antes de ler",
    materia: "por", ano: "1", tema: 1, nomeTema: "Consciência fonológica: rimas e sílabas",
    paginas: 27, preco: "Grátis", checkout: "",
    arquivo: "/apostilas-pdf/brincar-com-as-palavras.pdf", nomeArquivo: "Brincar-com-as-Palavras-Atlas-do-Aprender.pdf",
    resumo: "Antes de aprender as letras, a criança precisa perceber que as palavras são feitas de sons. Aqui ela escuta, bate palmas nas sílabas, acha rimas, recita parlendas e brinca de trocar sons. Quase tudo é falado: ainda não precisa ler nem escrever.",
    dentro: ["6 partes com explicação para a família e exercícios ilustrados", "Parlendas e trava-línguas da tradição oral", "5 revisões diárias em que a ajuda vai diminuindo", "Trilha das palmas (jogo de tabuleiro), bingo e memória das rimas", "Atividades mão na massa, certificado e gabarito"],
    amostras: ["Sílabas: uma palma para cada pedaço", "Rimas: o fim que soa igual", "Revisão diária", "Trilha das palmas"],
    viva: "/vivas/brincar-com-as-palavras",
  },
  {
    slug: "ouvir-as-letras",
    seo: { titulo: "Apostila do Alfabeto e Som das Letras – Alfabetização", descricao: "Apostila para imprimir com o alfabeto ilustrado, vogais e consoantes, o som de cada letra e traçado de A a Z. Alfabetização em PDF, com gabarito." },
    titulo: "Ouvir as Letras",
    subtitulo: "O alfabeto e o som de cada letra",
    materia: "por", ano: "1", tema: 2, nomeTema: "Letras e seus sons",
    paginas: 32, preco: "R$ 9,90", checkout: "https://pay.kiwify.com.br/gEgqGsT",
    resumo: "O alfabeto ilustrado, maiúsculas e minúsculas, vogais, consoantes, o som do começo das palavras e as letras curiosas. A criança ouve, fala, vê e traça cada letra, com páginas de traçado de A a Z.",
    dentro: ["Alfabeto ilustrado com 26 figuras", "Traçado de todas as letras, com ponto de início e ordem dos traços", "Cuidado especial com b, d, p e q", "5 revisões diárias, caça-letra, bingo, memória e alfabeto móvel para recortar", "Certificado e gabarito"],
    amostras: ["O alfabeto ilustrado", "As vogais", "Traçar letras", "Revisão diária"],
    viva: "/vivas/ouvir-as-letras",
  },
  {
    slug: "escrever-o-nome",
    seo: { titulo: "Apostila para Escrever o Nome – Alfabetização em PDF", descricao: "Atividades para a criança escrever o próprio nome sem copiar, conhecer as letras dele e escrever as primeiras palavras, listas e bilhetes. Apostila em PDF." },
    titulo: "Escrever o Nome",
    subtitulo: "O próprio nome, as letras que ele tem e as primeiras palavras",
    materia: "por", ano: "1", tema: 3, nomeTema: "Escrita do nome e primeiras palavras",
    paginas: 32, preco: "R$ 9,90", checkout: "https://pay.kiwify.com.br/HJfBgyL",
    resumo: "O nome é a primeira palavra que a criança aprende a escrever de verdade, e a porta para todas as outras. Aqui ela escreve o próprio nome sem copiar, descobre quantas e quais letras ele tem, usa os nomes da família como modelo e começa a escrever palavras simples ouvindo os sons, até fazer listas, etiquetas e bilhetes. Com uma página para o adulto sobre como a criança pensa a escrita.",
    dentro: ["6 partes com explicação e exercícios, tudo em letra de forma maiúscula", "Para o adulto: as fases da escrita e um ditado para ver por onde começar", "Erros que são pistas, exercícios guiados e 5 treinos diários", "Cartões de dobrar, alfabeto móvel para recortar, forca da flor e stop dos nomes", "Mão na massa, certificado e gabarito"],
    amostras: ["Meu nome tem letras", "Quantas e quais letras?", "Escrever do meu jeito", "Cartões de dobrar"],
  },
  {
    slug: "ler-o-que-eu-sei",
    seo: { titulo: "Apostila de Primeiras Leituras: Parlendas e Cantigas", descricao: "Primeiras leituras com parlendas, cantigas e listas: a criança lê o que sabe de cor e chega às primeiras palavras e frases. Apostila de alfabetização em PDF." },
    titulo: "Ler o que Eu Sei",
    subtitulo: "Parlendas, cantigas e listas para as primeiras leituras",
    materia: "por", ano: "1", tema: 4, nomeTema: "Primeiras leituras: parlendas, cantigas e listas",
    paginas: 32, preco: "R$ 9,90", checkout: "https://pay.kiwify.com.br/YlFspr8",
    resumo: "A criança já sabe de cor muitas parlendas e cantigas. Aqui ela usa isso para dar o grande passo: descobrir onde está escrito o que ela fala. Primeiro ela lê apontando com o dedo um texto que sabe de memória; depois acha palavras pelas pistas da primeira letra e do tamanho, ordena versos, usa as rimas para conferir e chega a ler sozinha listas e frases curtas. Com uma página para o adulto sobre como a criança lê antes de ler.",
    dentro: ["6 partes com explicação e exercícios, com Batatinha quando nasce, Ciranda, O sapo não lava o pé e outras cantigas e parlendas", "Para o adulto: como a criança lê antes de ler e uma leitura inicial para ver por onde começar", "Erros que são pistas, exercícios guiados e 5 treinos diários", "Dominó de palavra e figura, memória e tiras de versos para recortar", "Varal de poesias, molde de livrinho dobrado, certificado e gabarito"],
    amostras: ["Ler o que eu sei de cor", "Versos em ordem", "Listas", "Dominó de palavra e figura"],
  },
  {
    slug: "contar-ate-cem",
    seo: { titulo: "Apostila Números até 100 e Contagem – 1º Ano em PDF", descricao: "Apostila de contagem e números até 100 para o 1º ano: dezenas, quadro dos 100, contagem em saltos, jogos e gabarito. PDF para imprimir em casa." },
    titulo: "Contar até Cem",
    subtitulo: "Contagem, dezenas e o quadro dos 100",
    materia: "mat", ano: "1", tema: 1, nomeTema: "Contagem e números até 100",
    paginas: 31, preco: "R$ 9,90", checkout: "https://pay.kiwify.com.br/PGrdZhN",
    resumo: "Contar de verdade não é falar os números de cor. A criança aprende as regras da contagem, escreve os números, compara quantidades, forma dezenas com palitos e material dourado, conta em saltos e descobre os padrões do quadro dos 100.",
    dentro: ["7 partes com explicação e exercícios", "Quadro de dez, reta numérica e material dourado desenhados", "Traçado dos números de 0 a 9", "5 revisões diárias, bingo, memória e mercadinho com dinheiro de brincadeira", "Certificado e gabarito"],
    amostras: ["Os números de 0 a 10", "Dezenas e unidades", "O quadro dos 100", "Revisão diária"],
    viva: "/vivas/contar-ate-cem",
  },  {
    slug: "separar-e-comparar",
    seo: { titulo: "Apostila Comparar e Classificar – Matemática 1º Ano Grátis", descricao: "Apostila grátis de matemática para o 1º ano: separar por cor, forma e tamanho, comparar quantidades e ordenar, com jogos e gabarito. PDF para imprimir." },
    titulo: "Separar e Comparar",
    subtitulo: "Agrupar, comparar quantidades e colocar em ordem",
    materia: "mat", ano: "1", tema: 2, nomeTema: "Comparar, classificar e ordenar",
    paginas: 30, preco: "Grátis", checkout: "",
    arquivo: "/apostilas-pdf/separar-e-comparar.pdf", nomeArquivo: "Separar-e-Comparar-Atlas-do-Aprender.pdf",
    resumo: "Antes de contar bem, a criança precisa aprender a olhar com atenção. Aqui ela separa objetos pela cor, pela forma e pelo tamanho, descobre a regra de um grupo e acha o intruso, compara quantidades ligando um a um (mais, menos ou igual), coloca coisas em ordem do menor para o maior e descobre quantos faltam para ficar igual. Sempre começando com objetos de verdade.",
    dentro: ["6 partes com explicação e exercícios: cor, forma e tamanho, a regra e o intruso, mais, menos ou igual, ordenar e quantos a mais", "Para o adulto: o que a criança aprende e uma observação inicial", "Erros que são pistas, exercícios guiados e 5 treinos diários", "Leitura A gaveta bagunçada, 24 peças para separar e o jogo Batalha dos números", "Arrumar a casa por critério, certificado e gabarito"],
    amostras: ["Separar por cor", "Mais, menos ou igual", "Colocar em ordem", "Batalha dos números"],
    viva: "/vivas/separar-e-comparar",
  },

  {
    slug: "juntar-e-tirar",
    seo: { titulo: "Apostila de Adição e Subtração até 10 – 1º Ano em PDF", descricao: "Apostila de soma e subtração para o 1º ano com objetos, desenhos e reta numérica: juntar, tirar, comparar e os amigos do 10. PDF com jogos e gabarito." },
    titulo: "Juntar e Tirar",
    subtitulo: "Adição e subtração com objetos, desenhos e a reta numérica",
    materia: "mat", ano: "1", tema: 3, nomeTema: "Adição e subtração com material",
    paginas: 30, preco: "R$ 9,90", checkout: "https://pay.kiwify.com.br/Dxuafdq",
    resumo: "Somar e subtrair começa com as mãos. Aqui a criança vive as quatro situações das contas: juntar dois grupos, acrescentar, tirar e comparar. Aprende a guardar o número maior na cabeça e contar só o resto, pula na reta numérica para a frente e para trás, conhece os amigos do 10 e descobre, lendo um problema, se a conta é de mais ou de menos.",
    dentro: ["6 partes com explicação e exercícios: juntar, acrescentar, tirar, comparar, os amigos do 10 e problemas", "Para o adulto: o que a criança aprende e uma observação inicial com tampinhas", "Erros que são pistas, exercícios guiados e 5 treinos diários", "Leitura O piquenique da Formiga Fifi, quadros de dez, cartas e reta numérica para recortar", "Jogo Corrida até 20, mão na massa (boliche de garrafas, reta no chão, mercadinho), certificado e gabarito"],
    amostras: ["Juntar", "Os amigos do 10", "Problemas: que conta eu faço?", "Corrida até 20"],
    viva: "/vivas/juntar-e-tirar",
  },

  {
    slug: "formas-e-padroes",
    seo: { titulo: "Apostila de Formas Geométricas e Sequências – 1º Ano", descricao: "Círculo, quadrado, triângulo e retângulo, Tangram e as sequências que se repetem: apostila de matemática para o 1º ano em PDF, com jogos e gabarito." },
    titulo: "Formas e Padrões",
    subtitulo: "Círculo, quadrado, triângulo e retângulo, e as sequências que se repetem",
    materia: "mat", ano: "1", tema: 4, nomeTema: "Formas geométricas e padrões",
    paginas: 32, preco: "R$ 9,90", checkout: "https://pay.kiwify.com.br/BNe0czU",
    resumo: "A criança aprende a reconhecer o círculo, o quadrado, o triângulo e o retângulo em qualquer posição, contando lados e pontas. Descobre que o quadrado “de ponta” continua quadrado, diferencia quadrado de retângulo, caça formas pela casa, monta figuras juntando formas e brinca com o Tangram. Depois aprende a achar a parte que se repete num padrão para continuar, corrigir e criar os seus, com cores, formas, sons e movimentos.",
    dentro: ["7 partes com explicação e exercícios: as quatro formas, girou continua igual, quadrado ou retângulo, formas na casa, juntar e desmontar, padrões e criar padrões", "Para o adulto: o que a criança aprende e uma observação inicial com formas de papel", "Erros que são pistas, exercícios guiados e 5 treinos diários", "Leitura O robô de formas da Nina e Tangram para recortar com desafios", "Jogos, mão na massa (colagem, colar de padrão, carimbo), certificado e gabarito"],
    amostras: ["Girou, continua igual", "Juntar e desmontar formas", "Padrões: o que se repete", "O seu Tangram"],
  },

  {
    slug: "medir-o-mundo",
    seo: { titulo: "Apostila de Medidas 3º Ano: Comprimento, Massa e Litro", descricao: "Apostila de medidas para o 3º ano: metro e centímetro, quilo e grama, litro e mililitro, com régua para medir, receitas e problemas. PDF com gabarito." },
    titulo: "Medir o Mundo",
    subtitulo: "Medidas e conversões sem travar",
    materia: "mat", ano: "3", tema: 3, nomeTema: "Medidas: comprimento, massa e capacidade",
    viva: "/vivas/medir-o-mundo",
    paginas: 32, preco: "R$ 9,90", checkout: "https://pay.kiwify.com.br/hj87on5",
    resumo: "Comprimento, massa e capacidade, com foco nas conversões, onde muita criança trava. A explicação começa pelo que ela já conhece, o dinheiro: se 1 real vale 100 centavos, 1 metro vale 100 centímetros.",
    dentro: ["Explicação passo a passo de cada medida", "Quadro das trocas para as conversões", "5 treinos diários em que a ajuda vai diminuindo", "Jogo da memória das medidas e mão na massa na cozinha", "Certificado e gabarito"],
    amostras: ["Conversões", "Comprimento", "Treino diário", "Jogo da memória"],
  },
  {
    slug: "de-que-e-feito",
    seo: { titulo: "Apostila Materiais do Dia a Dia – Ciências 1º Ano Grátis", descricao: "Apostila grátis de ciências para o 1º ano: objetos de madeira, metal, plástico, vidro, tecido e papel, reciclagem e experimentos. PDF com gabarito." },
    titulo: "De Que É Feito?",
    subtitulo: "Materiais do dia a dia e o jeito de cada um",
    materia: "cie", ano: "1", tema: 3, nomeTema: "Materiais do dia a dia",
    paginas: 32, preco: "Grátis", checkout: "",
    arquivo: "/apostilas-pdf/de-que-e-feito.pdf", nomeArquivo: "De-Que-e-Feito-Atlas-do-Aprender.pdf",
    resumo: "Tudo o que existe é feito de algum material. A criança aprende a diferença entre objeto e material, separa coisas de madeira, metal, plástico, vidro, tecido e papel, descobre de onde vêm os materiais e como separar o lixo para reciclar. Depois investiga como um cientista: duro ou mole, transparente ou opaco, absorve água ou não, flutua ou afunda, o ímã atrai ou não. Sempre prevendo antes de testar.",
    dentro: ["7 partes com explicação e exercícios: objeto e material, natural ou fabricado, sentir com as mãos, olhar e testar, flutua ou afunda, o ímã e o material certo para cada uso", "Para o adulto: o que a criança aprende e uma observação inicial com 8 objetos", "Experiências com registro de previsão e resultado, erros que são pistas e 5 treinos diários", "Leitura Os três porquinhos e os materiais, 16 cartas e 6 placas para recortar e 4 jogos", "Mão na massa (bacia, ímã, caixa dos sentidos, barquinho de massinha), certificado e gabarito"],
    amostras: ["Objeto e material", "Flutua ou afunda?", "O que o ímã atrai?", "Cientista em casa"],
  },

  {
    slug: "ouvir-o-mundo",
    seo: { titulo: "Apostila Som e Vibração – Ciências 3º Ano Grátis em PDF", descricao: "Apostila grátis de ciências do 3º ano: o som nasce da vibração, como ele viaja, grave e agudo e o cuidado com a audição, com experimentos e gabarito." },
    titulo: "Ouvir o Mundo",
    subtitulo: "Som e vibração: de onde vem o som e como ele viaja",
    materia: "cie", ano: "3", tema: 2, nomeTema: "Som e vibração",
    paginas: 31, preco: "Grátis", checkout: "",
    arquivo: "/apostilas-pdf/ouvir-o-mundo.pdf", nomeArquivo: "Ouvir-o-Mundo-Atlas-do-Aprender.pdf",
    resumo: "Com experimentos simples, feitos com régua, elástico, arroz, copos e latas, a criança descobre que todo som nasce de uma vibração e que ele viaja pelo ar, pela água e pelos sólidos. Depois investiga o que deixa um som grave ou agudo, forte ou fraco, acompanha a viagem do som até o cérebro e aprende a cuidar da audição. Sempre do jeito de um cientista: pergunta, palpite, teste e conclusão.",
    dentro: ["6 partes com explicação, experimentos e exercícios: vibração, o som viaja, grave e agudo, forte e fraco, como a gente ouve e cuidar dos ouvidos", "Como um cientista investiga, instrumentos musicais e ideias erradas sobre o som", "Exercícios guiados, 5 treinos diários e a leitura O telefone de lata do vovô", "Bingo dos sons para jogar em casa", "Telefone de lata, xilofone de copos, violão de caixa, tambor e chocalho, certificado e gabarito"],
    amostras: ["Todo som é uma vibração", "Grave e agudo", "Como a gente ouve", "Telefone de lata"],
  },
  {
    slug: "olhar-o-ceu",
    seo: { titulo: "Apostila O Céu: Sol, Lua e Estrelas – Ciências 3º Ano", descricao: "Apostila de ciências para o 3º ano: o caminho do Sol e as sombras, dia e noite, fases da Lua, estrelas e constelações, com diário da Lua. PDF." },
    titulo: "Olhar o Céu",
    subtitulo: "O Sol, a Lua, as estrelas e as constelações",
    materia: "cie", ano: "3", tema: 4, nomeTema: "O céu e as estrelas",
    viva: "/vivas/olhar-o-ceu",
    paginas: 31, preco: "R$ 9,90", checkout: "https://pay.kiwify.com.br/3L5H7BS",
    resumo: "Observar, registrar e entender o céu: o caminho do Sol e as sombras, o dia e a noite, as fases da Lua, as estrelas, o Cruzeiro do Sul e as Três Marias. Com diário da Lua de 15 noites e experimentos com lanterna e biscoito.",
    dentro: ["6 partes com observação, explicação e experimentos", "Diário da Lua para 15 noites", "5 revisões diárias", "Caça-palavras, jogo da memória e constelação na lata", "Certificado e gabarito"],
    amostras: ["As fases da Lua", "Estrelas", "Revisão diária", "Jogo da memória do céu"],
  },
  {
    slug: "alem-do-ba-be-bi",
    seo: { titulo: "Apostila Sílabas Complexas 2º Ano: BR, PL, NH, LH – Grátis", descricao: "Apostila grátis do 2º ano com sílabas complexas e ortografia inicial: BR, PL, NH, LH, CH e mais, com exercícios, jogos e gabarito. PDF para imprimir." },
    titulo: "Além do Ba-Be-Bi",
    subtitulo: "Sílabas complexas e ortografia inicial: BR, PL, NH, LH, CH e mais",
    materia: "por", ano: "2", tema: 1, nomeTema: "Sílabas complexas e ortografia inicial",
    paginas: 32, preco: "Grátis", checkout: "",
    arquivo: "/apostilas-pdf/alem-do-ba-be-bi.pdf", nomeArquivo: "Alem-do-Ba-Be-Bi-Atlas-do-Aprender.pdf",
    resumo: "Depois do ba-be-bi vêm as sílabas que dão trabalho. A criança aprende a ler e escrever palavras com encontros (prato, dragão, flor, planta), com NH, LH e CH (galinha, folha, chave), com consoante no fim da sílaba (porta, calça, lesma) e as primeiras regras de ortografia: M antes de P e B, R ou RR, S ou SS, QU e GU. Tudo com palmas, trava-línguas, ditados de pares e uma fábrica de palavras.",
    dentro: ["7 partes com explicação e exercícios: sílabas simples e complexas, encontros com R e com L, NH, LH e CH, consoante no fim, primeiras regras e brincar com sílabas", "Para o adulto: o que a criança aprende e um ditado inicial de 8 palavras", "Erros que são pistas, exercícios guiados, ditados e 5 treinos diários", "Leitura Bráulio, o dragão que espirrava, 40 fichas de sílabas e 4 jogos", "Mão na massa (caça-palavras, mural das famílias, ditado maluco), certificado e gabarito"],
    amostras: ["Encontros com R", "NH, LH e CH", "Consoante no fim e M antes de P e B", "Fichas de sílabas"],
  },
  {
    slug: "ler-bonito",
    seo: { titulo: "Apostila de Fluência Leitora 2º Ano – Ler com Ritmo", descricao: "Leitura fluente para o 2º ano: ler em blocos, entonação, voz dos personagens e entender o que leu, com leitura repetida e gráfico de palavras por minuto." },
    titulo: "Ler Bonito",
    subtitulo: "Leitura fluente: ritmo, entonação e entender o que leu",
    materia: "por", ano: "2", tema: 2, nomeTema: "Leitura fluente de frases e pequenos textos",
    paginas: 32, preco: "R$ 9,90", checkout: "https://pay.kiwify.com.br/StU2Lt1",
    resumo: "Ler bem não é ler rápido: é ler como quem conta uma história. A criança aprende a ler em blocos, a mudar a voz conforme a pontuação, a dar voz aos personagens e a responder quem, onde, quando e o que aconteceu. Com o método da leitura repetida (o adulto lê, leem juntos, a criança lê sozinha), textos originais com contagem de palavras e um gráfico para acompanhar a leitura por minuto.",
    dentro: ["7 partes com explicação e exercícios: ler bem, ler em blocos, pontuação e voz, personagens, ler e entender, palavras novas e leitura repetida", "Para o adulto: o que a criança aprende, observação de 1 minuto e a referência do CAEd para o 2º ano", "Gráfico da leitura cronometrada, erros que são pistas, exercícios guiados e 5 treinos diários", "Leitura A sopa de pedra, cartões de voz, régua de leitura e 4 jogos", "Mão na massa (teatro com gibi, gravar a leitura), certificado e gabarito"],
    amostras: ["Ler em blocos", "A pontuação manda na voz", "A voz dos personagens", "Minha leitura cronometrada"],
  },
  {
    slug: "nomear-e-descrever",
    seo: { titulo: "Apostila Substantivos e Adjetivos – Português 3º Ano", descricao: "Apostila de substantivos e adjetivos para o 3º ano: comum e próprio, singular e plural, concordância e descrever um personagem, com jogos e gabarito." },
    titulo: "Nomear e Descrever",
    subtitulo: "Substantivos e adjetivos para dar nome e cor às coisas",
    materia: "por", ano: "3", tema: 5, nomeTema: "Substantivos e adjetivos",
    paginas: 32, preco: "R$ 9,90", checkout: "https://pay.kiwify.com.br/CEiCquy",
    resumo: "Tudo tem um nome, e cada coisa tem um jeito. A criança descobre o substantivo (comum, próprio, singular, plural, masculino e feminino), o adjetivo e a concordância entre os dois, e termina usando tudo para descrever um personagem. Com leitura original, jogo de adivinhação e caixa misteriosa.",
    dentro: ["6 partes com explicação e exercícios", "Erros comuns e exercícios guiados", "Treino diário de 5 dias", "Jogo “Quem sou eu?”, fichas para classificar e mão na massa", "Certificado e gabarito"],
    amostras: ["Tudo tem um nome", "O adjetivo", "Treino diário", "Jogo Quem sou eu?"],
    viva: "/vivas/nomear-e-descrever",
  },
  {
    slug: "detetive-da-ortografia",
    seo: { titulo: "Apostila de Ortografia 3º Ano: R/RR, S/SS e M/N – Grátis", descricao: "Apostila grátis de ortografia para o 3º ano: quando usar R ou RR, S ou SS e M antes de P e B, com exercícios, jogo, ditado e gabarito. PDF para imprimir." },
    titulo: "Detetive da Ortografia",
    subtitulo: "R ou RR, S ou SS, M ou N: as pistas que mostram a letra certa",
    materia: "por", ano: "3", tema: 1, nomeTema: "Ortografia: R/RR, S/SS, M antes de P e B",
    paginas: 33, preco: "Grátis", checkout: "",
    arquivo: "/apostilas-pdf/detetive-da-ortografia.pdf", nomeArquivo: "Detetive-da-Ortografia-Atlas-do-Aprender.pdf",
    resumo: "A ortografia começa no ouvido. A criança aprende a escutar se o R é forte ou fraco e se o S soa como S ou como Z, descobre que as letras dobradas (RR e SS) só moram entre duas vogais, entende por que se usa M antes de P e B e vira detetive dos próprios textos, caçando uma regra de cada vez. Com pares que mudam o sentido (caro e carro, asa e assa) e muitos exemplos do dia a dia.",
    dentro: ["7 partes com explicação e exercícios: R ou RR, um R só, S ou SS, um S só, M ou N, revisar o próprio texto e ortografia no dia a dia", "Erros comuns, exercícios guiados e 5 treinos diários", "Leitura O carrinho do Seu Rosário", "32 palavras para recortar, caderno de regras para colar e o jogo Bingo das regras", "Mão na massa, certificado e gabarito"],
    amostras: ["R ou RR? Som forte ou fraco", "S ou SS? Som de S ou de Z", "M antes de P e B", "Jogo: Bingo das regras"],
  },
  {
    slug: "versos-de-bolso",
    seo: { titulo: "Apostila de Poesia 3º Ano: Rima, Ritmo e Poemas – Grátis", descricao: "Apostila grátis de poesia para o 3º ano: verso, estrofe, rima, ritmo e imagem, acróstico e quadrinha, com poemas inéditos e gabarito. PDF para imprimir." },
    titulo: "Versos de Bolso",
    subtitulo: "Ler e criar poemas, percebendo rima, ritmo e imagem",
    materia: "por", ano: "3", tema: 4, nomeTema: "Poesia e jogo com as palavras",
    paginas: 32, preco: "Grátis", checkout: "",
    arquivo: "/apostilas-pdf/versos-de-bolso.pdf", nomeArquivo: "Versos-de-Bolso-Atlas-do-Aprender.pdf",
    resumo: "Poesia é para ler em voz alta, muitas vezes, juntos. A criança descobre o que é verso e estrofe, aprende a ouvir a rima (de ouvido, não de olho), a sentir o ritmo batendo palmas, a brincar com aliterações e onomatopeias e a perceber as imagens: comparação, metáfora e coisas que ganham vida. Depois conhece quadrinha, acróstico, poema visual e classificado poético, declama e escreve os próprios poemas. Todos os poemas foram escritos para a apostila.",
    dentro: ["7 partes com explicação, poemas e exercícios: o poema, rima, ritmo, sons que brincam, imagem, formas de poema e declamar", "Erros comuns, exercícios guiados e 5 treinos diários com leitura em voz alta", "Leitura A caixa de palavras do Téo e Oficina do poeta (escrever e revisar um poema)", "Jogo Memória das rimas para recortar, Rimas em roda e Poema de dado", "Mão na massa (varal de poesia, sarau, poema no bolso), certificado e gabarito"],
    amostras: ["A rima: sons que voltam", "Palavras que viram desenho", "Poemas que brincam com a forma", "Jogo: Memória das rimas"],
  },
  {
    slug: "tres-jeitos-de-dizer-metade",
    seo: { titulo: "Apostila Frações, Decimais e Porcentagem 5º Ano – Grátis", descricao: "Apostila grátis de frações, números decimais e porcentagem para o 5º ano: décimos, centésimos, 10%, 25%, 50% e descontos. PDF para imprimir, com gabarito." },
    titulo: "Três Jeitos de Dizer Metade",
    subtitulo: "Frações, números decimais e porcentagem: o mesmo pedaço escrito de três jeitos",
    materia: "mat", ano: "5", tema: 1, nomeTema: "Frações, decimais e porcentagem",
    paginas: 33, preco: "Grátis", checkout: "",
    arquivo: "/apostilas-pdf/tres-jeitos-de-dizer-metade.pdf", nomeArquivo: "Tres-Jeitos-de-Dizer-Metade-Atlas-do-Aprender.pdf",
    resumo: "1/2, 0,5 e 50% são o mesmo pedaço escrito de três jeitos. A criança retoma as frações (de uma quantidade e como divisão), descobre que décimos e centésimos são frações com vírgula, como os centavos, aprende a comparar e ordenar decimais e a passar de fração para decimal. Depois conhece a porcentagem como “de cada 100”, calcula 10%, 25%, 50% e 75% de cabeça e usa tudo isso para descobrir qual desconto vale mais a pena.",
    dentro: ["7 partes com explicação e exercícios: frações, décimos e centésimos, comparar decimais, fração para decimal, porcentagem, calcular porcentagens e dia a dia", "Erros comuns, exercícios guiados e 5 treinos diários", "Leitura O sábado das promoções", "Grades de 100 para pintar, cartas para recortar e o jogo Trinca dos iguais", "Mão na massa, certificado e gabarito"],
    amostras: ["Décimos e centésimos", "O que é porcentagem", "Calcular porcentagens de cabeça", "Jogo: Trinca dos iguais"],
  },
  {
    slug: "contas-grandes-sem-medo",
    seo: { titulo: "Apostila Multiplicação e Divisão 4º Ano – PDF Grátis", descricao: "Apostila grátis de multiplicação e divisão para o 4º ano: separar em partes, conta armada, proporção e divisão na chave. PDF para imprimir, com gabarito." },
    titulo: "Contas Grandes sem Medo",
    subtitulo: "Multiplicação e divisão com números maiores: separar em partes, estimar e armar a conta",
    materia: "mat", ano: "4", tema: 1, nomeTema: "Multiplicação e divisão com números maiores",
    paginas: 33, preco: "Grátis", checkout: "",
    arquivo: "/apostilas-pdf/contas-grandes-sem-medo.pdf", nomeArquivo: "Contas-Grandes-sem-Medo-Atlas-do-Aprender.pdf",
    resumo: "A criança já sabe a tabuada; agora aprende a usá-la com números maiores. Multiplica e divide por 10 e 100, separa os números em partes (23 × 4 = 20 × 4 + 3 × 4), entende de onde vem o “vai um” da conta armada e usa o método da grade. Resolve problemas de proporção com tabela, divide por partes, por estimativa e na chave, e aprende a estimar antes e conferir depois.",
    dentro: ["7 partes com explicação e exercícios: vezes 10 e 100, multiplicar em partes, conta armada, proporção, dividir em partes e por estimativa, divisão na chave e problemas", "Erros comuns, exercícios guiados e 5 treinos diários", "Leitura As compras do mês", "Malha quadriculada, tabela da multiplicação e o jogo Alvo certeiro", "Mão na massa, certificado e gabarito"],
    amostras: ["Multiplicar separando em partes", "A conta armada da multiplicação", "A conta armada da divisão", "Jogo: Alvo certeiro"],
  },
  {
    slug: "textos-do-dia-a-dia",
    seo: { titulo: "Apostila Notícia, Carta e Receita – Português 4º Ano Grátis", descricao: "Apostila grátis de gêneros textuais do 4º ano: notícia, carta e receita, para que serve e como se organiza cada um, com exercícios e gabarito. PDF." },
    titulo: "Textos do Dia a Dia",
    subtitulo: "Notícia, carta e receita: para que serve e como se organiza cada gênero",
    materia: "por", ano: "4", tema: 1, nomeTema: "Gêneros do cotidiano: notícia, carta e receita",
    paginas: 34, preco: "Grátis", checkout: "",
    arquivo: "/apostilas-pdf/textos-do-dia-a-dia.pdf", nomeArquivo: "Textos-do-Dia-a-Dia-Atlas-do-Aprender.pdf",
    resumo: "Cada texto nasce para resolver uma necessidade e, por isso, tem um formato. A criança descobre o que é gênero textual e conhece de perto três textos da vida real: a notícia (manchete, lide, fato e opinião), a carta (partes, linguagem formal e informal, envelope) e a receita (ingredientes, passos numerados e verbos que dão ordem). Compara os três e termina escrevendo uma notícia, uma carta e uma receita da própria família.",
    dentro: ["5 partes com explicação, exemplos comentados e exercícios", "Notícia, carta e receita anotadas parte por parte", "Produção de texto: minha notícia, minha carta e minha receita", "Treino diário de 5 dias, leitura do jornal da família e jogo Que gênero é?", "Mão na massa, certificado e gabarito"],
    amostras: ["Cada texto tem um jeito", "Uma notícia por dentro", "Uma receita por dentro", "Treino diário"],
    viva: "/vivas/textos-do-dia-a-dia",
  },
  {
    slug: "cem-dez-e-um",
    seo: { titulo: "Apostila Unidade, Dezena e Centena 2º Ano – PDF Grátis", descricao: "Apostila grátis para imprimir sobre unidades, dezenas e centenas: valor posicional, material dourado e comparar números até 999. 2º ano, com gabarito." },
    titulo: "Cem, Dez e Um",
    subtitulo: "Unidades, dezenas, centenas e o valor de cada algarismo, até 999",
    materia: "mat", ano: "2", tema: 1, nomeTema: "Sistema de numeração decimal",
    paginas: 33, preco: "Grátis", checkout: "",
    arquivo: "/apostilas-pdf/cem-dez-e-um.pdf", nomeArquivo: "Cem-Dez-e-Um-Atlas-do-Aprender.pdf",
    resumo: "Contar uma coleção grande fica fácil quando a gente agrupa de 10 em 10. A criança descobre a dezena com palitos amarrados, a centena com o material dourado e entende que o mesmo algarismo vale 3, 30 ou 300 conforme o lugar onde está. Aprende o papel do zero, monta e desmonta números de vários jeitos (inclusive com dinheiro), faz trocas sem mudar o número e compara e ordena números até 999.",
    dentro: ["7 partes com explicação e exercícios: agrupar de 10 em 10, dezenas, centenas, valor posicional e o zero, compor e decompor, comparar e números no dia a dia", "Erros comuns, exercícios guiados e 5 treinos diários", "Leitura As tampinhas da turma", "Material dourado e fichas sobrepostas para recortar e o jogo Nunca 10", "Mão na massa, certificado e gabarito"],
    amostras: ["Contar agrupando de 10 em 10", "A centena e os números até 999", "Cada algarismo no seu lugar", "Jogo: Nunca 10"],
  },
  {
    slug: "tabuada-sem-decoreba",
    seo: { titulo: "Apostila de Tabuada e Multiplicação 3º Ano – PDF Grátis", descricao: "Apostila grátis de multiplicação para o 3º ano: grupos iguais, linhas e colunas e tabuadas do 2, 3, 4, 5 e 10, com jogos e gabarito. PDF para imprimir." },
    titulo: "Tabuada sem Decoreba",
    subtitulo: "Multiplicar é juntar grupos iguais: entender primeiro, para depois saber de cor",
    materia: "mat", ano: "3", tema: 1, nomeTema: "Multiplicação e tabuada",
    paginas: 33, preco: "Grátis", checkout: "",
    arquivo: "/apostilas-pdf/tabuada-sem-decoreba.pdf", nomeArquivo: "Tabuada-sem-Decoreba-Atlas-do-Aprender.pdf",
    resumo: "Antes de decorar, a criança entende o que é multiplicar: juntar grupos iguais. Ela troca a soma de parcelas iguais pela multiplicação, vê a conta em linhas e colunas (caixa de ovos e malha quadriculada), descobre que a ordem não muda o resultado e aprende os segredos das tabuadas do 2, 5 e 10 e o caminho para as do 3 e do 4 (o dobro e mais um, o dobro do dobro). Por fim, usa o que já sabe para chegar numa conta esquecida e resolve problemas do dia a dia.",
    dentro: ["7 partes com explicação e exercícios: grupos iguais, linhas e colunas, o sinal ×, tabuadas do 2, 5 e 10, tabuadas do 3 e 4, estratégias e dia a dia", "Erros comuns, exercícios guiados e 5 treinos diários", "Leitura A horta em fileiras", "Malha quadriculada, cartas da tabuada, tabela da multiplicação para completar e o jogo Captura de retângulos", "Mão na massa, certificado e gabarito"],
    amostras: ["Grupos iguais: da soma à multiplicação", "Linhas e colunas", "Tabuadas do 2, do 5 e do 10", "Jogo: Captura de retângulos"],
  },
  {
    slug: "divide-ai",
    seo: { titulo: "Apostila de Divisão 3º Ano: Repartir e Agrupar – Grátis", descricao: "Apostila grátis de divisão para o 3º ano: repartir em partes iguais, formar grupos, divisão com resto e problemas, com jogo e gabarito. PDF para imprimir." },
    titulo: "Divide Aí!",
    subtitulo: "Repartir em partes iguais, formar grupos e descobrir o que sobra",
    materia: "mat", ano: "3", tema: 2, nomeTema: "Divisão como repartir e agrupar",
    paginas: 32, preco: "Grátis", checkout: "",
    arquivo: "/apostilas-pdf/divide-ai.pdf", nomeArquivo: "Divide-Ai-Atlas-do-Aprender.pdf",
    viva: "/vivas/divide-ai",
    resumo: "Dividir começa com tampinhas e pratinhos. A criança reparte em partes iguais, descobre quantos grupos cabem numa quantidade, escreve a conta com o sinal ÷ e usa a tabuada para dividir e conferir. Depois entende o que fazer quando sobra (o resto), divide números maiores separando dezenas e unidades e resolve problemas do dia a dia.",
    dentro: ["7 partes com explicação e exercícios: repartir, agrupar, o sinal da divisão, divisão e multiplicação, resto, números maiores e dia a dia", "Erros comuns, exercícios guiados e tabuada para consultar", "5 treinos diários e a leitura O piquenique dos primos", "Pratinhos e fichas para recortar e tabuleiro do jogo Mancala", "Mão na massa, certificado e gabarito"],
    amostras: ["Repartir em partes iguais", "Quantos grupos cabem?", "Divisão com resto", "Jogo: Mancala"],
  },
  {
    slug: "detetives-de-dados",
    seo: { titulo: "Apostila de Tabelas e Gráficos 3º Ano – Matemática PDF", descricao: "Apostila do 3º ano para pesquisar, organizar dados em tabela e fazer gráfico de barras e pictograma, com malha para gráficos e gabarito. PDF para imprimir." },
    titulo: "Detetives de Dados",
    subtitulo: "Pesquisar, organizar em tabela e fazer gráfico de barras",
    materia: "mat", ano: "3", tema: 4, nomeTema: "Tabelas e gráficos",
    paginas: 31, preco: "R$ 9,90", checkout: "https://pay.kiwify.com.br/gIrJyrO",
    resumo: "A criança faz o que um pesquisador faz: pergunta, conta as respostas com risquinhos de 5 em 5, organiza tudo numa tabela e mostra num gráfico de barras desenhado na malha. Depois aprende a ler gráficos e tabelas feitos por outras pessoas, incluindo pictogramas, gráficos de 2 em 2 e tabelas de dupla entrada, e a resolver problemas com esses dados.",
    dentro: ["6 partes com explicação e exercícios: pesquisa, tabela, ler gráfico, fazer gráfico, pictograma e escala, dupla entrada", "Gráficos e tabelas do dia a dia, erros comuns e problemas", "5 treinos diários e a leitura A horta da escola", "Malha quadriculada para gráficos e o jogo Corrida dos dados", "5 pesquisas de verdade para fazer em casa, certificado e gabarito"],
    amostras: ["Perguntar e contar", "Ler um gráfico de barras", "Pictograma e escala", "Jogo: corrida dos dados"],
    viva: "/vivas/detetives-de-dados",
  },
  {
    slug: "pedaco-por-pedaco",
    seo: { titulo: "Apostila de Frações 3º Ano: Metade, Terço e Quarto", descricao: "Apostila de frações para o 3º ano: metade, terço e quarto, partes iguais, comparar frações e frações do dia a dia, com recortes e gabarito. PDF." },
    titulo: "Pedaço por Pedaço",
    subtitulo: "Metade, terço, quarto e as frações do dia a dia",
    materia: "mat", ano: "3", tema: 5, nomeTema: "Frações do dia a dia",
    paginas: 32, preco: "R$ 9,90", checkout: "https://pay.kiwify.com.br/02JsG1b",
    resumo: "Repartir de um jeito justo é o começo das frações. A criança descobre as partes iguais, a metade, o terço, o quarto, o quinto e o décimo, compara pedaços e reparte quantidades, até usar meia dúzia, meio litro e meia hora no dia a dia. Com barra de frações para recortar, dominó e receitas pela metade.",
    dentro: ["6 partes com explicação e exercícios", "Frações no dia a dia, erros comuns e exercícios guiados", "Treino diário de 5 dias", "Barra e discos de frações para recortar, dominó de frações e mão na massa", "Certificado e gabarito"],
    amostras: ["A metade", "Qual pedaço é maior?", "Treino diário", "Dominó de frações"],
    viva: "/vivas/pedaco-por-pedaco",
  },
  {
    slug: "ontem-hoje-e-amanha",
    seo: { titulo: "Apostila de Verbos e Tempos Verbais – Português 4º Ano", descricao: "Apostila de verbos para o 4º ano: passado, presente e futuro para contar o que foi, o que é e o que será, com jogos e gabarito. PDF para imprimir." },
    titulo: "Ontem, Hoje e Amanhã",
    subtitulo: "Verbos e tempos verbais para contar o que foi, o que é e o que será",
    materia: "por", ano: "4", tema: 2, nomeTema: "Verbos e tempos verbais",
    paginas: 35, preco: "R$ 9,90", checkout: "https://pay.kiwify.com.br/lg7p0tR",
    resumo: "O verbo é o coração da frase. A criança descobre o que é verbo (ação, estado e fenômeno da natureza), acha o infinitivo e os grupos -AR, -ER e -IR, faz o verbo combinar com quem pratica a ação e usa passado, presente e futuro, incluindo a diferença entre “brinquei” e “brincava”, os verbos irregulares e o eterno -AM ou -ÃO. No fim, escreve textos sem misturar os tempos. Com cartas de mímica e dados do tempo para montar.",
    dentro: ["8 partes com explicação e exercícios", "Tabelas de conjugação, verbos irregulares e o truque do -AM e -ÃO", "Erros comuns, exercícios guiados e 5 treinos diários", "Leitura original, cartas de mímica e dados do tempo para recortar", "Mão na massa, certificado e gabarito"],
    amostras: ["O que é verbo", "Ontem, hoje e amanhã", "Cantaram ou cantarão?", "Cartas de mímica"],
  },
];

export const apostilaDoTema = (m: Materia, ano: string, tema: number) => APOSTILAS.find((a) => a.materia === m && a.ano === ano && a.tema === tema);
export const anoNome = (ano: string) => (ano === "1" ? "Alfabetização" : `${ano}º ano`);

/** Kits temáticos pagos (datas especiais), sem ligação com um tema das trilhas. Aparecem em "Gerais". */
export type Kit = {
  slug: string;
  titulo: string;
  subtitulo: string;
  paginas: number;
  preco: string;
  checkout: string; // vazio = "Em breve"
  resumo: string;
  dentro: string[];
  amostras: string[];
  publico: string;
  selo: string; // ex.: "Natal"
  comoUsar: string[];
  /** Título e descrição para o Google e texto alternativo da capa, quando diferentes do nome do produto. */
  seo?: { titulo: string; descricao: string; altCapa: string };
  /** Apostilas de férias: o ano revisado, o ano seguinte e os conteúdos de cada matéria (página de vendas própria). */
  ferias?: { revisa: string; prepara: string; por: string[]; mat: string[] };
  /**
   * Vídeo de demonstração real do material (só aparece quando preenchido).
   * src: arquivo em /public (ex.: "/apostilas/ferias-2-ano/demo.mp4") ou link do YouTube (youtube.com/watch?v=… ou youtu.be/…).
   * poster: imagem de capa do vídeo; publicado: data em AAAA-MM-DD (vai para o schema.org).
   */
  video?: { src: string; poster: string; titulo: string; descricao: string; publicado: string };
};

export const KITS: Kit[] = [
  {
    slug: "leitor-30-dias",
    seo: { titulo: "Fluência Leitora em 30 Dias – Programa para Leitor Iniciante", descricao: "Programa de fluência leitora em 30 dias para o leitor iniciante: um texto novo por dia, lido três vezes, com medição semanal. PDF para imprimir.", altCapa: "Capa do programa Leitor em 30 Dias, de fluência leitora" },
    titulo: "Leitor em 30 Dias · Fluência leitora para o leitor iniciante",
    subtitulo: "Programa de 30 dias: um texto novo por dia, lido três vezes, com medição semanal",
    paginas: 37,
    preco: "R$ 24,90",
    checkout: "https://pay.kiwify.com.br/OjdtsKS",
    resumo: "Para a criança que já lê sozinha, mas ainda devagar: o perfil Leitor iniciante do teste de fluência do Atlas. Em 15 minutos por dia, ela lê um texto curto três vezes (ouvindo, junto com o adulto e sozinha), o método de leitura repetida com modelo. Os 24 textos inéditos crescem aos poucos, com contos, poemas, bilhetes, notícias e instruções. A cada 7 dias, uma leitura cronometrada de 1 minuto vai para um gráfico que a criança pinta, e no dia 30 ela refaz o teste no site para comparar.",
    dentro: [
      "Guia para o adulto: o método, como corrigir sem desanimar, o que fazer com trocas de letras e leitura apressada",
      "24 textos inéditos em 4 semanas, de 30 a mais de 90 palavras, com aquecimento, as três leituras e perguntas de conversa",
      "4 medições de palavras corretas por minuto (dias 7, 14, 21 e 28), com contagem de palavras pronta em cada linha",
      "Gráfico de leitura para pintar e quadro da meta do mês",
      "Sarau em família no dia 29, reteste no site no dia 30 e certificado",
    ],
    amostras: ["Um dia de leitura", "A medição de 1 minuto", "Meu gráfico de leitura", "Como ajudar sem desanimar"],
    publico: "Leitor iniciante (em geral do 1º ao 3º ano)",
    selo: "Fluência leitora",
    comoUsar: [
      "Faça antes o teste de fluência gratuito do Atlas e anote as palavras corretas por minuto. Depois, uma página por dia, no mesmo horário: aquecimento, três leituras do texto e uma conversa rápida. São 15 minutos.",
      "Nos dias 7, 14, 21 e 28, a criança lê um texto novo por 1 minuto, e o resultado vai para o gráfico. No dia 30, refaça o teste no site, com a outra versão do texto, e compare.",
    ],
  },
  {
    slug: "primeiras-leituras",
    seo: { titulo: "Primeiras Leituras: Fluência para o Pré-Leitor em 30 Dias", descricao: "30 dias de som das letras, sílabas e primeiras palavras para o pré-leitor, só com palavras que a criança consegue ler. Programa em PDF para imprimir.", altCapa: "Capa do programa Primeiras Leituras, para o pré-leitor" },
    titulo: "Primeiras Leituras · Fluência leitora para o pré-leitor",
    subtitulo: "30 dias de som das letras, sílabas e primeiras palavras, só com palavras que a criança consegue ler",
    paginas: 37,
    preco: "R$ 24,90",
    checkout: "https://pay.kiwify.com.br/TbQIdd8",
    resumo: "Para a criança que ainda está aprendendo a juntar letras e sons: o perfil Pré-leitor do teste de fluência do Atlas. Em 15 minutos por dia, ela aprende um som novo, lê a família silábica, sílabas misturadas, palavras e uma frase feitas só com as letras que já conhece, o ensino fônico sistemático. São 20 sons e dígrafos em 4 semanas, com jogos de revisão e uma primeira história inteira. A cada 7 dias, uma lista de 40 palavras lida em 1 minuto vira uma conquista no gráfico, e no dia 30 ela refaz o teste no site para comparar.",
    dentro: [
      "Guia para o adulto: o método fônico, como dizer o som (e não o nome) da letra, como ajudar a juntar sons e o que fazer com trocas",
      "20 sons em ordem: vogais, M, P, L, T, N, D, B, F, V, S, R, C, G, J, til, CH, NH, LH, QU e GU",
      "Cada dia: dica do som, família silábica, sílabas misturadas, junte e leia, 8 palavras, frase do dia e jogo",
      "3 dias de revisão com bingo de sílabas, leia e ligue e complete a palavra, e a primeira história inteira no dia 27",
      "4 conquistas de 1 minuto com listas de 40 palavras, gráfico para pintar, festa da leitura, reteste e certificado",
    ],
    amostras: ["Um dia: o som do P", "Revisão com bingo de sílabas", "A conquista de 1 minuto", "Como ajudar a juntar os sons"],
    publico: "Pré-leitor (em geral fim da educação infantil e 1º ano)",
    selo: "Fluência leitora",
    comoUsar: [
      "Faça antes o teste de fluência gratuito do Atlas e anote as palavras por minuto. Depois, uma página por dia, no mesmo horário: o som do dia, as sílabas, as palavras, a frase e o jogo. São 15 minutos.",
      "Se a criança travar num som, repita a página no dia seguinte. Nos dias 7, 14, 21 e 28, ela lê uma lista de palavras por 1 minuto e pinta o gráfico. No dia 30, refaça o teste no site e compare.",
    ],
  },
  {
    slug: "leitor-fluente",
    seo: { titulo: "Leitor Fluente: Leitura com Expressão e Compreensão", descricao: "Para a criança que já lê rápido: 30 dias para ler com expressão e entender textos de vários gêneros, com medição semanal. Programa em PDF.", altCapa: "Capa do programa Leitor Fluente, de leitura com expressão" },
    titulo: "Leitor Fluente · Fluência leitora com expressão e compreensão",
    subtitulo: "Para a criança que já lê rápido: ler com expressão e entender textos de vários gêneros",
    paginas: 37,
    preco: "R$ 24,90",
    checkout: "https://pay.kiwify.com.br/NPvb0GR",
    resumo: "Para a criança que já lê com velocidade e precisão: o perfil Leitor fluente do teste de fluência do Atlas. O próximo passo é ler com expressão e entender melhor o que lê. Em 15 a 20 minutos por dia, ela lê um texto inédito três vezes (em silêncio, com expressão e para alguém) e conversa sobre ele em três níveis: o que está no texto, o que dá para concluir e o que ela pensa. São contos, ciência, teatro de leitura em dupla, poemas, notícia, carta, crônica, receita, biografia e fábula.",
    dentro: [
      "Guia para o adulto: leitura em eco, os sinais de pontuação na voz e como conduzir as perguntas de compreensão",
      "24 textos inéditos em 4 semanas: contos, ciência, teatro de leitura, poemas e gêneros do dia a dia",
      "Cada dia: pergunta de antecipação, palavra do dia, dica de expressão, três leituras e três perguntas",
      "4 medições de 1 minuto com escala de expressão de 1 a 4 e reconto (começo, meio, fim e detalhes)",
      "Gráfico de leitura, sarau em família no dia 29, reteste no site no dia 30 e certificado",
    ],
    amostras: ["Um dia: conto", "Teatro de leitura em dupla", "A medição com escala de expressão", "Como ajudar a ler com expressão"],
    publico: "Leitor fluente (em geral do 2º ao 5º ano)",
    selo: "Fluência leitora",
    comoUsar: [
      "Faça antes o teste de fluência gratuito do Atlas. Depois, uma página por dia: imagine o assunto, conheça a palavra do dia, leia o texto três vezes e conversem sobre as três perguntas.",
      "Nos dias 7, 14, 21 e 28, a criança lê um texto novo por 1 minuto, e o adulto marca a expressão de 1 a 4. No dia 30, refaça o teste no site e compare velocidade, expressão e compreensão.",
    ],
  },
  {
    slug: "ferias-1-ano",
    titulo: "Apostila de Férias – Preparação para o 2º Ano",
    subtitulo: "Revisão do 1º ano e preparação para a volta às aulas",
    paginas: 37,
    preco: "R$ 19,90",
    checkout: "https://pay.kiwify.com.br/7I8vrth",
    resumo: "Revisão dos conteúdos do 1º ano de Português e Matemática para a criança chegar ao 2º ano mais preparada, sem esquecer nas férias o que aprendeu. Cada página leva 15 minutos: uma atividade de Português, uma de Matemática, um problema do dia a dia e um desafio de férias para fazer fora do papel. São 8 textos inéditos com perguntas de compreensão, atividades de sílabas, leitura de palavras e frases, ordem alfabética, frases embaralhadas e escrita de nomes e, em Matemática, adição e subtração até 20, sequências, dezenas e unidades, comparação de números e dinheiro. No fim, gabarito completo para o adulto corrigir junto.",
    dentro: [
      "Guia para o adulto: como usar nas férias, como ajudar sem fazer pela criança e o calendário com prêmio",
      "30 páginas temáticas (praia, sorvete, acampamento, estrelas…), cada uma com Português, Matemática e um problema",
      "8 textos inéditos com perguntas de compreensão e atividades de escrita",
      "Matemática do 1º ano: adição e subtração até 20, sequências, dezenas e unidades, comparação de números e dinheiro",
      "Desafios de férias fora do papel, gabarito completo e certificado",
    ],
    amostras: ["Um dia de férias", "Dia de leitura", "Meu calendário de férias", "Como usar o caderno"],
    publico: "Quem terminou o 1º ano e vai para o 2º",
    selo: "Férias",
    comoUsar: [
      "Uma página por dia, de preferência de manhã, antes das brincadeiras. Não precisa ser todo dia: as 30 páginas cabem em 6 semanas de férias.",
      "Corrija junto com a criança usando o gabarito do fim e pinte o calendário a cada dia concluído. Combine um prêmio simbólico para o calendário completo.",
    ],
    seo: {
      titulo: "Apostila de Férias para o 2º Ano – Atividades em PDF",
      descricao: "Apostila de férias com atividades educativas de Português e Matemática para revisar o 1º ano e preparar seu filho para o 2º ano. PDF para imprimir.",
      altCapa: "Apostila de férias com atividades de preparação para o 2º ano",
    },
    ferias: { revisa: "1", prepara: "2", por: ["Leitura de palavras e frases", "Sílabas", "Ordem alfabética", "Frases embaralhadas", "Escrita de nomes"], mat: ["Adição e subtração até 20", "Sequências", "Dezenas e unidades", "Comparação de números", "Dinheiro"] },
  },
  {
    slug: "ferias-2-ano",
    titulo: "Apostila de Férias – Preparação para o 3º Ano",
    subtitulo: "Revisão do 2º ano e preparação para a volta às aulas",
    paginas: 37,
    preco: "R$ 19,90",
    checkout: "https://pay.kiwify.com.br/vS1gPR0",
    resumo: "Revisão dos conteúdos do 2º ano de Português e Matemática para a criança chegar ao 3º ano mais preparada, sem esquecer nas férias o que aprendeu. Cada página leva 15 minutos: uma atividade de Português, uma de Matemática, um problema do dia a dia e um desafio de férias para fazer fora do papel. São 8 textos inéditos com perguntas de compreensão, atividades de R ou RR, S ou SS, pontuação, singular e plural, ordem alfabética e frases embaralhadas e, em Matemática, adição e subtração com contas armadas, tabuada do 2 ao 5, dobro e metade, horas e centenas. No fim, gabarito completo para o adulto corrigir junto.",
    dentro: [
      "Guia para o adulto: como usar nas férias, como ajudar sem fazer pela criança e o calendário com prêmio",
      "30 páginas temáticas (praia, sorvete, acampamento, estrelas…), cada uma com Português, Matemática e um problema",
      "8 textos inéditos com perguntas de compreensão e atividades de escrita",
      "Matemática do 2º ano: adição e subtração com contas armadas, tabuada do 2 ao 5, dobro e metade, horas e centenas",
      "Desafios de férias fora do papel, gabarito completo e certificado",
    ],
    amostras: ["Um dia de férias", "Dia de leitura", "Meu calendário de férias", "Como usar o caderno"],
    publico: "Quem terminou o 2º ano e vai para o 3º",
    selo: "Férias",
    comoUsar: [
      "Uma página por dia, de preferência de manhã, antes das brincadeiras. Não precisa ser todo dia: as 30 páginas cabem em 6 semanas de férias.",
      "Corrija junto com a criança usando o gabarito do fim e pinte o calendário a cada dia concluído. Combine um prêmio simbólico para o calendário completo.",
    ],
    seo: {
      titulo: "Apostila de Férias para o 3º Ano – Atividades em PDF",
      descricao: "Apostila de férias com atividades educativas de Português e Matemática para revisar o 2º ano e preparar seu filho para o 3º ano. PDF para imprimir.",
      altCapa: "Apostila de férias com atividades de preparação para o 3º ano",
    },
    ferias: { revisa: "2", prepara: "3", por: ["R ou RR", "S ou SS", "Pontuação", "Singular e plural", "Ordem alfabética", "Frases embaralhadas"], mat: ["Adição e subtração com contas armadas", "Tabuada do 2 ao 5", "Dobro e metade", "Horas", "Centenas"] },
  },
  {
    slug: "ferias-3-ano",
    titulo: "Apostila de Férias – Preparação para o 4º Ano",
    subtitulo: "Revisão do 3º ano e preparação para a volta às aulas",
    paginas: 37,
    preco: "R$ 19,90",
    checkout: "https://pay.kiwify.com.br/5DdjSI5",
    resumo: "Revisão dos conteúdos do 3º ano de Português e Matemática para a criança chegar ao 4º ano mais preparada, sem esquecer nas férias o que aprendeu. Cada página leva 15 minutos: uma atividade de Português, uma de Matemática, um problema do dia a dia e um desafio de férias para fazer fora do papel. São 8 textos inéditos com perguntas de compreensão, atividades de substantivo e adjetivo, sinônimos e antônimos, Ç ou SS, X ou CH, masculino e feminino e, em Matemática, contas armadas até 1.000, tabuada completa, divisão, frações de quantidades e medidas. No fim, gabarito completo para o adulto corrigir junto.",
    dentro: [
      "Guia para o adulto: como usar nas férias, como ajudar sem fazer pela criança e o calendário com prêmio",
      "30 páginas temáticas (praia, sorvete, acampamento, estrelas…), cada uma com Português, Matemática e um problema",
      "8 textos inéditos com perguntas de compreensão e atividades de escrita",
      "Matemática do 3º ano: contas armadas até 1.000, tabuada completa, divisão, frações de quantidades e medidas",
      "Desafios de férias fora do papel, gabarito completo e certificado",
    ],
    amostras: ["Um dia de férias", "Dia de leitura", "Meu calendário de férias", "Como usar o caderno"],
    publico: "Quem terminou o 3º ano e vai para o 4º",
    selo: "Férias",
    comoUsar: [
      "Uma página por dia, de preferência de manhã, antes das brincadeiras. Não precisa ser todo dia: as 30 páginas cabem em 6 semanas de férias.",
      "Corrija junto com a criança usando o gabarito do fim e pinte o calendário a cada dia concluído. Combine um prêmio simbólico para o calendário completo.",
    ],
    seo: {
      titulo: "Apostila de Férias para o 4º Ano – Atividades em PDF",
      descricao: "Apostila de férias com atividades educativas de Português e Matemática para revisar o 3º ano e preparar seu filho para o 4º ano. PDF para imprimir.",
      altCapa: "Apostila de férias com atividades de preparação para o 4º ano",
    },
    ferias: { revisa: "3", prepara: "4", por: ["Substantivo e adjetivo", "Sinônimos e antônimos", "Ç ou SS", "X ou CH", "Masculino e feminino"], mat: ["Contas armadas até 1.000", "Tabuada completa", "Divisão", "Frações de quantidades", "Medidas"] },
  },
  {
    slug: "ferias-4-ano",
    titulo: "Apostila de Férias – Preparação para o 5º Ano",
    subtitulo: "Revisão do 4º ano e preparação para a volta às aulas",
    paginas: 37,
    preco: "R$ 19,90",
    checkout: "https://pay.kiwify.com.br/P0yR0RU",
    resumo: "Revisão dos conteúdos do 4º ano de Português e Matemática para a criança chegar ao 5º ano mais preparada, sem esquecer nas férias o que aprendeu. Cada página leva 15 minutos: uma atividade de Português, uma de Matemática, um problema do dia a dia e um desafio de férias para fazer fora do papel. São 8 textos inéditos com perguntas de compreensão, atividades de tempos verbais, acentuação, diminutivo e aumentativo, G ou J e sinônimos e, em Matemática, multiplicação e divisão com resto, frações equivalentes, dinheiro com centavos, perímetro e tabuada do 6 ao 9. No fim, gabarito completo para o adulto corrigir junto.",
    dentro: [
      "Guia para o adulto: como usar nas férias, como ajudar sem fazer pela criança e o calendário com prêmio",
      "30 páginas temáticas (praia, sorvete, acampamento, estrelas…), cada uma com Português, Matemática e um problema",
      "8 textos inéditos com perguntas de compreensão e atividades de escrita",
      "Matemática do 4º ano: multiplicação e divisão com resto, frações equivalentes, dinheiro com centavos, perímetro e tabuada do 6 ao 9",
      "Desafios de férias fora do papel, gabarito completo e certificado",
    ],
    amostras: ["Um dia de férias", "Dia de leitura", "Meu calendário de férias", "Como usar o caderno"],
    publico: "Quem terminou o 4º ano e vai para o 5º",
    selo: "Férias",
    comoUsar: [
      "Uma página por dia, de preferência de manhã, antes das brincadeiras. Não precisa ser todo dia: as 30 páginas cabem em 6 semanas de férias.",
      "Corrija junto com a criança usando o gabarito do fim e pinte o calendário a cada dia concluído. Combine um prêmio simbólico para o calendário completo.",
    ],
    seo: {
      titulo: "Apostila de Férias para o 5º Ano – Atividades em PDF",
      descricao: "Apostila de férias com atividades educativas de Português e Matemática para revisar o 4º ano e preparar seu filho para o 5º ano. PDF para imprimir.",
      altCapa: "Apostila de férias com atividades de preparação para o 5º ano",
    },
    ferias: { revisa: "4", prepara: "5", por: ["Tempos verbais", "Acentuação", "Diminutivo e aumentativo", "G ou J", "Sinônimos"], mat: ["Multiplicação e divisão com resto", "Frações equivalentes", "Dinheiro com centavos", "Perímetro", "Tabuada do 6 ao 9"] },
  },
  {
    slug: "ferias-5-ano",
    titulo: "Apostila de Férias – Preparação para o 6º Ano",
    subtitulo: "Revisão do 5º ano e preparação para a volta às aulas",
    paginas: 37,
    preco: "R$ 19,90",
    checkout: "https://pay.kiwify.com.br/7bQ3YeD",
    resumo: "Revisão dos conteúdos do 5º ano de Português e Matemática para a criança chegar ao 6º ano mais preparada, sem esquecer nas férias o que aprendeu. Cada página leva 15 minutos: uma atividade de Português, uma de Matemática, um problema do dia a dia e um desafio de férias para fazer fora do papel. São 8 textos inéditos com perguntas de compreensão, atividades de mas e mais, mal e mau, por que e porque, pronomes, concordância e coletivos e, em Matemática, multiplicação e divisão maiores, números decimais, porcentagem, frações, área e média. No fim, gabarito completo para o adulto corrigir junto.",
    dentro: [
      "Guia para o adulto: como usar nas férias, como ajudar sem fazer pela criança e o calendário com prêmio",
      "30 páginas temáticas (praia, sorvete, acampamento, estrelas…), cada uma com Português, Matemática e um problema",
      "8 textos inéditos com perguntas de compreensão e atividades de escrita",
      "Matemática do 5º ano: multiplicação e divisão maiores, números decimais, porcentagem, frações, área e média",
      "Desafios de férias fora do papel, gabarito completo e certificado",
    ],
    amostras: ["Um dia de férias", "Dia de leitura", "Meu calendário de férias", "Como usar o caderno"],
    publico: "Quem terminou o 5º ano e vai para o 6º",
    selo: "Férias",
    comoUsar: [
      "Uma página por dia, de preferência de manhã, antes das brincadeiras. Não precisa ser todo dia: as 30 páginas cabem em 6 semanas de férias.",
      "Corrija junto com a criança usando o gabarito do fim e pinte o calendário a cada dia concluído. Combine um prêmio simbólico para o calendário completo.",
    ],
    seo: {
      titulo: "Apostila de Férias para o 6º Ano – Atividades em PDF",
      descricao: "Apostila de férias com atividades educativas de Português e Matemática para revisar o 5º ano e preparar seu filho para o 6º ano. PDF para imprimir.",
      altCapa: "Apostila de férias com atividades de preparação para o 6º ano",
    },
    ferias: { revisa: "5", prepara: "6", por: ["Mas e mais", "Mal e mau", "Por que e porque", "Pronomes", "Concordância", "Coletivos"], mat: ["Multiplicação e divisão maiores", "Números decimais", "Porcentagem", "Frações", "Área", "Média"] },
  },
  {
    slug: "rapunzel-olimpiada",
    seo: { titulo: "Rapunzel: Preparação para a Olimpíada de Literatura Mirim", descricao: "Kit de preparação para a Olimpíada de Literatura, categoria Mirim: o conto Rapunzel estudado cena por cena, mapa para a prova e dois simulados.", altCapa: "Capa do kit Rapunzel de preparação para a Olimpíada de Literatura" },
    titulo: "Rapunzel · Kit de preparação para a Olimpíada de Literatura (Mirim)",
    subtitulo: "O conto dos Irmãos Grimm (edição de 1857) estudado cena por cena, com mapa para a prova com consulta e dois simulados",
    paginas: 25,
    preco: "R$ 14,90",
    checkout: "https://pay.kiwify.com.br/k30RmtV",
    resumo: "Para a criança que vai fazer a Olimpíada de Literatura na categoria Mirim, cuja obra é Rapunzel, dos Irmãos Grimm, na edição de 1857. A prova permite consultar o texto, então ganha quem sabe onde está cada coisa: o kit traz o mapa das 8 cenas com a página do texto de referência, os personagens, os detalhes que costumam virar pergunta, vocabulário, leitura guiada, atividades e dois simulados de 25 questões com gabarito comentado. Feito para usar junto com o texto oficial publicado pela olimpíada. Material independente, sem vínculo com a organização.",
    dentro: [
      "Guia para o adulto, plano de estudo de 7 dias e seis estratégias para a prova com consulta",
      "Mapa das 8 cenas com a página do texto de referência, personagens e os detalhes que valem pontos",
      "Vocabulário, leitura guiada em 4 partes, linha do tempo, verdadeiro ou falso e quem disse",
      "Não confunda: o conto e o filme Enrolados",
      "2 simulados de 25 questões no formato da prova (múltipla escolha, verdadeiro ou falso e ligar; 1.000 pontos cada), gabarito comentado com a página de cada resposta, lista do dia da prova e certificado",
    ],
    amostras: ["O mapa das 8 cenas", "Os detalhes que valem pontos", "Simulado", "Estratégias para a prova com consulta"],
    publico: "Categoria Mirim (até 12 anos)",
    selo: "Olimpíada",
    comoUsar: [
      "Imprima o texto de referência publicado pela olimpíada e use o kit ao lado dele. Siga o plano de 7 dias: leitura, mapa das cenas, leitura guiada, atividades e os dois simulados cronometrados.",
      "Corrija junto com a criança usando o gabarito comentado, que mostra a página do texto onde está cada resposta. Material independente, sem vínculo com a Olimpíada de Literatura.",
    ],
  },
  {
    slug: "duende-tico",
    seo: { titulo: "Calendário do Advento para Imprimir: Missão do Duende Tico", descricao: "Calendário do Advento para crianças de 6 a 10 anos: um cartão por dia até o Natal e uma caça ao presente na noite de 24. PDF para imprimir.", altCapa: "Capa do calendário do Advento A Grande Missão do Duende Tico" },
    titulo: "A Grande Missão do Duende Tico",
    subtitulo: "Calendário do Advento e caça ao presente de Natal",
    paginas: 31,
    preco: "R$ 19,90",
    checkout: "https://pay.kiwify.com.br/AjOvx3A",
    resumo: "De 1º a 24 de dezembro, o Duende Tico deixa um cartão por dia com uma atividade curta e uma letra. As letras formam a Frase Secreta. Na noite de Natal, ele esconde um presente pela casa e esquece onde: as crianças seguem 6 pistas, juntam os 4 números do cadeado e dizem a frase para abrir a caixa. No caminho, leem, contam, fazem experimentos, criam e praticam gentileza.",
    dentro: [
      "24 cartões do Advento, com atividades de 10 a 20 minutos de Português, Matemática, Ciências, arte, jogo e gentileza",
      "Guia dos 24 dias para a família, com o que fazer, o que precisa e a letra de cada dia",
      "Painel da Frase Secreta e folhas dos dias (corrente do Natal, problemas, rimas e entrevista)",
      "Caça ao presente com 6 estações passo a passo: biscoitos, gelo, sinos, equilíbrio, código e pegadas de rena",
      "Cartas do Tico, 6 pistas, tabela secreta, código do cadeado, faixa, certificados e bilhete final",
    ],
    amostras: ["Os 24 dias numa página", "Cartões do Advento", "O painel da Frase Secreta", "Cartões de pista da caça"],
    publico: "6 a 10 anos",
    selo: "Natal",
    comoUsar: [
      "Imprima no fim de novembro, recorte os cartões e esconda um por dia (varal de envelopes, saquinhos ou uma caixa). Cada atividade leva de 10 a 20 minutos e usa coisas de casa.",
      "Na véspera de Natal, siga o guia da caça: em cerca de 1 hora, as crianças encontram o presente. O único item que talvez precise comprar é um cadeado de números.",
    ],
  },
];

/** Materiais gratuitos que aparecem na vitrine, antes das apostilas pagas. */
export type Gratuito = {
  slug: string;
  titulo: string;
  subtitulo: string;
  paginas: number;
  arquivo: string; // caminho do PDF em /public
  nomeArquivo: string;
  resumo: string;
  dentro: string[];
  amostras: string[];
  publico?: string; // etiqueta de público (padrão: "Todas as séries")
  comoUsar?: string[]; // parágrafos de "Como usar" (padrão: texto do Caderno de Conversa)
  // Treinos diários: material ligado a um tema da trilha e a uma apostila (aparece no filtro da matéria e na página do tema)
  materia?: Materia;
  ano?: string;
  tema?: number;
  apostila?: string;
  oferta?: string; // kit pago indicado na página deste material (slug em KITS)
  foraDoAr?: boolean; // guardado aqui, mas não aparece no site (ex.: material de uma data que já passou)
  /** Título e descrição para o Google (opcional). */
  seo?: { titulo: string; descricao: string };
};

const TODOS_GRATUITOS: Gratuito[] = [
  {
    slug: "treino-t-ou-d",
    seo: { titulo: "Atividades Troca de T e D – 30 Folhas Grátis para Imprimir", descricao: "30 folhas para a criança parar de trocar o T pelo D: o truque da mão na garganta, pares de palavras, ditados e frases. PDF grátis com gabarito." },
    titulo: "Treino Diário · T ou D?",
    subtitulo: "30 folhas para parar de trocar o T pelo D, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-t-ou-d.pdf",
    nomeArquivo: "Treino-Diario-T-ou-D-Atlas-do-Aprender.pdf",
    resumo: "Para a criança que escreve “pado” no lugar de “pato” ou “tente” no lugar de “dente”. T e D são feitos com a boca na mesma posição: só muda a voz. O treino ensina a sentir a diferença com a mão na garganta, depois a ouvir com pares mínimos (gato e gado, tia e dia, roda e rota) e por fim a escrever certo em palavras, frases e numa pequena história.",
    dentro: ["30 folhas em 3 níveis, de 3 a 10 minutos cada", "O truque da mão na garganta: D vibra, T só sopra", "Pares mínimos para ouvir, ler e escrever (gato e gado, tia e dia, roda e rota)", "T e D no começo e no meio da palavra, sílabas, ditados e frases malucas", "Registro de progresso, certificado e gabarito"],
    amostras: ["Mão na garganta", "O adulto diz, você circula", "Uma letra muda tudo", "Frases malucas"],
    publico: "Alfabetização",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos. Antes de começar, a criança põe a mão no pescoço e fala “ddddd” (vibra) e “ttttt” (não vibra, só sai ar). Use esse truque sempre que ela ficar em dúvida.",
      "Nas folhas de ouvir e de ditado, fale normalmente, sem exagerar o som. Passe para a próxima folha quando ela fizer com no máximo 1 erro. Se a troca também aparece na fala ou continua forte depois do 2º ano, vale procurar um fonoaudiólogo.",
    ],
    materia: "por", ano: "1", tema: 2,
  },
  {
    slug: "treino-ouvir-as-letras",
    seo: { titulo: "Atividades do Alfabeto e Som das Letras – 30 Folhas", descricao: "30 folhas curtas para conhecer o alfabeto e o som de cada letra, uma por dia. Treino diário que vem com a apostila Ouvir as Letras, em PDF." },
    titulo: "Treino Diário · Ouvir as Letras",
    subtitulo: "30 folhas para conhecer o alfabeto e o som das letras, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-ouvir-as-letras.pdf",
    nomeArquivo: "Treino-Diario-Ouvir-as-Letras-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com correção até acertar tudo. Começa traçando as vogais e as consoantes e caçando letras, passa por ligar maiúscula e minúscula, achar a primeira letra de cada figura e a ordem do alfabeto, e termina completando, contando e copiando palavras.",
    dentro: ["30 folhas em 3 níveis, de 5 a 10 minutos cada", "Traçado de todas as letras, maiúsculas e minúsculas", "Som inicial com figuras, para quem ainda não lê", "Ordem do alfabeto, letras parecidas (b, d, p, q) e primeiras palavras", "Registro de progresso, certificado e gabarito"],
    amostras: ["Com que vogal começa?", "As letras B, C e D", "Que letra começa?", "Complete a palavra"],
    publico: "Alfabetização",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos. O adulto lê a instrução e, nas folhas com figuras, diz o nome de cada uma (está escrito pequeno embaixo). A criança responde circulando, ligando, traçando ou escrevendo.",
      "Passe para a próxima folha quando ela fizer com no máximo 1 erro e sem muita ajuda. Se não deu, repita a mesma folha em outro dia: é assim que a letra e o som ficam automáticos.",
    ],
    materia: "por", ano: "1", tema: 2, apostila: "ouvir-as-letras",
  },
  {
    slug: "treino-escrever-o-nome",
    seo: { titulo: "Atividades para Escrever o Nome – 30 Folhas de Alfabetização", descricao: "30 folhas para escrever o próprio nome e as primeiras palavras, uma por dia. Treino diário que vem com a apostila Escrever o Nome, em PDF." },
    titulo: "Treino Diário · Escrever o Nome",
    subtitulo: "30 folhas para escrever o nome e as primeiras palavras, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-escrever-o-nome.pdf",
    nomeArquivo: "Treino-Diario-Escrever-o-Nome-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com correção até acertar tudo. Começa no próprio nome (escrever com e sem modelo, achar nomes iguais, contar e comparar letras), passa por ouvir os pedaços e os sons das palavras e completar o que falta, e termina escrevendo de verdade: palavras sem apoio, ditado, lista, etiquetas, frases e um bilhete.",
    dentro: ["30 folhas em 3 níveis, de 5 a 10 minutos cada", "O próprio nome e os nomes da família", "Pedaços, vogais, consoantes e sílabas que faltam, com figuras", "Ditado, lista, etiquetas, frases e bilhete", "Registro de progresso, certificado e gabarito"],
    amostras: ["Ache o nome igual", "Quantos pedaços?", "Escreva a palavra", "Complete a frase"],
    publico: "Alfabetização",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos. O adulto lê a instrução e, nas folhas com figuras, diz o nome de cada uma (está escrito pequeno embaixo). Deixe o nome da criança escrito num papel perto da mesa, como modelo.",
      "Passe para a próxima folha quando ela fizer com no máximo 1 erro e sem muita ajuda. Nas folhas de escrita livre (ditado, lista, bilhete), não conte erros de ortografia: observe se ela já escreve todos os sons e mostre primeiro o que ela acertou.",
    ],
    materia: "por", ano: "1", tema: 3, apostila: "escrever-o-nome",
  },
  {
    slug: "treino-ler-o-que-eu-sei",
    seo: { titulo: "Atividades de Primeiras Leituras – 30 Folhas para Imprimir", descricao: "30 folhas de primeiras leituras com parlendas, cantigas e listas, uma por dia. Treino diário que vem com a apostila Ler o que Eu Sei, em PDF." },
    titulo: "Treino Diário · Ler o que Eu Sei",
    subtitulo: "30 folhas para as primeiras leituras, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-ler-o-que-eu-sei.pdf",
    nomeArquivo: "Treino-Diario-Ler-o-que-Eu-Sei-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com correção até acertar tudo. Começa lendo com o dedo parlendas e cantigas que a criança sabe de cor (contar as palavras dos versos, achar palavras iguais, completar versos), passa pelas pistas para ler (a primeira letra, palavras parecidas, rimas, versos em ordem e listas) e termina lendo sozinha frases, perguntas e textos curtos novos.",
    dentro: ["30 folhas em 3 níveis, de 5 a 10 minutos cada", "Parlendas e cantigas para ler apontando", "Palavras parecidas, rimas, versos em ordem e listas", "Frases, perguntas de sim ou não e dois textos novos", "Registro de progresso, certificado e gabarito"],
    amostras: ["Batatinha com o dedo", "Qual palavra está escrita?", "Versos em ordem: Borboletinha", "A pipa do Leo"],
    publico: "Alfabetização",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos. Quando a folha tiver parlenda ou cantiga, recitem ou cantem juntos antes, e o dedo vai sempre junto com a voz. Nas folhas com figuras, o nome de cada uma está escrito pequeno embaixo.",
      "Passe para a próxima folha quando ela fizer com no máximo 1 erro e sem muita ajuda. Ao corrigir, pergunte “como você descobriu?” e elogie a pista que ela usou: a primeira letra, o tamanho ou a rima.",
    ],
    materia: "por", ano: "1", tema: 4, apostila: "ler-o-que-eu-sei",
  },
  {
    slug: "treino-brincar-com-as-palavras",
    seo: { titulo: "Atividades de Rimas e Sílabas – 30 Folhas Grátis", descricao: "30 folhas de consciência fonológica para a alfabetização: rimas, sílabas e sons, poucos minutos por dia. PDF grátis para imprimir, com gabarito." },
    titulo: "Treino Diário · Brincar com as Palavras",
    subtitulo: "30 folhas de rimas, sílabas e sons, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-brincar-com-as-palavras.pdf",
    nomeArquivo: "Treino-Diario-Brincar-com-as-Palavras-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtinhas para treinar o ouvido antes de ler: o adulto lê a instrução e diz o nome das figuras, e a criança responde circulando, pintando ou ligando. Começa nas rimas, passa por bater palmas nas sílabas e juntar pedaços, e termina no primeiro som das palavras, em trava-línguas e na troca de sons.",
    dentro: ["30 folhas em 3 níveis, de 3 a 7 minutos cada", "Tudo com figuras: não precisa saber ler", "Rimas, sílabas, primeiro som e palavras na frase", "Jogo da memória das rimas para recortar", "Registro de progresso, certificado e gabarito"],
    amostras: ["O que rima?", "Uma ou duas palmas?", "O primeiro som", "Jogo da memória das rimas"],
    publico: "Alfabetização",
    comoUsar: [
      "Uma folha por dia, de 3 a 7 minutos. O adulto lê a instrução e diz o nome de cada figura (está escrito pequeno embaixo dela); a criança responde falando, circulando, pintando ou ligando.",
      "Passe para a próxima folha quando ela fizer com no máximo 1 erro e sem muita ajuda. Se não deu, repita a mesma folha em outro dia: é um treino do ouvido, e cada criança tem o seu tempo.",
    ],
    materia: "por", ano: "1", tema: 1, apostila: "brincar-com-as-palavras",
  },
  {
    slug: "treino-nomear-e-descrever",
    seo: { titulo: "Atividades de Substantivos e Adjetivos 3º Ano – 30 Folhas", descricao: "30 folhas de substantivos e adjetivos para o 3º ano, uma por dia. Treino diário que vem com a apostila Nomear e Descrever, em PDF." },
    titulo: "Treino Diário · Nomear e Descrever",
    subtitulo: "30 folhas de substantivos e adjetivos, uma por dia",
    paginas: 36,
    arquivo: "/treinos/treino-nomear-e-descrever.pdf",
    nomeArquivo: "Treino-Diario-Nomear-e-Descrever-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com tempo-meta e correção até acertar tudo. Começa achando substantivos e usando a letra maiúscula, treina o plural e o feminino de cada tipo de palavra, uma regra por folha, e termina com adjetivos, concordância e a descrição de um personagem.",
    dentro: ["30 folhas em 3 níveis, cada uma com tempo-meta", "Comum e próprio, maiúscula e coletivos", "Plural de cada tipo de palavra e feminino, uma regra por folha", "Adjetivos, contrários, concordância e descrição", "Registro de progresso, certificado e gabarito"],
    amostras: ["Comum ou próprio?", "Plural das palavras em -ão", "O adjetivo acompanha", "Descreva um personagem"],
    publico: "3º ano",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos, de preferência no mesmo horário. A criança anota a hora de início e de fim; o adulto corrige com o gabarito e ela refaz o que errou até a folha ficar toda certa.",
      "Só passe para a próxima folha quando ela fizer dentro do tempo-meta e com no máximo 1 erro. Se não deu, imprima a mesma folha e repita no dia seguinte: é assim que a regra fica automática.",
    ],
    materia: "por", ano: "3", tema: 5, apostila: "nomear-e-descrever",
  },
  {
    slug: "treino-contar-ate-cem",
    seo: { titulo: "Atividades de Números até 100 – 1º Ano, 30 Folhas", descricao: "30 folhas de contagem e números até 100 para o 1º ano, em pequenos passos, uma por dia. Treino diário que vem com a apostila Contar até Cem." },
    titulo: "Treino Diário · Contar até Cem",
    subtitulo: "30 folhas de exercícios em pequenos passos, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-contar-ate-cem.pdf",
    nomeArquivo: "Treino-Diario-Contar-ate-Cem-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com tempo-meta e correção até acertar tudo. A ajuda vai diminuindo em passos bem pequenos: contar e escrever até 30, completar o Quadro dos 100, contar de 2 em 2, de 5 em 5 e de 10 em 10, comparar e separar dezenas e unidades.",
    dentro: ["30 folhas em 3 níveis, cada uma com tempo-meta", "Exemplo no topo sempre que o exercício é novo", "Quadro dos 100 com cada vez menos ajuda", "Registro de progresso e certificado", "Gabarito completo"],
    amostras: ["Quadros de dez", "Quadro dos 100", "Contar de 5 em 5", "Registro de progresso"],
    publico: "Alfabetização",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos, de preferência no mesmo horário. A criança anota a hora de início e de fim; o adulto corrige com o gabarito e ela refaz o que errou até a folha ficar toda certa.",
      "Só passe para a próxima folha quando ela fizer dentro do tempo-meta e com no máximo 1 erro. Se não deu, imprima a mesma folha e repita no dia seguinte: é assim que a matéria fica automática.",
    ],
    materia: "mat", ano: "1", tema: 1, apostila: "contar-ate-cem",
  },
  {
    slug: "treino-cem-dez-e-um",
    seo: { titulo: "Atividades de Valor Posicional 2º Ano – 30 Folhas Grátis", descricao: "30 folhas para imprimir: dezenas, centenas, decompor e comparar números até 999. Treino diário do 2º ano em PDF grátis, com gabarito." },
    titulo: "Treino Diário · Cem, Dez e Um",
    subtitulo: "30 folhas de dezenas, centenas e valor posicional, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-cem-dez-e-um.pdf",
    nomeArquivo: "Treino-Diario-Cem-Dez-e-Um-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com tempo-meta e correção até acertar tudo. Começa contando montinhos de 10, barras e cubinhos e escrevendo números até 99; passa pela centena, pelo zero que guarda o lugar, pelo valor de cada algarismo e por compor e decompor números até 999; e termina comparando, ordenando, completando a reta numérica, fazendo trocas, contando dinheiro e resolvendo charadas.",
    dentro: ["30 folhas em 3 níveis, de 3 a 8 minutos cada", "Dezenas e unidades: montinhos de 10, barras e cubinhos, quadro, extenso e sequências", "A centena: material dourado, o zero, quanto vale cada algarismo, compor e decompor", "Comparar e trocar: maior e menor, vizinhos, ordem, reta numérica, dinheiro e charadas", "Registro de progresso, certificado e gabarito"],
    amostras: ["Montinhos de 10", "Placas, barras e cubinhos", "Quanto vale?", "Maior, menor ou igual"],
    publico: "2º ano",
    comoUsar: [
      "Uma folha por dia, de 3 a 8 minutos, de preferência no mesmo horário. Deixe por perto o material dourado ou as fichas da apostila: usar o material não é colar, é como se aprende. A criança anota a hora de início e de fim, e o adulto corrige junto com o gabarito.",
      "Passe para a próxima folha quando ela fizer dentro do tempo-meta e com no máximo 1 erro. Se não deu, monte os números com o material dourado, conte junto e repita a folha no dia seguinte.",
    ],
    materia: "mat", ano: "2", tema: 1, apostila: "cem-dez-e-um",
  },
  {
    slug: "treino-tabuada-sem-decoreba",
    seo: { titulo: "Atividades de Tabuada 3º Ano para Imprimir – 30 Folhas", descricao: "30 folhas de tabuada e multiplicação para treinar poucos minutos por dia: tabuadas do 2, 3, 4, 5 e 10, problemas e charadas. PDF grátis com gabarito." },
    titulo: "Treino Diário · Tabuada sem Decoreba",
    subtitulo: "30 folhas de multiplicação e tabuada, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-tabuada-sem-decoreba.pdf",
    nomeArquivo: "Treino-Diario-Tabuada-sem-Decoreba-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com tempo-meta e correção até acertar tudo. Começa entendendo a multiplicação (grupos iguais, soma de parcelas, linhas e colunas, ordem trocada, dobro e triplo) e as tabuadas do 2, 5 e 10; passa pelas tabuadas do 4 e do 3, pela tabela, pelo número escondido e por contas misturadas; e termina usando estratégias (quebrar em partes, conta vizinha), retângulos na malha, problemas de grupos, fileiras e dinheiro e charadas.",
    dentro: ["30 folhas em 3 níveis, de 3 a 8 minutos cada", "Entender: grupos iguais, soma de parcelas, linhas e colunas, ordem trocada, dobro, triplo e tabuadas do 2, 5 e 10", "As tabuadas: do 4 pelo dobro do dobro, do 3 pelo dobro e mais um, tabela, número escondido e contas misturadas", "Usar: quebrar em partes, conta vizinha, malha, problemas, comparar e charadas", "Registro de progresso, certificado e gabarito"],
    amostras: ["Grupos iguais", "Tabuada do 4: dobro do dobro", "Complete a tabela", "Retângulos na malha"],
    publico: "3º ano",
    comoUsar: [
      "Uma folha por dia, de 3 a 8 minutos, de preferência no mesmo horário. No começo vale desenhar grupos, usar a malha ou contar nos dedos; com o tempo, a resposta vem de cabeça. A criança anota a hora de início e de fim, e o adulto corrige junto com o gabarito.",
      "Passe para a próxima folha quando ela fizer dentro do tempo-meta e com no máximo 1 erro. Se errar, pergunte “quantos grupos? quantos em cada?” e deixe que ela desenhe antes de corrigir.",
    ],
    materia: "mat", ano: "3", tema: 1, apostila: "tabuada-sem-decoreba",
  },
  {
    slug: "treino-detetive-da-ortografia",
    seo: { titulo: "Exercícios de Ortografia 3º Ano – 30 Folhas R/RR, S/SS, M/N", descricao: "30 folhas de exercícios de ortografia para imprimir: R ou RR, S ou SS, M ou N, ditados, frases e textos para revisar. 3º ano, PDF grátis com gabarito." },
    titulo: "Treino Diário · Detetive da Ortografia",
    subtitulo: "30 folhas de R/RR, S/SS e M/N, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-detetive-da-ortografia.pdf",
    nomeArquivo: "Treino-Diario-Detetive-da-Ortografia-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com correção até acertar tudo. Começa ouvindo se o R é forte ou fraco e se o S soa como S ou como Z e escolhendo entre R e RR, S e SS, M e N; passa por escrever nomes de figuras, diminutivos, corrigir palavras, separar por regra e um ditado; e termina com textos para completar, bilhete e placas com erros, frases com pares que mudam o sentido, lista do mercado, adivinhas e a revisão de um texto da própria criança.",
    dentro: ["30 folhas em 3 níveis, de 3 a 10 minutos cada", "Ouvir e escolher: som forte ou fraco, R ou RR, som de S ou de Z, S ou SS, M ou N", "Escrever palavras: figuras, diminutivos, corrigir, separar por regra e ditado", "Frases e textos: completar, caçar erros, placas, adivinhas e meu texto revisado", "Registro de progresso, certificado e gabarito com as palavras do ditado"],
    amostras: ["Som forte ou fraco?", "S ou SS?", "Nomes com S e SS", "Detetive de placas"],
    publico: "3º ano",
    comoUsar: [
      "Uma folha por dia, de 3 a 10 minutos, de preferência no mesmo horário. Antes de escrever, a criança fala a palavra baixinho: a ortografia começa no ouvido. Nas folhas de ditado, o adulto lê as palavras e frases que estão no gabarito.",
      "Passe para a próxima folha quando ela fizer com no máximo 1 erro. Na correção, pergunte “que som você ouviu?” e “quem são as letras vizinhas?” antes de mostrar a resposta.",
    ],
    materia: "por", ano: "3", tema: 1, apostila: "detetive-da-ortografia",
  },
  {
    slug: "treino-tres-jeitos-de-dizer-metade",
    seo: { titulo: "Atividades de Porcentagem e Decimais 5º Ano – 30 Folhas", descricao: "30 folhas para treinar frações, decimais e porcentagem no 5º ano: décimos, centésimos, 10%, 25% e 50%, descontos e gráficos. PDF grátis com gabarito." },
    titulo: "Treino Diário · Três Jeitos de Dizer Metade",
    subtitulo: "30 folhas de frações, decimais e porcentagem, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-tres-jeitos-de-dizer-metade.pdf",
    nomeArquivo: "Treino-Diario-Tres-Jeitos-de-Dizer-Metade-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com tempo-meta e correção até acertar tudo. Começa nas frações e decimais (fração pintada, de quantidade e como divisão, décimos, centésimos, reais e centavos, comparar e ordenar); passa pelos três jeitos de escrever o mesmo número e pelo cálculo de 10%, 25%, 50%, 75%, 20% e 5%; e termina com problemas de desconto, pesquisas, receitas, gráficos de setores, certo ou errado e charadas.",
    dentro: ["30 folhas em 3 níveis, de 3 a 10 minutos cada", "Frações e decimais: fração pintada, de quantidade e como divisão, décimos, centésimos, dinheiro, comparar e ordenar", "Os três jeitos: fração, decimal e porcentagem, grade de 100 e porcentagens de cabeça", "Problemas: descontos, qual vale mais, pesquisas, receitas, gráfico de setores e charadas", "Registro de progresso, certificado e gabarito"],
    amostras: ["Que fração está pintada?", "Os três jeitos", "Calcular porcentagens", "Gráfico de setores"],
    publico: "5º ano",
    comoUsar: [
      "Uma folha por dia, de 3 a 10 minutos, de preferência no mesmo horário. Deixe moedas por perto: ler 0,45 como “45 centavos” ajuda a comparar e a entender os decimais. O adulto corrige junto com o gabarito.",
      "Passe para a próxima folha quando ela fizer dentro do tempo-meta e com no máximo 1 erro. Nos problemas de desconto, peça sempre para conferir se a resposta é o desconto ou o preço final.",
    ],
    materia: "mat", ano: "5", tema: 1, apostila: "tres-jeitos-de-dizer-metade",
  },
  {
    slug: "treino-contas-grandes-sem-medo",
    seo: { titulo: "Atividades de Multiplicação e Divisão 4º Ano – 30 Folhas", descricao: "30 folhas para treinar contas grandes no 4º ano: vezes 10 e 100, conta armada, divisão na chave, proporção e problemas. PDF grátis com gabarito." },
    titulo: "Treino Diário · Contas Grandes sem Medo",
    subtitulo: "30 folhas de multiplicação e divisão com números maiores, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-contas-grandes-sem-medo.pdf",
    nomeArquivo: "Treino-Diario-Contas-Grandes-sem-Medo-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com tempo-meta e correção até acertar tudo. Começa no cálculo mental (vezes e dividido por 10 e 100, dezenas exatas, separar em partes, dobro e metade, proporção); passa pelas contas armadas de multiplicar, pelo método da grade e pela divisão por estimativa e na chave; e termina com problemas de proporção, encarte do mercado, estimativa, o que fazer com o resto, dois passos e charadas.",
    dentro: ["30 folhas em 3 níveis, de 3 a 10 minutos cada", "Cálculo mental: vezes e dividido por 10 e 100, dezenas exatas, separar em partes, dobro, metade e proporção", "Contas armadas: multiplicação, método da grade, divisão por estimativa e na chave, conferir e número escondido", "Problemas: proporção, encarte, estimar, o resto, dois passos, qual conta resolve e charadas", "Registro de progresso, certificado e gabarito"],
    amostras: ["Separar em partes", "Multiplicação armada", "Divisão na chave", "O encarte do mercado"],
    publico: "4º ano",
    comoUsar: [
      "Uma folha por dia, de 3 a 10 minutos, de preferência no mesmo horário. Antes de cada conta grande, a criança faz uma estimativa (“dá mais ou menos quanto?”); depois confere se o resultado ficou perto. O adulto corrige junto com o gabarito.",
      "Passe para a próxima folha quando ela fizer dentro do tempo-meta e com no máximo 1 erro. Se a conta armada der errado, refaça separando em partes e compare os dois caminhos.",
    ],
    materia: "mat", ano: "4", tema: 1, apostila: "contas-grandes-sem-medo",
  },
  {
    slug: "treino-versos-de-bolso",
    seo: { titulo: "Atividades de Poesia 3º Ano – 30 Folhas Grátis", descricao: "30 folhas de poesia para o 3º ano: rima, ritmo, imagem, acrósticos e quadrinhas, até escrever um poema. PDF grátis para imprimir, com gabarito." },
    titulo: "Treino Diário · Versos de Bolso",
    subtitulo: "30 folhas de rima, ritmo, imagem e poemas, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-versos-de-bolso.pdf",
    nomeArquivo: "Treino-Diario-Versos-de-Bolso-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com correção até acertar tudo. Começa reconhecendo poema e prosa, versos e estrofes, rimas e esquemas de rima, onomatopeias, aliterações, comparações e metáforas; passa por ler poemas, bater o ritmo, achar o refrão, entender o que o poeta quis dizer, pôr versos em ordem e preparar uma declamação; e termina escrevendo rimas, comparações, metáforas, acrósticos, quadrinhas, classificados poéticos e um poema inteiro.",
    dentro: ["30 folhas em 3 níveis, de 3 a 12 minutos cada", "Reconhecer: poema ou prosa, versos, estrofes, rimas, onomatopeia, aliteração, comparação e metáfora", "Ler e analisar: ritmo, refrão, imagens, versos em ordem, acrósticos, classificados e o mapa da leitura", "Escrever: rimas, comparações, metáforas, acróstico, quadrinha, classificado e um poema inteiro", "Registro de progresso, certificado e gabarito"],
    amostras: ["Rima ou não rima?", "Comparação, metáfora ou vida?", "O que o poeta quis dizer?", "Complete com uma rima"],
    publico: "3º ano",
    comoUsar: [
      "Uma folha por dia, de 3 a 12 minutos, de preferência no mesmo horário. A criança já lê sozinha; nas folhas de rima e de ritmo, ela fala as palavras em voz alta antes de marcar. O adulto acompanha e corrige junto, com o gabarito.",
      "Passe para a próxima folha quando ela fizer com no máximo 1 erro. No nível C (escrever), há muitas respostas certas: confira se ela usou o recurso pedido (rima, comparação, acróstico) e leia o poema em voz alta junto com ela.",
    ],
    materia: "por", ano: "3", tema: 4, apostila: "versos-de-bolso",
  },
  {
    slug: "treino-textos-do-dia-a-dia",
    seo: { titulo: "Atividades de Notícia, Carta e Receita 4º Ano – Grátis", descricao: "30 folhas de gêneros textuais para o 4º ano: ler e escrever notícia, carta e receita, uma por dia. PDF grátis para imprimir, com gabarito." },
    titulo: "Treino Diário · Textos do Dia a Dia",
    subtitulo: "30 folhas de notícia, carta e receita, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-textos-do-dia-a-dia.pdf",
    nomeArquivo: "Treino-Diario-Textos-do-Dia-a-Dia-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com correção até acertar tudo. Começa reconhecendo o gênero, a função e as partes de cada texto (fato e opinião, formal e informal, jeito de receita), passa por ler e analisar notícias, cartas, envelopes e receitas de verdade, e termina escrevendo manchetes, lides, cartas, passos de receita e um mini jornal da família.",
    dentro: ["30 folhas em 3 níveis, de 3 a 12 minutos cada", "Reconhecer: gênero, função, partes, fato e opinião, formal e informal", "Ler e analisar: lide, manchete, cartas, envelope, receitas e medidas", "Escrever: manchete, lide, carta, passos de receita e um mini jornal", "Registro de progresso, certificado e gabarito"],
    amostras: ["Que gênero é?", "Fato ou opinião?", "Lendo uma notícia", "Escreva o lide"],
    publico: "4º ano",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos, de preferência no mesmo horário. A criança já lê sozinha; o adulto acompanha e corrige junto, com o gabarito.",
      "Passe para a próxima folha quando ela fizer com no máximo 1 erro. No nível C (escrever), há mais de uma resposta certa: confira se o texto tem as partes do gênero.",
    ],
    materia: "por", ano: "4", tema: 1, apostila: "textos-do-dia-a-dia",
  },
  {
    slug: "treino-ontem-hoje-e-amanha",
    seo: { titulo: "Atividades de Verbos e Tempos Verbais 4º Ano – 30 Folhas", descricao: "30 folhas de verbos e tempos verbais para o 4º ano, uma por dia. Treino diário que vem com a apostila Ontem, Hoje e Amanhã, em PDF." },
    titulo: "Treino Diário · Ontem, Hoje e Amanhã",
    subtitulo: "30 folhas de verbos e tempos verbais, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-ontem-hoje-e-amanha.pdf",
    nomeArquivo: "Treino-Diario-Ontem-Hoje-e-Amanha-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com correção até acertar tudo. Começa achando o verbo, o infinitivo, os grupos -AR, -ER e -IR e a concordância; passa por conjugar no passado, no presente e no futuro, escolher entre brinquei e brincava, os verbos irregulares e o -AM ou -ÃO; e termina usando os tempos no texto: corrigir verbos fora do tempo, completar histórias e escrever um diário de três dias.",
    dentro: ["30 folhas em 3 níveis, de 3 a 12 minutos cada", "Reconhecer: verbo, infinitivo, grupos, quem faz a ação e os três tempos", "Conjugar: tabelas, perfeito e imperfeito, irregulares e -AM ou -ÃO", "Usar no texto: reescrever, corrigir, completar histórias e escrever diários", "Registro de progresso, certificado e gabarito"],
    amostras: ["Ação, estado ou fenômeno?", "Conjugar no passado", "Cantaram ou cantarão?", "O verbo fora do tempo"],
    publico: "4º ano",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos, de preferência no mesmo horário. Peça que a criança leia as frases em voz alta: o ouvido percebe quando o verbo está fora do lugar.",
      "Passe para a próxima folha quando ela fizer com no máximo 1 erro. Se não deu, volte à parte da apostila sobre aquele assunto e refaça a folha em outro dia.",
    ],
    materia: "por", ano: "4", tema: 2, apostila: "ontem-hoje-e-amanha",
  },
  {
    slug: "treino-olhar-o-ceu",
    seo: { titulo: "Atividades sobre Sol, Lua e Estrelas – 3º Ano, 30 Folhas", descricao: "30 folhas sobre o Sol, a Lua e as estrelas para o 3º ano, uma por dia. Treino diário que vem com a apostila Olhar o Céu, em PDF." },
    titulo: "Treino Diário · Olhar o Céu",
    subtitulo: "30 folhas sobre o Sol, a Lua e as estrelas, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-olhar-o-ceu.pdf",
    nomeArquivo: "Treino-Diario-Olhar-o-Ceu-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com correção até acertar tudo. Começa com o Sol, as sombras, o leste e o oeste e o dia e a noite; passa pelas fases da Lua, com o calendário da Lua e o jeito de diferenciar crescente e minguante aqui no Brasil; e termina com estrelas e planetas, o Cruzeiro do Sul e as Três Marias, os instrumentos de observação e uma noite de observação com a família.",
    dentro: ["30 folhas em 3 níveis, de 3 a 12 minutos cada", "O céu, o Sol e o dia: luz própria, leste e oeste, sombras, rotação e translação", "A Lua: nomes e ordem das fases, calendário, crescente ou minguante e diário da Lua", "Estrelas e constelações: estrela ou planeta, Cruzeiro do Sul, Três Marias e instrumentos", "Registro de progresso, certificado e gabarito"],
    amostras: ["Onde é dia? Onde é noite?", "Qual é a fase?", "Crescente ou minguante?", "Cruzeiro do Sul e Três Marias"],
    publico: "3º ano",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos, de preferência no mesmo horário. Sempre que der, olhem o céu de verdade: a sombra no quintal, a Lua da janela, as estrelas num lugar escuro.",
      "Passe para a próxima folha quando ela fizer com no máximo 1 erro. Nunca olhem diretamente para o Sol, e observações à noite são sempre com um adulto.",
    ],
    materia: "cie", ano: "3", tema: 4, apostila: "olhar-o-ceu",
  },
  {
    slug: "treino-formas-e-padroes",
    seo: { titulo: "Atividades de Formas Geométricas e Padrões – 1º Ano", descricao: "30 folhas de formas geométricas e sequências para o 1º ano, uma por dia. Treino diário que vem com a apostila Formas e Padrões, em PDF." },
    titulo: "Treino Diário · Formas e Padrões",
    subtitulo: "30 folhas de formas geométricas e padrões, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-formas-e-padroes.pdf",
    nomeArquivo: "Treino-Diario-Formas-e-Padroes-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com correção até acertar tudo. Começa reconhecendo círculo, quadrado, triângulo e retângulo em qualquer posição, contando lados e pontas; passa por formas nos objetos, contar formas em desenhos, juntar e desmontar, copiar na malha de pontos e desafios do Tangram; e termina com padrões AB, AAB, ABC, de posição, que crescem, de sons e de letras.",
    dentro: ["30 folhas em 3 níveis, de 3 a 10 minutos cada", "Reconhecer: nomes, lados e pontas, formas giradas, quadrado ou retângulo, o intruso", "Formas no mundo: objetos, carimbos, trem e foguete de formas, juntar, desmontar e Tangram", "Padrões: continuar, achar a parte que se repete, o erro e o que falta, padrões que crescem", "Registro de progresso, certificado e gabarito"],
    amostras: ["Qual é o nome?", "Que forma aparece?", "Copie na malha", "Ache o erro"],
    publico: "Alfabetização",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos, de preferência no mesmo horário. Deixe por perto formas de papel, o Tangram da apostila e tampinhas coloridas: pegar e girar ajuda muito.",
      "Passe para a próxima folha quando ela fizer com no máximo 1 erro e sem muita ajuda. Se não deu, faça primeiro com formas de papel ou tampinhas e depois refaça a folha em outro dia.",
    ],
    materia: "mat", ano: "1", tema: 4, apostila: "formas-e-padroes",
  },
  {
    slug: "treino-alem-do-ba-be-bi",
    seo: { titulo: "Atividades de Sílabas Complexas 2º Ano – 30 Folhas Grátis", descricao: "30 folhas de sílabas complexas e ortografia para o 2º ano: BR, PL, NH, LH, CH e mais, uma por dia. PDF grátis para imprimir, com gabarito." },
    titulo: "Treino Diário · Além do Ba-Be-Bi",
    subtitulo: "30 folhas de sílabas complexas e ortografia, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-alem-do-ba-be-bi.pdf",
    nomeArquivo: "Treino-Diario-Alem-do-Ba-Be-Bi-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com correção até acertar tudo. Começa com os encontros com R e L (prato, dragão, flor, planta), passa por NH, LH e CH, com pares que mudam o sentido (minha e milha, tenha e telha), e termina com a consoante no fim da sílaba e as primeiras regras: M antes de P e B, R ou RR, S ou SS, QU e GU. Com ditados prontos para o adulto.",
    dentro: ["30 folhas em 3 níveis, de 3 a 12 minutos cada", "Encontros com R e L: completar, R ou L, sílabas embaralhadas e ditado", "NH, LH e CH: pares que mudam o sentido, separar sílabas, CH ou X e leitura", "Finalzinho e regras: M ou N, R ou RR, S ou SS, QU ou GU, fábrica de palavras", "Registro de progresso, certificado e gabarito"],
    amostras: ["BR, PR, TR e companhia", "Uma letra muda tudo", "R ou RR?", "Corrija o Duda"],
    publico: "2º ano",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos, de preferência no mesmo horário. Peça que a criança fale a palavra em voz alta antes de escrever; nos ditados, fale cada palavra duas vezes, devagar.",
      "Passe para a próxima folha quando ela fizer com no máximo 1 erro. Se não deu, volte à parte da apostila sobre aquele assunto e refaça a folha em outro dia.",
    ],
    materia: "por", ano: "2", tema: 1, apostila: "alem-do-ba-be-bi",
  },
  {
    slug: "treino-ler-bonito",
    seo: { titulo: "Textos Curtos para Fluência Leitora 2º Ano – 30 Folhas", descricao: "30 textos curtos para ler com ritmo e entender, um por dia, para o 2º ano. Treino diário que vem com a apostila Ler Bonito, em PDF." },
    titulo: "Treino Diário · Ler Bonito",
    subtitulo: "30 textos curtos para ler com ritmo e entender, um por dia",
    paginas: 35,
    arquivo: "/treinos/treino-ler-bonito.pdf",
    nomeArquivo: "Treino-Diario-Ler-Bonito-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com o método da leitura repetida: o adulto lê, leem juntos e a criança lê sozinha, anotando o tempo de cada leitura. São 30 textos originais que crescem a cada nível, de frases em blocos a bilhetes, convites, poemas, fábulas, receitas, notícias, diários e instruções, sempre com perguntas de compreensão e uma tarefa de expressão.",
    dentro: ["30 folhas em 3 níveis, de 3 a 12 minutos cada", "Frases e textos curtos: leitura em eco por blocos, pontuação, bilhete, convite e poema", "Diálogos e compreensão: personagens, fábula, palavras novas, receita, teatro de leitura e notícia", "Textos maiores: informativo, diário, instruções, mistério e desafio final com reconto", "Registro de progresso, certificado e gabarito"],
    amostras: ["O gato Mingau", "A cigarra e a formiga", "Teatro de leitura", "Como os pássaros fazem ninhos"],
    publico: "2º ano",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos. Leia o texto três vezes: primeiro o adulto lê e a criança acompanha com o dedo, depois leem juntos, por fim a criança lê sozinha. Anote o tempo de cada leitura e depois ela responde às perguntas.",
      "Passe para a próxima folha quando, na 3ª leitura, ela ler sem tropeçar em quase nenhuma palavra e acertar as perguntas. Se não deu, leia o mesmo texto de novo no dia seguinte.",
    ],
    materia: "por", ano: "2", tema: 2, apostila: "ler-bonito",
  },
  {
    slug: "treino-separar-e-comparar",
    seo: { titulo: "Atividades Comparar e Ordenar 1º Ano – 30 Folhas Grátis", descricao: "30 folhas de matemática para o 1º ano: separar, comparar quantidades e ordenar, poucos minutos por dia. PDF grátis para imprimir, com gabarito." },
    titulo: "Treino Diário · Separar e Comparar",
    subtitulo: "30 folhas para separar, comparar e ordenar, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-separar-e-comparar.pdf",
    nomeArquivo: "Treino-Diario-Separar-e-Comparar-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com correção até acertar tudo. Começa separando por cor, forma e tamanho e achando o intruso, passa por comparar quantidades ligando um a um (mais, menos, igual, quantos a mais) e termina colocando em ordem do menor para o maior, 1º, 2º e 3º, sequências e problemas.",
    dentro: ["30 folhas em 3 níveis, de 3 a 7 minutos cada", "Separar por cor, forma e tamanho e descobrir a regra", "Comparar ligando um a um: mais, menos, igual e quantos a mais", "Ordenar tamanhos, quantidades, posições e números", "Registro de progresso, certificado e gabarito"],
    amostras: ["Conte por cor", "Mais, menos ou igual?", "Desenhe para ficar igual", "Do mais curto para o mais comprido"],
    publico: "Alfabetização",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos, de preferência no mesmo horário. Nas folhas de comparar, deixe a criança ligar um a um com o lápis: ela não precisa contar para saber quem tem mais.",
      "Passe para a próxima folha quando ela fizer com no máximo 1 erro e sem muita ajuda. Se não deu, faça primeiro com objetos de verdade (tampinhas, botões, lápis) e depois refaça a folha em outro dia.",
    ],
    materia: "mat", ano: "1", tema: 2, apostila: "separar-e-comparar",
  },
  {
    slug: "treino-juntar-e-tirar",
    seo: { titulo: "Atividades de Soma e Subtração até 10 – 1º Ano, 30 Folhas", descricao: "30 folhas de adição e subtração até 10 para o 1º ano, uma por dia. Treino diário que vem com a apostila Juntar e Tirar, em PDF." },
    titulo: "Treino Diário · Juntar e Tirar",
    subtitulo: "30 folhas de soma e subtração até 10, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-juntar-e-tirar.pdf",
    nomeArquivo: "Treino-Diario-Juntar-e-Tirar-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com correção até acertar tudo. Começa juntando grupos com figuras e com o quadro de dez, guardando o maior na cabeça e pulando na reta numérica; passa por tirar, quantos a mais e quanto falta; e termina com os amigos do 10, o número escondido, a família de contas e problemas em que a criança decide se a conta é de mais ou de menos.",
    dentro: ["30 folhas em 3 níveis, de 3 a 10 minutos cada", "Juntar e acrescentar: quadro de dez, guardar o maior na cabeça, reta numérica, dobros", "Tirar e comparar: riscar, pular para trás, quantos a mais e quanto falta", "Amigos do 10, número escondido, família de contas e o mercadinho", "Registro de progresso, certificado e gabarito"],
    amostras: ["Somar no quadro de dez", "Pular para trás", "Os amigos do 10", "Família de contas"],
    publico: "Alfabetização",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos, de preferência no mesmo horário. Os dedos são permitidos, assim como tampinhas, o quadro de dez e a reta numérica da apostila.",
      "Passe para a próxima folha quando ela fizer com no máximo 1 erro e sem muita ajuda. Se não deu, faça primeiro com objetos de verdade e depois refaça a folha em outro dia.",
    ],
    materia: "mat", ano: "1", tema: 3, apostila: "juntar-e-tirar",
  },
  {
    slug: "treino-medir-o-mundo",
    seo: { titulo: "Atividades de Medidas 3º Ano: Conversões – 30 Folhas", descricao: "30 folhas de medidas e conversões para o 3º ano, uma por dia, com réguas em tamanho real. Treino diário que vem com a apostila Medir o Mundo." },
    titulo: "Treino Diário · Medir o Mundo",
    subtitulo: "30 folhas de medidas e conversões, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-medir-o-mundo.pdf",
    nomeArquivo: "Treino-Diario-Medir-o-Mundo-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com tempo-meta e correção até acertar tudo. Começa medindo com régua e jarra e escolhendo a unidade, passa pelas conversões (metro e centímetro, quilo e grama, litro e mililitro) e termina em receitas e problemas.",
    dentro: ["30 folhas em 3 níveis, cada uma com tempo-meta", "Réguas em tamanho real para medir e conferir", "Conversões em passos pequenos, a partir de reais e centavos", "Registro de progresso e certificado", "Gabarito completo"],
    amostras: ["Ler a régua", "Ler a jarra medidora", "Metros e centímetros", "Receita pela metade e em dobro"],
    publico: "3º ano",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos, de preferência no mesmo horário. A criança anota a hora de início e de fim; o adulto corrige com o gabarito e ela refaz o que errou até a folha ficar toda certa.",
      "Só passe para a próxima folha quando ela fizer dentro do tempo-meta e com no máximo 1 erro. Se não deu, imprima a mesma folha e repita no dia seguinte: é assim que a matéria fica automática.",
    ],
    materia: "mat", ano: "3", tema: 3, apostila: "medir-o-mundo",
  },
  {
    slug: "treino-detetives-de-dados",
    seo: { titulo: "Atividades de Tabelas e Gráficos 3º Ano – 30 Folhas", descricao: "30 folhas de tabelas, gráficos de barras e pictogramas para o 3º ano, uma por dia. Treino diário que vem com a apostila Detetives de Dados." },
    titulo: "Treino Diário · Detetives de Dados",
    subtitulo: "30 folhas de tabelas e gráficos, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-detetives-de-dados.pdf",
    nomeArquivo: "Treino-Diario-Detetives-de-Dados-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com correção até acertar tudo. Começa contando respostas com risquinhos e organizando tabelas, passa por ler e fazer gráficos de barras na malha, gráficos de 2 em 2 e pictogramas, e termina com tabelas de dupla entrada, problemas, uma pesquisa feita pela própria criança e o diário do feijão.",
    dentro: ["30 folhas em 3 níveis, de 5 a 10 minutos cada", "Risquinhos de 5 em 5, tabelas com total e boas perguntas de pesquisa", "Ler e fazer gráficos de barras, gráficos de 2 em 2 e pictogramas", "Dupla entrada, problemas, a minha pesquisa e o diário do feijão", "Registro de progresso, certificado e gabarito"],
    amostras: ["Quantos risquinhos?", "Quanto vale cada barra?", "Pictograma: cada figura vale 5", "Linha com coluna"],
    publico: "3º ano",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos. Para ler um gráfico, use uma régua deitada do topo da barra até os números. Antes de responder, a criança confere o título, a escala e a legenda.",
      "Passe para a próxima folha quando ela fizer com no máximo 1 erro e sem muita ajuda. Quando errar, peça que mostre com o dedo onde leu: quase sempre o erro aparece na hora.",
    ],
    materia: "mat", ano: "3", tema: 4, apostila: "detetives-de-dados",
  },
  {
    slug: "treino-pedaco-por-pedaco",
    seo: { titulo: "Atividades de Frações 3º Ano – 30 Folhas para Imprimir", descricao: "30 folhas de frações em pequenos passos para o 3º ano, uma por dia. Treino diário que vem com a apostila Pedaço por Pedaço, em PDF." },
    titulo: "Treino Diário · Pedaço por Pedaço",
    subtitulo: "30 folhas de frações em pequenos passos, uma por dia",
    paginas: 35,
    arquivo: "/treinos/treino-pedaco-por-pedaco.pdf",
    nomeArquivo: "Treino-Diario-Pedaco-por-Pedaco-Atlas-do-Aprender.pdf",
    resumo: "Folhas curtas para fazer um pouco por dia, com tempo-meta e correção até acertar tudo. Começa nas partes iguais e em ler e pintar frações, passa por comparar e achar frações que valem o mesmo, e termina em fração de quantidade, meio litro, meia hora e problemas.",
    dentro: ["30 folhas em 3 níveis, cada uma com tempo-meta", "Pizzas e barras para ler e pintar frações", "Comparar, ordenar e frações equivalentes", "Relógios, meia dúzia, meio litro e problemas", "Registro de progresso, certificado e gabarito"],
    amostras: ["Que fração está pintada?", "Pedaços do mesmo tamanho", "Terço, quarto e quinto", "Meia hora e quarto de hora"],
    publico: "3º ano",
    comoUsar: [
      "Uma folha por dia, de 5 a 10 minutos, de preferência no mesmo horário. A criança anota a hora de início e de fim; o adulto corrige com o gabarito e ela refaz o que errou até a folha ficar toda certa.",
      "Só passe para a próxima folha quando ela fizer dentro do tempo-meta e com no máximo 1 erro. Se não deu, imprima a mesma folha e repita no dia seguinte: é assim que a matéria fica automática.",
    ],
    materia: "mat", ano: "3", tema: 5, apostila: "pedaco-por-pedaco",
  },
  {
    slug: "olimpiada-gato-de-botas",
    seo: { titulo: "Olimpíada de Literatura Candura 17: O Gato de Botas – Grátis", descricao: "Material grátis de preparação para a Candura 17 (2026) com O Gato de Botas, para crianças que estão aprendendo a ler. PDF para imprimir." },
    titulo: "Olimpíada de Literatura · O Gato de Botas",
    subtitulo: "Preparação para a Candura 17 (2026), para quem está aprendendo a ler",
    paginas: 20,
    arquivo: "/olimpiadas/gato-de-botas.pdf",
    nomeArquivo: "Gato-de-Botas-Olimpiada-Atlas-do-Aprender.pdf",
    resumo: "Apostila para treinar para a Olimpíada de Literatura com o conto O Gato de Botas, de Charles Perrault. Feita para quem está aprendendo a ler: o adulto lê o conto em partes e a criança responde falando, ligando, circulando ou desenhando. Termina com três simulados no formato da prova. Material independente, sem ligação com a organização da olimpíada.",
    dentro: ["A história em 6 partes, com conversa e atividade", "Personagens, ordem da história e palavras do conto", "Jeito de contar, moral e jogos", "3 simulados no formato da prova e gabarito"],
    amostras: ["A herança", "O banho no rio", "Brincar com o conto", "Simulado 1"],
    publico: "Alfabetização e 1º ano",
    comoUsar: [
      "Um encontro por dia, de 15 a 20 minutos. O adulto lê o trecho do conto e as perguntas; a criança responde do jeito dela. Deixe o conto sempre por perto: na prova, pode consultar.",
      "Nos simulados, faça como na prova: o adulto pode ler o enunciado junto, mas a criança responde sozinha. Confira datas e regras no site oficial da olimpíada.",
    ],
  },
  {
    slug: "olimpiada-gato-de-botas-simulado-30",
    seo: { titulo: "Simulado O Gato de Botas – Candura 17, 30 Questões Grátis", descricao: "Simulado grátis de 30 questões sobre O Gato de Botas para a Olimpíada de Literatura Candura 17 (2026): 10 fáceis, 10 médias e 10 difíceis." },
    titulo: "Simulado de 30 questões · O Gato de Botas",
    subtitulo: "Olimpíada de Literatura, Candura 17 (2026): 10 fáceis, 10 médias e 10 difíceis",
    paginas: 10,
    arquivo: "/olimpiadas/gato-de-botas-simulado-30.pdf",
    nomeArquivo: "Simulado-30-Questoes-Gato-de-Botas-Atlas-do-Aprender.pdf",
    resumo: "Um simulado completo para a reta final da Olimpíada de Literatura com o conto O Gato de Botas, de Charles Perrault. Feito para quem está aprendendo a ler: o adulto lê as perguntas e as alternativas, e cada alternativa tem uma figura. São 30 questões no formato da prova (múltipla escolha, sim ou não e ligar), separadas por nível. Material independente, sem ligação com a organização da olimpíada.",
    dentro: ["10 questões fáceis: personagens e acontecimentos", "10 médias: detalhes do conto e palavras difíceis", "10 difíceis: ordem da história, interpretação, jeito de contar e moral", "Folha de respostas com acertos por nível e gabarito comentado"],
    amostras: ["Questões 1 a 5", "Questões 11 a 15", "Questões 21 a 24", "Folha de respostas"],
    publico: "Alfabetização e 1º ano",
    comoUsar: [
      "Faça depois de a criança ter ouvido e lido o conto e, de preferência, depois da apostila de preparação. O adulto lê cada pergunta e as alternativas em voz alta, sem dar dicas. Deixe o conto por perto: na prova, pode consultar.",
      "Se cansar, divida em dois dias: fáceis e médias num dia, difíceis no outro. Depois de corrigir, releia junto o trecho do conto de cada erro.",
    ],
  },
  {
    slug: "olimpiada-enquanto-ana-espera",
    seo: { titulo: "Olimpíada Candura 16: Enquanto Ana Espera – Material Grátis", descricao: "Material grátis de preparação para a Candura 16 (2026) com Enquanto Ana Espera, para crianças do 1º ao 3º ano que já leem. PDF para imprimir." },
    titulo: "Olimpíada de Literatura · Enquanto Ana Espera",
    subtitulo: "Preparação para a Candura 16 (2026), para quem já lê",
    paginas: 20,
    arquivo: "/olimpiadas/enquanto-ana-espera.pdf",
    nomeArquivo: "Enquanto-Ana-Espera-Olimpiada-Atlas-do-Aprender.pdf",
    resumo: "Apostila para treinar para a Olimpíada de Literatura com o livro Enquanto Ana Espera, de Fernanda Witwytzky. Para quem já lê: as quatro visitas de Ana à Grande Árvore, uma por página, com perguntas para responder conferindo no livro, e três simulados de 10 questões no formato da prova. Material independente, sem ligação com a organização da olimpíada.",
    dentro: ["Mapa das quatro visitas e uma página por visita", "Ana e Eliseu, o fruto e o caminho, ordem da história", "Palavras do livro, jeito de contar e reflexão", "3 simulados de 10 questões e gabarito"],
    amostras: ["O mapa das quatro visitas", "A 2ª visita", "Como o livro é contado", "Simulado 1"],
    publico: "1º ao 3º ano",
    comoUsar: [
      "Primeiro a criança lê o livro inteiro, sem pressa. Depois, uma página da apostila por dia, sempre com o livro aberto ao lado: os resumos ajudam a lembrar, mas as respostas devem ser conferidas no livro.",
      "Nos simulados, marque o tempo e deixe a criança responder sozinha, como na prova. Confira datas e regras no site oficial da olimpíada.",
    ],
  },
  {
    slug: "olimpiada-enquanto-ana-espera-simulado-30",
    seo: { titulo: "Simulado Enquanto Ana Espera – Candura 16, 30 Questões", descricao: "Simulado grátis de 30 questões sobre Enquanto Ana Espera para a Olimpíada de Literatura Candura 16 (2026): 10 fáceis, 10 médias e 10 difíceis." },
    titulo: "Simulado de 30 questões · Enquanto Ana Espera",
    subtitulo: "Olimpíada de Literatura, Candura 16 (2026): 10 fáceis, 10 médias e 10 difíceis",
    paginas: 10,
    arquivo: "/olimpiadas/enquanto-ana-espera-simulado-30.pdf",
    nomeArquivo: "Simulado-30-Questoes-Enquanto-Ana-Espera-Atlas-do-Aprender.pdf",
    resumo: "Um simulado completo para a reta final da Olimpíada de Literatura com o livro Enquanto Ana Espera, de Fernanda Witwytzky. São 30 questões no formato da prova (múltipla escolha, verdadeiro ou falso e ligar), separadas por nível: das perguntas sobre quem é quem até as que pedem para pensar sobre a história e o jeito de contar. Material independente, sem ligação com a organização da olimpíada.",
    dentro: ["10 questões fáceis: personagens e acontecimentos", "10 médias: detalhes das visitas, palavras do livro e jeito de contar", "10 difíceis: ordem da história, interpretação e reflexão", "Folha de respostas com acertos por nível e gabarito comentado"],
    amostras: ["Questões 1 a 5", "Questões 11 a 15", "Questões 21 a 24", "Folha de respostas"],
    publico: "1º ao 3º ano",
    comoUsar: [
      "Faça depois de a criança ter lido o livro e, de preferência, depois da apostila de preparação. Marque 1 hora no relógio e deixe o livro por perto: na prova, pode consultar.",
      "O adulto pode ler o enunciado junto, mas a criança responde sozinha. Depois de corrigir, volte ao livro em cada erro e encontre o trecho com a resposta certa.",
    ],
  },
  {
    slug: "olimpiada-enquanto-ana-espera-simulado-40",
    seo: { titulo: "Simulado Enquanto Ana Espera – Candura 16, 40 Questões", descricao: "Simulado grátis de 40 questões sobre Enquanto Ana Espera para a Olimpíada de Literatura Candura 16 (2026): 10 fáceis, 20 médias e 10 difíceis." },
    titulo: "Simulado de 40 questões · Enquanto Ana Espera",
    subtitulo: "Olimpíada de Literatura, Candura 16 (2026): 10 fáceis, 20 médias e 10 difíceis",
    paginas: 12,
    arquivo: "/olimpiadas/enquanto-ana-espera-simulado-40.pdf",
    nomeArquivo: "Simulado-40-Questoes-Enquanto-Ana-Espera-Atlas-do-Aprender.pdf",
    resumo: "O simulado mais longo para treinar a Olimpíada de Literatura com o livro Enquanto Ana Espera, de Fernanda Witwytzky. São 40 questões no formato da prova (múltipla escolha, verdadeiro ou falso e ligar), com foco nos detalhes de cada visita, nas falas, na ordem da história e nas palavras do livro. As questões são diferentes das do simulado de 30. Material independente, sem ligação com a organização da olimpíada.",
    dentro: ["10 questões fáceis: quem é quem e o que acontece", "20 médias: detalhes das visitas, falas, ordem e palavras do livro", "10 difíceis: pensar sobre a história e o jeito de contar", "Folha de respostas com acertos por nível e gabarito comentado"],
    amostras: ["Questões 1 a 5", "Questões 16 a 20", "Questões 31 a 34", "Folha de respostas"],
    publico: "1º ao 3º ano",
    comoUsar: [
      "Faça depois de a criança ter lido o livro. Marque 1 hora no relógio e deixe o livro por perto: na prova, pode consultar.",
      "O adulto pode ler o enunciado junto, mas a criança responde sozinha. Depois de corrigir, volte ao livro em cada erro e encontre o trecho com a resposta certa.",
    ],
  },
  {
    slug: "a-caminho-do-presepio",
    seo: { titulo: "Livro de Natal Grátis para Imprimir: A Caminho do Presépio", descricao: "Livro de Natal gratuito para a família: textos, tradições, poemas, histórias, arte e oficinas do Advento ao Dia de Reis, para crianças de 4 a 10 anos." },
    titulo: "A Caminho do Presépio",
    subtitulo: "Textos, tradições, poemas, histórias, arte e oficinas para preparar o Natal em família",
    paginas: 41,
    arquivo: "/a-caminho-do-presepio.pdf",
    nomeArquivo: "A-Caminho-do-Presepio-Atlas-do-Aprender.pdf",
    resumo: "Um livro para viver o Natal devagar, do fim de novembro ao Dia de Reis. A história do primeiro Natal, o presépio de São Francisco, o Advento e a coroa de quatro velas, a estrela de Belém, os Magos e a Folia de Reis, a árvore, São Nicolau e o Natal no Brasil. Com o Soneto de Natal de Machado de Assis, poemas e duas histórias escritas para o livro, quatro pinturas famosas para olhar com calma, oração e bênção do presépio em família.",
    dentro: ["11 textos sobre o Natal e suas tradições, cada um com perguntas para conversar", "Vitrais para colorir: presépio, coroa do Advento, coroas dos Magos, árvore, sapatinho e guirlanda", "Oficinas: presépio de desenhar e dobrar, estrela de papel, caminho dos Magos e meu vitral", "Poemas para dizer em família e duas histórias: O burrinho de Belém e O presente do pastorzinho", "Quatro obras de arte para olhar, oração, bênção do presépio e o registro do Natal da família"],
    amostras: ["A história do primeiro Natal", "O presépio para colorir", "O caminho dos Magos", "O burrinho de Belém"],
    publico: "Família, de 4 a 10 anos",
    oferta: "duende-tico",
    comoUsar: [
      "Escolha uma oficina por semana: leia o texto em voz alta, converse com as perguntas do quadro e termine colorindo ou fazendo a atividade. Não é preciso seguir a ordem nem fazer tudo.",
      "Monte o presépio no fim de novembro, acenda uma vela da coroa a cada domingo do Advento, coloque o Menino na noite de 24 e faça os Magos andarem um passo por dia até 6 de janeiro.",
    ],
  },
  {
    slug: "bruxa-matilda",
    foraDoAr: true, // Halloween: volta em outubro
    titulo: "O Feitiço da Bruxa Matilda",
    subtitulo: "Caça ao tesouro de Halloween para fazer em casa",
    paginas: 22,
    arquivo: "/bruxa-matilda.pdf",
    nomeArquivo: "O-Feitico-da-Bruxa-Matilda-Atlas-do-Aprender.pdf",
    resumo: "A Bruxa Matilda espirrou no meio de um feitiço e trancou os doces da festa num baú. Para abrir, as crianças seguem pistas pela casa e pelo quintal, juntam os 4 ingredientes da Poção do Desencanto e descobrem o código do cadeado. Elas leem, contam, decifram símbolos e trabalham juntas, sem sustos e sem ninguém ser eliminado.",
    dentro: ["Guia da mediadora com materiais, cronograma e 7 estações passo a passo", "Carta da Bruxa e 8 cartões de pista com 1 ou 2 palavras e desenho, para quem está começando a ler", "Morcegos, quebra-cabeça, código de símbolos e molde da mensagem invisível", "Rótulos da poção, ossos, crachás dos papéis e faixa do feitiço", "Grande final com poção que espuma, certificados e bilhete da bruxa"],
    amostras: ["As estações passo a passo", "A carta da Bruxa Matilda", "Cartões de pista", "O código dos símbolos"],
    publico: "6 a 10 anos",
    comoUsar: [
      "Imprima na véspera, recorte e esconda as pistas da última para a primeira. A brincadeira dura cerca de 1 hora, para 3 a 6 crianças, e quase tudo sai de casa: o único item que talvez precise comprar é um cadeado de 3 números.",
      "Sem quintal, dá para montar a teia num corredor e o cemitério de ossos numa bacia.",
    ],
  },
  {
    slug: "caderno-de-conversa",
    foraDoAr: true,
    titulo: "Caderno de Conversa",
    subtitulo: "Perguntas e respostas para conversar sobre os livros do Atlas",
    paginas: 137,
    arquivo: "/caderno-de-conversa.pdf",
    nomeArquivo: "Caderno-de-Conversa-Atlas-do-Aprender.pdf",
    resumo: "Os 129 livros das trilhas e da Estante de Formação, um por página: a lição do livro, um resumo para refrescar a memória do adulto, o que a criança aprende, dez perguntas com respostas e uma atividade para fazer junto.",
    dentro: ["129 livros de Português, Matemática, Ciências e da Estante de Formação", "1.290 perguntas de compreensão, interpretação e pessoais, com respostas", "A lição e um resumo de cada livro", "Uma atividade para fazer em família e o que ler depois", "Dicas para conversar com mais de uma criança"],
    amostras: ["Como usar o caderno", "Poemas para Brincar", "As Aventuras de Pinóquio", "Chapeuzinho Amarelo"],
  },
];

/** Treino diário que vem junto na compra da apostila paga do mesmo tema (não aparece como gratuito). */
const vemNaApostila = (g: Gratuito) => !!g.apostila && !!APOSTILAS.find((a) => a.slug === g.apostila && !a.arquivo && a.checkout);

/** Todos os materiais já cadastrados (para nomes no painel), mesmo os que saíram do ar ou viraram parte de um kit pago. */
export const TODOS_MATERIAIS = TODOS_GRATUITOS;

/** Os materiais gratuitos que estão no ar. */
export const GRATUITOS = TODOS_GRATUITOS.filter((g) => !g.foraDoAr && !vemNaApostila(g));

/** Treinos diários que só vêm na compra da apostila (a página deles continua no ar, sem download). */
export const TREINOS_DO_KIT = TODOS_GRATUITOS.filter((g) => !g.foraDoAr && vemNaApostila(g));

/** Apostila paga que traz este treino, se ele faz parte de um kit pago. */
export const kitDoTreino = (g: Gratuito) => (vemNaApostila(g) ? APOSTILAS.find((a) => a.slug === g.apostila) : undefined);

/** Treino diário incluído na compra de uma apostila paga. */
export const treinoIncluso = (slug: string) => TODOS_GRATUITOS.find((g) => g.apostila === slug && !g.foraDoAr && vemNaApostila(g));

/** Treino diário (gratuito) de um tema da trilha, se existir. */
export const treinoDoTema = (m: Materia, ano: string, tema: number) => GRATUITOS.find((g) => g.materia === m && g.ano === ano && g.tema === tema);
export const treinoDaApostila = (slug: string) => GRATUITOS.find((g) => g.apostila === slug);
/** Treino diário de um tema, gratuito ou incluído no kit pago da apostila (para planos e trilhas). */
export const treinoDoTemaComKit = (m: Materia, ano: string, tema: number) =>
  treinoDoTema(m, ano, tema) || TREINOS_DO_KIT.find((g) => g.materia === m && g.ano === ano && g.tema === tema);

/** Apostilas de férias (do 2º ao 6º ano), na ordem do ano que preparam. */
export const FERIAS = KITS.filter((k): k is Kit & { ferias: NonNullable<Kit["ferias"]> } => !!k.ferias)
  .sort((a, b) => Number(a.ferias.prepara) - Number(b.ferias.prepara));
/** Destaque temporário das férias na página inicial: some sozinho depois deste dia (AAAA-MM-DD). */
export const FERIAS_NA_HOME_ATE = "2027-02-15";
export const feriasNaHome = () => Date.now() < new Date(`${FERIAS_NA_HOME_ATE}T23:59:59-03:00`).getTime();

/**
 * Data em que cada material entrou no site (AAAA-MM-DD), para a estante "Novidades do Atlas" em /apostilas,
 * que mostra os 4 mais recentes. Ao publicar um material novo, acrescente uma linha aqui. A data não aparece no site.
 */
export const NOVOS: Record<string, string> = {
  "tres-jeitos-de-dizer-metade": "2026-12-12",
  "contas-grandes-sem-medo": "2026-12-12",
  "detetive-da-ortografia": "2026-12-12",
  "tabuada-sem-decoreba": "2026-12-12",
  "cem-dez-e-um": "2026-12-12",
  "a-caminho-do-presepio": "2026-11-20",
  "versos-de-bolso": "2026-11-20",
  "divide-ai": "2026-11-18",
  "textos-do-dia-a-dia": "2026-11-07",
  "duende-tico": "2026-11-05",
  "ontem-hoje-e-amanha": "2026-11-05",
  "detetives-de-dados": "2026-11-05",
};
