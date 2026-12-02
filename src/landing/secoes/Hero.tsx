import { textos } from "@/textos/landing.pt-BR";
import {
  Botao,
  Container,
  Flutuar,
  Medidor,
  MolduraProduto,
  Paralaxe,
  Revelar,
  Secao,
} from "@/landing/ui";

export default function Hero() {
  const t = textos.hero;
  const [agua, aporte, transferencia] = t.cartoes;
  return (
    <Secao
      id="inicio"
      data-secao="inicio"
      aria-labelledby="hero-titulo"
      tom="escuro"
      className="hero"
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
          <Paralaxe>
            <MolduraProduto className="caso-moldura">
              <figcaption className="caso-legenda">
                <img src="/marca/pactum-symbol-color.svg" alt="" width="24" height="24" />
                <span>{t.rotuloCaso}</span>
                <span className="caso-pontos" aria-hidden="true">
                  •••
                </span>
              </figcaption>
              <div className="caso-corpo">
                <article className="evidencia-agua">
                  <div className="evidencia-topo">
                    <span className="codigo">{agua.id}</span>
                    <span className="estado estado-alerta">
                      <span aria-hidden="true">△</span>
                      {agua.estado}
                    </span>
                  </div>
                  <h2>{agua.titulo}</h2>
                  <p className="evidencia-valor">{agua.valor}</p>
                  <div className="agua-visual" aria-hidden="true">
                    <Medidor className="agua-nivel" />
                    <div className="agua-limite" />
                    <div className="agua-grade" />
                  </div>
                  <p className="evidencia-detalhe">{agua.detalhe}</p>
                </article>
                <div className="evidencias-secundarias">
                  <Flutuar>
                    <article className="evidencia-aporte">
                      <div className="evidencia-topo">
                        <span className="codigo">{aporte.id}</span>
                        <span className="estado estado-alerta">
                          <span aria-hidden="true">◷</span>
                          {aporte.estado}
                        </span>
                      </div>
                      <h2>{aporte.titulo}</h2>
                      <p className="evidencia-valor">{aporte.valor}</p>
                      <div className="aporte-medidor" aria-hidden="true">
                        <Medidor className="aporte-nivel" />
                      </div>
                      <p className="evidencia-detalhe">{aporte.detalhe}</p>
                    </article>
                  </Flutuar>
                  <article className="evidencia-transferencia">
                    <div className="evidencia-topo">
                      <span className="codigo">{transferencia.id}</span>
                      <span className="estado estado-neutro">
                        <span aria-hidden="true">◷</span>
                        {transferencia.estado}
                      </span>
                    </div>
                    <h2>{transferencia.titulo}</h2>
                    <p className="transferencia-valor">
                      {transferencia.valor}
                      <span aria-hidden="true">↗</span>
                    </p>
                    <p className="evidencia-detalhe">{transferencia.detalhe}</p>
                  </article>
                </div>
              </div>
            </MolduraProduto>
          </Paralaxe>
        </Revelar>
      </Container>
      <Container>
        <div className="hero-base" aria-hidden="true">
          <span>W1</span>
          <i />
          <span>F1</span>
          <i />
          <span>T1</span>
          <div className="hero-base-linha" />
          <span>2035</span>
        </div>
      </Container>
    </Secao>
  );
}
