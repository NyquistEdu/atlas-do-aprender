import type { Metadata } from "next";
import Clientes from "./Clientes";

export const metadata: Metadata = { title: "Contas e PDFs", robots: { index: false, follow: false } };

export default function Page() {
  return <Clientes />;
}
