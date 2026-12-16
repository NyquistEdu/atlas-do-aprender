import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CONTATO } from "@/lib/contato";
import { PEDIR_CONSENTIMENTO } from "@/lib/consentimento";
import { PIXEL_OPENAI_ATIVO } from "@/lib/pixelOpenAI";
import { PRIVACIDADE_GERADORES } from "@/lib/geradores/catalogo";
import { NOTA_MEDICAO } from "@/lib/laboratorios/catalogo";

export const metadata: Metadata = {
  title: PEDIR_CONSENTIMENTO ? "Privacidade" : "Privacidade do Pixel da OpenAI",
  description: PEDIR_CONSENTIMENTO
    ? "Como o Atlas do Aprender trata dados, cookies, links de afiliado e compras de apostilas."
    : "Como o Atlas do Aprender usa o Pixel da OpenAI para medir anúncios do ChatGPT.",
  alternates: { canonical: "/privacidade" },
  ...(!PEDIR_CONSENTIMENTO && { robots: { index: false, follow: true } }),
};

function AvisoOpenAI() {
  return (
    <>
      <p>
        Nas páginas de venda selecionadas, visitantes de 18 anos ou mais podem autorizar o Pixel da OpenAI.
        Ele mede visitas, visualizações de apostilas e cliques para iniciar a compra. Ele pode ler a referência do
        anúncio no endereço e usar cookies para relacionar essas ações a anúncios no ChatGPT.
      </p>
      <p>
        O Atlas envia informações do produto e a atividade de navegação ligada a esses eventos. A integração do Atlas
        não inclui campos de identificação, dados das crianças, resultados de testes ou informações de pagamento nesses eventos.
        Quando a correspondência automática está habilitada na OpenAI, o Pixel pode reconhecer informações de contato
        disponíveis em formulários e transformá-las em códigos antes de enviá-las. As páginas selecionadas para esta
        integração são páginas comerciais sem formulário de cadastro.
      </p>
      <p>
        A escolha pode ser alterada em “Preferências de anúncios da OpenAI”, no rodapé. Você pode recusar e seguir navegando ou comprar normalmente.
      </p>
      <p><a href="https://developers.openai.com/ads/measurement-pixel">Como funciona o Pixel da OpenAI</a> · <a href="https://openai.com/policies/privacy-policy/">Política de Privacidade da OpenAI</a></p>
    </>
  );
}

