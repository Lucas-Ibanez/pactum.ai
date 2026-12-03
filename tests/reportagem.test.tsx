import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { reportagem as pt } from "@/textos/reportagem.pt-BR";
import { reportagem as en } from "@/textos/reportagem.en";
import { dividirAnalise } from "@/negocio/TextoAnalise";

it("preserva o corpo da reportagem recebida, com paridade editorial e ficção explícita", () => {
  const fonte = readFileSync("docs/reportagem/FONTE.md", "utf8").replace(/\r\n/g, "\n");
  const inicio = fonte.indexOf("A Pactum, startup criada");
  const fim = fonte.indexOf("\n---\n\n### Raio-X");
  const corpus = fonte.slice(inicio, fim).trim();
  const secoes = corpus.split(/^## .+$/m).map((s) => s.trim());
  expect(pt.abertura).toBe(secoes[0]);
  expect(pt.capitulos.map((c) => c.conteudo)).toEqual(secoes.slice(1));
  expect(pt.capitulos.map((c) => c.id)).toEqual(en.capitulos.map((c) => c.id));
  for (const t of [pt, en]) {
    expect(
      [t.abertura, ...t.capitulos.map((c) => c.conteudo)].flatMap((s) => s.split(/\n\s*\n/)),
    ).toHaveLength(32);
    expect(t.pactum.itens).toHaveLength(8);
    expect(t.fundador.itens).toHaveLength(5);
    expect(
      [t.investimento, t.parcerias]
        .flatMap((b) => dividirAnalise(b.conteudo))
        .filter((b) => b.tipo === "tabela"),
    ).toHaveLength(2);
    expect(t.relacionadas.itens.filter((i) => "href" in i)).toHaveLength(1);
    expect(t.contexto.texto).toMatch(/não foi publicada|not published/i);
    expect(t.nota.texto).toMatch(/2027/);
  }
});
