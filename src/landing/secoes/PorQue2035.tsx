import { Link } from "react-router";
import { Container, Escalonar, Revelar, Secao, Selo, TracoRolagem } from "@/landing/ui";
import { useTextos } from "@/idioma/Idioma";

export default function PorQue2035() {
  const textos = useTextos();
  const t = textos.porQue2035;

  return (
    <Secao
      id="por-que-2035"
      data-secao="por-que-2035"
      aria-labelledby="por-que-2035-titulo"
      tom="escuro"
    >
      <Container>
        <Revelar className="secao-cabecalho">
          <span className="secao-indice" aria-hidden="true">
            06
          </span>
          <h2 id="por-que-2035-titulo">{t.titulo}</h2>
        </Revelar>

        <div className="contexto-percurso">
          <TracoRolagem className="contexto-traco" />
          <Escalonar className="contexto-linhas">
            {t.mudancas.map((mudanca, index) => (
              <article className="contexto-item" data-contexto={index} key={mudanca.titulo}>
                <Selo className="contexto-tipo">{mudanca.tipo}</Selo>
                <div className="contexto-texto">
                  <h3>{mudanca.titulo}</h3>
                  <p>{mudanca.texto}</p>
                </div>
                <p className="contexto-base">{mudanca.base}</p>
              </article>
            ))}
          </Escalonar>
        </div>

        <Revelar>
          <Link className="link-seta" to={t.fontes.href}>
            <span>{t.fontes.rotulo}</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </Revelar>
      </Container>
    </Secao>
  );
}
