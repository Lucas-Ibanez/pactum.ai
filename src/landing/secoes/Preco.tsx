import { Botao, Container, Escalonar, Medidor, Revelar, Secao, TracoRolagem } from "@/landing/ui";
import { useTextos } from "@/idioma/Idioma";

export default function Preco() {
  const textos = useTextos();
  const t = textos.preco;

  return (
    <Secao id="preco" data-secao="preco" aria-labelledby="preco-titulo" tom="claro">
      <Container>
        <Revelar className="secao-cabecalho">
          <span className="secao-indice" aria-hidden="true">
            05
          </span>
          <h2 id="preco-titulo">{t.titulo}</h2>
        </Revelar>

        <div className="preco-layout">
          <Revelar className="plano-cartao">
            <p className="plano-valor">{t.plano.valor}</p>
            <p className="plano-unidade">{t.plano.unidade}</p>
            <p className="plano-implantacao">{t.plano.implantacao}</p>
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
                    <p className="custo-detalhe">{custo.detalhe}</p>
                  </div>
                );
              })}
            </div>
            <p className="preco-ressalva">{t.quandoNaoVale}</p>
          </Revelar>
        </div>

        <Revelar className="mercado-bloco">
          <TracoRolagem className="mercado-traco" />
          <div className="mercado-intro">
            <h3>{t.mercado.titulo}</h3>
            <p className="mercado-nota">{t.mercado.ressalva}</p>
          </div>
          <Escalonar className="mercado-linhas">
            {t.mercado.linhas.map((linha) => (
              <dl className="mercado-linha" key={linha.contratos}>
                <dt>{linha.contratos}</dt>
                <dd>{linha.receita}</dd>
              </dl>
            ))}
          </Escalonar>
        </Revelar>
      </Container>
    </Secao>
  );
}
