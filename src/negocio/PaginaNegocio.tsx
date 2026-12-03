import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { Container, Detalhes, LinkDestino, Revelar } from "@/landing/ui";
import { modeloNegocio as m } from "./modelo";
import {
  CoortesNegocio,
  DistribuicaoNegocio,
  FasesNegocio,
  MercadoNegocio,
  PrecosNegocio,
  TrajetoriaNegocio,
} from "./GraficosNegocio";
import { TextoAnalise, Trecho } from "./TextoAnalise";
import { useNegocio } from "./useNegocio";
import "./negocio.css";

const visuais = {
  receita: PrecosNegocio,
  mercado: MercadoNegocio,
  "unit-economics": CoortesNegocio,
  distribuicao: DistribuicaoNegocio,
  gtm: FasesNegocio,
  trajetoria: TrajetoriaNegocio,
};

export default function PaginaNegocio() {
  const { conteudo, fontes, ui: t, numero, milhoes, percentual } = useNegocio();
  const capitulosRef = useRef<HTMLDivElement>(null);
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    // A rota é carregada sob demanda: a âncora pode ainda não existir no shell.
    const quadro = requestAnimationFrame(() =>
      document.getElementById(hash.slice(1))?.scrollIntoView(),
    );
    return () => cancelAnimationFrame(quadro);
  }, [hash]);
  const final = m.trajetoria.at(-1)!;
  const valores = [
    `${t.moeda} ${numero(m.pacotes[0].anual / 1000)}–${numero(m.pacotes[2].anual / 1000)}\u00a0${t.mil}`,
    milhoes(m.mercado.sam.base.arr),
    milhoes(final.arr),
    percentual(m.coortes[2].margemBruta),
  ];
  const indice = (
    <nav aria-label={t.indice}>
      <ol>
        {conteudo.capitulos.map((c, i) => (
          <li key={c.id}>
            <LinkDestino to={`#negocio-${c.id}`} title={c.resumo}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              {c.titulo}
            </LinkDestino>
          </li>
        ))}
      </ol>
      <LinkDestino to="#negocio-memoria" className="negocio-indice-memoria">
        {t.memoria.titulo}
      </LinkDestino>
    </nav>
  );
  function expandir(aberto: boolean) {
    capitulosRef.current?.querySelectorAll("details").forEach((d) => {
      d.open = aberto;
    });
  }
  return (
    <article className="negocio-pagina" aria-labelledby="negocio-titulo">
      <header className="negocio-hero">
        <Container>
          <LinkDestino to="/" className="negocio-voltar" target="_self">
            <span aria-hidden="true">↗</span>
            {t.voltar}
          </LinkDestino>
          <Revelar className="negocio-abertura">
            <p className="negocio-eyebrow">{t.meta}</p>
            <h1 id="negocio-titulo">{t.titulo}</h1>
            <p className="negocio-abertura-frase">{t.abertura}</p>
            <p className="negocio-hero-lead">{t.lead}</p>
          </Revelar>
          <div className="negocio-indicadores">
            {valores.map((valor, i) => (
              <div key={i}>
                <span>{t.metricas[i]}</span>
                <strong>{valor}</strong>
                <small>{i === 2 ? t.cenario : t.hipotese}</small>
              </div>
            ))}
          </div>
          <p className="negocio-edicao">{t.edicao}</p>
        </Container>
      </header>
      <Container>
        <p className="negocio-convencao">{t.convencao}</p>
        <div className="negocio-leitura">
          <div>
            <h2>{t.leitura}</h2>
            <p>{t.leituraTexto}</p>
          </div>
          <div className="negocio-leitura-acoes">
            <button type="button" onClick={() => expandir(true)} aria-controls="negocio-capitulos">
              {t.expandir}
              <span aria-hidden="true">＋</span>
            </button>
            <button type="button" onClick={() => expandir(false)} aria-controls="negocio-capitulos">
              {t.recolher}
              <span aria-hidden="true">−</span>
            </button>
          </div>
        </div>
        <details className="negocio-indice-mobile">
          <summary>
            {t.indice}
            <span aria-hidden="true">＋</span>
          </summary>
          {indice}
        </details>
        <div className="negocio-corpo">
          <aside className="negocio-indice-desktop">
            <p>{t.indice}</p>
            {indice}
          </aside>
          <div className="negocio-capitulos" id="negocio-capitulos" ref={capitulosRef}>
            {conteudo.capitulos.map((c, i) => {
              const [primeiro, ...resto] = c.conteudo.split(/\n\s*\n/);
              const Visual = visuais[c.id as keyof typeof visuais];
              return (
                <section
                  id={`negocio-${c.id}`}
                  data-negocio-capitulo={c.id}
                  key={c.id}
                  aria-labelledby={`negocio-${c.id}-titulo`}
                  className="negocio-capitulo"
                >
                  <Revelar className="negocio-capitulo-cabecalho">
                    <span className="negocio-capitulo-numero" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 id={`negocio-${c.id}-titulo`}>{c.titulo}</h2>
                  </Revelar>
                  <p className="negocio-capitulo-lead">
                    <Trecho texto={primeiro} />
                  </p>
                  {["benchmarks", "cases-gtm", "gtm"].includes(c.id) && (
                    <LinkDestino
                      className="negocio-nota-fontes"
                      to="#negocio-fontes-conferidas"
                      onClick={() => {
                        const painel = document.getElementById(
                          "negocio-fontes-conferidas",
                        ) as HTMLDetailsElement | null;
                        if (painel) painel.open = true;
                      }}
                    >
                      {t.memoria.avisoFontes}
                      <span aria-hidden="true">↘</span>
                    </LinkDestino>
                  )}
                  {c.id === "resumo" && (
                    <div className="negocio-conclusoes">
                      {t.conclusoes.map((item, j) => (
                        <div key={j}>
                          <span aria-hidden="true">{String(j + 1).padStart(2, "0")}</span>
                          <h3>{item.titulo}</h3>
                          <p>{item.texto}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {Visual && (
                    <>
                      <Visual />
                      <LinkDestino
                        to="/estudo/pactum-modelo-de-negocio-calculos.py"
                        className="negocio-fonte negocio-fonte-calculo"
                        download
                      >
                        {t.memoria.python}
                        <span aria-hidden="true">↗</span>
                      </LinkDestino>
                    </>
                  )}
                  <Detalhes className="negocio-detalhes" resumo={<span>{t.completo}</span>}>
                    <TextoAnalise
                      texto={resto.join("\n\n")}
                      legenda={`${t.tabela} · ${c.titulo}`}
                      rolar={t.rolarTabela}
                    />
                  </Detalhes>
                </section>
              );
            })}
            <section
              id="negocio-memoria"
              className="negocio-memoria"
              aria-labelledby="negocio-memoria-titulo"
            >
              <h2 id="negocio-memoria-titulo">{t.memoria.titulo}</h2>
              <p>{t.memoria.lead}</p>
              <ol className="negocio-notas-auditoria">
                {t.memoria.notas.map((nota, i) => (
                  <li key={i}>{nota}</li>
                ))}
              </ol>
              <h3>{t.memoria.arquivos}</h3>
              <div className="negocio-downloads">
                {[
                  [t.memoria.documento, "/estudo/pactum-modelo-de-negocio-v1.md"],
                  [t.memoria.python, "/estudo/pactum-modelo-de-negocio-calculos.py"],
                  [t.memoria.saida, "/estudo/pactum-calculos-resultados.txt"],
                ].map(([rotulo, href]) => (
                  <LinkDestino to={href} download key={href}>
                    {rotulo}
                    <span aria-hidden="true">↗</span>
                  </LinkDestino>
                ))}
              </div>
              <h3>{t.memoria.verificacao}</h3>
              <p>{t.memoria.fontesNota}</p>
              <p>{t.memoria.pendencias}</p>
              <Detalhes
                id="negocio-fontes-conferidas"
                className="negocio-detalhes"
                resumo={<span>{t.memoria.reabertas}</span>}
              >
                <dl className="negocio-fontes-conferidas">
                  {fontes.map((f) => (
                    <div key={f.id}>
                      <dt>
                        <LinkDestino to={f.href}>
                          {f.nome}
                          <span aria-hidden="true">↗</span>
                        </LinkDestino>
                      </dt>
                      <dd>{f.nota}</dd>
                    </div>
                  ))}
                </dl>
              </Detalhes>
            </section>
            <section className="negocio-benchmark" aria-labelledby="negocio-benchmark-titulo">
              <h2 id="negocio-benchmark-titulo">{t.benchmark.titulo}</h2>
              <p>{t.benchmark.texto}</p>
              <div>
                {t.benchmark.fontes.map((f) => (
                  <LinkDestino className="negocio-fonte" to={f.href} key={f.href}>
                    {f.rotulo}
                    <span aria-hidden="true">↗</span>
                  </LinkDestino>
                ))}
              </div>
            </section>
          </div>
        </div>
      </Container>
    </article>
  );
}
