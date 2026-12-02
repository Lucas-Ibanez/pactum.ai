import { useTextos } from "@/idioma/Idioma";
import { Container, Escalonar, Revelar, Secao } from "@/landing/ui";

export default function Limites() {
  const textos = useTextos();
  const t = textos.limites;
  return (
    <Secao
      id="limites"
      data-secao="limites"
      aria-labelledby="limites-titulo"
      tom="escuro"
      className="limites"
    >
      <Container className="limites-layout">
        <Revelar className="secao-intro">
          <span className="secao-indice" aria-hidden="true">
            03
          </span>
          <h2 id="limites-titulo">{t.titulo}</h2>
          <p className="lead">{t.lead}</p>
        </Revelar>
        <Escalonar className="limites-lista">
          {t.itens.map((item) => (
            <div className="limite-item" key={item}>
              <span className="limite-sinal" aria-hidden="true">
                −
              </span>
              <p>{item}</p>
            </div>
          ))}
        </Escalonar>
      </Container>
    </Secao>
  );
}
