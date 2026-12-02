type FonteVideo = { src: string; type: string };
type LegendaVideo = { src: string; idioma: "en" | "pt-BR" };

// Preencher após receber o trailer final. Nenhum arquivo fictício é requisitado.
// Ex.: fontes: [{ src: "/landing/trailer/horizonte.mp4", type: "video/mp4" }]
export const trailerHorizonte: {
  fontes: readonly FonteVideo[];
  poster: string | undefined;
  legendas: readonly LegendaVideo[];
} = {
  fontes: [],
  poster: undefined,
  legendas: [],
};
