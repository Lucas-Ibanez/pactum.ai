/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- A região rotulada precisa receber foco para rolar tabelas largas por teclado. */
import type { ReactNode } from "react";
import { LinkDestino } from "./navegacao";

const limpar = (texto: string) =>
  texto
    .replace(/\\([[\]~_*`])/g, "$1")
    .replace(/&#91;/g, "[")
    .replace(/&#93;/g, "]");

// Apenas Markdown editorial conhecido. HTML do documento nunca é executado.
export function Trecho({ texto }: { texto: string }): ReactNode {
  const partes = texto.split(/(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g);
  return partes.map((parte, indice) => {
    const link = parte.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (link)
      return (
        <LinkDestino to={link[2]} key={indice}>
          {limpar(link[1])}
        </LinkDestino>
      );
    if (parte.startsWith("**") && parte.endsWith("**"))
      return <strong key={indice}>{limpar(parte.slice(2, -2))}</strong>;
    if (parte.startsWith("`") && parte.endsWith("`"))
      return <code key={indice}>{parte.slice(1, -1)}</code>;
    return limpar(parte);
  });
}

type Bloco =
  | { tipo: "p" | "titulo"; texto: string }
  | { tipo: "lista"; ordenada: boolean; itens: string[] }
  | { tipo: "tabela"; colunas: string[]; linhas: string[][] };
const celulas = (linha: string) =>
  linha
    .trim()
    .replace(/^\||\|$/g, "")
    .split(/(?<!\\)\|/)
    .map((c) => c.trim());

export function dividirAnalise(markdown: string): Bloco[] {
  const linhas = markdown.split(/\r?\n/);
  const blocos: Bloco[] = [];
  for (let i = 0; i < linhas.length;) {
    const atual = linhas[i].trim();
    if (!atual) {
      i++;
      continue;
    }
    if (atual.startsWith("|")) {
      const tabela: string[][] = [];
      while (i < linhas.length && linhas[i].trim().startsWith("|")) {
        const linha = celulas(linhas[i++]);
        if (!linha.every((c) => /^:?-{2,}:?$/.test(c))) tabela.push(linha);
      }
      blocos.push({ tipo: "tabela", colunas: tabela[0], linhas: tabela.slice(1) });
    } else if (/^#{1,6}\s/.test(atual)) {
      blocos.push({ tipo: "titulo", texto: atual.replace(/^#{1,6}\s+/, "") });
      i++;
    } else if (/^(?:[-*]|\d+\.)\s/.test(atual)) {
      const ordenada = /^\d+\./.test(atual);
      const itens: string[] = [];
      while (i < linhas.length && (ordenada ? /^\d+\.\s/ : /^[-*]\s/).test(linhas[i].trim()))
        itens.push(linhas[i++].trim().replace(/^(?:[-*]|\d+\.)\s+/, ""));
      blocos.push({ tipo: "lista", ordenada, itens });
    } else {
      const paragrafo = [atual];
      i++;
      while (
        i < linhas.length &&
        linhas[i].trim() &&
        !/^(?:\||#{1,6}\s|[-*]\s|\d+\.\s)/.test(linhas[i].trim())
      )
        paragrafo.push(linhas[i++].trim());
      blocos.push({ tipo: "p", texto: paragrafo.join(" ") });
    }
  }
  return blocos;
}

export function TextoEditorial({
  texto,
  legenda,
  rolar,
  className = "negocio-texto",
  classNameTabela = "negocio-tabela-scroll",
}: {
  texto: string;
  legenda: string;
  rolar: string;
  className?: string;
  classNameTabela?: string;
}) {
  return (
    <div className={className}>
      {dividirAnalise(texto).map((bloco, indice) => {
        if (bloco.tipo === "tabela")
          return (
            <section
              className={classNameTabela}
              key={indice}
              aria-label={`${rolar}: ${legenda} ${indice + 1}`}
              tabIndex={0}
            >
              <table>
                <caption className="somente-leitor">{legenda}</caption>
                <thead>
                  <tr>
                    {bloco.colunas.map((c, j) => (
                      <th key={j} scope="col">
                        <Trecho texto={c} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bloco.linhas.map((linha, j) => (
                    <tr key={j}>
                      {linha.map((c, k) =>
                        k === 0 ? (
                          <th key={k} scope="row">
                            <Trecho texto={c} />
                          </th>
                        ) : (
                          <td key={k}>
                            <Trecho texto={c} />
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          );
        if (bloco.tipo === "lista") {
          const Lista = bloco.ordenada ? "ol" : "ul";
          return (
            <Lista key={indice}>
              {bloco.itens.map((item, j) => (
                <li key={j}>
                  <Trecho texto={item} />
                </li>
              ))}
            </Lista>
          );
        }
        if (bloco.tipo === "titulo")
          return (
            <h4 key={indice}>
              <Trecho texto={bloco.texto} />
            </h4>
          );
        return (
          <p key={indice}>
            <Trecho texto={bloco.texto} />
          </p>
        );
      })}
    </div>
  );
}
