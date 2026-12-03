import { useTextos } from "@/idioma/Idioma";
import { Botao, Container, Revelar, Secao } from "@/landing/ui";
import { CenaCampus } from "@/landing/animacoes";
import { EsteiraLogos } from "@/landing/animacoes/EsteiraLogos";

export default function Hero() {
  const textos = useTextos();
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
              <Botao href={t.ctaSecundario.href} variante="secundario" target="_self">
                {t.ctaSecundario.rotulo}
                <span aria-hidden="true">↗</span>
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
        <div className="hero-relacoes" aria-description={textos.relacoes.descricao}>
          <EsteiraLogos
            titulo={textos.relacoes.empresasTitulo}
            descricao={textos.relacoes.contexto}
            marcas={textos.relacoes.empresas}
            pasta="empresas"
          />
          <EsteiraLogos
            titulo={textos.relacoes.investidoresTitulo}
            descricao={textos.relacoes.contexto}
            marcas={textos.relacoes.investidores}
            pasta="investidores"
            inverter
          />
        </div>
      </Container>
    </Secao>
  );
}
