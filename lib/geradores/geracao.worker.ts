import { perfis, type Valores } from "./configuracoes";
import type { IdGerador } from "./catalogo";

self.onmessage = (event: MessageEvent<{ id: IdGerador; valores: Valores; seed: string }>) => {
  try {
    const { id, valores, seed } = event.data;
    self.postMessage({ resultado: perfis[id].criar(valores, seed) });
  } catch (erro) {
    self.postMessage({ erro: erro instanceof Error ? erro.message : "Não foi possível gerar a atividade." });
  }
};
