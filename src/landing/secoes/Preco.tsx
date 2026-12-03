import {
  Botao,
  Container,
  Detalhes,
  LinkDestino,
  Medidor,
  Revelar,
  Secao,
  Selo,
} from "@/landing/ui";
import { useTextos } from "@/idioma/Idioma";

export default function Preco() {
  const textos = useTextos();
  const t = textos.preco;
  return (
    <Secao
      id="preco"
      data-secao="preco"
      aria-labelledby="preco-titulo"
      tom="claro"
      className="preco-argumentado preco-compacto"
    >
      <Container>
        <Revelar className="secao-cabecalho">
          <span className="secao-indice" aria-hidden="true">
            05
          </span>
          <h2 id="preco-titulo">{t.titulo}</h2>
          <p className="lead preco-lead">{t.lead}</p>
        </Revelar>

        <div className="preco-layout">
          <Revelar className="plano-cartao">
            <Selo className="plano-natureza">{t.natureza}</Selo>
            <p className="plano-valor">{t.plano.valor}</p>
            <p className="plano-unidade">{t.plano.unidade}</p>
            <p className="plano-implantacao">{t.plano.implantacao}</p>
            <p className="plano-incentivo">{t.plano.incentivo}</p>
            <Botao href={t.link.href}>
              {t.link.rotulo}
              <span aria-hidden="true">↗</span>
            </Botao>
            <p className="mercado-nota">{t.nota}</p>
          </Revelar>

          <Revelar className="comparacao-cartao" delay={0.07}>
            <h3>{t.comparacao.titulo}</h3>
            <div className="comparacao-linhas">
              {(["sem", "com"] as const).map((tipo) => {
                const custo = t.comparacao[tipo];
                return (
                  <div className="custo-linha" data-destaque={tipo === "com"} key={tipo}>
                    <div className="custo-cabecalho">
                      <p>{custo.rotulo}</p>
                      <p className="custo-valor">{custo.valor}</p>
                    </div>
                    <Medidor className="custo-trilho">
                      <div
                        className="custo-barra"
                        style={{ width: tipo === "sem" ? "100%" : "76%" }}
                      />
                    </Medidor>
                  </div>
                );
              })}
            </div>
            <div className="economia-destaque">
              <div className="economia-valor">
                <p>{t.economia.valor}</p>
                <p>{t.economia.rotulo}</p>
              </div>
              <p className="economia-percentual">
                <strong>{t.economia.percentual}</strong> {t.economia.detalhe}
              </p>
            </div>
          </Revelar>
        </div>

        <Revelar className="preco-ressalva-visivel">
          <p className="preco-ressalva">{t.quandoNaoVale}</p>
        </Revelar>
        <Revelar className="preco-aprofundamento">
          <Detalhes className="memoria-custos" resumo={<h3>{t.memoria.titulo}</h3>}>
            <div className="comparacao-premissas">
              {(["sem", "com"] as const).map((tipo) => (
                <div key={tipo}>
                  <h4>{t.comparacao[tipo].rotulo}</h4>
                  <p>{t.comparacao[tipo].detalhe}</p>
                </div>
              ))}
            </div>
            <div className="memoria-conteudo">
              <div className="memoria-tabela-envoltoria">
                <table className="memoria-tabela">
                  <caption>{t.memoria.legenda}</caption>
                  <thead>
                    <tr>
                      {t.memoria.colunas.map((coluna) => (
                        <th key={coluna} scope="col">
                          {coluna}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.memoria.linhas.map((linha) => (
                      <tr key={linha.periodo}>
                        <th scope="row">{linha.periodo}</th>
                        <td>{linha.sem}</td>
                        <td>{linha.com}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="memoria-formula">{t.memoria.formula}</p>
                <p className="memoria-nota">{t.memoria.nota}</p>
              </div>
              <div className="memoria-base">
                <h3>{t.memoria.baseTitulo}</h3>
                <dl>
                  {t.memoria.base.map((item) => (
                    <div key={item.rotulo}>
                      <dt>{item.rotulo}</dt>
                      <dd>{item.valor}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Detalhes>
          <Detalhes
            className="razoes-detalhes"
            resumo={<h3 id="razoes-preco-titulo">{t.razoesTitulo}</h3>}
          >
            <div className="razoes-preco-grade">
              {t.razoes.map((razao, index) => (
                <article className="razao-preco" key={razao.titulo}>
                  <span className="razao-preco-indice" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4>{razao.titulo}</h4>
                  <p>{razao.texto}</p>
                  <p className="razao-preco-base">{razao.base}</p>
                  {"fonte" in razao && (
                    <LinkDestino className="fonte-evidencia" to={razao.fonte.href}>
                      {razao.fonte.rotulo}
                      <span aria-hidden="true">↗</span>
                    </LinkDestino>
                  )}
                </article>
              ))}
            </div>
          </Detalhes>
          <Detalhes className="escala-detalhes" resumo={<h3>{t.leitura.escala}</h3>}>
            <div className="proporcao-preco">
              <div className="proporcao-indicador">
                <p className="proporcao-rotulo">{t.proporcao.rotulo}</p>
                <p className="proporcao-valor">{t.proporcao.valor}</p>
                <h3>{t.proporcao.titulo}</h3>
                <Medidor className="proporcao-trilho">
                  <span className="proporcao-fracao" style={{ width: "1.86%" }} />
                </Medidor>
              </div>
              <div className="proporcao-contexto">
                <p>{t.proporcao.texto}</p>
                <p className="proporcao-limite">{t.proporcao.limite}</p>
                <p className="proporcao-governanca">{t.proporcao.governanca}</p>
                <LinkDestino className="fonte-evidencia" to={t.proporcao.fonte.href}>
                  {t.proporcao.fonte.rotulo}
                  <span aria-hidden="true">↗</span>
                </LinkDestino>
              </div>
            </div>
            <div className="mercado-completo">
              <h3>{t.mercado.titulo}</h3>
              <div className="mercado-bloco">
                <div className="mercado-intro">
                  <p className="mercado-nota">{t.mercado.ressalva}</p>
                </div>
                <div className="mercado-linhas">
                  {t.mercado.linhas.map((linha) => (
                    <dl className="mercado-linha" key={linha.contratos}>
                      <dt>{linha.contratos}</dt>
                      <dd>{linha.receita}</dd>
                    </dl>
                  ))}
                </div>
              </div>
            </div>
          </Detalhes>
        </Revelar>
        <Revelar className="preco-estudo">
          <div className="preco-estudo-texto">
            <Selo>{t.estudo.rotulo}</Selo>
            <h3>{t.estudo.titulo}</h3>
            <p>{t.estudo.texto}</p>
          </div>
          <Botao href={t.estudo.href} variante="secundario" target="_self">
            {t.estudo.cta}
            <span aria-hidden="true">↗</span>
          </Botao>
        </Revelar>
      </Container>
    </Secao>
  );
}
