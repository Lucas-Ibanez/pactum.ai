/* oxlint-disable jsx-a11y/media-has-caption -- As faixas configuradas abaixo são renderizadas como tracks pelo mapa. */
import { useState } from "react";
import { useTextos } from "@/idioma/Idioma";
import { trailerHorizonte } from "@/landing/midia";
import { Botao, Container, Revelar, Secao, Selo } from "@/landing/ui";

export default function Trailer() {
  const t = useTextos().trailer;
  const [falhou, setFalhou] = useState(false);
  const disponivel = trailerHorizonte.fontes.length > 0 && !falhou;

  return (
    <Secao
      id="para-quem"
      data-secao="para-quem"
      aria-labelledby="para-quem-titulo"
      className="trailer-secao"
      tom="claro"
    >
      <Container>
        <div className="trailer-abertura">
          <Revelar className="secao-cabecalho trailer-intro">
            <span className="secao-indice" aria-hidden="true">
              04
            </span>
            <h2 id="para-quem-titulo">{t.titulo}</h2>
          </Revelar>
          <Revelar className="trailer-contexto">
            <p className="lead">{t.lead}</p>
          </Revelar>
        </div>

        <figure
          className="trailer-moldura"
          data-trailer-status={disponivel ? "pronto" : falhou ? "indisponivel" : "pendente"}
        >
          <div className="trailer-tela">
            {disponivel ? (
              <video
                controls
                playsInline
                preload="none"
                poster={trailerHorizonte.poster}
                aria-label={t.player}
                onError={() => setFalhou(true)}
              >
                {trailerHorizonte.fontes.map((fonte) => (
                  <source key={fonte.src} src={fonte.src} type={fonte.type} />
                ))}
                {trailerHorizonte.legendas.map((legenda) => (
                  <track
                    key={legenda.idioma}
                    kind="captions"
                    src={legenda.src}
                    srcLang={legenda.idioma}
                    label={legenda.idioma === "en" ? t.legendas.en : t.legendas.ptBR}
                  />
                ))}
                <p>{t.indisponivel}</p>
              </video>
            ) : (
              <div className="trailer-reserva">
                <img
                  className="trailer-reserva-marca"
                  src="/marca/pactum-horizontal-reverse.svg"
                  alt=""
                  width="474"
                  height="112"
                  aria-hidden="true"
                />
                <div className="trailer-reserva-conteudo">
                  <svg
                    className="trailer-filme"
                    viewBox="0 0 64 64"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <rect x="8" y="12" width="48" height="40" rx="8" />
                    <path d="M19 12v40m26-40v40M8 24h11M8 40h11m26-16h11M45 40h11M27 25h10M27 32h10M27 39h6" />
                  </svg>
                  {!falhou && <Selo className="trailer-status">{t.pendente}</Selo>}
                  <p className="trailer-caso">{t.rotulo}</p>
                  <p className="trailer-descricao" role={falhou ? "status" : undefined}>
                    {falhou ? t.indisponivel : t.descricao}
                  </p>
                </div>
              </div>
            )}
          </div>
          <figcaption className="trailer-rodape">
            <p>{t.nota}</p>
            <Botao href={t.cta.href}>
              {t.cta.rotulo}
              <span aria-hidden="true">↗</span>
            </Botao>
          </figcaption>
        </figure>
      </Container>
    </Secao>
  );
}
