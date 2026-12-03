import { useIdioma } from "@/idioma/Idioma";
import { reportagem as pt } from "@/textos/reportagem.pt-BR";
import { reportagem as en } from "@/textos/reportagem.en";
import { reportagemUI as uiPt } from "@/textos/reportagem-ui.pt-BR";
import { reportagemUI as uiEn } from "@/textos/reportagem-ui.en";

export function useReportagem() {
  const { idioma } = useIdioma();
  return { t: idioma === "en" ? en : pt, ui: idioma === "en" ? uiEn : uiPt };
}
