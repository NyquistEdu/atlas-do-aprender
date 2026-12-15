import Link from "next/link";
import type { Metadata } from "next";
import { BNCC_ANGULOS, LAB_ANGULOS, REFERENCIA_ANGULOS } from "@/lib/angulos";
import { jsonLd, url } from "@/lib/seo";
import LaboratorioAngulos from "@/components/angulos/LaboratorioAngulos";
import { FolhasAngulos, LinksArtigosAngulos, RecomendarKitAngulos } from "@/components/angulos/RecursosAngulos";
import { CompartilharIntegrado, VisitaLab } from "@/components/laboratorios/Experiencia";

const titulo = "Laboratório de Ângulos | Transferidor online de 0° a 360°";
const descricao = "Gire a haste do transferidor circular, compare as aberturas, classifique ângulos e resolva desafios para completar 360°. Laboratório gratuito para o 4º e 5º ano.";
export const metadata: Metadata = {
  title: titulo, description: descricao, alternates: { canonical: LAB_ANGULOS },
  openGraph: { title: titulo, description: descricao, url: url(LAB_ANGULOS), type: "website", images: ["/angulos/transferidor.png"] },
};

export default function PaginaAngulos() {
  return (
    <div className="wrap">
      <VisitaLab slug="angulos" />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        "@context": "https://schema.org", "@graph": [
          { "@type": "LearningResource", name: "Laboratório de Ângulos", description: descricao, url: url(LAB_ANGULOS), image: url("/angulos/transferidor.png"),
            inLanguage: "pt-BR", isAccessibleForFree: true, educationalLevel: ["4º ano", "5º ano"],
            learningResourceType: ["Simulação", "Exercício interativo"], teaches: ["Ângulos retos e não retos", "Classificação de ângulos", "Volta completa"] },
          { "@type": "LearningResource", name: "10 atividades sobre ângulos", url: url(LAB_ANGULOS + "#atividades-para-imprimir"),
            inLanguage: "pt-BR", isAccessibleForFree: true, educationalLevel: ["4º ano", "5º ano"], learningResourceType: "Ficha de atividades", encodingFormat: "application/pdf" },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Laboratórios", item: url("/laboratorios") },
            { "@type": "ListItem", position: 2, name: "Laboratório de Ângulos", item: url(LAB_ANGULOS) },
          ] },
        ],
      })} />
      <p className="meta"><Link href="/laboratorios">Laboratórios</Link> › Matemática · 4º e 5º ano</p>
      <h1 className="hero-t">Laboratório de Ângulos</h1>
      <p className="lead">De uma pequena abertura a uma volta inteira. Mova a haste do transferidor e descubra como mudam a medida, o desenho e o nome do ângulo.</p>
      <LaboratorioAngulos />
      <CompartilharIntegrado slug="angulos" href={LAB_ANGULOS} plano="/duvidas/plano-de-aula-angulos-4-ano" />
      <RecomendarKitAngulos origem="laboratorio-angulos" foto={4} texto="Monte com as mãos os pares que você encontrou no laboratório. A foto mostra 300° e 60° encaixados na mesma moldura circular." />
      <FolhasAngulos />
      <section className="card">
        <h2>Use com o Guia dos Pais</h2>
        <p>No 4º ano (EF04MA18), compare as aberturas com 90° e use esse critério para verificar os cantos de polígonos. No 5º ano (EF05MA17), compare as figuras por ângulos, lados e vértices.</p>
        <LinksArtigosAngulos />
        <p className="meta"><a href={BNCC_ANGULOS.url}>BNCC · Ministério da Educação</a> · <a href={REFERENCIA_ANGULOS.url}>Geometria · OpenLearn</a></p>
      </section>
    </div>
  );
}
