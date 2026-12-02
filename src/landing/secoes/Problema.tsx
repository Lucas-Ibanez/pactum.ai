import { Container, Escalonar, FocoRolagem, Revelar, Secao, TracoRolagem } from "@/landing/ui";
import { CenaEvidencias } from "@/landing/animacoes";
import { useTextos } from "@/idioma/Idioma";

export default function Problema() {
  const textos = useTextos();
  const t = textos.problema;

  return (
    <Secao
      id="problema"
      data-secao="problema"
      aria-labelledby="problema-titulo"
      className="problema-secao"
      tom="claro"
    >
      <Container>
        <div className="problema-layout">
          <Revelar className="secao-intro problema-intro">
            <span className="secao-indice" aria-hidden="true">
              01
            </span>
            <h2 id="problema-titulo">{t.titulo}</h2>
            <p className="lead">{t.lead}</p>
            <FocoRolagem className="problema-cena" intensidade={12}>
              <CenaEvidencias />
            </FocoRolagem>
          </Revelar>

          <div className="problema-colagem">
            <svg className="pecas-vinculos" viewBox="0 0 600 500" fill="none" aria-hidden="true">
              <path d="M150 115H300V385H150M450 115H300M450 385H300" />
              <circle cx="300" cy="250" r="7" />
            </svg>
            <Escalonar className="pecas-grid">
              {t.pecas.map((peca, index) => (
                <article className="peca-cartao" data-peca={index + 1} key={peca.titulo}>
                  <div className="peca-cabecalho" aria-hidden="true">
                    <span className="peca-numero">{String(index + 1).padStart(2, "0")}</span>
                    <span className="peca-linhas">
                      <span />
                      <span />
                      <span />
                    </span>
                  </div>
                  <h3>{peca.titulo}</h3>
                  <p>{peca.texto}</p>
                  <span className="peca-porta" aria-hidden="true" />
                </article>
              ))}
            </Escalonar>
          </div>
        </div>

        <Revelar className="problema-fecho">
          <TracoRolagem className="problema-fecho-traco" />
          <span className="problema-fecho-marca" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <p>{t.fecho}</p>
        </Revelar>
      </Container>
    </Secao>
  );
}
