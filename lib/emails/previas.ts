/** Exemplos de cada e-mail automático, com dados fictícios, para a prévia no painel. */
import { boasVindas, saudade, type Email } from "./modelos";
import { cadContinuidade, cadDemonstracao, cadEvolucao, cadGratis, cadIncentivo, cadProduto, cadRotina, cadTestes } from "./sequencia";
import { dlAlem, dlComoUsar, dlOferta } from "./downloads";
import { emailDica, emailOferta, emailPlano7, emailPratica, emailRefazer } from "./fluencia";
import { materialDoArquivo, produtoPorSlug, todosOsMateriais } from "./recomendacoes";

const D = "#descadastro";
const produto = produtoPorSlug("leitor-30-dias")!;
const interesse = { produto, motivo: "Pelo resultado do teste de fluência (perfil <b>Leitor iniciante</b>)" };
const material = materialDoArquivo("/apostilas-pdf/brincar-com-as-palavras.pdf") || todosOsMateriais().find((m) => m.oferta)!;
const fase = { nome: "Letras e seus sons", href: "/trilhas/portugues/1-ano#tema-2", emoji: "🔤" };

export const PREVIAS: { id: string; grupo: string; nome: string; montar: () => Email | null }[] = [
  { id: "cad_d0", grupo: "Cadastro", nome: "Dia 0 · Boas-vindas", montar: () => boasVindas(D) },
  { id: "cad_d2", grupo: "Cadastro", nome: "Dia 2 · Testes e diagnóstico", montar: () => cadTestes(D) },
  { id: "cad_d4", grupo: "Cadastro", nome: "Dia 4 · Materiais grátis", montar: () => cadGratis(D) },
  { id: "cad_d6", grupo: "Cadastro", nome: "Dia 6 · Orientação prática", montar: () => cadRotina(D) },
  { id: "cad_d8", grupo: "Cadastro", nome: "Dia 8 · Produto do interesse", montar: () => cadProduto(D, interesse) },
  { id: "cad_d8_geral", grupo: "Cadastro", nome: "Dia 8 · Sem interesse conhecido", montar: () => cadProduto(D) },
  { id: "cad_d11", grupo: "Cadastro", nome: "Dia 11 · Por dentro do produto", montar: () => cadDemonstracao(D, interesse) },
  { id: "cad_d14", grupo: "Cadastro", nome: "Dia 14 · Próximo passo", montar: () => cadContinuidade(D, { crianca: "Ana", fase }) },
  { id: "cad_d21", grupo: "Cadastro", nome: "Dia 21 · Manter o ritmo", montar: () => cadIncentivo(D) },
  { id: "cad_d30", grupo: "Cadastro", nome: "Dia 30 · Acompanhar a evolução", montar: () => cadEvolucao(D, true) },
  { id: "dl_d1", grupo: "Depois do download", nome: "Dia 1 · Como usar", montar: () => dlComoUsar(D, [material]) },
  { id: "dl_d3", grupo: "Depois do download", nome: "Dia 3 · Para ir além", montar: () => dlAlem(D, [material]) },
  { id: "dl_d5", grupo: "Depois do download", nome: "Dia 5 · Produto relacionado", montar: () => dlOferta(D, [material]) },
  { id: "flu_plano_pre", grupo: "Teste de fluência", nome: "Dia 0 · Plano de 7 dias (pré-leitor, autorizou marketing)", montar: () => emailPlano7("pre", 12, { marketing: true, descadastro: D }) },
  { id: "flu_plano_iniciante", grupo: "Teste de fluência", nome: "Dia 0 · Plano de 7 dias (iniciante, só o plano)", montar: () => emailPlano7("iniciante", 45, { marketing: false, descadastro: D }) },
  { id: "flu_plano_fluente", grupo: "Teste de fluência", nome: "Dia 0 · Plano de 7 dias (fluente, autorizou marketing)", montar: () => emailPlano7("fluente", 90, { marketing: true, descadastro: D }) },
  { id: "flu_dica1", grupo: "Teste de fluência", nome: "Dia 2 · Dica 1 (iniciante)", montar: () => emailDica("iniciante", 1, D) },
  { id: "flu_dica2", grupo: "Teste de fluência", nome: "Dia 4 · Dica 2 (iniciante)", montar: () => emailDica("iniciante", 2, D) },
  { id: "flu_oferta", grupo: "Teste de fluência", nome: "Dia 6 · Oferta (iniciante)", montar: () => emailOferta("iniciante", D) },
  { id: "flu_pratica", grupo: "Teste de fluência", nome: "Dia 12 · Atividade prática (iniciante)", montar: () => emailPratica("iniciante", D) },
  { id: "flu_refazer", grupo: "Teste de fluência", nome: "Dia 30 · Refazer o teste (iniciante)", montar: () => emailRefazer("iniciante", 62, D) },
  { id: "saudade", grupo: "Reativação", nome: "Sentimos sua falta", montar: () => saudade({ crianca: "Ana", fase }, D) },
];
