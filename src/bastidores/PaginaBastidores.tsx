import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { Container, LinkDestino, Revelar } from "@/landing/ui";
import { useBastidores } from "./useBastidores";
import type { TextoRegistro } from "./tipos";
import midias from "./midia.json";
import "./bastidores.css";

type Midia = (typeof midias)[number];
type Selecao = { id: string; ids: string[] };
const relatos = midias
  .filter((item) => item.journey)
  .sort(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      Number(a.id.match(/part(\d+)/)?.[1]) - Number(b.id.match(/part(\d+)/)?.[1]),
  );
const galeria = midias.filter((item) => !item.journey);
const datas = [...new Set(relatos.map((item) => item.date))];
const duracao = (segundos: number) =>
  `${Math.floor(segundos / 60)}:${String(segundos % 60).padStart(2, "0")}`;

function Play() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function Registro({
  item,
  texto,
  abrir,
  parte,
}: {
  item: Midia;
  texto: TextoRegistro;
  abrir: () => void;
  parte?: string;
}) {
  const { t, idioma } = useBastidores();
  return (
    <button className="bts-registro" type="button" onClick={abrir}>
      <span className="somente-leitor">{item.kind === "video" ? t.assistir : t.abrir}: </span>
      <span className="bts-miniatura" aria-hidden="true">
        <img src={item.poster} alt="" width={item.width} height={item.height} loading="lazy" />
        <span className="bts-tipo">{parte ?? (item.kind === "video" ? t.video : t.foto)}</span>
        {item.kind === "video" ? (
          <>
            <span className="bts-play">
              <Play />
            </span>
            <span className="bts-duracao">{duracao(item.duration)}</span>
          </>
        ) : (
          <span className="bts-ampliar" aria-hidden="true">
            ↗
          </span>
        )}
      </span>
      <span className="bts-legenda">
        <strong>{texto.titulo}</strong>
        <span>
          {parte
            ? texto.descricao
            : new Intl.DateTimeFormat(idioma, {
                day: "2-digit",
                month: "short",
                timeZone: "UTC",
              }).format(new Date(`${item.date}T12:00:00Z`))}
        </span>
      </span>
    </button>
  );
}

function JanelaRegistro({
  selecao,
  selecionar,
  fechar,
}: {
  selecao: Selecao;
  selecionar: (s: Selecao) => void;
  fechar: () => void;
}) {
  const { t, idioma } = useBastidores();
  const dialogo = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [estado, setEstado] = useState<"ok" | "pausado" | "erro">("ok");
  const item = midias.find((m) => m.id === selecao.id)!;
  const texto = t.itens[item.id];
  const indice = selecao.ids.indexOf(item.id);

  useEffect(() => {
    const dialog = dialogo.current!;
    const origem = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      origem?.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    const player = video.current;
    let atual = true;
    if (player)
      void player.play().catch(() => {
        if (atual) setEstado((anterior) => (anterior === "erro" ? "erro" : "pausado"));
      });
    return () => {
      atual = false;
      player?.pause();
    };
  }, [item.id]);

  const navegar = (passo: number) => {
    setEstado("ok");
    selecionar({ ...selecao, id: selecao.ids[indice + passo] });
  };
  return (
    <dialog
      ref={dialogo}
      className="bts-dialogo"
      aria-labelledby="bts-modal-titulo"
      onCancel={(e) => {
        e.preventDefault();
        fechar();
      }}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) {
          e.preventDefault();
          fechar();
        }
      }}
    >
      <div className="bts-janela">
        <button
          type="button"
          className="bts-fechar"
          aria-label={t.fechar}
          onClick={fechar}
          autoFocus
        >
          ×
        </button>
        <div className="bts-player">
          {item.kind === "video" ? (
            <video
              key={item.id}
              ref={video}
              src={item.src}
              poster={item.poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
              aria-label={texto.titulo}
              onPlay={() => setEstado("ok")}
              onError={() => setEstado("erro")}
            >
              <track
                kind="captions"
                src={`/bastidores/${item.id}.vtt`}
                srcLang="pt-BR"
                label={t.legendas}
              />
            </video>
          ) : (
            <img src={item.src} alt={texto.descricao} width={item.width} height={item.height} />
          )}
        </div>
        <div className="bts-contexto">
          <p className="bts-sobretitulo">
            {item.journey ? t.trilha : t.galeria} <span aria-hidden="true">/</span>{" "}
            {item.kind === "video" ? t.video : t.foto}
          </p>
          <h2 id="bts-modal-titulo">{texto.titulo}</h2>
          <p>{texto.descricao}</p>
          <dl>
            <div>
              <dt>{item.kind === "video" ? t.gravado : t.fotografado}</dt>
              <dd>
                <time dateTime={item.date}>
                  {new Intl.DateTimeFormat(idioma, { dateStyle: "full", timeZone: "UTC" }).format(
                    new Date(`${item.date}T12:00:00Z`),
                  )}
                </time>
              </dd>
            </div>
          </dl>
          <h3>{t.resumo}</h3>
          <p>{texto.resumo}</p>
          {item.kind === "video" && <p className="bts-audio">{t.audio}</p>}
          {estado === "pausado" && (
            <button
              type="button"
              className="botao"
              onClick={() => {
                void video.current?.play().catch(() => setEstado("erro"));
              }}
            >
              {t.reproduzir}
            </button>
          )}
          {estado === "erro" && <p role="alert">{t.erro}</p>}
          <nav className="bts-modal-nav" aria-label={item.journey ? t.trilha : t.galeria}>
            <button
              type="button"
              onClick={() => navegar(-1)}
              disabled={indice === 0}
              aria-label={t.anterior}
            >
              ←
            </button>
            <span>
              {indice + 1} / {selecao.ids.length}
            </span>
            <button
              type="button"
              onClick={() => navegar(1)}
              disabled={indice === selecao.ids.length - 1}
              aria-label={t.seguinte}
            >
              →
            </button>
          </nav>
        </div>
      </div>
    </dialog>
  );
}