export default function Privacidade() {
  if (!PEDIR_CONSENTIMENTO) {
    if (!PIXEL_OPENAI_ATIVO) notFound();
    return (
      <div className="wrap" style={{ maxWidth: 760 }}>
        <h1 id="pixel-openai">Privacidade do Pixel da OpenAI</h1>
        <AvisoOpenAI />
        {CONTATO.email && <p>Dúvidas sobre seus dados? Escreva para <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>.</p>}
      </div>
    );
  }
  return (
    <div className="wrap" style={{ maxWidth: 760 }}>
      <h1>Privacidade</h1>
      <p className="lead">Como o Atlas do Aprender trata as informações de quem usa o site.</p>

      {PIXEL_OPENAI_ATIVO && <section aria-labelledby="pixel-openai">
        <h2 id="pixel-openai" className="ini-h">Medição de anúncios da OpenAI</h2>
        <AvisoOpenAI />
      </section>}

      <h3 className="ini-h">O que é aberto, sem cadastro</h3>
      <p>Trilhas, livros, jogos, experimentos e o guia podem ser consultados sem criar conta e sem informar nenhum dado. Para <b>baixar apostilas, treinos, chefões ou PDFs dos geradores</b>, é preciso uma conta gratuita, que pede só o e-mail. A mesma conta libera a impressão nos geradores.</p>

      <h3 className="ini-h">Contagem básica de visitas (Vercel Analytics)</h3>
      <p>
        A Vercel, empresa que hospeda o site, faz uma contagem básica de visitas: páginas vistas, país, tipo de aparelho e
        de onde a pessoa veio. Ela não usa cookies, não guarda o endereço IP e não identifica quem visitou.
      </p>

      <h3 className="ini-h">Totais anônimos do próprio site</h3>
      <p>
        O Atlas soma, por dia, quantas vezes algumas ações acontecem: visitas de entrada, cliques em “Comprar”, downloads,
        apostilas vistas e contas criadas, junto com a origem da visita (por exemplo, “anúncio” ou “Instagram”). São só
        totais: não há cookie, endereço IP, e-mail nem qualquer identificação de quem fez a ação. Para lembrar a origem
        quando você volta pelo link do e-mail, o navegador guarda esse rótulo de origem por até 30 dias.
      </p>
      <p>{NOTA_MEDICAO}</p>
      <p>{PRIVACIDADE_GERADORES} A aba pode manter as opções da atividade temporariamente enquanto você confirma o acesso. Quando uma compra é confirmada pela Kiwify, o nome da ferramenta que indicou a apostila pode acompanhar a origem comercial.</p>

      <h3 className="ini-h">Estatísticas de visita (Google Analytics)</h3>
      <p>
        Se você aceitar no aviso de cookies, usamos o Google Analytics para contar visitas e entender quais páginas são
        mais usadas: por exemplo, quantas pessoas abriram as trilhas de Matemática ou de onde vieram (Instagram,
        WhatsApp, buscas). O endereço IP é anonimizado. Se você recusar, o Google
        Analytics não é carregado. Você pode mudar sua escolha a qualquer momento em “Preferências de cookies”, no rodapé.
      </p>

      <h3 className="ini-h">Medição de anúncios (Pixel da Meta)</h3>
      <p>
        O Atlas é divulgado com anúncios no Instagram e no Facebook. Se você aceitar no aviso de cookies, o Pixel da Meta
        registra ações gerais no site, como abrir uma página, criar a conta, marcar uma atividade, clicar em “Ver na
        Amazon” ou em “Comprar”, para medir se os anúncios funcionam e mostrá-los a famílias com interesse parecido. Não
        enviamos nome, e-mail, nome das crianças nem nada do que você escreve no diário. Se você recusar, o Pixel não é
        carregado, e você pode mudar a escolha em “Preferências de cookies”, no rodapé.
      </p>

      <h3 className="ini-h">Links para a Amazon</h3>
      <p>
        Os botões “Ver na Amazon” levam a uma busca pelo livro ou jogo. Como associada da Amazon, eu ganho com compras
        qualificadas, sem nenhum custo a mais para você. A Amazon pode usar os próprios cookies quando você abre o site
        dela; isso segue a política de privacidade da Amazon. O Atlas é e continua gratuito.
      </p>

      <h3 className="ini-h">Compra de apostilas</h3>
      <p>
        As apostilas em PDF são vendidas por uma plataforma de pagamento externa. Ao clicar em “Comprar”, você vai para
        a página dela, que recebe seus dados de pagamento e de entrega e segue a própria política de privacidade. O
        Atlas não vê nem guarda dados de cartão ou de Pix. O site só conta, sem identificar você, quantas vezes cada
        botão de compra foi clicado. Quando a compra é feita, a plataforma avisa o Atlas do pedido (produto, valor e
        status). Do seu e-mail, guardamos só um código embaralhado que não pode ser revertido, para sabermos quantas
        pessoas compraram e quantas voltaram a comprar, sem saber quem são.
      </p>

      <p>Nos guias e no Laboratório de Ângulos, contamos de forma agrupada as visitas, o uso do simulador, os downloads iniciados e os cliques na recomendação do kit e no link para a Shopee. O QR Code do PDF identifica que a visita veio do material impresso. Essas contagens não guardam os ângulos escolhidos nem as respostas dos exercícios. O clique para a Shopee é registrado como saída para a loja.</p>

      <p>No Laboratório de Frações, contamos os modos iniciados e os desafios concluídos em totais agrupados. Também contamos as visitas aos guias e aos materiais, os downloads iniciados e os cliques nos links do jogo e da apostila. O QR Code do PDF identifica a origem da visita e o clique para o Mercado Livre é registrado como saída para a loja. As contagens não guardam as respostas dos exercícios.</p>

      <h3 className="ini-h">Cadastro e diário</h3>
      <p>
        Para marcar temas, livros e usar o diário, você entra com seu e-mail. Guardamos o e-mail, os nomes que você der
        às crianças, as marcações e os registros do diário. Cada pessoa só vê os próprios registros. Esses dados ficam no
        Supabase, o serviço de banco de dados do site, e não são enviados ao Google Analytics, vendidos ou compartilhados.
        Para proteger as crianças, sugerimos usar só o primeiro nome ou um apelido.
      </p>
      <p>
        Quando você está com a conta aberta, o site também anota, por dia, só o tipo de uso: se baixou um material,
        imprimiu uma ficha, fez um teste, jogou um Laboratório, usou o Olhar Atento ou visitou o site. Não anotamos qual
        página você abriu nem o resultado dos testes. Isso serve para sabermos quantas famílias estão usando o Atlas.
      </p>
      <p>
        Também anotamos quais PDFs gratuitos você baixou com a conta aberta e quantas vezes, para entendermos quais
        materiais as famílias mais usam. Só a administradora do Atlas vê essa informação, e ela é apagada junto com a conta.
      </p>

      <h3 className="ini-h">E-mails do Atlas</h3>
      <p>
        Só enviamos e-mails para quem marcou que quer receber, no cadastro ou depois. São poucos por mês: boas-vindas,
        dicas para os primeiros dias, a novidade do mês com o desafio e, se a família passar algumas semanas sem entrar,
        um lembrete da próxima fase da criança. Os e-mails são enviados pelo Brevo, um serviço de envio de e-mails, que
        recebe apenas o endereço e o texto de cada e-mail. Todo e-mail tem um link para parar de receber com um clique,
        e você também pode mudar a escolha na página “E-mails do Atlas”. Nunca vendemos nem compartilhamos o seu e-mail.
      </p>

      <h3 className="ini-h">Aviso de material da Olimpíada de Literatura</h3>
      <p>
        Se você pedir um aviso sobre o material da Candura 19, guardamos na sua conta o pedido, a data e se o aviso foi enviado.
        Usamos o e-mail da sua conta para enviar esse aviso pelo Brevo. Você pode cancelar o pedido na página de Olimpíadas.
        Pedir o aviso não inscreve você nos outros e-mails do Atlas.
      </p>

      <h3 className="ini-h">Teste de fluência</h3>
      <p>
        O teste pergunta o ano escolar da criança e, se você quiser, a idade. Com conta, o resultado, o ano e a idade
        ficam no histórico da criança, que só você vê. Sem conta, o resultado fica apenas no seu navegador. Em todos os
        casos, o site soma uma contagem anônima de testes concluídos por nível, perfil de leitura, ano e idade, sem nome,
        e-mail ou qualquer dado que identifique a família.
      </p>

      <h3 className="ini-h">Resultado do teste de fluência por e-mail</h3>
      <p>
        No fim do teste de fluência, você pode pedir um plano grátis de 7 dias de atividades por e-mail, mesmo sem conta.
        Nesse caso, guardamos só o e-mail, o perfil de leitura (pré-leitor, leitor iniciante ou leitor fluente), o número
        de palavras por minuto e as datas do pedido. O nome da criança não é enviado. O plano chega na hora e, ao pedi-lo, você também
        passa a receber dicas para o perfil, a apresentação do programa de 30 dias indicado e, mais adiante, um convite
        para refazer o teste. Os e-mails saem pelo Brevo e todos
        têm um link para parar de receber com um clique.
      </p>

      <h3 className="ini-h">Pedido de planejamento gratuito</h3>
      <p>
        Quem pede um planejamento informa nome, e-mail, WhatsApp, cidade, dados sobre a rotina da família, sobre a criança
        (primeiro nome, idade, ano escolar, como está na leitura e na matemática) e os horários disponíveis. Esses dados
        ficam no Supabase, só Stephanie Kamarry tem acesso, e são usados apenas para entrar em contato e preparar o
        planejamento. Não são vendidos nem compartilhados. Para apagar o seu pedido, basta escrever para o e-mail abaixo.
      </p>

      <h3 className="ini-h">Apagar seus dados</h3>
      <p>
        Você pode excluir registros do diário e crianças cadastradas a qualquer momento no próprio site. Para apagar a
        conta inteira, peça pelo e-mail abaixo.
      </p>

      <h3 className="ini-h">Contato</h3>
      <p>
        Responsável: Stephanie Kamarry{CONTATO.email ? <>. E-mail: <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a></> : null}.
      </p>
    </div>
  );
}
