import Link from "next/link";
import type { Metadata } from "next";
import { ESTANTE, EXPERIMENTOS, JOGOS, TRILHAS } from "@/lib/data";
import { FERIAS, GRATUITOS, KITS, feriasNaHome } from "@/lib/apostilas";
import s from "./inicio.module.css";
import { desafioAtual } from "@/lib/desafios";
import { ultimasConquistas } from "@/lib/comunidade";
import { todasFases } from "@/lib/fasesInfo";
import CartaoConquista from "@/components/CartaoConquista";
import { Portas } from "@/components/Linhas";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export const revalidate = 600;

export default async function Inicio() {
  const desafio = desafioAtual();
  const conquistas = await ultimasConquistas(3);
  const fases = conquistas.length ? todasFases() : {};
  let temas = 0, livros = 0;
  Object.values(TRILHAS).forEach((anos) => Object.values(anos).forEach((l) => l.forEach((t) => { temas++; livros += t.l?.length || 0; })));
  ESTANTE.forEach(([, l]) => (livros += l.length));
  const passos: [string, string, string, string, string][] = [
    ["1", "Descubra as lacunas", "Um diagnóstico de 5 minutos, respondido por você, mostra o que a criança já sabe em Português, Matemática e Ciências e onde estão as lacunas, inclusive as de anos anteriores.", "/diagnostico", "Fazer o diagnóstico"],
    ["2", "Siga a trilha", `Cada lacuna é uma fase no mapa da trilha (são ${temas} ao todo). Você sabe exatamente qual é a próxima e, quando ela fica firme, passa para a seguinte.`, "/trilhas/portugues/1-ano", "Ver o mapa das trilhas"],
    ["3", "Um pouquinho todo dia", "15 minutos por dia, com material pronto para cada fase: treino diário para imprimir, apostila, livro, jogo e experimento. Nada para montar do zero.", "/apostilas", "Ver o material"],
  ];
  const destaque = GRATUITOS.slice(0, 6);
  // O que os pais querem resolver: cada cartão leva ao guia que já existe sobre o assunto.
  const preocupacoes: [string, string, string, string, string][] = [
    ["/duvidas/como-alfabetizar-meu-filho-em-casa", "📖", "Meu filho não sabe ler", "var(--mat)", "var(--mat-bg)"],
    ["/habilidades/le-devagar", "⏱️", "Meu filho lê devagar", "var(--sup)", "color-mix(in srgb, var(--sup) 12%, var(--card))"],
    ["/habilidades/troca-de-letras", "🔤", "Meu filho troca letras", "var(--jog)", "var(--jog-bg)"],
    ["/duvidas/dificuldade-em-matematica", "🔢", "Dificuldade em matemática", "var(--cie)", "var(--cie-bg)"],
    ["/habilidades/le-mas-nao-entende", "💭", "Meu filho não entende o que lê", "var(--por)", "var(--por-bg)"],
    ["/essencial", "🎒", "Quero complementar a escola", "var(--ess)", "color-mix(in srgb, var(--ess) 10%, var(--card))"],
  ];
  const programas = ["primeiras-leituras", "leitor-30-dias", "leitor-fluente"]
    .map((slug) => KITS.find((k) => k.slug === slug))
    .filter((k): k is (typeof KITS)[number] => !!k);
  const comecar: [string, string, string, string][] = [
    ["/diagnostico", "🧭", "Diagnóstico", "5 minutos para ver a fase da criança em Português, Matemática e Ciências"],
    ["/fluencia", "📖", "Teste de fluência", "Palavras por minuto, precisão e compreensão de quem já lê"],
    ["/consciencia-fonologica", "🗣️", "Teste de consciência fonológica", "Para quem ainda não lê: rimas, sílabas e sons, só com a voz"],
  ];
  const extras: [string, string, string, string][] = [
    ["/comunidade", "Comunidade", "Desafio do mês, mural de conquistas e dicas das famílias", "var(--jog)"],
    ["/duvidas", "Pergunte à professora", "Mande sua dúvida; eu respondo pessoalmente", "var(--mat)"],
    ["/livros", "Livros", `${livros} indicações, por tema e na estante de Formação`, "var(--jog)"],
    ["/jogos", "Jogos", `${JOGOS.length} jogos comentados, do jogo da memória ao GeoMundo`, "var(--jog)"],
    ["/mao-na-massa", "Mão na massa", `${EXPERIMENTOS.length} experimentos e invenções com material de casa`, "var(--cie)"],
    ["/diario", "Diário", "Registros e a linha do tempo de cada criança", "var(--mat)"],
    ["/planejamento", "Planejamento gratuito", "Uma conversa por vídeo e um plano feito para a sua criança", "var(--cie)"],
    ["/tematicas", "Temáticas", "Natal: livros, filmes e o calendário do Duende Tico", "var(--jog)"],
    ["/olimpiadas", "Olimpíadas", "Competições com inscrição individual e quando abrem", "var(--por)"],
    ["/loja", "Loja", "Jogos educativos para aprender brincando", "var(--jog)"],
  ];
  return (
    <div className="wrap largo">
      <section className="ini-hero">
        <span className="selo" aria-hidden="true">diagnóstico grátis</span>
        <p className="eyebrow-i">feito por uma professora e mãe de&nbsp;3</p>
        <h1 className="hero-t">Seu filho tem dificuldade para aprender?</h1>
        <p className="lead">Descubra o que ele já sabe e o que falta, e receba <b>o caminho e o material</b> para ajudar em casa, em <b>15 minutos por dia</b>. Da alfabetização ao 5º ano.</p>
        <div className="row">
          <Link className="btn" href="/diagnostico">Descobrir por onde começar →</Link>
          <Link className="ini-sec" href="/trilhas/portugues/1-ano">ou ver o mapa das trilhas</Link>
        </div>
        <form className="ini-busca" action="/busca" role="search">
          <input type="search" name="q" placeholder="O que vamos aprender hoje? Ex.: meu filho lê devagar" aria-label="Buscar no Atlas" />
          <button className="btn small ghost" type="submit">Buscar</button>
        </form>
        <p className="meta" style={{ margin: 0 }}>Os testes, o diagnóstico, as trilhas e vários materiais são gratuitos; apostilas e kits completos são pagos. A conta grátis serve para guardar o progresso de cada criança.</p>
      </section>

      {/* Destaque temporário das apostilas de férias: some sozinho depois de FERIAS_NA_HOME_ATE (lib/apostilas.ts). */}
      {feriasNaHome() && (
        <section className={s.fer} aria-labelledby="ferias-home">
          <div className={s.ferTxt}>
            <span className="ini-kick">férias de verão · 15 minutos por dia</span>
            <h2 id="ferias-home" className={s.ferT}>Apostilas de Férias: revise o ano e chegue pronto ao próximo</h2>
            <p>30 dias de atividades de Português e Matemática para quem terminou do 1º ao 5º ano, com gabarito, calendário de férias e certificado. PDF para imprimir, {FERIAS[0]?.preco} cada.</p>
            <div className="row">
              <Link className="btn" href="/apostilas#ferias">Escolher o ano do meu filho →</Link>
              <Link className="ini-sec" href="/apostilas-de-ferias">ou conhecer a coleção</Link>
            </div>
          </div>
          <div className={s.ferCapas}>
            {FERIAS.map((k) => (
              <Link key={k.slug} href={`/apostilas/${k.slug}`} aria-label={k.titulo}>
                <img src={`/apostilas/${k.slug}/capa.webp`} alt="" width={566} height={800} loading="lazy" />
                <small>{k.ferias.prepara}º ano</small>
              </Link>
            ))}
          </div>
        </section>
      )}

      <h2 className="ini-h"><span className="ini-kick">comece pelo que importa para você</span><span className="marca">O que mais preocupa você hoje?</span></h2>
      <div className={s.preoc}>
        {preocupacoes.map(([href, icone, t, cor, fundo]) => (
          <Link key={href} href={href} className={s.p} style={{ ["--pc" as string]: cor, ["--pb" as string]: fundo }}>
            <i aria-hidden="true">{icone}</i>
            <b>{t}</b>
            <span>Encontrar ajuda →</span>
          </Link>
        ))}
      </div>

      <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
        <h2 className="ini-h"><span className="ini-kick">30 dias, 15 minutos por dia</span><span className="marca">Programas completos de leitura</span></h2>
        <Link href="/apostilas">Ver todos os kits →</Link>
      </div>
      <div className={s.prog}>
        {programas.map((k) => {
          const [nome, foco] = k.titulo.split(" · ");
          return (
            <Link key={k.slug} href={`/apostilas/${k.slug}`} className={s.k}>
              <img src={`/apostilas/${k.slug}/capa.webp`} alt="" width={566} height={800} loading="lazy" />
              <div>
                <small>{k.publico.replace(/ \(.*\)$/, "")}</small>
                <b>{nome}</b>
                <span>{foco}</span>
                <em>{k.preco} · Conhecer o programa →</em>
              </div>
            </Link>
          );
        })}
      </div>

      <h2 className="ini-h"><span className="ini-kick">sem pagar nada</span><span className="marca">Comece gratuitamente</span></h2>
      <div className={s.gratis}>
        {comecar.map(([href, icone, t, d]) => (
          <Link key={href} href={href} className={s.g}>
            <i aria-hidden="true">{icone}</i>
            <b>{t}</b>
            <span>{d}</span>
          </Link>
        ))}
      </div>

      <h2 className="ini-h"><span className="ini-kick">cada criança tem o seu caminho</span><span className="marca">Ou explore por caminho</span></h2>
      <Portas />

      <h2 className="ini-h"><span className="ini-kick">em 3 passos</span><span className="marca">Como funciona</span></h2>
      <ol className="ini-passos ini-passos3">
        {passos.map(([n, t, d, href, cta]) => (
          <li key={n} className="card">
            <span className="ini-n" aria-hidden="true">{n}</span>
            <h3>{t}</h3>
            <p>{d}</p>
            <Link href={href}>{cta} →</Link>
          </li>
        ))}
      </ol>

      <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
        <h2 className="ini-h"><span className="ini-kick">passo 3, pronto para imprimir</span><span className="marca">Treinos diários grátis</span></h2>
        <Link href="/apostilas">Ver todos os materiais →</Link>
      </div>
      <div className="ini-gratis">
        {destaque.map((g) => (
          <Link key={g.slug} href={`/apostilas/${g.slug}`} className="ini-g">
            <img src={`/apostilas/${g.slug}/capa.webp`} alt="" width={566} height={800} loading="lazy" />
            <b>{g.titulo.replace("Treino Diário · ", "")}</b>
            <span>{g.subtitulo}</span>
          </Link>
        ))}
      </div>

      <div className="grid2">
        <article className="card"><h3>Para quem é</h3><p>Para mães, pais, avós e professores que querem saber o que falta para a criança e ter um caminho claro para resolver, sem montar tudo do zero. Não substitui a escola: complementa, recupera o que ficou para trás e desperta o gosto por aprender.</p></article>
        <article className="card">
          <h3>Quer ajuda para montar o plano?</h3>
          <p>No planejamento gratuito, conversamos por vídeo sobre a criança e eu monto um plano seguindo o Atlas, com o que fazer em cada dia.</p>
          <div className="row"><Link className="btn small ghost" href="/planejamento">Pedir o planejamento</Link></div>
        </article>
      </div>

      <h2 className="ini-h"><span className="ini-kick">para ir além</span><span className="marca">E ainda tem…</span></h2>
      <Link href="/desafio" className="ini-desafio">
        <span className="ini-desafio-em" aria-hidden="true">{desafio.emoji}</span>
        <span className="ini-desafio-t"><small>Desafio de {desafio.mes}</small><b>{desafio.titulo}</b><span>{desafio.resumo}</span></span>
        <span className="btn small">Participar →</span>
      </Link>

      {conquistas.length > 0 && (
        <>
          <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
            <h3 className="ini-h">Conquistas das famílias</h3>
            <Link href="/mural">Ver o mural →</Link>
          </div>
          <div className="mural">{conquistas.map((c) => <CartaoConquista key={c.id} c={c} fase={fases[c.tema]} />)}</div>
        </>
      )}

      <div className="home-grid">
        {extras.map(([href, t, d, c]) => (
          <Link key={href} href={href} className="home-card" style={{ ["--sc" as string]: c }}><b>{t}</b><span>{d}</span></Link>
        ))}
      </div>
    </div>
  );
}