export default function PaginaBastidores() {
  const { t, idioma } = useBastidores();
  const { hash } = useLocation();
  const [selecao, selecionar] = useState<Selecao | null>(null);
  const [filtro, filtrar] = useState("todos");
  const visiveis = galeria.filter((item) => filtro === "todos" || item.kind === filtro);
  useEffect(() => {
    if (!hash) return;
    const quadro = requestAnimationFrame(() =>
      document.getElementById(hash.slice(1))?.scrollIntoView(),
    );
    return () => cancelAnimationFrame(quadro);
  }, [hash]);
  const abrir = (item: Midia, lista: Midia[]) =>
    selecionar({ id: item.id, ids: lista.map((m) => m.id) });
  return (
    <article className="bts-pagina" aria-labelledby="bts-titulo">
      <header className="bts-abertura" data-secao="bastidores-abertura" data-tom="escuro">
        <Container>
          <LinkDestino to="/" target="_self" className="bts-voltar">
            ← {t.voltar}
          </LinkDestino>
          <div className="bts-hero-grid">
            <Revelar>
              <p className="bts-sobretitulo">{t.etiqueta}</p>
              <h1 id="bts-titulo">{t.titulo}</h1>
              <p className="bts-chamada">{t.chamada}</p>
              <p className="bts-introducao">{t.introducao}</p>
              <nav className="bts-atalhos" aria-label={t.titulo}>
                <a href="#trilha">
                  {t.trilha} <span aria-hidden="true">↓</span>
                </a>
                <a href="#galeria">
                  {t.galeria} <span aria-hidden="true">↓</span>
                </a>
              </nav>
            </Revelar>
            <div className="bts-colagem" aria-hidden="true">
              <figure>
                <img src="/bastidores/sab_cafe.webp" alt="" width="960" height="1280" />
                <figcaption>{t.periodo}</figcaption>
              </figure>
              <figure>
                <img src="/bastidores/sex_viagem.webp" alt="" width="960" height="1280" />
                <figcaption>{t.assinatura}</figcaption>
              </figure>
              <span className="bts-colagem-selo">
                2026<span>↗</span>
              </span>
            </div>
          </div>
          <div className="bts-ficha">
            <span>{t.periodo}</span>
            <span>
              {relatos.length} {t.relatos} <span aria-hidden="true">·</span> {galeria.length}{" "}
              {t.registros}
            </span>
            <span>{t.assinatura}</span>
          </div>
        </Container>
      </header>
      <section
        id="trilha"
        className="bts-secao"
        data-secao="bastidores-trilha"
        aria-labelledby="bts-trilha-titulo"
      >
        <span id="video" aria-hidden="true" />
        <Container>
          <div className="bts-secao-cabecalho">
            <div>
              <p className="bts-sobretitulo">01 / {t.trilha}</p>
              <h2 id="bts-trilha-titulo">{t.trilha}</h2>
            </div>
            <p>{t.trilhaDescricao}</p>
          </div>
          <ol className="bts-trilha">
            {datas.map((data) => (
              <li key={data} className="bts-dia">
                <div className="bts-data">
                  <time dateTime={data}>
                    <strong>
                      {new Intl.DateTimeFormat(idioma, {
                        day: "2-digit",
                        month: "short",
                        timeZone: "UTC",
                      }).format(new Date(`${data}T12:00:00Z`))}
                    </strong>
                    <span>
                      {new Intl.DateTimeFormat(idioma, { weekday: "long", timeZone: "UTC" }).format(
                        new Date(`${data}T12:00:00Z`),
                      )}
                    </span>
                  </time>
                </div>
                <div className="bts-dia-conteudo">
                  <h3>{t.dias[data]}</h3>
                  <div className="bts-relatos">
                    {relatos
                      .filter((item) => item.date === data)
                      .map((item, i) => (
                        <Registro
                          key={item.id}
                          item={item}
                          texto={t.itens[item.id]}
                          parte={`${t.parte} ${i + 1}`}
                          abrir={() => abrir(item, relatos)}
                        />
                      ))}
                  </div>
                </div>
              </li>
            ))}
            <li className="bts-dia bts-proximo">
              <div className="bts-data">
                <time dateTime="2026-12-06">
                  <strong>
                    {new Intl.DateTimeFormat(idioma, {
                      day: "2-digit",
                      month: "short",
                      timeZone: "UTC",
                    }).format(new Date("2026-12-06T12:00:00Z"))}
                  </strong>
                  <span>
                    {new Intl.DateTimeFormat(idioma, { weekday: "long", timeZone: "UTC" }).format(
                      new Date("2026-12-06T12:00:00Z"),
                    )}
                  </span>
                </time>
              </div>
              <div className="bts-proximo-nota">
                <span aria-hidden="true">↳</span>
                <div>
                  <h3>{t.proximo}</h3>
                  <p>{t.proximoDescricao}</p>
                </div>
              </div>
            </li>
          </ol>
        </Container>
      </section>
      <section
        id="galeria"
        className="bts-secao bts-galeria-secao"
        data-secao="bastidores-galeria"
        aria-labelledby="bts-galeria-titulo"
      >
        <Container>
          <div className="bts-secao-cabecalho">
            <div>
              <p className="bts-sobretitulo">02 / {t.galeria}</p>
              <h2 id="bts-galeria-titulo">{t.galeria}</h2>
            </div>
            <p>{t.galeriaDescricao}</p>
          </div>
          <fieldset className="bts-filtros">
            <legend className="somente-leitor">{t.filtrar}</legend>
            {[
              ["todos", t.todos],
              ["image", t.foto],
              ["video", t.video],
            ].map(([id, label]) => (
              <button
                type="button"
                key={id}
                aria-pressed={filtro === id}
                onClick={() => filtrar(id)}
              >
                {label}
              </button>
            ))}
          </fieldset>
          <div className="bts-galeria">
            {visiveis.map((item) => (
              <Registro
                key={item.id}
                item={item}
                texto={t.itens[item.id]}
                abrir={() => abrir(item, visiveis)}
              />
            ))}
          </div>
        </Container>
      </section>
      <Container>
        <aside id="fontes" className="bts-fontes" aria-labelledby="bts-fontes-titulo">
          <h2 id="bts-fontes-titulo">{t.fontes}</h2>
          <p>{t.fontesDescricao}</p>
          <div>
            <LinkDestino to="/business-model">{t.estudo} ↗</LinkDestino>
            <LinkDestino to="/2035">{t.reportagem} ↗</LinkDestino>
          </div>
        </aside>
      </Container>
      {selecao && (
        <JanelaRegistro selecao={selecao} selecionar={selecionar} fechar={() => selecionar(null)} />
      )}
    </article>
  );
}
