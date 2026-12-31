import type { Materia } from "@/lib/data";

/**
 * Jogos educativos vendidos pela Stephanie no Mercado Livre e na Shopee.
 * O site só mostra e explica; a compra (pagamento, frete, troca) acontece na plataforma.
 * Fotos: public/loja/<slug>.webp, <slug>-2.webp, <slug>-3.webp… (quadradas, 800×800); `fotos` diz quantas há.
 */
export type ProdutoLoja = {
  slug: string;
  nome: string;
  emoji: string;
  area: Materia;
  idade: string;
  resumo: string;
  trabalha: string[];
  comoUsar: string;
  /** Temas das trilhas em que o jogo entra: [matéria, ano, número do tema]. */
  temas: [Materia, string, number][];
  mercadoLivre?: string;
  shopee?: string;
  fotos?: number;
  /** Título (curto, diz o que é e para quem) e descrição que aparecem no Google. */
  seo: { titulo: string; descricao: string };
  /** Habilidades da BNCC que o jogo trabalha (código + resumo). Confira os códigos antes de publicar. */
  bncc?: { codigo: string; texto: string }[];
  /** Preço em reais, ex.: "71,90". Se preenchido, entra nos dados estruturados do Google; deve bater com o anúncio. */
  preco?: string;
  /** O que vem na embalagem. */
  vem?: string[];
  /** Aviso de segurança (idade, peças pequenas), mostrado junto do botão de compra. */
  aviso?: string;
  /** Caderno de atividades grátis que acompanha o produto; `precisa` completa "você precisa…". */
  pdf?: { arquivo: string; nome: string; paginas: number; precisa: string; dentro: string };
  /** As imagens são do projeto em 3D, e não fotos da peça impressa: a página avisa. */
  imagemDoProjeto?: boolean;
  /** Descrição de cada imagem, na ordem (acessibilidade e busca por imagem). Sem ela, usa o nome do produto. */
  alts?: string[];
  /** Pergunta que as famílias digitam na busca, com resposta direta e uma tabela que se entende sozinha. */
  explica?: { pergunta: string; resposta: string; tabela?: { legenda: string; colunas: string[]; linhas: string[][] }; nota?: string };
  /** Perguntas frequentes: aparecem na página e nos dados estruturados. */
  faq?: [string, string][];
  /** Outros recursos do Atlas sobre o mesmo assunto: [texto, caminho]. */
  veja?: [string, string][];
};

/** Tem anúncio no ar? Sem link, a página mostra "Em breve" e o jogo não é recomendado nas trilhas nem no diagnóstico. */
export const aVenda = (p: ProdutoLoja) => !!(p.mercadoLivre || p.shopee);

const ML = "?pdp_filters=seller_id%3A214831539";

