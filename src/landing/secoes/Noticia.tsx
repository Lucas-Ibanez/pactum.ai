import { Botao, Container, FocoRolagem, Revelar, Secao, TracoRolagem } from "@/landing/ui";
import { useTextos } from "@/idioma/Idioma";

export default function Noticia() {
  const textos = useTextos();
  const t = textos.noticia;

  return (
    <Secao id="noticia" data-secao="noticia" aria-labelledby="noticia-titulo" tom="claro">
      <Container className="noticia-layout">
        <Revelar className="noticia-data">
          <span className="secao-indice" aria-hidden="true">
            07
          </span>
          <p>{t.data}</p>
          <TracoRolagem className="noticia-traco" />
          <FocoRolagem className="noticia-ano">
            <span className="noticia-folio" aria-hidden="true">
              2035
            </span>
          </FocoRolagem>
        </Revelar>

        <Revelar className="noticia-conteudo" delay={0.07}>
          <p className="noticia-veiculo">{t.veiculo}</p>
          <p className="noticia-contexto">{t.contexto}</p>
          <h2 id="noticia-titulo">{t.titulo}</h2>
          <p className="lead">{t.linha}</p>
          <Botao href={t.link.href} variante="secundario" className="noticia-link" target="_self">
            {t.link.rotulo}
            <span aria-hidden="true">→</span>
          </Botao>
        </Revelar>
      </Container>
    </Secao>
  );
}
