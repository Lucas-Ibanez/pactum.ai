import { useTextos } from "@/idioma/Idioma";
import { Container, Escalonar, FocoRolagem, Revelar, Secao, TracoRolagem } from "@/landing/ui";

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
        <Revelar className="secao-intro limites-intro">
          <span className="secao-indice" aria-hidden="true">
            03
          </span>
          <h2 id="limites-titulo">{t.titulo}</h2>
          <p className="lead">{t.lead}</p>
          <FocoRolagem className="limites-diagrama" intensidade={12}>
            <div className="limites-documentos" aria-hidden="true">
              <span className="limites-documento limites-documento-fundo" />
              <span className="limites-documento limites-documento-frente">
                <span />
                <span />
                <span />
              </span>
              <span className="limites-vinculo">
                <span />
                <span />
                <span />
                <span />
              </span>
            </div>
          </FocoRolagem>
        </Revelar>
        <div className="limites-painel">
          <TracoRolagem className="limites-traco" />
          <Escalonar className="limites-lista">
            {t.itens.map((item, index) => (
              <div className="limite-item" key={item}>
                <span className="limite-sinal" aria-hidden="true">
                  −
                </span>
                <p>{item}</p>
                <span className="limite-referencia" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </Escalonar>
        </div>
      </Container>
    </Secao>
  );
}
