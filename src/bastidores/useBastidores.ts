import { useIdioma } from "@/idioma/Idioma";
import { bastidores as en } from "@/textos/bastidores.en";
import { bastidores as pt } from "@/textos/bastidores.pt-BR";

export function useBastidores() {
  const { idioma } = useIdioma();
  return { t: idioma === "en" ? en : pt, idioma };
}
