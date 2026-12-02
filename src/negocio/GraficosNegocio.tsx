import { useState, type CSSProperties } from "react";
import { Medidor, LinkDestino } from "@/landing/ui";
import { modeloNegocio as m } from "./modelo";
import { useNegocio } from "./useNegocio";

export function PrecosNegocio() {
  const { ui: t, numero } = useNegocio();
  return (
    <div className="negocio-visual">
      <h3>{t.receita.titulo}</h3>
      <div className="negocio-pacotes">
        {m.pacotes.map((p, i) => (
          <div key={p.id}>
            <h4>{t.receita.pacotes[i]}</h4>
            <p className="negocio-numero">
              {t.moeda} {numero(p.anual / 1000)} {t.mil}
            </p>
            <p>{t.receita.anual}</p>
            <p className="negocio-pacote-setup">
              {t.moeda} {numero(p.implantacao / 1000)} {t.mil} · {t.receita.implantacao}
            </p>
          </div>
        ))}
      </div>
      <p className="negocio-nota">{t.receita.nota}</p>
    </div>
  );
}

export function MercadoNegocio() {
  const { ui: t, milhoes, numero, percentual } = useNegocio();
  const [cenario, setCenario] = useState<"baixo" | "base" | "alto">("base");
  const chaves = ["baixo", "base", "alto"] as const;
  const sam = m.mercado.sam[cenario];
  const p = m.premissas.parametrosCenarios;
  const camadas = [
    { valor: m.mercado.tam.receitaTotal, acordos: m.mercado.tam.acordos },
    { valor: m.mercado.sam.base.arr, acordos: m.mercado.sam.base.acordos },
    { valor: m.mercado.som.arr, acordos: m.mercado.som.acordos },
  ];
  const maximo =
    Math.ceil(Math.max(...m.sensibilidade.map((s) => Math.max(s.baixo, s.alto))) / 1e7) * 1e7;
  return (
    <div className="negocio-visual">
      <h3>{t.mercado.titulo}</h3>
      <div className="negocio-camadas">
        {camadas.map((c, i) => (
          <div key={i}>
            <span>{t.mercado.rotulos[i]}</span>
            <strong>{milhoes(c.valor, i === 0 ? 0 : 2)}</strong>
            <p>{t.mercado.tipos[i]}</p>
            <small>
              {numero(c.acordos, 1)} {t.acordos}
            </small>
          </div>
        ))}
      </div>
      <p className="negocio-nota">{t.mercado.nota}</p>
      <div className="negocio-cenario">
        <div className="negocio-cenario-topo">
          <h4>{t.mercado.seletor}</h4>
          <fieldset className="negocio-segmentos">
            <legend className="somente-leitor">{t.mercado.seletor}</legend>
            {chaves.map((c, i) => (
              <button
                type="button"
                key={c}
                aria-pressed={cenario === c}
                onClick={() => setCenario(c)}
              >
                {t.mercado.cenarios[i]}
              </button>
            ))}
          </fieldset>
        </div>
        <output className="negocio-cenario-resultado" aria-live="polite">
          <strong>{milhoes(sam.arr)}</strong>
          <span>
            {t.mercado.tipos[1]} · {numero(sam.acordos, 1)} {t.acordos}
          </span>
        </output>
        <dl className="negocio-premissas">
          {[
            [t.mercado.capacidade, `${numero(m.premissas.capacidadeEuaGw[cenario])} GW`],
            [t.mercado.porte, `${numero(p.avg_mw[cenario])} MW`],
            [t.mercado.material, percentual(p.material[cenario])],
            [t.mercado.monitor, percentual(p.monitor[cenario])],
            [t.mercado.fatores.share_large, percentual(p.share_large[cenario])],
            [t.mercado.fatores.agr_per_campus, numero(p.agr_per_campus[cenario], 2)],
            [t.mercado.fatores.acv, `${t.moeda} ${numero(p.acv[cenario] / 1000, 1)} ${t.mil}`],
          ].map(([rotulo, valor]) => (
            <div key={rotulo}>
              <dt>{rotulo}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>
        <p className="negocio-nota">{t.mercado.hipotese}</p>
        <LinkDestino to={t.mercado.fonteHref} className="negocio-fonte">
          {t.mercado.fonte}
          <span aria-hidden="true">↗</span>
        </LinkDestino>
      </div>
      <div className="negocio-tornado">
        <h4>{t.mercado.sensibilidade}</h4>
        <p className="negocio-nota">{t.mercado.sensibilidadeNota}</p>
        <div className="negocio-tornado-escala" aria-hidden="true">
          <span>{numero(0)}</span>
          <span>{numero(maximo / 1e6)}</span>
        </div>
        {m.sensibilidade.map((s) => (
          <div
            className="negocio-tornado-linha"
            key={s.id}
            data-institucional={s.id === "material" || s.id === "monitor"}
          >
            <div>
              <p>{t.mercado.fatores[s.id]}</p>
              {(s.id === "material" || s.id === "monitor") && (
                <small>{t.mercado.institucional}</small>
              )}
            </div>
            <Medidor className="negocio-faixa">
              <span
                style={{
                  left: `${(Math.min(s.baixo, s.alto) / maximo) * 100}%`,
                  width: `${(Math.abs(s.alto - s.baixo) / maximo) * 100}%`,
                }}
              />
            </Medidor>
            <p className="negocio-tornado-valores">
              {numero(s.baixo / 1e6, 1)}–{numero(s.alto / 1e6, 1)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CoortesNegocio() {
  const { ui: t, percentual, numero } = useNegocio();
  return (
    <div className="negocio-visual">
      <h3>{t.coortes.titulo}</h3>
      <div className="negocio-coortes">
        {m.coortes.map((c) => (
          <div key={c.ano}>
            <h4>{c.ano}</h4>
            <Medidor className="negocio-margem">
              <span style={{ width: `${c.margemBruta * 100}%` }} />
            </Medidor>
            <dl>
              {[
                percentual(c.margemBruta),
                `${numero(c.paybackMeses)} ${t.meses}`,
                `${numero(c.ltvCac, 1)}×`,
              ].map((valor, i) => (
                <div key={i}>
                  <dt>{t.coortes.metricas[i]}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <p className="negocio-nota">{t.coortes.nota}</p>
      <p className="negocio-alerta">{t.coortes.alerta}</p>
    </div>
  );
}

export function DistribuicaoNegocio() {
  const { ui: t, percentual, numero } = useNegocio();
  const funil = [m.funil.gatilhos, m.funil.qualificados, m.funil.propostas, m.funil.ganhos];
  return (
    <div className="negocio-visual">
      <h3>{t.distribuicao.titulo}</h3>
      <div className="negocio-canais">
        {m.funil.pesosCanais.map((p, i) => (
          <div key={i}>
            <div>
              <span>{t.distribuicao.canais[i]}</span>
              <strong>{percentual(p)}</strong>
            </div>
            <Medidor className="negocio-canal-barra">
              <span style={{ width: `${p * 100}%` }} />
            </Medidor>
          </div>
        ))}
      </div>
      <ol className="negocio-funil">
        {funil.map((n, i) => (
          <li key={i}>
            <strong>{numero(n)}</strong>
            <span>{t.distribuicao.funil[i]}</span>
          </li>
        ))}
      </ol>
      <p className="negocio-nota">{t.distribuicao.nota}</p>
    </div>
  );
}

export function TrajetoriaNegocio() {
  const { ui: t, milhoes, numero } = useNegocio();
  const final = m.trajetoria.at(-1)!;
  return (
    <div className="negocio-visual">
      <h3>{t.trajetoria.titulo}</h3>
      <figure className="negocio-arr" aria-label={`${t.trajetoria.arr}: ${milhoes(final.arr)}`}>
        {m.trajetoria.map((a) => (
          <div key={a.ano}>
            <span className="negocio-arr-valor">{numero(a.arr / 1e6, 1)}</span>
            <div className="negocio-arr-trilho">
              <Medidor
                className="negocio-arr-coluna"
                style={
                  {
                    "--proporcao-arr": `${Math.max(0, (a.arr / final.arr) * 100)}%`,
                  } as CSSProperties
                }
              >
                <span />
              </Medidor>
            </div>
            <span className="negocio-arr-ano">{a.ano}</span>
          </div>
        ))}
      </figure>
      <p className="negocio-nota">
        {t.trajetoria.arr} · {t.moeda} {t.milhao}
      </p>
      <dl className="negocio-capital">
        {[
          [t.trajetoria.ebitda, String(m.financiamento.primeiroAnoEbitdaPositivo)],
          [t.trajetoria.queima, milhoes(m.financiamento.queimaMaxima)],
          [t.trajetoria.capital, milhoes(m.financiamento.captacaoTotal, 0)],
        ].map(([rotulo, valor]) => (
          <div key={rotulo}>
            <dt>{rotulo}</dt>
            <dd>{valor}</dd>
          </div>
        ))}
      </dl>
      <p className="negocio-nota">{t.trajetoria.nota}</p>
    </div>
  );
}

export function FasesNegocio() {
  const { ui: t } = useNegocio();
  return (
    <div className="negocio-visual">
      <h3>{t.trajetoria.faseTitulo}</h3>
      <ol className="negocio-fases">
        {t.trajetoria.fases.map((f) => (
          <li key={f.periodo}>
            <span>{f.periodo}</span>
            <h4>{f.titulo}</h4>
            <p>{f.texto}</p>
          </li>
        ))}
      </ol>
      <p className="negocio-nota">{t.trajetoria.fasesNota}</p>
    </div>
  );
}
