import { useTextos } from "@/idioma/Idioma";
import { AnalistaConvite } from "@/landing/animacoes/AnalistaConvite";
import { Botao, Container, FocoRolagem, Revelar, Secao, TracoRolagem } from "@/landing/ui";

export default function Fechamento() {
  const textos = useTextos();
  const t = textos.fechamento;
  return (
    <Secao
      id="fechamento"
      data-secao="fechamento"
      aria-labelledby="fechamento-titulo"
      tom="escuro"
      className="fechamento fechamento-com-guia"
    >
      <div className="fechamento-marca" aria-hidden="true">
        <FocoRolagem intensidade={12}>
          <img src="/marca/pactum-symbol-reverse.svg" width="400" height="400" alt="" />
        </FocoRolagem>
      </div>
      <Container className="fechamento-layout">
        <div className="fechamento-chamada">
          <TracoRolagem className="fechamento-traco" />
          <Revelar className="fechamento-conteudo">
            <p className="sobretitulo">{textos.hero.rotuloCaso}</p>
            <h2 id="fechamento-titulo">{t.titulo}</h2>
            <Botao href={t.cta.href}>
              {t.cta.rotulo}
              <span aria-hidden="true">↗</span>
            </Botao>
            <p className="fechamento-nota">{textos.hero.nota}</p>
          </Revelar>
        </div>
        <Revelar className="fechamento-guia" delay={0.07}>
          <figure className="fechamento-retrato">
            <AnalistaConvite alt={t.analista.alt} />
            <figcaption className="fechamento-guia-legenda">
              <p className="fechamento-guia-nome">{t.analista.nome}</p>
              <p className="fechamento-guia-papel">{t.analista.papel}</p>
              <p className="fechamento-guia-convite">{t.analista.convite}</p>
            </figcaption>
          </figure>
        </Revelar>
      </Container>
    </Secao>
  );
}
