import { Container, Fragmento, Revelar, Secao, TracoRolagem } from "@/landing/ui";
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
        <div className="problema-abertura">
          <Revelar className="secao-intro problema-intro">
            <span className="secao-indice" aria-hidden="true">
              01
            </span>
            <h2 id="problema-titulo">{t.titulo}</h2>
          </Revelar>
          <Revelar className="problema-contexto">
            <p className="lead">{t.lead}</p>
          </Revelar>
        </div>

        <div className="problema-mapa">
          <div className="problema-cena">
            <CenaEvidencias />
          </div>
          {t.pecas.map((peca, index) => (
            <Fragmento className="problema-fragmento" indice={index} key={index}>
              <article className="peca-cartao" data-peca={index + 1}>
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
            </Fragmento>
          ))}
        </div>

        <div className="problema-fecho">
          <TracoRolagem className="problema-fecho-traco" />
          <span className="problema-fecho-marca" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <p>{t.fecho}</p>
        </div>
      </Container>
    </Secao>
  );
}
