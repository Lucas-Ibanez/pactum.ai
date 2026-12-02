import { useIdioma } from "@/idioma/Idioma";
import { negocio as pt } from "@/textos/negocio.pt-BR";
import { negocio as en } from "@/textos/negocio.en";
import { negocioUI as uiPt } from "@/textos/negocio-ui.pt-BR";
import { negocioUI as uiEn } from "@/textos/negocio-ui.en";
import { fontesNegocio } from "@/textos/fontes-negocio";

export function useNegocio() {
  const { idioma } = useIdioma();
  const ui = idioma === "en" ? uiEn : uiPt;
  const numero = (valor: number, casas = 0) =>
    new Intl.NumberFormat(idioma === "en" ? "en-US" : "pt-BR", {
      maximumFractionDigits: casas,
      minimumFractionDigits: casas,
    }).format(valor);
  const percentual = (valor: number, casas = 0) =>
    new Intl.NumberFormat(idioma === "en" ? "en-US" : "pt-BR", {
      style: "percent",
      maximumFractionDigits: casas,
    }).format(valor);
  const milhoes = (valor: number, casas = 2) =>
    `${ui.moeda} ${numero(valor / 1e6, casas)} ${ui.milhao}`;
  return {
    conteudo: idioma === "en" ? en : pt,
    fontes: fontesNegocio[idioma],
    ui,
    numero,
    percentual,
    milhoes,
  };
}
