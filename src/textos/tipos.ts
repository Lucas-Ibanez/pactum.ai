import type { textos } from "./landing.pt-BR";
import type { preparacao } from "./preparacao.pt-BR";

// Tradução deve cobrir todas as chaves, sem alterar arquivos, rotas ou IDs.
type Traduzido<T> = T extends string
  ? string
  : T extends readonly unknown[]
    ? { readonly [K in keyof T]: Traduzido<T[K]> }
    : T extends object
      ? {
          readonly [K in keyof T]: K extends "href" | "arquivo" | "id" | "n" | "nome"
            ? T[K]
            : Traduzido<T[K]>;
        }
      : T;

export type ConteudoLanding = Traduzido<typeof textos>;
export type ConteudoPreparacao = Traduzido<typeof preparacao>;
