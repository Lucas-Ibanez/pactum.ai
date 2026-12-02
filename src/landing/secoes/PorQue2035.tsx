import { Container, Escalonar, Revelar, Secao, Selo } from "@/landing/ui";
import { textos } from "@/textos/landing.pt-BR";

export default function PorQue2035() {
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

        <Revelar>
          <a className="link-seta" href={t.fontes.href}>
            <span>{t.fontes.rotulo}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </Revelar>
      </Container>
    </Secao>
  );
}
