import { REF, type Artigo } from "../tipos";

const artigo: Artigo = { ...{
  "slug": "como-fazer-bingo-matematico",
  "caminho": "/duvidas/como-fazer-bingo-matematico",
  "tema": "matematica",
  "emoji": "🎲",
  "pergunta": "Como fazer bingo matemático na sala de aula?",
  "descricao": "Gere uma cartela por criança e combine a regra de vitória. Sorteie uma chamada, dê tempo para o cálculo e peça que cada participante marque o resultado se ele estiver na cartela.",
  "resposta": "Gere uma cartela por criança e combine a regra de vitória. Sorteie uma chamada, dê tempo para o cálculo e peça que cada participante marque o resultado se ele estiver na cartela.",
  "explicacao": [
    {
      "h": "Prepare o jogo",
      "p": [
        "Comece com cartelas de 3 × 3. Selecione a operação que a turma já estuda. O material reúne as cartelas, as fichas recortáveis e as respostas para conferência."
      ]
    },
    {
      "h": "Projete uma chamada de cada vez",
      "p": [
        "Se sair 6 × 4, dê tempo para pensar antes de revelar 24. Uma criança pode dobrar 6 × 2. Outra pode contar quatro grupos de seis. Peça que expliquem como as duas estratégias chegam ao mesmo resultado."
      ]
    },
    {
      "h": "Confira o bingo e retome as estratégias",
      "p": [
        "Combine linha, coluna, diagonal ou cartela cheia. Antes de anunciar a vitória, confira se cada número marcado foi sorteado. Retome uma chamada difícil no quadro e peça uma maneira diferente de resolvê-la."
      ]
    }
  ],
  "exemplos": {
    "h": "Uma atividade para experimentar",
    "p": [
      "Em uma turma do 3º ano, prepare cartelas de adição. Troque o papel de quem sorteia a cada rodada e use o gabarito para conferir os resultados."
    ]
  },
  "teste": {
    "href": "/geradores/bingo-matematico",
    "botao": "Abrir o gerador gratuito",
    "texto": "Escolha as opções, visualize as páginas e baixe o PDF para imprimir."
  },
  "relacionados": [
    "/geradores/bingo-matematico",
    "/laboratorios/multiplicacao",
    "/duvidas/como-ensinar-a-tabuada"
  ],
  "publicado": "2026-12-15",
  "atualizado": "2026-12-15"
}, referencias: [REF.bncc] } satisfies Artigo;

export default artigo;
