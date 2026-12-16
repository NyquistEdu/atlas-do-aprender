"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { medirGerador } from "@/lib/geradores/analytics";
import { perfis, validarConfiguracao, valoresPublicos, type Campo, type Resultado, type Valor, type Valores } from "@/lib/geradores/configuracoes";
import type { IdGerador } from "@/lib/geradores/catalogo";
import { novaSeed, VERSAO } from "@/lib/geradores/nucleo";
import { Folha } from "./Folha";
import Sorteador from "./Sorteador";
import { Recurso } from "./Medicao";
import s from "./geradores.module.css";

type Atividade = Resultado & { seed: string; valores: Valores };
const exemploSeed = "atlas-exemplo";
const RE_SEED = /^[A-Za-z0-9-]{1,44}$/;

function Controle({ campo, valor, trocar }: { campo: Campo; valor: Valor; trocar: (valor: Valor) => void }) {
  const id = "cfg-" + campo.id;
  const apoio = campo.ajuda ? id + "-apoio" : undefined;
  return <div className={campo.tipo === "checkbox" ? s.check : s.campo}>
    <label htmlFor={id}>{campo.tipo === "checkbox" && <input id={id} type="checkbox" checked={Boolean(valor)} onChange={(e) => trocar(e.currentTarget.checked)} />}{campo.nome}</label>
    {campo.tipo === "select" && <select id={id} value={String(valor)} aria-describedby={apoio} onChange={(e) => {
      const selecao = campo.opcoes?.find(([v]) => String(v) === e.currentTarget.value);
      if (selecao) trocar(selecao[0]);
    }}>{campo.opcoes?.map(([v, nome]) => <option value={String(v)} key={String(v)}>{nome}</option>)}</select>}
    {campo.tipo === "textarea" && <textarea id={id} maxLength={campo.limite} value={String(valor)} rows={4} aria-describedby={apoio} onChange={(e) => trocar(e.currentTarget.value)} />}
    {!["select", "textarea", "checkbox"].includes(campo.tipo) && <input id={id} type={campo.tipo} value={String(valor)}
      min={campo.min} max={campo.max} maxLength={campo.limite} required={campo.tipo === "number"} aria-describedby={apoio} onChange={(e) => {
        trocar(campo.tipo === "number" && e.currentTarget.value !== "" ? Number(e.currentTarget.value) : e.currentTarget.value);
      }} />}
    {apoio && <small id={apoio}>{campo.ajuda}</small>}
  </div>;
}

const inicial = (id: IdGerador) => ({ ...perfis[id].padrao });
function calcular(id: IdGerador, valores: Valores, seed: string): Promise<Resultado> {
  if (typeof Worker === "undefined") return Promise.resolve().then(() => perfis[id].criar(valores, seed));
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("../../lib/geradores/geracao.worker.ts", import.meta.url));
    const limite = window.setTimeout(() => { worker.terminate(); reject(new Error("A geração demorou demais. Reduza a quantidade ou a dimensão e tente novamente.")); }, 15000);
    function terminar() { window.clearTimeout(limite); worker.terminate(); }
    worker.onmessage = (e: MessageEvent<{ resultado?: Resultado; erro?: string }>) => {
      terminar();
      if (e.data.resultado) resolve(e.data.resultado);
      else reject(new Error(e.data.erro));
    };
    worker.onerror = () => { terminar(); reject(new Error("Não foi possível iniciar o gerador. Recarregue a página e tente novamente.")); };
    worker.postMessage({ id, valores, seed });
  });
}

function recomendacoesMatematica(conteudo: Valor) {
  if (conteudo === "multiplicacao" || conteudo === "tabuada" || conteudo === "divisao") return [
    ["laboratorio", "/laboratorios/multiplicacao", "Laboratório da Multiplicação"], ["produto", "/loja/giragenio", "GiraGênio da Tabuada"], ["apostila", "/apostilas/tabuada-sem-decoreba", "Tabuada sem Decoreba"],
  ] as const;
  if (conteudo === "horas") return [["laboratorio", "/laboratorios/relogio-interativo", "Relógio Interativo"], ["apostila", "/apostilas/ferias-2-ano", "Revisão de Matemática do 2º ano"]] as const;
  if (conteudo === "dinheiro") return [["laboratorio", "/laboratorios/mercadinho-virtual", "Mercadinho Virtual"], ["apostila", "/apostilas/contar-ate-cem", "Apostila Contar até Cem"]] as const;
  if (conteudo === "adicao" || conteudo === "subtracao") return [["produto", "/loja/domino-matematico", "Math Match"], ["viva", "/vivas/juntar-e-tirar", "Fase Viva Juntar e Tirar"]] as const;
  return [["trilha", "/trilhas", "Trilhas de Matemática"]] as const;
}
function linksPalavras(tema: Valor) {
  if (tema === "Sistema Solar") return [["viva", "/vivas/olhar-o-ceu", "Fase Viva Olhar o Céu"], ["apostila", "/apostilas/olhar-o-ceu", "Apostila Olhar o Céu"]] as const;
  if (tema === "Ortografia") return [["viva", "/vivas/ouvir-as-letras", "Fase Viva Ouvir as Letras"], ["apostila", "/apostilas/ouvir-as-letras", "Apostila Ouvir as Letras"]] as const;
  return [["trilha", "/tematicas", "Apostilas temáticas do Atlas"]] as const;
}

