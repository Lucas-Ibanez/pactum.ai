import { LinkDestino } from "@/landing/ui/navegacao";
import {
  Container,
  Detalhes,
  Escalonar,
  FocoRolagem,
  Revelar,
  Secao,
  Selo,
  TracoRolagem,
} from "@/landing/ui";
import { CenaProcesso } from "@/landing/animacoes";
import { useTextos } from "@/idioma/Idioma";

export default function ComoFunciona() {
  const textos = useTextos();
  const t = textos.comoFunciona;

  return (
    <Secao
      id="como-funciona"
      data-secao="como-funciona"
      aria-labelledby="como-funciona-titulo"
      className="como-funciona"
    >
      <Container>
        <div className="processo-abertura">
          <Revelar className="secao-cabecalho processo-intro">
            <span className="secao-indice" aria-hidden="true">
              02
            </span>
            <h2 id="como-funciona-titulo">{t.titulo}</h2>
          </Revelar>

          <FocoRolagem className="processo-visual">
            <CenaProcesso />
          </FocoRolagem>
        </div>

        <div className="processo-percurso">
          <TracoRolagem className="processo-trilho" />
          <Escalonar className="passos-grid">
            {t.passos.map((passo) => (
              <article className="passo-cartao" data-passo={passo.n} key={passo.n}>
                <div className="passo-conexao" aria-hidden="true">
                  <span className="passo-porta" />
                  <span className="passo-numero">{passo.n}</span>
                  <span className="passo-continuidade" />
                </div>
                <h3 id={`passo-${passo.n}-titulo`}>{passo.titulo}</h3>
                <p>{passo.texto}</p>
                <LinkDestino
                  className="link-seta"
                  to={passo.link.href}
                  aria-labelledby={`passo-${passo.n}-link passo-${passo.n}-titulo`}
                >
                  <span id={`passo-${passo.n}-link`}>{passo.link.rotulo}</span>
                  <span aria-hidden="true">↗</span>
                </LinkDestino>
              </article>
            ))}
          </Escalonar>
        </div>

        <Revelar className="ia-produto-entrada">
          <aside className="ia-produto" aria-labelledby="ia-produto-titulo">
            <div className="ia-produto-abertura">
              <div className="ia-produto-intro">
                <Selo className="ia-produto-rotulo">{t.ia.rotulo}</Selo>
                <h3 id="ia-produto-titulo">{t.ia.titulo}</h3>
                <p>{t.ia.lead}</p>
              </div>

              <div className="ia-percurso">
                <TracoRolagem className="ia-percurso-traco" />
                <ol className="ia-fluxo">
                  {t.ia.fluxo.map((papel) => (
                    <li key={papel.id} data-ia-papel={papel.id}>
                      <h4>{papel.titulo}</h4>
                      <p>{papel.texto}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <p className="ia-produto-limite">{t.ia.limite}</p>

            <Detalhes className="ia-detalhes" resumo={<h4>{t.ia.detalhes.titulo}</h4>}>
              <div className="ia-detalhes-conteudo">
                <div className="ia-campos-bloco">
                  <h4>{t.ia.detalhes.camposTitulo}</h4>
                  <ul className="ia-campos">
                    {t.ia.detalhes.campos.map((campo) => (
                      <li key={campo}>{campo}</li>
                    ))}
                  </ul>
                </div>

                <div className="ia-estados-bloco">
                  <h4>{t.ia.detalhes.estadosTitulo}</h4>
                  <dl className="ia-estados">
                    {t.ia.detalhes.estados.map((estado) => (
                      <div key={estado.id} data-ia-estado={estado.id}>
                        <dt>{estado.titulo}</dt>
                        <dd>{estado.texto}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="ia-validacao-bloco">
                  <h4>{t.ia.detalhes.verificacaoTitulo}</h4>
                  <p>{t.ia.detalhes.verificacao}</p>
                  <p className="ia-proposta">{t.ia.detalhes.proposta}</p>
                  <p>{t.ia.detalhes.aprovacao}</p>
                  <p className="ia-salvaguarda">{t.ia.detalhes.salvaguarda}</p>
                </div>

                <div className="ia-consulta-bloco">
                  <h4>{t.ia.detalhes.consultaTitulo}</h4>
                  <p>{t.ia.detalhes.consulta}</p>
                </div>

                <div className="ia-beneficio-bloco">
                  <h4>{t.ia.detalhes.beneficioTitulo}</h4>
                  <p>{t.ia.detalhes.beneficio}</p>
                </div>
              </div>
            </Detalhes>
          </aside>
        </Revelar>
      </Container>
    </Secao>
  );
}
