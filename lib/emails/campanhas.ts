/**
 * Campanhas pontuais (com data de início e validade). Passada a validade, nunca são enviadas.
 * Para criar uma nova: acrescente um item com uma chave única, as datas (horário de Fortaleza) e o modelo.
 */
import { duendeNatal, type Email } from "./modelos";

export type Campanha = {
  chave: string; // única e permanente: quem já recebeu nunca recebe de novo
  inicio: string; // AAAA-MM-DD, primeiro dia em que pode sair
  validade: string; // AAAA-MM-DD, último dia em que pode sair
  prioridade: number;
  produto?: string; // slug do catálogo: quem já comprou não recebe
  ligada: boolean;
  montar: (descadastro: string) => Email;
};

export const CAMPANHAS: Campanha[] = [
  { chave: "duende_natal", inicio: "2026-11-30", validade: "2026-12-01", prioridade: 90, produto: "duende-tico", ligada: true, montar: duendeNatal },
];
