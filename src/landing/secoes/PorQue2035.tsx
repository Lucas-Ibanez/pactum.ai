import {
  Container,
  Detalhes,
  Escalonar,
  LinkDestino,
  Medidor,
  Revelar,
  Secao,
  Selo,
  TracoRolagem,
} from "@/landing/ui";
import { useTextos } from "@/idioma/Idioma";

export default function PorQue2035() {
  const textos = useTextos();
  const t = textos.porQue2035;

  return (
    <Secao
      id="por-que-2035"
      data-secao="por-que-2035"
      aria-labelledby="por-que-2035-titulo"
      tom="escuro"
      className="contexto-fundamentado"
    >
      <Container>
        <Revelar className="secao-cabecalho">
          <span className="secao-indice" aria-hidden="true">
            06
          </span>
          <h2 id="por-que-2035-titulo">{t.titulo}</h2>
          <p className="lead">{t.lead}</p>
        </Revelar>

        <Revelar className="contexto-ponte">
          <div className="ponte-marcos">
            <div className="ponte-marco">
              <p className="ponte-ano">{t.ponte.origem}</p>
              <p>{t.ponte.origemRotulo}</p>
            </div>
            <div className="ponte-vinculo" aria-hidden="true">
              <TracoRolagem className="ponte-traco" />
              <span>→</span>
            </div>
            <div className="ponte-marco">
              <p className="ponte-ano">{t.ponte.destino}</p>
              <p>{t.ponte.destinoRotulo}</p>
            </div>
          </div>
          <p className="ponte-texto">{t.ponte.texto}</p>
        </Revelar>

        <div className="contexto-percurso">
          <TracoRolagem className="contexto-traco" />
          <Escalonar className="contexto-linhas">
            {t.mudancas.map((mudanca, index) => (
              <Detalhes
                className="contexto-item"
                data-contexto={index}
                key={index}
                resumo={
                  <div className="contexto-resumo">
                    <Selo className="contexto-tipo">{mudanca.tipo}</Selo>
                    <div className="contexto-sinal">
                      <p className="contexto-metrica">{mudanca.sinal}</p>
                      <p className="contexto-unidade">{mudanca.unidade}</p>
                    </div>
                    <h3>{mudanca.titulo}</h3>
                    <p className="contexto-convite">{t.leitura.evidencias}</p>
                  </div>
                }
              >
                <div className="contexto-texto">
                  <p>{mudanca.texto}</p>
                </div>
                <LinkDestino className="fonte-evidencia" to={mudanca.fonte.href}>
                  {mudanca.fonte.rotulo}
                  <span aria-hidden="true">↗</span>
                </LinkDestino>
                <div className="contexto-hipotese">
                  <p className="contexto-hipotese-rotulo">{t.hipoteseRotulo}</p>
                  <p className="contexto-base">{mudanca.base}</p>
                </div>
              </Detalhes>
            ))}
          </Escalonar>
        </div>

        <Revelar className="janela-revelar">
          <Detalhes
            className="janela-cenario"
            resumo={
              <div className="janela-resumo">
                <div className="janela-resumo-tese">
                  <Selo>{t.janela.tipo}</Selo>
                  <h3 id="janela-titulo">{t.janela.titulo}</h3>
                  <p className="janela-convite">{t.leitura.agua}</p>
                </div>
                <p className="janela-resumo-alerta">
                  <span aria-hidden="true">△</span>
                  {t.janela.alerta.estado}
                </p>
              </div>
            }
          >
            <figure aria-labelledby="janela-titulo" aria-describedby="janela-legenda">
              <figcaption className="janela-intro">
                <p>{t.janela.descricao}</p>
              </figcaption>
              <div className="janela-linhas">
                {(["mensal", "alerta"] as const).map((periodo) => {
                  const janela = t.janela[periodo];
                  return (
                    <div className="janela-linha" data-janela={periodo} key={periodo}>
                      <div className="janela-cabecalho">
                        <p>{janela.rotulo}</p>
                        <p className="janela-valor">{janela.valor}</p>
                      </div>
                      <div className="janela-trilho" aria-hidden="true">
                        <Medidor className="janela-medidor">
                          <span
                            className="janela-barra"
                            style={{ width: periodo === "mensal" ? "86.6667%" : "100%" }}
                          />
                        </Medidor>
                        {periodo === "alerta" && (
                          <span className="janela-orcamento" style={{ left: "87.5%" }} />
                        )}
                      </div>
                      <p className="janela-estado">
                        <span aria-hidden="true">{periodo === "alerta" ? "△" : "—"}</span>
                        {janela.estado}
                      </p>
                    </div>
                  );
                })}
              </div>
              <p className="janela-legenda" id="janela-legenda">
                {t.janela.legenda}
              </p>
            </figure>
          </Detalhes>
        </Revelar>

        <Revelar className="contexto-ressalva">
          <p>{t.dependencia}</p>
          <LinkDestino className="link-seta" to={t.fontes.href}>
            <span>{t.fontes.rotulo}</span>
            <span aria-hidden="true">↗</span>
          </LinkDestino>
        </Revelar>
      </Container>
    </Secao>
  );
}