export const LOJA: ProdutoLoja[] = [
  // À venda na Shopee: confira se o preco bate com o anúncio.
  {
    slug: "constelacoes-do-brasil",
    seo: {
      titulo: "Constelações do Brasil: jogo de montar o céu do sul",
      descricao: "Base de furos, estrelas de encaixe, elásticos e 10 cartões do céu visto do Brasil: Cruzeiro do Sul, Órion, Escorpião. Com caderno em PDF grátis.",
    },
    bncc: [
      { codigo: "EF05CI10", texto: "Identificar algumas constelações no céu, com o apoio de recursos (como mapas celestes e aplicativos digitais, entre outros), e os períodos do ano em que elas são visíveis no início da noite." },
      { codigo: "EF03CI08", texto: "Observar, identificar e registrar os períodos diários (dia e/ou noite) em que o Sol, demais estrelas, Lua e planetas estão visíveis no céu." },
    ],
    nome: "Constelações do Brasil: a onça que mostra o céu",
    emoji: "🐆",
    area: "cie",
    idade: "do 3º ao 5º ano",
    resumo: "A onça segura o cartão, e a criança copia a constelação furo por furo, encaixa as estrelas e liga com elástico. São dez desenhos do céu visto do Brasil, do Cruzeiro do Sul às Três Marias. Depois é só ir para o quintal: ela já sabe o que procurar.",
    vem: ["1 base com 100 furos e gaveta com tampa para guardar as estrelas", "1 onça-pintada que segura o cartão", "10 cartões: Cruzeiro do Sul, As Apontadoras, Falsa Cruz, Triângulo Austral, Escorpião, Sagitário, Cão Maior, Órion, Touro e Leão", "16 estrelas de encaixe: 14 brancas e 2 laranja", "Elásticos para ligar as estrelas", "Caderno de uso e atividades em PDF, para baixar aqui"],
    trabalha: ["Reconhecer constelações do céu do Brasil", "Usar o Cruzeiro do Sul para achar o sul", "Diferenciar o Cruzeiro verdadeiro da Falsa Cruz", "Saber qual constelação procurar em cada época do ano", "Copiar posições em uma grade, contando furos", "Observar o céu e anotar o que viu"],
    comoUsar: "Encaixe a onça e um cartão nas fendas de trás. Conte os pontinhos do cartão a partir da borda, ache o mesmo furo na base e ponha a estrela. Depois compare as outras com essa primeira e ligue com os elásticos. Comece pelo Cruzeiro do Sul, que tem só cinco estrelas. Para guardar, tudo fica junto na própria base.",
    aviso: "Não indicado para menores de 3 anos: tem peças pequenas e elásticos. Use com um adulto. Mantenha o elástico longe do rosto e nunca enrole no dedo. Se uma peça quebrar, jogue fora. Quem tem alergia a látex deve conferir o material dos elásticos.",
    pdf: { arquivo: "/apostilas-pdf/constelacoes-do-brasil-guia-e-atividades.pdf", nome: "Constelacoes-do-Brasil-Guia-e-Atividades-Atlas-do-Aprender.pdf", paginas: 20, precisa: "do jogo Constelações do Brasil", dentro: "Passo a passo, 9 atividades, 2 treinos, calendário do céu, diário de observação, o jogo Que constelação é?, certificado e gabarito." },
    preco: "75,90",
    imagemDoProjeto: true,
    fotos: 4,
    alts: [
      "Onça-pintada segurando o cartão do Cruzeiro do Sul, montado na base com estrelas e elásticos",
      "Base das Constelações do Brasil com a gaveta aberta, cheia de estrelas brancas e laranja",
      "Jogo fechado para guardar: tampa com paisagem do sertão e o nome Constelações do Brasil",
      "Constelações do Brasil completo, com os dez cartões em volta da base",
    ],
    explica: {
      pergunta: "Quais constelações dá para ver no Brasil?",
      resposta: "Do Brasil dá para ver o Cruzeiro do Sul, Órion com as Três Marias, Escorpião, Touro, Leão, Cão Maior, Sagitário e muitas outras. Cada uma tem a sua época: Órion fica alto nas noites de verão, o Cruzeiro do Sul no outono e o Escorpião no inverno.",
      tabela: {
        legenda: "Quando a constelação fica mais alta no céu, perto das 9 da noite",
        colunas: ["Constelação", "Mês", "Olhe para o"],
        linhas: [["Touro", "Janeiro", "Norte"], ["Órion (Três Marias)", "Janeiro e fevereiro", "Norte"], ["Cão Maior", "Fevereiro", "Sul"], ["Leão", "Abril", "Norte"], ["Cruzeiro do Sul", "Maio", "Sul"], ["Escorpião", "Julho", "Sul"], ["Sagitário", "Agosto", "Sul"]],
      },
      nota: "Um mês antes ou depois também dá para ver, em outro horário. Nos cartões, os desenhos foram ajustados para cair nos furos, então há pequenas diferenças para o céu.",
    },
    faq: [
      ["Como achar o sul pelo Cruzeiro do Sul?", "Meça o braço comprido da cruz, do alto até o pé. Continue na mesma direção por quatro vezes e meia esse tamanho. Desse ponto, desça reto até o horizonte: ali é, aproximadamente, o sul."],
      ["Como saber se é o Cruzeiro do Sul ou a Falsa Cruz?", "Procure as Apontadoras, duas estrelas fortes ao lado da cruz: elas só acompanham o Cruzeiro verdadeiro. A Falsa Cruz é maior, mais apagada e não tem essa dupla."],
      ["As Três Marias são uma constelação?", "Não sozinhas. Elas são o cinto de Órion, uma constelação maior. Os nomes das três são Alnitak, Alnilam e Mintaka."],
      ["Por que Órion aparece de cabeça para baixo?", "Porque o desenho do caçador foi inventado no hemisfério norte. Do Brasil, olhamos as mesmas estrelas virados para o outro lado, e ele aparece invertido. O cartão mostra do jeito que se vê aqui."],
      ["A partir de que idade o jogo serve?", "Foi pensado para crianças do 3º ao 5º ano, com um adulto por perto. Não serve para menores de 3 anos, porque as estrelas e os elásticos são pequenos."],
      ["Em que ano a escola ensina constelações?", "Na BNCC, identificar constelações e os períodos em que elas aparecem está no 5º ano (EF05CI10). Observar as estrelas e registrar já aparece no 3º ano (EF03CI08)."],
    ],
    veja: [
      ["Apostila Olhar o Céu, 3º ano", "/apostilas/olhar-o-ceu"],
      ["Jogo online Olhar o Céu", "/vivas/olhar-o-ceu"],
    ],
    temas: [["cie", "3", 4]],
    shopee: "https://shopee.com.br/product/1933090137/58226737173/",
  },
  // Falta só o link do Mercado Livre: preencha mercadoLivre, confira se o preco bate com o anúncio, e a página passa a vender.
  {
    slug: "tabuada-de-quadradinhos",
    seo: {
      titulo: "Tabuada de Quadradinhos: aprender sem decoreba",
      descricao: "Placa 10 × 10 e uma cobrinha em L que abraça a conta: 6 × 7 vira um retângulo de 42 quadradinhos. Com caderno de atividades em PDF grátis e jogo.",
    },
    bncc: [
      { codigo: "EF03MA07", texto: "Resolver e elaborar problemas de multiplicação (por 2, 3, 4, 5 e 10) com os significados de adição de parcelas iguais e elementos apresentados em disposição retangular, utilizando diferentes estratégias de cálculo e registros." },
      { codigo: "EF03MA03", texto: "Construir e utilizar fatos básicos da adição e da multiplicação para o cálculo mental ou escrito." },
    ],
    nome: "Tabuada de Quadradinhos: a cobrinha que abraça a conta",
    emoji: "🐍",
    area: "mat",
    idade: "3º e 4º ano",
    resumo: "Decorar 6 × 7 = 42 sem entender é fácil de esquecer. Aqui a criança encaixa a cobrinha na placa, abraça 6 linhas e 7 colunas e vê os 42 quadradinhos. O resultado fica no cantinho, ao lado do sinal de igual. Se um dia esquecer, ela sabe como chegar lá de novo.",
    vem: ["1 placa de 11 cm com 100 quadradinhos e os números de 1 a 10 nas bordas", "1 cobrinha em L, que encaixa nos furos da placa", "Caderno de uso e atividades em PDF, para baixar aqui"],
    trabalha: ["Ver a multiplicação como linhas e colunas", "Trocar a soma de grupos iguais por multiplicação", "Contar de 5 em 5 pelas cores", "Descobrir que virar a conta não muda o resultado", "Partir uma conta difícil em duas fáceis", "Achar o número que falta e começar a dividir"],
    comoUsar: "Para 6 × 7, encaixe a barriga da cobrinha embaixo da linha 6 e o pescoço à direita da coluna 7. Conte usando as cores, que trocam de 5 em 5: 25 + 10 + 5 + 2. O resultado está no cantinho, ao lado do sinal de igual. Para treinar, tape o cantinho com o dedo, responda e confira.",
    aviso: "Não indicado para menores de 3 anos. Não dobre a cobrinha nem a placa. Se quebrar, jogue fora: pode ter ponta e pedaço pequeno.",
    pdf: { arquivo: "/apostilas-pdf/tabuada-de-quadradinhos-guia-e-atividades.pdf", nome: "Tabuada-de-Quadradinhos-Guia-e-Atividades-Atlas-do-Aprender.pdf", paginas: 20, precisa: "da Tabuada de Quadradinhos", dentro: "Passo a passo, 9 atividades, 2 treinos, o jogo Cobra gulosa, certificado e gabarito." },
    preco: "30,90",
    imagemDoProjeto: true,
    fotos: 4,
    alts: [
      "Tabuada de Quadradinhos com a cobrinha laranja abraçando 6 linhas e 7 colunas, resultado 42",
      "Placa azul da tabuada de 1 a 10 com a cobrinha guardada no 10 × 10",
      "Cobrinha abraçando 7 linhas e 6 colunas: a conta virada também dá 42",
      "Tabuada de Quadradinhos ao lado da página De 5 em 5 do caderno de atividades",
    ],
    explica: {
      pergunta: "Como ensinar a tabuada sem decorar?",
      resposta: "Mostre a multiplicação como um retângulo: 6 × 7 são 6 linhas com 7 quadradinhos em cada uma. Depois ensine a partir a conta em pedaços fáceis, como 6 × 5 = 30 e 6 × 2 = 12, que juntos dão 42. A criança entende primeiro, e a memória vem com o uso.",
      tabela: {
        legenda: "Atalhos para as tabuadas que mais travam",
        colunas: ["Tabuada", "Atalho", "Exemplo"],
        linhas: [["Do 4", "Dobro do dobro", "4 × 7: 14, depois 28"], ["Do 5", "Metade da do 10", "8 × 5: metade de 80, 40"], ["Do 6", "Dobro da do 3", "7 × 6: dobro de 21, 42"], ["Do 9", "A do 10 menos um grupo", "7 × 9: 70 − 7 = 63"], ["Do 7 e do 8", "Partir no 5", "7 × 8: 35 + 21 = 56"]],
      },
      nota: "Virar a conta corta o trabalho quase pela metade: quem sabe 3 × 8 já sabe 8 × 3.",
    },
    faq: [
      ["Com que idade a criança aprende a tabuada?", "Na BNCC, o 3º ano trabalha a multiplicação por 2, 3, 4, 5 e 10 (EF03MA07). As outras tabuadas costumam ser firmadas no 4º ano."],
      ["Meu filho não consegue decorar a tabuada. O que fazer?", "Volte ao concreto e reduza a quantidade: três contas por dia, uma fácil, uma média e uma que trava. Mostre a conta como retângulo, parta em pedaços conhecidos e só depois peça a resposta de cabeça."],
      ["Qual tabuada ensinar primeiro?", "Comece pelas do 2, do 5 e do 10, que têm padrões fáceis de ver. Delas saem as outras: a do 4 é o dobro da do 2, e a do 9 é a do 10 menos um grupo."],
      ["O que é multiplicação em disposição retangular?", "É organizar os objetos em linhas e colunas iguais, como ovos na caixa ou azulejos na parede. Para saber o total, multiplica-se o número de linhas pelo número de colunas."],
      ["A resposta fica à mostra?", "Sim, ela aparece no quadradinho do canto, para a criança conferir sozinha. Para treinar, é só tapar esse cantinho com o dedo antes de responder."],
      ["Serve para divisão?", "Serve para começar. Em 42 ÷ 6, a criança abraça 6 linhas e anda com o pescoço até o cantinho mostrar 42: são 7 colunas."],
    ],
    veja: [
      ["Apostila Tabuada sem Decoreba, 3º ano", "/apostilas/tabuada-sem-decoreba"],
      ["Jogo online Tabuada sem Decoreba", "/vivas/tabuada-sem-decoreba"],
      ["Guia: como ensinar a tabuada", "/duvidas/como-ensinar-a-tabuada"],
    ],
    temas: [["mat", "3", 1]],
  },
  // À venda na Shopee. O `preco` tem que ser igual ao do anúncio.
  {
    slug: "regua-do-valor",
    seo: {
      titulo: "Régua do Valor: unidade, dezena e centena na mão",
      descricao: "Material para ensinar valor posicional no 2º e 3º ano: a criança monta 347 e vê 300 + 40 + 7. Com caderno de atividades em PDF grátis e gabarito.",
    },
    bncc: [
      { codigo: "EF02MA01", texto: "Comparar e ordenar números naturais (até a ordem de centenas) pela compreensão de características do sistema de numeração decimal (valor posicional e função do zero)." },
      { codigo: "EF02MA04", texto: "Compor e decompor números naturais de até três ordens, com suporte de material manipulável, por meio de diferentes adições." },
    ],
    nome: "Régua do Valor: centenas, dezenas e unidades",
    emoji: "🔢",
    area: "mat",
    idade: "2º e 3º ano",
    resumo: "Em 347, o 4 não vale 4: vale 40. A Régua do Valor mostra as duas coisas ao mesmo tempo. A criança empurra três tiras e lê o número inteiro nas janelas de cima, 347, e o número aberto nas janelas de baixo, 300 + 40 + 7.",
    vem: ["1 régua amarela com seis janelas", "3 tiras brancas com os algarismos de 0 a 9", "Caderno de uso e atividades em PDF, para baixar aqui"],
    trabalha: ["Ler e montar números de 0 a 999", "Abrir o número em centenas, dezenas e unidades", "Dizer quanto vale cada algarismo pelo lugar dele", "Entender para que serve o zero no meio, como em 305", "Somar 1, 10 ou 100 mexendo uma tira", "Comparar números começando pelas centenas"],
    comoUsar: "Comece com as três tiras no zero. Empurre a do C até o 3, a do D até o 4 e a do U até o 7. Peça as duas leituras: “trezentos e quarenta e sete” e “trezentos, mais quarenta, mais sete”. Depois mude uma tira só e pergunte o que mudou no número. Tira para cima, número maior.",
    aviso: "Não indicado para menores de 3 anos. Não dobre as tiras. Se uma peça trincar ou soltar um pedaço, pare de usar: os pedaços podem ser pequenos.",
    pdf: { arquivo: "/apostilas-pdf/regua-do-valor-guia-e-atividades.pdf", nome: "Regua-do-Valor-Guia-e-Atividades-Atlas-do-Aprender.pdf", paginas: 20, precisa: "da Régua do Valor", dentro: "Passo a passo, 9 atividades, 2 treinos, o jogo O maior vence, certificado e gabarito." },
    preco: "27,90",
    imagemDoProjeto: true,
    fotos: 3,
    alts: [
      "Régua do Valor amarela com três tiras brancas mostrando 347 em cima e 300 + 40 + 7 embaixo",
      "Régua do Valor marcando 305, com zero na janela das dezenas",
      "Régua do Valor marcando 256 ao lado da página Juntar e abrir do caderno de atividades",
    ],
    explica: {
      pergunta: "O que é valor posicional?",
      resposta: "Valor posicional é quanto um algarismo vale por causa do lugar em que está. Em 347, o 3 está nas centenas e vale 300, o 4 está nas dezenas e vale 40, e o 7 está nas unidades e vale 7. Andar um lugar para a esquerda faz o algarismo valer 10 vezes mais.",
      tabela: {
        legenda: "O mesmo algarismo 5 em três lugares",
        colunas: ["Número", "Onde está o 5", "Quanto vale"],
        linhas: [["125", "Unidades", "5"], ["152", "Dezenas", "50"], ["512", "Centenas", "500"]],
      },
      nota: "O zero guarda o lugar vazio. Sem ele, 305 viraria 35, e o 3 passaria a valer 30.",
    },
    faq: [
      ["Como ensinar unidade, dezena e centena?", "Junte e desmonte antes de escrever. Dez soltos viram uma dezena, dez dezenas viram uma centena. Depois mostre o número escrito e aberto lado a lado, como 347 e 300 + 40 + 7, e pergunte quanto vale cada algarismo."],
      ["Por que a criança escreve 2004 para duzentos e quatro?", "Porque escreve do jeito que ouve: 200 e depois 4. É um erro comum e mostra que ela conhece os dois números. Montar 200 e trocar só o último zero pelo 4 ajuda a ver que o 4 ocupa um lugar que já existe."],
      ["Qual é a diferença entre valor absoluto e valor relativo?", "O valor absoluto é o do algarismo sozinho: o 4 vale 4. O valor relativo, ou posicional, depende do lugar: em 347, o 4 vale 40."],
      ["Até que número a Régua do Valor vai?", "De 0 a 999. São três tiras, uma para as centenas, uma para as dezenas e uma para as unidades."],
      ["Em que ano a criança aprende valor posicional?", "Na BNCC, o valor posicional e a função do zero até as centenas estão no 2º ano (EF02MA01), junto com compor e decompor números de até três ordens (EF02MA04)."],
    ],
    veja: [
      ["Apostila Cem, Dez e Um, 2º ano", "/apostilas/cem-dez-e-um"],
      ["Jogo online Cem, Dez e Um", "/vivas/cem-dez-e-um"],
    ],
    temas: [["mat", "2", 1]],
    shopee: "https://shopee.com.br/product/1933090137/58226736929/",
  },
  {
    slug: "gabarito-da-chave",
    seo: {
      titulo: "Gabarito da Chave: divisão armada sem número torto",
      descricao: "Gabarito para armar divisão na chave e multiplicação no caderno: cada algarismo no seu lugar. Para o 4º ano em diante, com caderno em PDF grátis.",
    },
    bncc: [
      { codigo: "EF04MA07", texto: "Resolver e elaborar problemas de divisão cujo divisor tenha no máximo dois algarismos, envolvendo os significados de repartição equitativa e de medida, utilizando estratégias diversas, como cálculo por estimativa, cálculo mental e algoritmos." },
      { codigo: "EF04MA06", texto: "Resolver e elaborar problemas envolvendo diferentes significados da multiplicação (adição de parcelas iguais, organização retangular e proporcionalidade), utilizando estratégias diversas, como cálculo por estimativa, cálculo mental e algoritmos." },
    ],
    nome: "Gabarito da Chave: divisão e multiplicação armadas",
    emoji: "➗",
    area: "mat",
    idade: "4º ano em diante",
    resumo: "Muita conta grande dá errado porque um número escorregou para a coluna do lado. O Gabarito da Chave vai em cima do caderno e segura o lugar de cada algarismo: janelas para o dividendo, para o divisor e para o quociente. Sobra cabeça para pensar na conta.",
    vem: ["1 gabarito fino, de 9 cm, com janelas para uma conta de até 4 algarismos", "Caderno de uso e atividades em PDF, para baixar aqui, com páginas pautadas na medida"],
    trabalha: ["Armar a divisão com cada algarismo na sua coluna", "Prever quantos algarismos terá o quociente", "Não esquecer o zero no quociente", "Conferir a divisão com a multiplicação", "Multiplicar por um e por dois algarismos", "Achar o erro em uma conta pronta"],
    comoUsar: "Ponha a borda das janelas em cima das linhas do caderno. Escreva o dividendo nas colunas e o divisor na janela da direita, e risque a chave pelo sulco. Um algarismo por janela. A borda de baixo serve de régua para o traço da conta. Quando os números já ficarem no lugar sozinhos, use a peça só para conferir.",
    aviso: "Não indicado para menores de 3 anos. A placa é fina: não dobre. Se trincar, pare de usar, porque os pedaços podem ser pequenos.",
    pdf: { arquivo: "/apostilas-pdf/gabarito-da-chave-guia-e-atividades.pdf", nome: "Gabarito-da-Chave-Guia-e-Atividades-Atlas-do-Aprender.pdf", paginas: 20, precisa: "do Gabarito da Chave", dentro: "Passo a passo, 9 atividades, 2 treinos, páginas pautadas de 8 mm, o jogo O resto vale ponto, certificado e gabarito." },
    preco: "17,90",
    imagemDoProjeto: true,
    fotos: 3,
    alts: [
      "Gabarito da Chave amarelo sobre o caderno, com a conta 7384 dividido por 6 nas janelas",
      "Gabarito da Chave, placa amarela em L com janelas para os algarismos, ao lado de um lápis",
      "Divisão de 7384 por 6 vista de cima: cada algarismo em uma janela e o quociente 1230",
    ],
    explica: {
      pergunta: "Como fazer divisão na chave passo a passo?",
      resposta: "Na divisão armada, repita quatro passos: divida, multiplique, subtraia e baixe o próximo algarismo. Em 748 ÷ 4, comece pelo 7: cabe 1 vez e sobram 3. Baixe o 4 e continue até não ter mais o que baixar. O resultado é 187, sem resto.",
      tabela: {
        legenda: "748 ÷ 4, um passo de cada vez",
        colunas: ["Parte da conta", "Quantas vezes o 4 cabe", "Sobra"],
        linhas: [["7", "1 vez (4)", "3"], ["34", "8 vezes (32)", "2"], ["28", "7 vezes (28)", "0"], ["Resultado", "187", "resto 0"]],
      },
      nota: "Para conferir, multiplique: 187 × 4 = 748. Se houver resto, some o resto no fim.",
    },
    faq: [
      ["Por que meu filho erra a divisão armada mesmo sabendo a tabuada?", "Muitas vezes o erro é de organização: um algarismo escrito na coluna errada ou um zero esquecido no quociente. Vale olhar onde a conta saiu do lugar antes de treinar mais tabuada."],
      ["Quando se coloca zero no quociente?", "Sempre que você baixa um algarismo e o divisor não cabe nenhuma vez. Em 816 ÷ 4, depois de baixar o 1, o 4 não cabe: escreve-se 0 e baixa-se o 6. O resultado é 204, e não 24."],
      ["O Gabarito da Chave serve em qualquer caderno?", "Ele foi feito para linhas a cada 8 mm. Meça do primeiro ao sexto traço do seu caderno: deve dar 4 cm. O PDF grátis traz páginas pautadas nessa medida."],
      ["Serve também para multiplicação?", "Sim. As cinco colunas servem para armar multiplicações por um ou dois algarismos com resultado de até 4 algarismos, como 347 × 26 = 9022."],
      ["Em que ano se aprende divisão com dois algarismos no divisor?", "Na BNCC, os problemas de divisão com divisor de no máximo dois algarismos estão no 4º ano (EF04MA07)."],
    ],
    veja: [
      ["Apostila Contas Grandes sem Medo, 4º ano", "/apostilas/contas-grandes-sem-medo"],
      ["Jogo online Contas Grandes", "/vivas/contas-grandes"],
    ],
    temas: [["mat", "4", 1]],
    shopee: "https://shopee.com.br/product/1933090137/58276752827/",
  },
  {
    slug: "abre-angulo",
    seo: {
      titulo: "Abre-Ângulo: medir ângulos no papel e nos cantos da casa",
      descricao: "Medidor de ângulos para crianças do 4º ao 6º ano: encoste, abra e leia de 0° a 180°. Com caderno de atividades em PDF grátis, jogo e gabarito.",
    },
    bncc: [
      { codigo: "EF04MA18", texto: "Reconhecer ângulos retos e não retos em figuras poligonais com o uso de dobraduras, esquadros ou softwares de geometria." },
      { codigo: "EF06MA25", texto: "Reconhecer a abertura do ângulo como grandeza associada às figuras geométricas." },
    ],
    nome: "Abre-Ângulo: medidor de ângulos de 0° a 180°",
    emoji: "📐",
    area: "mat",
    idade: "do 4º ao 6º ano",
    resumo: "Ângulo não é o tamanho das linhas: é quanto elas abrem. Com o Abre-Ângulo, a criança encosta os dois braços em um canto, abre até tocar os lados e lê a medida na escala. Funciona no papel, dentro da caixa, no canto da parede e na porta entreaberta.",
    vem: ["1 braço amarelo com escala de 0 a 180 graus", "1 braço azul com a ponta que mostra a medida", "Caderno de uso e atividades em PDF, para baixar aqui"],
    trabalha: ["Entender ângulo como abertura", "Separar agudo, reto, obtuso e raso", "Estimar antes de medir", "Construir um ângulo com a medida pedida", "Descobrir que os ângulos do triângulo somam 180 graus", "Achar ângulos no relógio e nas coisas da casa"],
    comoUsar: "Ponha a peça dentro do ângulo. Encoste a borda de fora do amarelo em um lado e abra o azul até a borda de fora tocar o outro. A pontinha azul mostra a medida. O meio da peça não chega até o canto, e está certo assim: o que mede são as bordas. Peça sempre um chute antes de medir.",
    aviso: "Não indicado para menores de 3 anos. Mantenha os dedos longe do meio e do espaço entre os braços ao fechar. Se trincar ou soltar um pedaço, pare de usar.",
    pdf: { arquivo: "/apostilas-pdf/abre-angulo-guia-e-atividades.pdf", nome: "Abre-Angulo-Guia-e-Atividades-Atlas-do-Aprender.pdf", paginas: 20, precisa: "do Abre-Ângulo", dentro: "Montagem, passo a passo, 9 atividades com ângulos em tamanho real, 2 treinos, o jogo No olho!, certificado e gabarito." },
    preco: "22,90",
    imagemDoProjeto: true,
    fotos: 4,
    alts: [
      "Abre-Ângulo com braço amarelo e braço azul abertos em 60 graus",
      "Dois medidores Abre-Ângulo: um aberto em 90 graus e outro em 120 graus",
      "Abre-Ângulo medindo o canto A de um triângulo na página do caderno de atividades",
      "Abre-Ângulo aberto além de 180 graus, a posição usada para montar as duas peças",
    ],
    explica: {
      pergunta: "Como medir um ângulo?",
      resposta: "Para medir um ângulo, veja quanto um lado precisa girar para chegar ao outro. Encoste o medidor em um dos lados, abra até o segundo lado e leia os graus na escala. Antes de ler, diga se ele é menor ou maior que o canto de uma folha, que tem 90 graus.",
      tabela: {
        legenda: "Tipos de ângulo pela abertura",
        colunas: ["Tipo", "Medida", "Onde aparece"],
        linhas: [["Agudo", "Menor que 90°", "Ponteiros do relógio às 2 horas (60°)"], ["Reto", "90°", "Canto de uma folha de papel"], ["Obtuso", "Entre 90° e 180°", "Ponteiros do relógio às 4 horas (120°)"], ["Raso", "180°", "Ponteiros do relógio às 6 horas"]],
      },
      nota: "O comprimento dos lados não muda o ângulo. Um ângulo de 60° com lados curtos é igual a um de 60° com lados compridos.",
    },
    faq: [
      ["Qual é a diferença entre o Abre-Ângulo e o transferidor?", "O transferidor fica parado e a criança procura a linha certa em duas escalas. O Abre-Ângulo tem uma escala só e se abre junto com o ângulo, então ela vê a abertura crescer. Para medidas exatas, o transferidor continua sendo o instrumento certo."],
      ["O Abre-Ângulo é preciso?", "Espere uma diferença de 1 ou 2 graus. É um material para aprender, não um instrumento de medida."],
      ["Dá para medir qualquer canto?", "Ele mede cantos por dentro, de 0 a 180 graus. Não mede pelo lado de fora. Ângulos muito fechados, menores que 30 graus, pedem lados bem compridos para encostar."],
      ["Em que ano se aprende a medir ângulos?", "Na BNCC, o 4º ano reconhece ângulos retos e não retos (EF04MA18). A medida com transferidor aparece no 6º ano (EF06MA27). Trabalhar a abertura antes ajuda a chegar lá sem susto."],
      ["Quanto somam os ângulos de um triângulo?", "Sempre 180 graus, em qualquer triângulo. Em figuras de quatro lados, a soma é 360 graus."],
    ],
    veja: [
      ["Laboratório de Ângulos: meça na tela", "/vivas/angulos"],
      ["Apostila Cantos, Espelhos e Caminhos, 4º ano", "/apostilas/cantos-espelhos-e-caminhos"],
    ],
    temas: [["mat", "4", 5]],
  },
  {
    slug: "kit-contar-ate-cem",
    seo: {
      titulo: "Kit Contar até Cem: quadro de dez, fichas e janelas",
      descricao: "Quadro de dez com 20 fichas grandes e janelas para o quadro dos 100. Para a alfabetização e o 1º ano, com caderno de atividades em PDF grátis.",
    },
    bncc: [
      { codigo: "EF01MA04", texto: "Contar a quantidade de objetos de coleções até 100 unidades e apresentar o resultado por registros verbais e simbólicos." },
      { codigo: "EF01MA05", texto: "Comparar números naturais de até duas ordens em situações cotidianas." },
      { codigo: "EF01MA10", texto: "Descrever, após o reconhecimento e a explicitação de um padrão, elementos ausentes em sequências de números naturais." },
    ],
    nome: "Kit Contar até Cem: quadros de dez e janelas",
    emoji: "🔵",
    area: "mat",
    idade: "Alfabetização e 1º ano",
    resumo: "Falar os números de cor é diferente de contar. Com o quadro de dez, a criança põe uma ficha em cada casa e vê o 10 se formar. Com as janelas, ela passeia pelo quadro dos 100 um pedaço de cada vez e descobre os padrões sozinha.",
    vem: ["2 quadros de dez", "20 fichas de 3,6 cm: 10 azuis e 10 amarelas", "6 janelas para o quadro dos 100: linha, coluna e vizinhos, em dois tamanhos", "Caderno de uso e atividades em PDF, para baixar aqui, com o quadro dos 100 em tamanho real"],
    trabalha: ["Contar sem pular e sem repetir", "Reconhecer quantidades sem contar de um em um", "Saber quanto falta para 10", "Montar números de 11 a 20 com dez e mais um pouco", "Achar números vizinhos no quadro dos 100", "Contar de 2 em 2, de 5 em 5 e de 10 em 10"],
    comoUsar: "Encha o quadro sempre do mesmo jeito: primeiro a fileira de cima, da esquerda para a direita, depois a de baixo. Pergunte quantas fichas há e quantas casas estão vazias. No quadro dos 100, ponha a janela em cima dos números e peça para ler o que aparece. Dez minutos por dia bastam.",
    aviso: "Não indicado para menores de 3 anos. Use à mesa, com um adulto, e conte as 20 fichas ao guardar. Se uma peça trincar ou soltar um pedaço, pare de usar.",
    pdf: { arquivo: "/apostilas-pdf/kit-contar-ate-cem-guia-e-atividades.pdf", nome: "Kit-Contar-ate-Cem-Guia-e-Atividades-Atlas-do-Aprender.pdf", paginas: 20, precisa: "do Kit Contar até Cem", dentro: "Quadro dos 100 em tamanho real, passo a passo, 9 atividades, 2 treinos, o jogo Encheu, ganhou!, certificado e gabarito." },
    preco: "55,90",
    imagemDoProjeto: true,
    fotos: 4,
    alts: [
      "Dois quadros de dez: um cheio de fichas azuis e outro com quatro fichas amarelas",
      "Kit Contar até Cem completo: dois quadros de dez, fichas azuis e amarelas e seis janelas",
      "Quadro de dez cheio com dez fichas azuis e seis fichas amarelas ao lado: dezesseis",
      "Janelas da linha e dos vizinhos sobre o quadro dos 100 do caderno, mostrando de 31 a 40 e o 67",
    ],
    explica: {
      pergunta: "O que é o quadro de dez?",
      resposta: "O quadro de dez é uma grade com 10 casas, 5 em cima e 5 embaixo. A criança põe uma ficha em cada casa e enxerga a quantidade de uma vez: 7 é uma fileira cheia e mais 2, e faltam 3 para 10. Também é conhecido pelo nome em inglês, ten frame.",
      tabela: {
        legenda: "O que cada quantidade mostra no quadro de dez",
        colunas: ["Fichas", "Como aparece", "Falta para 10"],
        linhas: [["5", "Uma fileira cheia", "5"], ["6", "Uma fileira e mais 1", "4"], ["7", "Uma fileira e mais 2", "3"], ["8", "Uma fileira e mais 3", "2"], ["9", "Só uma casa vazia", "1"], ["10", "Quadro cheio: uma dezena", "0"]],
      },
      nota: "Os pares que completam 10 (1 e 9, 2 e 8, 3 e 7, 4 e 6, 5 e 5) são a base das contas de cabeça.",
    },
    faq: [
      ["Como ensinar a criança a contar até 100?", "Comece contando coisas de verdade até 10, uma de cada vez. Depois junte grupos de 10 e mostre que 34 são 3 dezenas e 4 soltos. O quadro dos 100 entra em seguida, para ver os números em ordem e descobrir os padrões."],
      ["Meu filho fala os números, mas erra ao contar objetos. É normal?", "É comum no começo. Falar a sequência e dar um número para cada coisa são aprendizagens diferentes. Pôr uma ficha em cada casa ajuda, porque cada ficha tem o seu lugar e nenhuma é contada duas vezes."],
      ["Para que servem as janelas do quadro dos 100?", "Elas escondem o resto e mostram só um pedaço. A da linha mostra 10 números seguidos, a da coluna mostra de 10 em 10, e a dos vizinhos mostra quem vem antes, depois, em cima e embaixo."],
      ["As janelas servem em qualquer quadro dos 100?", "Não. O tamanho “apostila” serve no quadro do caderno deste kit e da apostila Contar até Cem. O tamanho “treino” serve no Treino Diário. Imprima as folhas em tamanho real, 100%."],
      ["Em que ano a criança conta até 100?", "Na BNCC, contar coleções de até 100 unidades está no 1º ano (EF01MA04)."],
    ],
    veja: [
      ["Apostila Contar até Cem, alfabetização", "/apostilas/contar-ate-cem"],
      ["Jogo online Contar até Cem", "/vivas/contar-ate-cem"],
    ],
    temas: [["mat", "1", 1]],
  },
  {
    // Falta só o link: quando o anúncio estiver no ar, preencha `mercadoLivre` e `preco`. O "Em breve" some sozinho.
    slug: "planificacoes-do-cubo",
    seo: {
      titulo: "As 11 planificações do cubo em 3D, para dobrar e fechar",
      descricao: "Kit com as 11 planificações do cubo em peças que dobram. Para o 3º ao 5º ano, com caderno de atividades em PDF grátis: faces opostas, dado e gabarito.",
    },
    bncc: [
      { codigo: "EF03MA14", texto: "Descrever características de algumas figuras geométricas espaciais (prismas retos, pirâmides, cilindros, cones), relacionando-as com suas planificações." },
      { codigo: "EF04MA17", texto: "Associar prismas e pirâmides a suas planificações e analisar, nomear e comparar seus atributos, estabelecendo relações entre as representações planas e espaciais." },
      { codigo: "EF05MA16", texto: "Associar figuras espaciais a suas planificações (prismas, pirâmides, cilindros e cones) e analisar, nomear e comparar seus atributos." },
    ],
    nome: "Planificações do Cubo: as 11 peças",
    emoji: "🧊",
    area: "mat",
    idade: "do 3º ao 5º ano",
    resumo: "Existem 11 maneiras de abrir um cubo, e este kit traz todas. Cada peça são seis quadrados já ligados por dobradiças: deitada, é a planificação; dobrada, vira um cubo de 3,5 cm. A criança dobra, fecha e vê onde cada face vai parar, em vez de tentar imaginar só pelo desenho.",
    vem: ["11 planificações diferentes, cada uma com 6 paredes quadradas", "Paredes já ligadas: não precisa montar nem colar", "Caderno de uso e atividades em PDF, para baixar aqui"],
    trabalha: ["Ligar a figura plana ao cubo fechado", "Contar 6 faces, 12 arestas e 8 vértices", "Descobrir qual face fica oposta a qual", "Dizer se seis quadrados fecham ou não um cubo", "Completar um dado aberto, com faces opostas somando 7", "Calcular quanto papel cobre um cubo"],
    comoUsar: "Comece pela planificação em cruz. Escolha um quadrado para ser o chão, levante as paredes devagar e desça a tampa. Antes de dobrar a próxima, pergunte: qual destes quadrados vai virar a tampa? A criança dá o palpite, dobra e confere. O cubo não tem trava, então ela segura fechado com as mãos. Dobre só até a parede ficar em pé, sem forçar.",
    aviso: "Não indicado para menores de 3 anos. Se uma dobradiça trincar ou uma parede soltar, pare de usar a peça: os pedaços podem ser pequenos.",
    pdf: { arquivo: "/apostilas-pdf/planificacoes-do-cubo-guia-e-atividades.pdf", nome: "Planificacoes-do-Cubo-Guia-e-Atividades-Atlas-do-Aprender.pdf", paginas: 20, precisa: "das Planificações do Cubo", dentro: "Mapa das 11 planificações, passo a passo, 9 atividades, 2 treinos, o jogo Corrida dos Onze, certificado e gabarito." },
    preco: "66,90",
    imagemDoProjeto: true,
    fotos: 4,
    alts: [
      "Planificações do cubo em peças laranja: uma aberta em cruz, duas dobrando e dois cubos",
      "As 11 planificações do cubo, todas diferentes, abertas sobre a mesa",
      "A mesma planificação em três momentos: aberta, com as paredes subindo e fechada em cubo",
      "Planificação de duas filas de três em cima do desenho em tamanho real do caderno de atividades",
    ],
    explica: {
      pergunta: "Quantas planificações tem o cubo?",
      resposta: "O cubo tem 11 planificações diferentes. Dá para juntar seis quadrados, lado com lado, de 35 jeitos, mas só 11 deles dobram e fecham um cubo. Peças que ficam iguais quando giradas ou viradas contam como uma só.",
      tabela: {
        legenda: "As 11 planificações do cubo, separadas pela fila mais comprida",
        colunas: ["Família", "Como reconhecer", "Quantas são"],
        linhas: [
          ["Fila de quatro", "Quatro quadrados seguidos e um de cada lado da fila", "6"],
          ["Fila de três", "Três quadrados seguidos no meio, dois de um lado e um do outro", "3"],
          ["Escada", "Três degraus de dois quadrados", "1"],
          ["Duas filas de três", "Duas filas de três quadrados, ligadas por um lado só", "1"],
          ["Total", "", "11"],
        ],
      },
      nota: "Duas pistas para descartar as que não fecham: fila de cinco ou seis quadrados e quatro quadrados formando um quadrado maior nunca viram cubo.",
    },
    faq: [
      ["O que é planificação do cubo?", "É o cubo aberto e deitado no plano: seis quadrados iguais, ligados pelos lados. Dobrando nas linhas, eles viram as seis faces do cubo."],
      ["Como saber se uma planificação fecha um cubo?", "Escolha um quadrado para ser o chão e imagine os outros subindo. Se cada um dos seis ocupar um lugar diferente (chão, tampa e quatro paredes), ela fecha. Se dois caírem no mesmo lugar, não fecha."],
      ["Como descobrir as faces opostas na planificação?", "Numa fila reta de quadrados, pule um: o seguinte é o oposto. Em uma fila de quatro, o primeiro é oposto ao terceiro, e o segundo é oposto ao quarto."],
      ["Quantas faces, arestas e vértices tem o cubo?", "O cubo tem 6 faces, 12 arestas e 8 vértices. Na planificação aberta há 5 dobras e 14 lados soltos, que se encontram dois a dois quando o cubo fecha: 5 + 7 = 12 arestas."],
      ["Em que ano a criança estuda planificação?", "Na BNCC, as planificações aparecem no 3º ano (EF03MA14), voltam no 4º com prismas e pirâmides (EF04MA17) e no 5º com prismas, pirâmides, cilindros e cones (EF05MA16). O cubo é um prisma."],
      ["As peças vêm montadas?", "Sim. Cada planificação é uma peça só, com as seis paredes já ligadas por dobradiças. É só dobrar."],
    ],
    veja: [["Apostila Formas que Rolam: figuras espaciais, 2º ano", "/apostilas/formas-que-rolam"]],
    temas: [["mat", "2", 5]],
  },
  {
    // Falta só o link: quando o anúncio estiver no ar, preencha `mercadoLivre` e `preco`. O "Em breve" some sozinho.
    slug: "pequenos-invisiveis",
    seo: {
      titulo: "Modelo de bactéria, fungo e vírus em 3D para o 4º ano",
      descricao: "Bactéria, fungo e vírus em 3D que abrem ao meio, com 14 plaquinhas para nomear as partes. Caderno de atividades de Ciências em PDF grátis, com gabarito.",
    },
    bncc: [
      { codigo: "EF04CI06", texto: "Relacionar a participação de fungos e bactérias no processo de decomposição, reconhecendo a importância ambiental desse processo." },
      { codigo: "EF04CI07", texto: "Verificar a participação de microrganismos na produção de alimentos, combustíveis, medicamentos, entre outros." },
      { codigo: "EF04CI08", texto: "Propor, a partir do conhecimento das formas de transmissão de alguns microrganismos (vírus, bactérias e protozoários), atitudes e medidas adequadas para prevenção de doenças a eles associadas." },
    ],
    nome: "Pequenos Invisíveis: bactéria, fungo e vírus",
    emoji: "🦠",
    area: "cie",
    idade: "a partir do 4º ano",
    resumo: "Uma bactéria, um fungo e um vírus do tamanho da mão, que abrem ao meio para a criança espiar por dentro. São 14 plaquinhas com o nome das partes: ela lê, diz o que a parte faz e encaixa no lugar. Com os três lado a lado, fica fácil ver por que o vírus é diferente dos outros dois.",
    vem: ["Modelo de bactéria com flagelo, com 5 plaquinhas", "Modelo de fungo (levedura com broto), com 5 plaquinhas", "Modelo de vírus com espículas, com 4 plaquinhas", "Uma base com o nome para cada modelo", "Caderno de uso e atividades em PDF, para baixar aqui"],
    trabalha: ["Reconhecer bactéria, fungo e vírus", "Nomear as partes e dizer o que cada uma faz", "Comparar: quem tem célula, núcleo e parede", "Como os microrganismos ajudam no pão, no iogurte e na decomposição", "Como as doenças passam e como se proteger", "Fazer uma experiência com fermento, mudando uma coisa de cada vez"],
    comoUsar: "Ponha os três fechados na mesa e pergunte o que é igual e o que é diferente. Depois abra um de cada vez. A criança lê a plaquinha em voz alta, diz o que a parte faz e só então procura o lugar. Para fechar, tire antes as plaquinhas de dentro. Lembre que as cores e o tamanho são do modelo: de verdade, um vírus é muito menor que uma bactéria.",
    aviso: "Não indicado para menores de 3 anos. As plaquinhas têm hastes: use à mesa, com um adulto por perto.",
    pdf: { arquivo: "/apostilas-pdf/pequenos-invisiveis-guia-e-atividades.pdf", nome: "Pequenos-Invisiveis-Guia-e-Atividades-Atlas-do-Aprender.pdf", paginas: 20, precisa: "dos modelos Pequenos Invisíveis", dentro: "Passo a passo, 9 atividades, a experiência do fermento, 2 treinos, o jogo Quem Sou Eu?, certificado e gabarito." },
    preco: "154,90",
    imagemDoProjeto: true,
    fotos: 5,
    alts: [
      "Modelos de bactéria, fungo e vírus abertos, com plaquinhas que dão nome às partes",
      "Modelo de bactéria aberto, com as plaquinhas parede, citoplasma, DNA, ribossomos e flagelo",
      "Modelo de levedura, um fungo, aberto, com núcleo, vacúolo, mitocôndria, broto e parede",
      "Modelo de vírus aberto, com as plaquinhas envelope, capsídeo, RNA e espículas",
      "Modelo de bactéria ao lado da página do caderno de atividades sobre as partes da bactéria",
    ],
    explica: {
      pergunta: "Qual é a diferença entre bactéria, fungo e vírus?",
      resposta: "A bactéria é um ser vivo de uma célula só, sem núcleo. O fungo tem célula com núcleo: pode ter uma só, como a levedura do pão, ou muitas, como o cogumelo. O vírus não é feito de célula: é um pacotinho de instruções que só se multiplica dentro da célula de outro ser.",
      tabela: {
        legenda: "Bactéria, fungo e vírus lado a lado",
        colunas: ["", "Bactéria", "Fungo (levedura)", "Vírus"],
        linhas: [
          ["É feito de célula?", "Sim, uma", "Sim, uma", "Não"],
          ["Tem núcleo?", "Não", "Sim", "Não"],
          ["Tem parede?", "Sim, quase sempre", "Sim", "Não"],
          ["Onde ficam as instruções?", "No DNA, solto no citoplasma", "No DNA, dentro do núcleo", "No DNA ou no RNA, dentro do capsídeo"],
          ["Como se multiplica?", "Divide-se em duas", "Faz um broto", "Usa uma célula para fazer cópias"],
          ["Tamanho aproximado", "2 milésimos de milímetro", "5 milésimos de milímetro", "1 décimo de milésimo de milímetro"],
          ["Um exemplo no dia a dia", "As que fazem o iogurte", "O fermento do pão", "O da gripe"],
        ],
      },
      nota: "Tamanhos arredondados de exemplos comuns: uma bactéria do intestino, a levedura do pão e um coronavírus. Há espécies maiores e menores.",
    },
    faq: [
      ["Quais são as partes da bactéria?", "No modelo: a parede, que protege e dá forma; o citoplasma, a gelatina de dentro; o DNA, com as instruções; os ribossomos, que fabricam proteínas; e o flagelo, que gira e empurra. Nem toda bactéria tem flagelo."],
      ["Quais são as partes do vírus?", "No modelo: o RNA, com as instruções; o capsídeo, a caixinha de proteína em volta; o envelope, a capa de fora com gordura; e as espículas, que grudam na célula. Alguns vírus têm DNA no lugar do RNA, e alguns não têm envelope."],
      ["Vírus é um ser vivo?", "Os cientistas ainda discutem. O vírus tem instruções e faz cópias, mas não é feito de célula e não faz nada sozinho: precisa entrar em uma célula para se multiplicar."],
      ["Por que lavar as mãos com sabão ajuda contra vírus?", "O sabão desmancha gordura, e alguns vírus têm uma capa de gordura, o envelope. Sem ela, eles se desmontam. O sabão também solta da pele outros vírus, bactérias e fungos, que a água leva embora."],
      ["O 4º ano precisa decorar as partes da célula?", "Não. No 4º ano, a BNCC pede decomposição, uso dos microrganismos nos alimentos e remédios e prevenção de doenças. A célula é estudada com detalhe no 6º ano. O modelo serve para ver e comparar, não para decorar."],
      ["As cores são de verdade?", "Não. As cores ajudam a reconhecer as partes. O tamanho também é do modelo: na vida real, cerca de 20 vírus em fila fazem o comprimento de uma bactéria."],
    ],
    veja: [
      ["Jogo online grátis Pequenos Invisíveis", "/vivas/pequenos-invisiveis"],
      ["Apostila Pequenos Invisíveis: microrganismos, 4º ano", "/apostilas/pequenos-invisiveis"],
    ],
    temas: [["cie", "4", 2]],
  },
  {
    // Falta só o link: quando o anúncio estiver no ar, preencha `mercadoLivre` e `preco`. O "Em breve" some sozinho.
    slug: "kit-de-fracoes",
    seo: {
      titulo: "Kit de Frações em barras 3D para o 4º e 5º ano",
      descricao: "39 barras coloridas, do inteiro ao décimo, para ver, pegar e comparar frações. Com caixa para guardar e caderno de atividades em PDF grátis, com gabarito.",
    },
    bncc: [
      { codigo: "EF04MA09", texto: "Reconhecer as frações unitárias mais usuais (1/2, 1/3, 1/4, 1/5, 1/10 e 1/100) como unidades de medida menores que a unidade." },
      { codigo: "EF05MA04", texto: "Identificar frações equivalentes." },
    ],
    nome: "Kit de Frações em Barras",
    emoji: "🟧",
    area: "mat",
    idade: "a partir do 4º ano",
    resumo: "Por que 1/8 é menor que 1/2, se 8 é maior que 2? Com as barras na mão, a criança vê a resposta. A barra vermelha é o inteiro. As outras cores são o mesmo inteiro cortado em partes iguais, com a fração escrita em cada peça: basta pôr uma embaixo da outra para comparar, trocar e somar.",
    vem: ["39 barras em 8 cores: o inteiro, meios, terços, quartos, quintos, sextos, oitavos e décimos", "Caixa com uma fileira para cada cor", "Tampa de correr, com trava", "Caderno de uso e atividades em PDF, para baixar aqui"],
    trabalha: ["O que o numerador e o denominador dizem", "Comparar e pôr frações em ordem", "Frações equivalentes, como 1/2 = 2/4 = 4/8", "Somar e subtrair, com pedaços iguais e diferentes", "Fração maior que o inteiro e fração de uma quantidade"],
    comoUsar: "Ponha a barra vermelha na mesa e pergunte: quantas verdes cobrem a vermelha? Depois, cubra uma laranja com verdes, azuis, roxas e rosas: são os muitos nomes da metade. Comece sempre com as peças encostadas na mesma ponta. No caderno, vários desenhos estão em tamanho real, e a criança põe as barras em cima da folha.",
    aviso: "Contém peças pequenas. Não indicado para menores de 3 anos.",
    pdf: { arquivo: "/apostilas-pdf/kit-de-fracoes-guia-e-atividades.pdf", nome: "Kit-de-Fracoes-Guia-e-Atividades-Atlas-do-Aprender.pdf", paginas: 20, precisa: "do Kit de Frações", dentro: "Passo a passo, 9 atividades, 2 treinos, o jogo Feche o Inteiro, certificado e gabarito." },
    preco: "65,90",
    imagemDoProjeto: true,
    fotos: 4,
    temas: [["mat", "4", 2], ["mat", "5", 1]],
    shopee: "https://shopee.com.br/product/1933090137/58226737728/",
  },
  {
    // Falta só o link: quando o anúncio estiver no ar, preencha `mercadoLivre` e `preco`. O "Em breve" some sozinho.
    slug: "regua-dos-verbos",
    seo: {
      titulo: "Régua dos Verbos: conjugação para o 4º ano em diante",
      descricao: "Régua de correr que mostra a terminação do verbo ontem, hoje e amanhã, para cada pessoa. Grupos -AR, -ER, -IR e o verbo ser, com caderno de atividades em PDF grátis.",
    },
    bncc: [
      { codigo: "EF04LP06", texto: "Identificar em textos e usar na escrita a concordância entre substantivo ou pronome pessoal e verbo." },
      { codigo: "EF05LP05", texto: "Identificar a expressão de presente, passado e futuro em tempos verbais do modo indicativo." },
    ],
    nome: "Régua dos Verbos",
    emoji: "🟨",
    area: "por",
    idade: "a partir do 4º ano",
    resumo: "Puxe o cartão, leia a janela e descubra como o verbo termina. A criança escolhe quem faz a ação, e a régua mostra a terminação de ontem, de hoje e de amanhã. Junta com a raiz do verbo e pronto: vend + eremos, amanhã nós venderemos.",
    vem: ["Capa com quatro janelas: quem, ontem, hoje e amanhã", "Cartão 1: verbos em -AR de um lado e em -ER do outro", "Cartão 2: verbos em -IR de um lado e o verbo ser do outro", "Caderno de uso e atividades em PDF, para baixar aqui"],
    trabalha: ["Conjugar no passado, no presente e no futuro", "Fazer o verbo combinar com quem pratica a ação", "Separar a raiz e a terminação", "Escolher entre -AM e -ÃO: cantaram ou cantarão?", "Perceber os verbos que fogem da regra"],
    comoUsar: "Escolha um verbo, tire o final (-AR, -ER ou -IR) e encaixe o cartão desse grupo. Puxe até a janela mostrar a pessoa e leia em voz alta a palavra montada. Com o tempo, a criança responde primeiro e puxa o cartão só para conferir. A régua serve para os verbos regulares e para o verbo ser; o caderno mostra o que fazer com os irregulares, como fazer e trazer.",
    aviso: "Não indicada para menores de 3 anos.",
    pdf: { arquivo: "/apostilas-pdf/regua-dos-verbos-guia-e-atividades.pdf", nome: "Regua-dos-Verbos-Guia-e-Atividades-Atlas-do-Aprender.pdf", paginas: 20, precisa: "da Régua dos Verbos", dentro: "Passo a passo, 9 atividades, 2 treinos, o jogo da trilha, certificado e gabarito." },
    preco: "29,90",
    imagemDoProjeto: true,
    fotos: 3,
    temas: [["por", "4", 2]],
  },
  {
    slug: "jogo-de-fracoes",
    seo: {
      titulo: "Jogo Educativo de Frações em 3D | 3º ao 5º Ano",
      descricao: "Tabuleiro de encaixe com o inteiro, metades, terços, quartos, quintos e sextos para a criança ver, pegar e comparar frações. Para o 3º ao 5º ano, com guia de uso ligado às trilhas de Matemática.",
    },
    bncc: [
      { codigo: "EF03MA09", texto: "Relacionar divisões exatas por 2, 3, 4, 5 e 10 a metade, terça, quarta, quinta e décima parte." },
      { codigo: "EF04MA09", texto: "Reconhecer as frações unitárias mais usuais (1/2, 1/3, 1/4, 1/5, 1/10 e 1/100) como unidades de medida menores que a unidade." },
      { codigo: "EF05MA04", texto: "Identificar frações equivalentes." },
    ],
    nome: "Jogo de Frações",
    emoji: "🍕",
    area: "mat",
    idade: "a partir de 7 anos",
    resumo: "Um tabuleiro com seis círculos de encaixe: o inteiro e o mesmo círculo cortado em metades, terços, quartos, quintos e sextos. Cada cor é uma fração e cada peça traz o número escrito, então a criança vê, pega e compara o tamanho de cada pedaço.",
    trabalha: ["Ideia de inteiro e partes iguais", "Comparar frações (1/3 ou 1/4?)", "Frações equivalentes", "Coordenação motora fina"],
    comoUsar: "Tire as peças e peça para a criança remontar cada círculo, contando quantas peças formam um inteiro. Depois ponha peças lado a lado: quantos quartos cobrem uma metade? Quantos sextos cobrem um terço? Qual pedaço é maior, um terço ou um quinto? Combina com a apostila Pedaço por Pedaço.",
    fotos: 1,
    temas: [["mat", "3", 5], ["mat", "4", 2], ["mat", "5", 1]],
    mercadoLivre: `https://www.mercadolivre.com.br/jogo-educativo-de-fracoes--estimula-raciocinio-logico/up/MLBU5372493260${ML}`,
    preco: "71,90",
  },
  {
    slug: "domino-matematico",
    seo: {
      titulo: "Dominó matemático de somar e subtrair (1º ao 3º ano)",
      descricao: "Dominó em que cada lado da peça é uma conta de somar ou subtrair até 10. A criança calcula para encaixar e treina o cálculo mental jogando. Para o 1º ao 3º ano.",
    },
    bncc: [
      { codigo: "EF01MA06", texto: "Construir fatos básicos da adição e usá-los no cálculo para resolver problemas." },
      { codigo: "EF02MA05", texto: "Construir fatos básicos da adição e da subtração e usá-los no cálculo mental ou escrito." },
    ],
    nome: "Dominó Matemático Math Match",
    emoji: "🎲",
    area: "mat",
    idade: "a partir de 6 anos",
    resumo: "Um dominó em que cada lado da peça é uma conta de somar ou subtrair (3+1, 9-4, 6+3…). Encaixa quem tem o mesmo resultado: para jogar, a criança precisa calcular, e calcula sem perceber que está treinando. Vem numa caixa com tampa de correr para guardar as peças; a cor varia conforme a opção escolhida.",
    trabalha: ["Adição e subtração até 10", "Cálculo mental", "Atenção", "Esperar a vez e seguir regras"],
    comoUsar: "Jogue em dupla ou em família, com as peças viradas. No começo vale contar nos dedos ou usar tampinhas; com o tempo, desafie a responder de cabeça. Uma partida por dia rende mais que uma lista de contas.",
    fotos: 3,
    temas: [["mat", "1", 3], ["mat", "2", 2], ["mat", "3", 1]],
    mercadoLivre: `https://www.mercadolivre.com.br/domino-matematico-math-match-educativo/up/MLBU5331165987${ML}`,
    preco: "65,00",
  },
  {
    slug: "giragenio",
    seo: {
      titulo: "GiraGênio: spinner da tabuada (multiplicar e dividir)",
      descricao: "Discos de engrenagens que giram e mostram uma conta: a criança diz o resultado e treina a tabuada em rodadas rápidas. Para o 1º ao 3º ano, junto com as trilhas de Matemática.",
    },
    bncc: [
      { codigo: "EF03MA03", texto: "Construir e usar fatos básicos da adição e da multiplicação no cálculo mental ou escrito." },
    ],
    nome: "GiraGênio: spinner matemático",
    emoji: "🌀",
    area: "mat",
    idade: "a partir de 6 anos",
    resumo: "Discos de engrenagens para girar e calcular: cada disco tem uma operação no centro (2×, ×5, ÷3, ÷8…) e, ao girar as engrenagens, a seta aponta um número e a criança diz o resultado. Junta o gosto pelo brinquedo de mexer nas mãos com o treino da tabuada, em rodadas rápidas.",
    trabalha: ["Tabuada de multiplicar e dividir", "Rapidez no cálculo", "Concentração", "Coordenação fina"],
    comoUsar: "Use em rodadas curtas, de 3 a 5 minutos, com um disco por vez: gire, diga o resultado da conta que a seta mostrar e marque um ponto a cada acerto. Comece pelo 2× e pelo ×5 e deixe as divisões para depois. Bom para o treino diário e para os dias em que a criança está agitada.",
    fotos: 1,
    temas: [["mat", "1", 3], ["mat", "2", 2], ["mat", "3", 1]],
    mercadoLivre: `https://www.mercadolivre.com.br/giragenio-spinner-matematico-para-criancas--fidget-spinner/up/MLBU5331645429${ML}`,
    preco: "79,90",
  },
  {
    slug: "esqueleto-3d",
    seo: {
      titulo: "Quebra-cabeça 3D do esqueleto humano para crianças",
      descricao: "Esqueleto para montar peça por peça: a criança descobre onde fica cada osso e como as partes do corpo se encaixam. A partir de 6 anos, ligado às trilhas de Ciências.",
    },
    bncc: [
      { codigo: "EF01CI02", texto: "Localizar, nomear e representar partes do corpo humano e explicar suas funções." },
    ],
    nome: "Quebra-cabeça 3D do Esqueleto Humano",
    emoji: "🦴",
    area: "cie",
    idade: "a partir de 6 anos",
    resumo: "Um esqueleto para montar peça por peça: a criança descobre onde fica cada osso, como as partes se encaixam e por que o corpo se mexe do jeito que se mexe.",
    trabalha: ["Partes do corpo e principais ossos", "Noção de espaço e encaixe", "Vocabulário científico", "Paciência e coordenação"],
    comoUsar: "Monte junto na primeira vez, nomeando cada parte: crânio, costelas, coluna, braço, perna. Depois peça que a criança encontre os mesmos ossos no próprio corpo, apalpando. Na segunda montagem, ela já faz sozinha.",
    temas: [["cie", "1", 1], ["cie", "5", 1]],
    mercadoLivre: `https://www.mercadolivre.com.br/quebracabeca-corpo-humano-esqueleto-3d/up/MLBU5569140592${ML}`,
    preco: "49,90",
  },
  {
    slug: "quebra-cabeca-deslizante-natal",
    seo: {
      titulo: "Kit de 2 quebra-cabeças deslizantes de Natal 3×3",
      descricao: "Dois quebra-cabeças deslizantes 3×3, Papai Noel e elfo, para treinar raciocínio lógico e atenção. Presente de Natal educativo, a partir de 6 anos.",
    },
    nome: "Kit 2 Quebra-Cabeças Deslizantes de Natal 3×3",
    emoji: "🎅",
    area: "mat",
    idade: "a partir de 6 anos",
    resumo: "Dois quebra-cabeças deslizantes 3×3, um de Papai Noel e outro de elfo natalino, cada um com seu próprio tabuleiro. O desafio é mover as peças pelo espaço vazio até reconstruir o personagem. Um presente de Natal que treina a cabeça e rende momentos de desafio em família.",
    trabalha: ["Planejamento de movimentos", "Raciocínio lógico e resolução de problemas", "Percepção visual e orientação espacial", "Atenção, persistência e coordenação olho-mão"],
    comoUsar: "Embaralhe deslizando as peças e entregue para a criança remontar, uma peça por vez para o espaço vazio. Monte junto nas primeiras vezes e pergunte em voz alta: qual peça precisa sair do lugar primeiro? Valorize a persistência, não a velocidade. Com dois kits, dá para fazer desafio em dupla: cada um embaralha o do outro.",
    fotos: 2,
    temas: [["mat", "1", 4]],
    shopee: "https://shopee.com.br/product/1933090137/58222545876/",
    preco: "39,90",
  },
  {
    slug: "quebra-cabeca-deslizante-numeros-e-letras",
    seo: {
      titulo: "Quebra-cabeça deslizante de números e letras (dupla face)",
      descricao: "Tabuleiro 4×5 com números de um lado e letras do outro: a criança desliza as peças até pôr tudo em ordem crescente ou alfabética. Para o início da alfabetização, a partir de 6 anos.",
    },
    bncc: [
      { codigo: "EF01MA05", texto: "Comparar números naturais de até duas ordens." },
      { codigo: "EF01LP04", texto: "Distinguir as letras do alfabeto de outros sinais gráficos." },
    ],
    nome: "Quebra-Cabeça Deslizante Dupla Face 4×5: Números e Letras",
    emoji: "🔢",
    area: "mat",
    idade: "a partir de 6 anos",
    resumo: "Dois desafios em um único quebra-cabeça: um tabuleiro com grade 4×5 que tem números na frente e letras do alfabeto no verso. A criança vira o jogo para escolher o desafio e desliza as peças pelo espaço vazio até deixar os números em ordem crescente ou as letras em ordem alfabética. Feito em impressão 3D; as cores seguem a opção escolhida no anúncio.",
    trabalha: ["Reconhecimento de números e letras", "Ordem numérica e alfabética", "Planejamento de movimentos e raciocínio lógico", "Atenção, percepção espacial e persistência"],
    comoUsar: "Escolha um lado, embaralhe deslizando as peças e desafie a criança a pôr tudo em ordem, uma peça por vez para o espaço vazio. Comece pelo lado dos números, que é mais fácil de conferir, e vire para as letras quando ela já souber o alfabeto. Peça que diga em voz alta o número ou a letra que está procurando. Valorize a persistência e a troca de estratégia quando travar, não a velocidade.",
    fotos: 3,
    temas: [["mat", "1", 1], ["mat", "1", 2], ["por", "1", 2]],
    shopee: "https://shopee.com.br/product/1933090137/58272570483/",
    preco: "34,90",
  },
  {
    slug: "kit-de-angulos",
    seo: {
      titulo: "Kit de ângulos de 0° a 360° em 3D para o 4º e 5º ano",
      descricao: "Molduras de triângulo, quadrado, paralelogramo, hexágono e círculo com peças de 60°, 90°, 120°, 240°, 270° e 300° para encaixar, comparar e completar a volta inteira. Com cubo e pirâmide. Para o 4º e 5º ano.",
    },
    bncc: [
      { codigo: "EF04MA18", texto: "Reconhecer ângulos retos e não retos em figuras poligonais com o uso de dobraduras, esquadros ou softwares de geometria." },
    ],
    nome: "Kit Educativo de Ângulos 0° a 360°",
    emoji: "📐",
    area: "mat",
    idade: "a partir do 4º ano",
    resumo: "Ângulo é difícil de entender só no papel. Neste kit, cada ângulo vira uma peça colorida com o valor escrito, para encaixar nos cantos das figuras: triângulo, quadrado, paralelogramo, hexágono e círculo. Vêm 4 peças de 90°, 3 de 60°, 6 de 120° e uma de 240°, uma de 270° e uma de 300°, além de um cubo e uma pirâmide vazados. A criança vê e sente que o canto do quadrado é reto, que o do triângulo é mais fechado e o do hexágono mais aberto, e que duas peças podem completar a volta inteira de 360°. Feito em impressão 3D.",
    trabalha: ["Ângulo como abertura e giro", "Ângulo reto (90°) e ângulos menores e maiores que ele", "Os ângulos do triângulo, do quadrado, do paralelogramo e do hexágono", "A volta completa: 300° + 60°, 270° + 90°, 240° + 120°", "Visão espacial com o cubo e a pirâmide"],
    comoUsar: "Comece pelo quadrado: encaixe as quatro peças de 90° e mostre que é o mesmo canto de uma folha de papel, o ângulo reto. Depois compare com o triângulo (60°, mais fechado) e o hexágono (120°, mais aberto). No paralelogramo, a criança descobre que os cantos têm dois tamanhos. No círculo, desafie: qual peça pequena completa a de 300°? E a de 270°? Para terminar, saiam caçando ângulos retos pela casa: portas, livros, a quina da mesa.",
    fotos: 5,
    temas: [["mat", "4", 5]],
    shopee: "https://shopee.com.br/product/1933090137/58274897604/",
    preco: "59,90",
  },
];

export const jogosDoTema = (m: Materia, ano: string, tema: number) =>
  LOJA.filter((p) => aVenda(p) && p.temas.some(([a, b, c]) => a === m && b === ano && c === tema));

export const produtoPorSlug = (slug: string) => LOJA.find((p) => p.slug === slug);