export default function Editor({ id }: { id: IdGerador }) {
  const perfil = perfis[id];
  const [valores, setValores] = useState(() => inicial(id));
  const [atividade, setAtividade] = useState<Atividade | null>(null);
  const [pagina, setPagina] = useState(0);
  const [erro, setErro] = useState("");
  const [status, setStatus] = useState("");
  const [ocupado, setOcupado] = useState(true);
  const [exportando, setExportando] = useState(false);
  const [seedDigitada, setSeedDigitada] = useState("");
  const tocado = useRef(false);
  const download = useRef<HTMLIFrameElement>(null);
  const previa = useRef<HTMLElement>(null);

  useEffect(() => {
    let ativo = true;
    let config = inicial(id);
    let seed = exemploSeed;
    try {
      const params = new URLSearchParams(window.location.hash.slice(1));
      const token = params.get("atividade");
      if (token && token.length < 2800) {
        const compartilhada = JSON.parse(token);
        if (compartilhada.v === VERSAO && RE_SEED.test(compartilhada.seed)) {
          const nova = validarConfiguracao(id, compartilhada.opcoes, true);
          config = nova;
          seed = compartilhada.seed;
        }
      }
    } catch {
      config = inicial(id);
      seed = exemploSeed;
    }
    setValores(config);
    setSeedDigitada(seed === exemploSeed ? "" : seed);
    void calcular(id, config, seed).then((resultado) => {
      if (ativo) setAtividade({ ...resultado, seed, valores: config });
    }).catch((e: Error) => { if (ativo) setErro(e.message); }).finally(() => { if (ativo) setOcupado(false); });
    return () => { ativo = false; };
  }, [id]);

  function trocar(campo: string, valor: Valor) {
    setValores((atual) => {
      const novo = { ...atual, [campo]: valor };
      perfil.ajustar?.(novo, campo);
      return novo;
    });
    if (!tocado.current) { tocado.current = true; medirGerador("configuracao", id); }
  }
  async function gerar(nova: boolean, evento?: FormEvent) {
    evento?.preventDefault();
    if (ocupado) return;
    setErro(""); setStatus("");
    const digitada = seedDigitada.trim();
    if (!nova && digitada && !RE_SEED.test(digitada)) { setErro("Use letras, números ou hífen no código da versão."); return; }
    const seed = nova || !digitada ? novaSeed() : digitada;
    const config = nova && atividade ? atividade.valores : valores;
    setOcupado(true);
    try {
      const resultado = await calcular(id, config, seed);
      setAtividade({ ...resultado, seed, valores: config }); setPagina(0);
      if (nova) { setValores(config); setSeedDigitada(""); }
      setStatus("Atividade pronta. " + resultado.doc.paginas.length + " páginas.");
      medirGerador("gerou", id);
      if (nova) medirGerador("nova", id);
      if (config.gabarito || id === "bingo") medirGerador("gabarito", id);
      if (config.ano) medirGerador("ano", id, String(config.ano));
      const conteudo = config.conteudo ?? config.tema ?? config.operacao ?? config.fonte;
      if (conteudo && conteudo !== "manual") medirGerador("conteudo", id, String(conteudo));
      if (window.matchMedia("(max-width: 800px)").matches) previa.current?.scrollIntoView({ block: "start" });
    } catch (e) { setErro(e instanceof Error ? e.message : "Não foi possível gerar a atividade."); }
    finally { setOcupado(false); }
  }
  async function exportar(imprimir: boolean) {
    if (!atividade || exportando) return;
    setExportando(true); setErro("");
    try {
      if (!imprimir) {
        const pdf = await import("@/lib/geradores/pdf");
        await pdf.baixarPdf(atividade.doc);
        medirGerador("pdf", id);
      } else if (download.current) {
        const { imprimirEm } = await import("./Impressao");
        await imprimirEm(download.current, atividade.doc);
        medirGerador("impressao", id);
      }
    } catch { setErro("Não foi possível preparar o PDF. Tente novamente."); }
    finally { setExportando(false); }
  }
  async function compartilhar() {
    if (!atividade) return;
    const link = new URL(window.location.pathname, window.location.origin);
    const publico = valoresPublicos(id, atividade.valores);
    if (publico) link.hash = new URLSearchParams({ atividade: JSON.stringify({ v: VERSAO, seed: atividade.seed, opcoes: publico }) }).toString();
    medirGerador("compartilhar", id);
    try {
      if (navigator.share) await navigator.share({ title: atividade.doc.titulo, url: link.toString() });
      else await navigator.clipboard.writeText(link.toString());
      setStatus(publico ? "Link da versão disponível para compartilhar." : "Link do gerador compartilhado. O texto personalizado fica no seu dispositivo.");
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return;
      setStatus("Copie este link para compartilhar.");
      setLinkManual(link.toString());
    }
  }
  const [linkManual, setLinkManual] = useState("");
  const campos = perfil.campos(valores);
  const principais = campos.slice(0, Math.min(6, campos.length));
  const extras = campos.slice(principais.length);
  const recomenda = atividade && (id === "matematica" ? recomendacoesMatematica(atividade.valores.conteudo) : id === "palavras" ? linksPalavras(atividade.valores.tema) : null);
  const controles = (itens: Campo[]) => itens.map((campo) => <Controle key={campo.id} campo={campo} valor={valores[campo.id] ?? ""} trocar={(v) => trocar(campo.id, v)} />);

  return <>
    <div className={s.estudio} id="configurar">
      <form className={s.config} onSubmit={(e) => { void gerar(false, e); }}>
        <h2>Personalize sua atividade</h2>
        <fieldset disabled={ocupado}>
          {controles(principais)}
          <details className={s.configExtras}>
            <summary>Mais opções e impressão</summary>
            {controles(extras)}
            <div className={s.campo}>
              <label htmlFor="cfg-seed">Código da versão (seed)</label>
              <input id="cfg-seed" maxLength={44} spellCheck={false} value={seedDigitada} onChange={(e) => setSeedDigitada(e.currentTarget.value)} placeholder="Automático" />
            </div>
          </details>
        </fieldset>
        {erro && <p className={s.erro} role="alert">{erro}</p>}
        <button className={s.principal} type="submit" disabled={ocupado}>{ocupado ? "Preparando…" : "Gerar atividade"}</button>
        <button className={s.textoBotao} type="button" disabled={ocupado} onClick={() => { setValores(inicial(id)); setSeedDigitada(""); setErro(""); setStatus("Configurações restauradas. Gere a atividade para atualizar a prévia."); }}>Restaurar configurações</button>
      </form>
      <section ref={previa} className={s.previa} aria-label="Prévia da atividade" aria-busy={ocupado}>
        <header className={s.controlePrevia}><h2>Prévia para imprimir</h2>{atividade && <span>{atividade.doc.paginas.length} {atividade.doc.paginas.length === 1 ? "página" : "páginas"}</span>}</header>
        <div className={s.papel}>{atividade ? <Folha doc={atividade.doc} pagina={pagina} /> : <p>{ocupado ? "Montando o exemplo…" : "A prévia será exibida após a geração."}</p>}</div>
        {atividade && <>
          <div className={s.paginacao}>
            <button type="button" aria-label="Página anterior" disabled={pagina === 0} onClick={() => setPagina(pagina - 1)}>←</button>
            <label>Página <select aria-label="Página da prévia" value={pagina} onChange={(e) => setPagina(Number(e.currentTarget.value))}>{atividade.doc.paginas.map((pg, i) => <option key={i} value={i}>{i + 1} · {pg.titulo}</option>)}</select></label>
            <button type="button" aria-label="Próxima página" disabled={pagina >= atividade.doc.paginas.length - 1} onClick={() => setPagina(pagina + 1)}>→</button>
          </div>
          <div className={s.acoes}>
            <button className={s.principal} type="button" disabled={ocupado || exportando} onClick={() => { void exportar(false); }}>Baixar PDF</button>
            <button type="button" disabled={ocupado || exportando} onClick={() => { void exportar(true); }}>Imprimir</button>
            <button type="button" disabled={ocupado} onClick={() => { setLinkManual(""); void compartilhar(); }}>Compartilhar</button>
            <button type="button" disabled={ocupado} onClick={() => { void gerar(true); }}>Gerar outra versão</button>
          </div>
          <p className={s.seed}>Código da prévia <code>{atividade.seed}</code></p>
        </>}
        <p role="status" className={s.status}>{status}</p>
        {linkManual && <input aria-label="Link para compartilhar" value={linkManual} onFocus={(e) => e.currentTarget.select()} readOnly />}
        <iframe ref={download} className={s.impressao} aria-hidden="true" title="Documento de impressão" tabIndex={-1} />
      </section>
    </div>
    {atividade?.jogo && <Sorteador key={atividade.seed + JSON.stringify(atividade.valores)} jogo={atividade.jogo} seed={atividade.seed} />}
    {recomenda && <div className={s.recomendacoes}><h2>Continue com este conteúdo</h2><ul>{recomenda.map(([tipo, href, titulo]) => <li key={href}><Recurso id={id} tipo={tipo} href={href}>{titulo}</Recurso></li>)}</ul></div>}
  </>;
}
