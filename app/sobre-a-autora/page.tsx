import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CONTATO } from "@/lib/contato";
import { AUTORA, AUTORA_FOTO, AUTORA_URL, LATTES, autoraJsonLd } from "@/lib/guia/tipos";
import { jsonLd, url } from "@/lib/seo";

const DESC = "Quem escreve o Guia dos Pais e cria os materiais do Atlas do Aprender, e como os artigos são feitos: BNCC, referências abertas e conferidas, data de atualização e limites dos testes.";

export const metadata: Metadata = {
  title: "Sobre a autora: Stephanie Kamarry e como os conteúdos são feitos",
  description: DESC,
  alternates: { canonical: AUTORA_URL },
  openGraph: { title: `Sobre a autora: ${AUTORA}`, description: DESC, type: "profile", images: [{ url: AUTORA_FOTO, width: 480, height: 480, alt: `Foto de ${AUTORA}` }] },
};

export default function SobreAAutora() {
  return (
    <article className="wrap" style={{ maxWidth: 760 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        "@context": "https://schema.org", "@type": "ProfilePage", url: url(AUTORA_URL), inLanguage: "pt-BR",
        mainEntity: autoraJsonLd(),
      })} />
      <p className="eyebrow-i" style={{ margin: 0 }}><Link href="/guia-dos-pais">Guia dos Pais</Link> · Autoria</p>
      <div className="autora-topo">
        <Image className="autora-foto" src={AUTORA_FOTO} alt={`Foto de ${AUTORA}`} width={140} height={140} priority />
        <div>
          <h1>{AUTORA}</h1>
          <p className="lead">Criadora do Atlas do Aprender e autora do Guia dos Pais, das apostilas e dos testes do site.</p>
        </div>
      </div>

      <h3 className="ini-h">Quem sou</h3>
      <p>Sou professora do Instituto Federal de Sergipe (IFS), Campus Lagarto, e pesquisadora da área de educação há 15 anos, além de pesquisar robótica. Sou técnica em Eletrotécnica pelo IFS, graduada em Engenharia Eletrônica e mestre em Engenharia Elétrica pela Universidade Federal de Sergipe (UFS), e doutora em Engenharia Elétrica pela Universidade Federal de Campina Grande (UFCG), com tese sobre sistemas com múltiplos robôs. No IFS, coordeno o LABIC, Laboratório de Inovação e Criatividade, que criei em 2017.</p>
      <p>Fui fundadora e presidente do Instituto Irradiar, uma ONG de educação para crianças em situação de vulnerabilidade social.</p>
      <p>Também sou mãe de três. O Atlas nasceu quando precisei organizar a formação dos meus filhos em casa: dividir o caminho em partes pequenas, testar, medir e ajustar, do jeito que faço na pesquisa. Virou um sistema, da alfabetização ao 5º ano, e eu abri para outras famílias.</p>
      <p>Minha formação acadêmica é na engenharia. O que publico aqui se apoia na Base Nacional Comum Curricular e em pesquisas da área de educação e de psicologia da aprendizagem, sempre citadas no fim de cada artigo.</p>
      <p className="meta">Formação e trajetória completas no <a href={LATTES} target="_blank" rel="noopener noreferrer me">Currículo Lattes</a>.</p>

      <h3 className="ini-h">Como os artigos do Guia dos Pais são feitos</h3>
      <ul>
        <li><b>Currículo oficial como base.</b> O que a criança aprende em cada ano segue a BNCC.</li>
        <li><b>Referências abertas e conferidas.</b> Só cito estudos e documentos que foram abertos e lidos, com link para a fonte. Nada de estatística inventada.</li>
        <li><b>Resposta direta primeiro.</b> Cada artigo começa respondendo à pergunta e depois explica, com exemplos e atividades para casa.</li>
        <li><b>Data de atualização visível.</b> Quando um artigo muda, a data no topo muda junto.</li>
        <li><b>Limites claros.</b> Os testes do Atlas são educativos e não substituem avaliação de fonoaudiólogo, psicopedagogo, médico ou psicólogo. Os artigos dizem quando procurar ajuda profissional.</li>
        <li><b>Materiais pagos indicados com transparência.</b> Quando um artigo recomenda uma apostila paga, o preço aparece junto, ao lado das opções gratuitas.</li>
      </ul>

      <h3 className="ini-h">Correções e contato</h3>
      <p>Encontrou um erro ou uma informação desatualizada? Escreva para <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>{CONTATO.instagram && <> ou fale com a gente no Instagram do Atlas, <a href={`https://instagram.com/${CONTATO.instagram}`} target="_blank" rel="noopener noreferrer">@{CONTATO.instagram}</a></>}.</p>

      <p className="meta"><Link href="/guia-dos-pais">Ver todos os artigos do Guia dos Pais →</Link></p>
    </article>
  );
}
