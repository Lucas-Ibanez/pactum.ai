import { useTextos } from "@/idioma/Idioma";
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
      className="fechamento"
    >
      <div className="fechamento-marca" aria-hidden="true">
        <FocoRolagem intensidade={12}>
          <img src="/marca/pactum-symbol-reverse.svg" width="400" height="400" alt="" />
        </FocoRolagem>
      </div>
      <Container>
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
      </Container>
    </Secao>
  );
}
