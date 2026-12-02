import type { Metadata } from "next";
import Negocios from "./Negocios";

export const metadata: Metadata = { title: "Gestão e Negócios", robots: { index: false, follow: false } };

export default function Page() {
  return <Negocios />;
}
