import { Container, Escalonar, Revelar, Secao } from "@/landing/ui";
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
          <Revelar className="secao-intro">
            <span className="secao-indice" aria-hidden="true">
              01
            </span>
            <h2 id="problema-titulo">{t.titulo}</h2>
            <p className="lead">{t.lead}</p>
            <CenaEvidencias />
          </Revelar>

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
              </article>
            ))}
          </Escalonar>
        </div>

        <Revelar className="problema-fecho">
          <p>{t.fecho}</p>
        </Revelar>
      </Container>
    </Secao>
  );
}
