import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { textos as pt } from "@/textos/landing.pt-BR";
import { textos as en } from "@/textos/landing.en";
import { preparacao as preparacaoPt } from "@/textos/preparacao.pt-BR";
import { preparacao as preparacaoEn } from "@/textos/preparacao.en";
import type { ConteudoLanding, ConteudoPreparacao } from "@/textos/tipos";

export type Idioma = "en" | "pt-BR";
type ContextoIdioma = {
  idioma: Idioma;
  alterarIdioma: (idioma: Idioma) => void;
  textos: ConteudoLanding;
  preparacao: ConteudoPreparacao;
};
const Contexto = createContext<ContextoIdioma | null>(null);

export function IdiomaProvider({ children }: { children: ReactNode }) {
  // A entrega sempre abre em inglês; trocar idioma não reinicia a navegação.
  const [idioma, alterarIdioma] = useState<Idioma>("en");
  useEffect(() => {
    document.documentElement.lang = idioma;
  }, [idioma]);
  return (
    <Contexto.Provider
      value={{
        idioma,
        alterarIdioma,
        textos: idioma === "en" ? en : pt,
        preparacao: idioma === "en" ? preparacaoEn : preparacaoPt,
      }}
    >
      {children}
    </Contexto.Provider>
  );
}

export function useIdioma() {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error("Language components must be inside IdiomaProvider.");
  return contexto;
}
export function useTextos() {
  return useIdioma().textos;
}
export function usePreparacao() {
  return useIdioma().preparacao;
}
