# Trailer do caso Horizonte

A seção 04 substitui “Para quem”. A âncora `#para-quem` foi mantida para preservar
os links existentes; o menu passa a exibir “Trailer” em ambos os idiomas.

O vídeo final ainda não foi fornecido. A reserva é explícita, sem reprodução
simulada, duração inventada ou requisição de arquivos inexistentes.

O layout dá prioridade à mídia: título curto, vídeo na largura do container e
legenda discreta com link secundário. Não há coluna de apoio, descrição sobre
a capa, marca repetida ou tarja de CTA. A reserva mostra apenas ícone e status.

Em telas a partir de 768 px, o container conserva o teto de 1200 px e reduz
apenas quando necessário para a altura disponível (`100svh - 260px`, em 16:9).
A folga acomoda cabeçalho fixo, título e legenda. No celular em retrato, a
largura continua acompanhando as margens existentes.

Para integrar o material, coloque os arquivos em `public/landing/trailer/` e
preencha `src/landing/midia.ts`:

```ts
fontes: [
  { src: "/landing/trailer/horizonte.webm", type: "video/webm" },
  { src: "/landing/trailer/horizonte.mp4", type: "video/mp4" },
],
poster: "/landing/trailer/horizonte.webp",
legendas: [
  { src: "/landing/trailer/horizonte.en.vtt", idioma: "en" },
  { src: "/landing/trailer/horizonte.pt-BR.vtt", idioma: "pt-BR" },
],
```

O player nativo usa controles, reprodução inline e `preload="none"`, sem
autoplay. A moldura reserva a proporção 16:9 antes do carregamento. Forneça
legendas que incluam falas e sons relevantes. Um erro de carregamento apresenta
um aviso e mantém o acesso ao caso. As mensagens e rótulos são localizados pelos
catálogos EN/PT; não há provedor de vídeo externo obrigatório.
