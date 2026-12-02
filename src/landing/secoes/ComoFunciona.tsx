import { Container, Escalonar, Revelar, Secao } from "@/landing/ui";
import { textos } from "@/textos/landing.pt-BR";

export default function ComoFunciona() {
  const t = textos.comoFunciona;

  return (
    <Secao
      id="como-funciona"
      data-secao="como-funciona"
      aria-labelledby="como-funciona-titulo"
      className="como-funciona"
    >
      <Container>
        <Revelar className="secao-cabecalho">
          <span className="secao-indice" aria-hidden="true">
            02
          </span>
          <h2 id="como-funciona-titulo">{t.titulo}</h2>
        </Revelar>

        <Escalonar className="passos-grid">
          {t.passos.map((passo) => (
            <article className="passo-cartao" data-passo={passo.n} key={passo.n}>
              <span className="passo-numero" aria-hidden="true">
                {passo.n}
              </span>
              <div className="passo-diagrama" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <h3 id={`passo-${passo.n}-titulo`}>{passo.titulo}</h3>
              <p>{passo.texto}</p>
              <a
                className="link-seta"
                href={passo.link.href}
                aria-labelledby={`passo-${passo.n}-link passo-${passo.n}-titulo`}
              >
                <span id={`passo-${passo.n}-link`}>{passo.link.rotulo}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </Escalonar>
      </Container>
    </Secao>
  );
}
