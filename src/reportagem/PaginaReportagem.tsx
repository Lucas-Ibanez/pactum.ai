import { useEffect } from "react";
import { useLocation } from "react-router";
import {
  Container,
  FotoReportagem,
  LinkDestino,
  Revelar,
  TextoEditorial,
  Trecho,
} from "@/landing/ui";
import { useTextos } from "@/idioma/Idioma";
import { useReportagem } from "./useReportagem";
import "./reportagem.css";

function Prosa({ texto }: { texto: string }) {
  return (
    <div className="reportagem-prosa">
      {texto.split(/\n\s*\n/).map((p, i) =>
        p.startsWith('"') || p.startsWith("“") ? (
          <blockquote key={i}>
            <p>
              <Trecho texto={p} />
            </p>
          </blockquote>
        ) : (
          <p key={i}>
            <Trecho texto={p} />
          </p>
        ),
      )}
    </div>
  );
}

export default function PaginaReportagem() {
  const { t, ui } = useReportagem();
  const { noticia } = useTextos();
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const quadro = requestAnimationFrame(() =>
      document.getElementById(hash.slice(1))?.scrollIntoView(),
    );
    return () => cancelAnimationFrame(quadro);
  }, [hash]);
  return (
    <article className="reportagem-pagina" aria-labelledby="reportagem-titulo">
      <Container>
        <header className="reportagem-abertura">
          <LinkDestino to="/" target="_self" className="reportagem-voltar">
            <span aria-hidden="true">←</span>
            {ui.voltar}
          </LinkDestino>
          <aside className="reportagem-aviso" aria-label={t.contexto.rotulo}>
            <strong>{t.contexto.rotulo}</strong>
            <p>{t.contexto.texto}</p>
          </aside>
          <Revelar>
            <p className="reportagem-editoria">
              <span>{t.editoria}</span>
              <span aria-hidden="true">/</span>
              {t.chapeu}
            </p>
            <h1 id="reportagem-titulo">{t.titulo}</h1>
            <p className="reportagem-linha-fina">{t.subtitulo}</p>
          </Revelar>
          <div className="reportagem-metadados">
            <div>
              <p className="reportagem-autora">
                {t.autora}
                <span>{ui.autoria}</span>
              </p>
              <p>{t.local}</p>
            </div>
            <time dateTime="2035-10-01T06:00:00-03:00">{t.data}</time>
          </div>
          <p className="reportagem-referencia">{ui.referencia}</p>
        </header>
        <figure className="reportagem-capa">
          <FotoReportagem sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1151px) calc(100vw - 96px), 1040px" />
          <figcaption>{noticia.foto.legenda}</figcaption>
        </figure>
        <div className="reportagem-leitura">
          <div className="reportagem-corpo">
            <Prosa texto={t.abertura} />
            {t.capitulos.map((c) => (
              <section
                className="reportagem-capitulo"
                id={`reportagem-${c.id}`}
                key={c.id}
                aria-labelledby={`reportagem-${c.id}-titulo`}
              >
                <h2 id={`reportagem-${c.id}-titulo`}>{c.titulo}</h2>
                <Prosa texto={c.conteudo} />
              </section>
            ))}
          </div>
          <aside className="reportagem-lateral">
            <nav aria-label={ui.indice}>
              <h2>{ui.indice}</h2>
              <ol>
                {t.capitulos.map((c, i) => (
                  <li key={c.id}>
                    <LinkDestino to={`#reportagem-${c.id}`}>
                      <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                      {c.titulo}
                    </LinkDestino>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="reportagem-contexto">
              <p>{ui.contexto}</p>
              <strong>{t.contexto.rotulo}</strong>
              <LinkDestino to="#reportagem-nota">
                {t.nota.titulo}
                <span aria-hidden="true">↓</span>
              </LinkDestino>
            </div>
          </aside>
        </div>
        <div className="reportagem-dados">
          <p className="reportagem-dados-aviso">{ui.cenario}</p>
          <div className="reportagem-raios">
            {[t.pactum, t.fundador].map((raio, i) => (
              <section className="reportagem-raio" key={i} aria-labelledby={`reportagem-raio-${i}`}>
                <h2 id={`reportagem-raio-${i}`}>{raio.titulo}</h2>
                <dl>
                  {raio.itens.map((item, j) => (
                    <div key={j}>
                      <dt>{item.rotulo}</dt>
                      <dd>{item.valor}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
          {[t.investimento, t.parcerias].map((bloco, i) => (
            <section
              className="reportagem-quadro"
              key={i}
              aria-labelledby={`reportagem-quadro-${i}`}
            >
              <h2 id={`reportagem-quadro-${i}`}>{bloco.titulo}</h2>
              <p className="reportagem-dica-rolagem">
                <span aria-hidden="true">↔</span>
                {ui.rolarDica}
              </p>
              <TextoEditorial
                texto={bloco.conteudo}
                legenda={`${ui.tabela} · ${bloco.titulo}`}
                rolar={ui.rolar}
                className="reportagem-texto"
                classNameTabela="reportagem-tabela"
              />
            </section>
          ))}
        </div>
        <section className="reportagem-relacionadas" aria-labelledby="reportagem-relacionadas">
          <h2 id="reportagem-relacionadas">{t.relacionadas.titulo}</h2>
          <ul>
            {t.relacionadas.itens.map((item) => (
              <li key={item.id}>
                <p>{item.nota}</p>
                {"href" in item ? (
                  <LinkDestino to={item.href}>
                    {item.titulo}
                    <span aria-hidden="true">↗</span>
                  </LinkDestino>
                ) : (
                  <span className="reportagem-relacionada-ficticia">{item.titulo}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
        <aside
          className="reportagem-nota"
          id="reportagem-nota"
          aria-labelledby="reportagem-nota-titulo"
        >
          <h2 id="reportagem-nota-titulo">{t.nota.titulo}</h2>
          <p>
            <Trecho texto={t.nota.texto} />
          </p>
          <p>{ui.cronologia}</p>
          <LinkDestino to="/business-model" target="_self">
            {ui.estudo}
            <span aria-hidden="true">→</span>
          </LinkDestino>
          <LinkDestino to={ui.fonteHref}>
            {ui.fonte}
            <span aria-hidden="true">↗</span>
          </LinkDestino>
        </aside>
      </Container>
    </article>
  );
}
