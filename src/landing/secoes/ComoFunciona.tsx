import { LinkDestino } from "@/landing/ui/navegacao";
import { Container, Escalonar, FocoRolagem, Revelar, Secao, TracoRolagem } from "@/landing/ui";
import { CenaProcesso } from "@/landing/animacoes";
import { useTextos } from "@/idioma/Idioma";

export default function ComoFunciona() {
  const textos = useTextos();
  const t = textos.comoFunciona;

  return (
    <Secao
      id="como-funciona"
      data-secao="como-funciona"
      aria-labelledby="como-funciona-titulo"
      className="como-funciona"
    >
      <Container>
        <div className="processo-abertura">
          <Revelar className="secao-cabecalho processo-intro">
            <span className="secao-indice" aria-hidden="true">
              02
            </span>
            <h2 id="como-funciona-titulo">{t.titulo}</h2>
          </Revelar>

          <FocoRolagem className="processo-visual">
            <CenaProcesso />
          </FocoRolagem>
        </div>

        <div className="processo-percurso">
          <TracoRolagem className="processo-trilho" />
          <Escalonar className="passos-grid">
            {t.passos.map((passo) => (
              <article className="passo-cartao" data-passo={passo.n} key={passo.n}>
                <div className="passo-conexao" aria-hidden="true">
                  <span className="passo-porta" />
                  <span className="passo-numero">{passo.n}</span>
                  <span className="passo-continuidade" />
                </div>
                <h3 id={`passo-${passo.n}-titulo`}>{passo.titulo}</h3>
                <p>{passo.texto}</p>
                <LinkDestino
                  className="link-seta"
                  to={passo.link.href}
                  aria-labelledby={`passo-${passo.n}-link passo-${passo.n}-titulo`}
                >
                  <span id={`passo-${passo.n}-link`}>{passo.link.rotulo}</span>
                  <span aria-hidden="true">↗</span>
                </LinkDestino>
              </article>
            ))}
          </Escalonar>
        </div>
      </Container>
    </Secao>
  );
}
