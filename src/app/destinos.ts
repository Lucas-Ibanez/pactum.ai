// Contrato verificado no MVP publicado: versão obrigatória para links de etapas.
export const casoHorizonte = {
  inicio: "https://pactum-three.vercel.app/",
  custos: "https://pactum-three.vercel.app/?v=2.0&tela=conta",
} as const;

export function eventoCasoHorizonte(evento: string) {
  const destino = new URL(casoHorizonte.inicio);
  destino.searchParams.set("v", "2.0");
  destino.searchParams.set("evento", evento);
  return destino.href;
}
