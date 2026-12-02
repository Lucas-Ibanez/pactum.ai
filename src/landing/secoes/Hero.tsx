import { textos } from "@/textos/landing.pt-BR";
import { Botao, Container, Revelar, Secao } from "@/landing/ui";
import { CenaCampus } from "@/landing/animacoes";

export default function Hero() {
  const t = textos.hero;
  return (
    <Secao
      id="inicio"
      data-secao="inicio"
      aria-labelledby="hero-titulo"
      tom="escuro"
      className="hero hero-ecossistema"
    >
      <div className="hero-atmosfera" aria-hidden="true" />
      <Container className="hero-layout">
        <div className="hero-texto">
          <Revelar>
            <span className="hero-sobretitulo">
              <span className="marca-mini" aria-hidden="true" />
              {textos.rodape.assinatura}
            </span>
            <h1 id="hero-titulo">{t.titulo}</h1>
          </Revelar>
          <Revelar delay={0.1}>
            <p className="lead">{t.subtitulo}</p>
          </Revelar>
          <Revelar delay={0.2}>
            <div className="hero-acoes">
              <Botao href={t.ctaPrincipal.href}>
                {t.ctaPrincipal.rotulo}
                <span aria-hidden="true">↗</span>
              </Botao>
              <Botao href={t.ctaSecundario.href} variante="secundario">
                {t.ctaSecundario.rotulo}
                <span aria-hidden="true">↓</span>
              </Botao>
            </div>
            <p className="hero-nota">{t.nota}</p>
          </Revelar>
        </div>
        <Revelar delay={0.15} className="hero-visual">
          <figure className="campus-figura">
            <CenaCampus />
            <figcaption>
              <span className="campus-legenda-linha" aria-hidden="true" />
              {t.rotuloCaso}
            </figcaption>
          </figure>
        </Revelar>
      </Container>
      <Container>
        <div className="hero-evidencias">
          {t.cartoes.map((cartao) => (
            <article className="hero-evidencia" key={cartao.id}>
              <div className="hero-evidencia-topo">
                <span className="codigo">{cartao.id}</span>
                <h2>{cartao.titulo}</h2>
              </div>
              <div className="hero-evidencia-valor">
                <p>{cartao.valor}</p>
                <span
                  className={`estado ${cartao.id === "T1" ? "estado-neutro" : "estado-alerta"}`}
                >
                  <span aria-hidden="true">{cartao.id === "W1" ? "△" : "◷"}</span>
                  {cartao.estado}
                </span>
              </div>
              <p className="hero-evidencia-detalhe">{cartao.detalhe}</p>
            </article>
          ))}
        </div>
      </Container>
    </Secao>
  );
}
