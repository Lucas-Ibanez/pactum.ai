import { Botao, Container, FotoReportagem, Revelar, Secao } from "@/landing/ui";
import { useTextos } from "@/idioma/Idioma";

export default function Noticia() {
  const textos = useTextos();
  const t = textos.noticia;

  return (
    <Secao id="noticia" data-secao="noticia" aria-labelledby="noticia-titulo" tom="claro">
      <Container className="noticia-layout">
        <Revelar className="noticia-data">
          <div className="noticia-edicao">
            <span className="secao-indice" aria-hidden="true">
              07
            </span>
            <p>{t.data}</p>
          </div>
          <FotoReportagem
            className="noticia-foto"
            sizes="(max-width: 767px) calc(100vw - 88px), (max-width: 1023px) 30vw, 360px"
          />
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
