type FonteVideo = { src: string; type: string };
type LegendaVideo = { src: string; idioma: "en" | "pt-BR" };

// Filme de marca fornecido por Lucas. Original preservado em design/filme/original/.
export const filmePactum: {
  fontes: readonly FonteVideo[];
  poster: string | undefined;
  legendas: readonly LegendaVideo[];
} = {
  fontes: [{ src: "/landing/filme-pactum/pactum-43s.mp4", type: "video/mp4" }],
  poster: "/landing/filme-pactum/pactum-poster.webp",
  legendas: [
    { src: "/landing/filme-pactum/pactum.en.vtt", idioma: "en" },
    { src: "/landing/filme-pactum/pactum.pt-BR.vtt", idioma: "pt-BR" },
  ],
};
