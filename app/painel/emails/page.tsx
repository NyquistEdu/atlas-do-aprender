import type { Metadata } from "next";
import Emails from "./Emails";

export const metadata: Metadata = { title: "E-mails automáticos", robots: { index: false, follow: false } };

export default function Page() {
  return <Emails />;
}
