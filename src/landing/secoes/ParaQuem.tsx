import {
  Container,
  Escalonar,
  FocoRolagem,
  Revelar,
  Secao,
  Selo,
  TracoRolagem,
} from "@/landing/ui";
import { useTextos } from "@/idioma/Idioma";
import { CenaComunidade } from "@/landing/animacoes";

export default function ParaQuem() {
  const textos = useTextos();
  const t = textos.paraQuem;

  return (
    <Secao
      id="para-quem"
      data-secao="para-quem"
      aria-labelledby="para-quem-titulo"
      className="para-quem-secao"
      tom="claro"
    >
      <Container>
        <div className="papeis-abertura">
          <Revelar className="secao-cabecalho papeis-intro">
            <span className="secao-indice" aria-hidden="true">
              04
            </span>
            <h2 id="para-quem-titulo">{t.titulo}</h2>
          </Revelar>

          <FocoRolagem className="papeis-cena">
            <CenaComunidade />
          </FocoRolagem>
        </div>

        <div className="papeis-conjunto">
          <TracoRolagem className="papeis-traco" />
          <Escalonar className="papeis-grid">
            {t.papeis.map((papel, index) => (
              <article className="papel-cartao" data-papel={index} key={papel.rotulo}>
                <span className="papel-ancora" aria-hidden="true" />
                <Selo className="papel-rotulo">{papel.rotulo}</Selo>
                <h3>{papel.titulo}</h3>
                <p className="papel-texto">{papel.texto}</p>
              </article>
            ))}
          </Escalonar>
        </div>
      </Container>
    </Secao>
  );
}
