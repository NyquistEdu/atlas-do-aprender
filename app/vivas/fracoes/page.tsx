import Link from "next/link";
import type { Metadata } from "next";
import { APOSTILA_FRACOES, BNCC_FRACOES, LAB_FRACOES } from "@/lib/fracoes";
import { jsonLd, url } from "@/lib/seo";
import LaboratorioFracoes from "@/components/fracoes/LaboratorioFracoes";
import { LinksGuiasFracoes, RecomendarFracoes } from "@/components/fracoes/RecursosFracoes";
import { CompartilharIntegrado, VisitaLab } from "@/components/laboratorios/Experiencia";

const titulo="Laboratório de Frações | Jogo online do 3º ao 5º ano";
const descricao="Monte círculos de frações, compare pedaços, complete um inteiro, encontre equivalências e explore a reta numérica. Laboratório gratuito do 3º ao 5º ano.";
export const metadata: Metadata = {
  title:titulo, description:descricao, alternates:{canonical:LAB_FRACOES},
  openGraph:{type:"website",title:titulo,description:descricao,url:url(LAB_FRACOES),images:["/fracoes/capa.png"]},
};

export default function PaginaFracoes(){
  return <div className="wrap">
    <VisitaLab slug="fracoes" />
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
      "@context":"https://schema.org","@graph":[
        {"@type":"LearningResource",name:"Laboratório de Frações",description:descricao,url:url(LAB_FRACOES),image:url("/fracoes/capa.png"),inLanguage:"pt-BR",isAccessibleForFree:true,
          learningResourceType:["Simulação","Exercício interativo"],educationalLevel:["3º ano","4º ano","5º ano"],teaches:["Frações unitárias","Comparação","Equivalência","Reta numérica"]},
        {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Laboratórios",item:url("/laboratorios")},{"@type":"ListItem",position:2,name:"Laboratório de Frações",item:url(LAB_FRACOES)}]},
      ],
    })}/>
    <p className="meta"><Link href="/laboratorios">Laboratórios</Link> › Matemática · 3º ao 5º ano</p>
    <h1 className="hero-t">Laboratório de Frações</h1>
    <p className="lead">Faça um inteiro com peças, teste duas escritas para a mesma quantidade e encontre cada fração na reta. Escolha uma brincadeira para começar.</p>
    <LaboratorioFracoes/>
    <CompartilharIntegrado slug="fracoes" href={LAB_FRACOES} plano="/duvidas/plano-de-aula-fracoes" />
    <RecomendarFracoes origem="laboratorio-fracoes" omitir={LAB_FRACOES} texto="Recrie com as mãos os encaixes da tela. O tabuleiro físico permite explorar do inteiro aos sextos; aqui também dá para experimentar oitavos, décimos e doze avos."/>
    <section className="card">
      <h2>Frações no Guia dos Pais</h2>
      <LinksGuiasFracoes/>
      <p className="meta"><a href={BNCC_FRACOES.url}>BNCC · Ministério da Educação</a> · <Link href={APOSTILA_FRACOES} data-rec="laboratorio-fracoes">Amostras e exercícios da apostila Pedaço por Pedaço</Link></p>
    </section>
  </div>;
}
