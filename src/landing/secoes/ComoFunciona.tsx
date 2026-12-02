import { useRef, useState, type KeyboardEvent } from "react";
import { LinkDestino } from "@/landing/ui/navegacao";
import { Container, Detalhes, Revelar, Secao, Selo, TracoRolagem } from "@/landing/ui";
import { CenaProcesso, DiagramaIA } from "@/landing/animacoes";
import { useTextos } from "@/idioma/Idioma";

export default function ComoFunciona() {
  const textos = useTextos();
  const t = textos.comoFunciona;
  const [etapa, setEtapa] = useState(0);
  const abas = useRef<(HTMLButtonElement | null)[]>([]);

  function navegarEtapas(event: KeyboardEvent<HTMLButtonElement>, indice: number) {
    let destino: number;
    switch (event.key) {
      case "ArrowRight":
        destino = (indice + 1) % t.passos.length;
        break;
      case "ArrowLeft":
        destino = (indice + t.passos.length - 1) % t.passos.length;
        break;
      case "Home":
        destino = 0;
        break;
      case "End":
        destino = t.passos.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setEtapa(destino);
    abas.current[destino]?.focus();
  }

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
        </div>

        <div className="processo-experiencia">
          <div className="processo-abas" role="tablist" aria-label={t.navegacao}>
            {t.passos.map((passo, index) => (
              <button
                className="processo-aba"
                key={passo.n}
                ref={(elemento) => {
                  abas.current[index] = elemento;
                }}
                type="button"
                role="tab"
                id={`passo-${passo.n}-aba`}
                aria-controls={`passo-${passo.n}-painel`}
                aria-selected={etapa === index}
                tabIndex={etapa === index ? 0 : -1}
                onClick={() => setEtapa(index)}
                onKeyDown={(event) => navegarEtapas(event, index)}
              >
                <span className="processo-aba-numero" aria-hidden="true">
                  {passo.n}
                </span>
                <span>{passo.titulo}</span>
                <span className="processo-aba-seta" aria-hidden="true">
                  ↗
                </span>
              </button>
            ))}
          </div>

          <div className="processo-palco" data-etapa={etapa + 1}>
            <div className="processo-visual">
              <CenaProcesso etapa={etapa} />
              <p className="processo-ilustracao">{t.ilustracao}</p>
            </div>

            <div className="processo-conteudo">
              {t.passos.map((passo, index) => (
                <div
                  className="passo-cartao processo-painel"
                  data-passo={passo.n}
                  key={passo.n}
                  role="tabpanel"
                  id={`passo-${passo.n}-painel`}
                  aria-labelledby={`passo-${passo.n}-aba`}
                  tabIndex={0}
                  hidden={etapa !== index}
                >
                  <div className="processo-painel-indice" aria-hidden="true">
                    <span>{passo.n}</span>
                    <span>/ {String(t.passos.length).padStart(2, "0")}</span>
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
                </div>
              ))}
            </div>
          </div>
        </div>

        <Revelar className="ia-produto-entrada">
          <aside className="ia-produto" aria-labelledby="ia-produto-titulo">
            <div className="ia-produto-abertura">
              <div className="ia-produto-intro">
                <Selo className="ia-produto-rotulo">{t.ia.rotulo}</Selo>
                <h3 id="ia-produto-titulo">{t.ia.titulo}</h3>
                <p>{t.ia.lead}</p>
              </div>

              <DiagramaIA />
            </div>

            <div className="ia-percurso">
              <TracoRolagem className="ia-percurso-traco" />
              <ol className="ia-fluxo">
                {t.ia.fluxo.map((papel) => (
                  <li key={papel.id} data-ia-papel={papel.id}>
                    <svg
                      className="ia-papel-icone"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      {papel.id === "propor" && (
                        <>
                          <rect x="5" y="3" width="14" height="18" rx="2" />
                          <path d="M9 8h6M9 12h6M9 16h3" />
                        </>
                      )}
                      {papel.id === "verificar" && (
                        <path d="m7 6-5 6 5 6m10-12 5 6-5 6M14 4l-4 16" />
                      )}
                      {papel.id === "aprovar" && (
                        <>
                          <circle cx="9" cy="7" r="3" />
                          <path d="M3 21v-3a6 6 0 0 1 12 0v3m0-17a3 3 0 0 1 0 6m3 5a5 5 0 0 1 3 5v1" />
                        </>
                      )}
                    </svg>
                    <h4>{papel.titulo}</h4>
                    <p>{papel.texto}</p>
                  </li>
                ))}
              </ol>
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
