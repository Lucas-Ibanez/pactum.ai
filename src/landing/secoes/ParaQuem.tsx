import { Container, Escalonar, Revelar, Secao, Selo } from "@/landing/ui";
import { useTextos } from "@/idioma/Idioma";
import { CenaComunidade } from "@/landing/animacoes";

export default function ParaQuem() {
  const textos = useTextos();
  const t = textos.paraQuem;

  return (
    <Secao id="para-quem" data-secao="para-quem" aria-labelledby="para-quem-titulo" tom="claro">
      <Container>
        <Revelar className="secao-cabecalho">
          <span className="secao-indice" aria-hidden="true">
            04
          </span>
          <h2 id="para-quem-titulo">{t.titulo}</h2>
        </Revelar>

        <CenaComunidade />

        <Escalonar className="papeis-grid">
          {t.papeis.map((papel, index) => (
            <article className="papel-cartao" data-papel={index} key={papel.rotulo}>
              <Selo className="papel-rotulo">{papel.rotulo}</Selo>
              <h3>{papel.titulo}</h3>
              <p className="papel-texto">{papel.texto}</p>
            </article>
          ))}
        </Escalonar>
      </Container>
    </Secao>
  );
}
