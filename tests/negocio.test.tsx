import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { negocio as en } from "@/textos/negocio.en";
import { negocio as pt } from "@/textos/negocio.pt-BR";
import { fontesNegocio } from "@/textos/fontes-negocio";
import { modeloNegocio as m } from "@/negocio/modelo";
import { dividirAnalise } from "@/negocio/TextoAnalise";

const urls = (texto: string) =>
  [...texto.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map((m) => m[1]).sort();

describe("integridade do estudo de negócio", () => {
  it("preserva todos os links e tabelas do anexo nos dois idiomas", () => {
    const fonte = readFileSync("public/estudo/pactum-modelo-de-negocio-v1.md", "utf8");
    const links = urls(fonte);
    expect(links).toHaveLength(125);
    expect(en.capitulos.map((c) => c.id)).toEqual(pt.capitulos.map((c) => c.id));
    expect(pt.capitulos).toHaveLength(13);
    for (const catalogo of [pt, en]) {
      expect(urls(catalogo.capitulos.map((c) => c.conteudo).join("\n"))).toEqual(links);
      expect(
        catalogo.capitulos
          .flatMap((c) => dividirAnalise(c.conteudo))
          .filter((b) => b.tipo === "tabela"),
      ).toHaveLength(17);
      expect(catalogo.capitulos.map((c) => c.conteudo).join(" ")).not.toContain("embedded content");
    }
    expect(fontesNegocio.en.map((f) => f.id)).toEqual(fontesNegocio["pt-BR"].map((f) => f.id));
  });

  it("separa ARR, receitas não recorrentes, SOM e trajetória comercial", () => {
    expect(m.mercado.tam.receitaTotal).toBeCloseTo(
      m.mercado.tam.arr + m.mercado.tam.implantacaoAnual + m.mercado.tam.eventosAnuais,
      5,
    );
    expect(m.mercado.sam.base.receitaTotal).toBeCloseTo(
      m.mercado.sam.base.arr +
        m.mercado.sam.base.implantacaoAnual +
        m.mercado.sam.base.eventosAnuais,
      5,
    );
    expect(m.mercado.som.arr).toBeCloseTo(
      m.mercado.sam.base.acordos * 0.4 * m.mercado.acvPactum,
      5,
    );
    const final = m.trajetoria.at(-1)!;
    expect(final.arr).toBeCloseTo(final.ativos * final.acv, 5);
    expect(final.arr).not.toBe(m.mercado.som.arr);
    expect(final.receita).toBeCloseTo(
      final.arr + final.receitaImplantacao + final.receitaEventos,
      5,
    );
    expect(m.financiamento.folgaVsQueima).toBeCloseTo(
      m.financiamento.captacaoTotal / m.financiamento.queimaMaxima - 1,
      10,
    );
  });
});
