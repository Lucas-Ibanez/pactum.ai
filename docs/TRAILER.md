# Filme de marca da Pactum — seção 04

**Nota de release:** o master original foi arquivado fora do repositório. Os
caminhos de origem e hashes abaixo documentam a integração anterior. O filme
publicado, os créditos e as legendas permanecem intactos. Para preparar outro
derivado: `node scripts/preparar-filme.mjs <master-externo.mp4>` (requer FFmpeg).

O filme fornecido por Lucas em 05/12/2026 substitui a antiga reserva do trailer da demo. Título: The future needs a pact. / O futuro precisa de um pacto. Menu: Our vision / Nossa visão. A âncora #para-quem e o componente Trailer.tsx foram mantidos para preservar links existentes.

## Mídias

- Master arquivado fora do repositório (59,34 MB); caminho histórico: `design/filme/original/Pactum-43s-FullHD-VOZ-GUIA.mp4`.
- Web: public/landing/filme-pactum/pactum-43s.mp4 (33,75 MB), H.264/AAC, 1920×1080, 30 fps, ~43 s, BT.709 e faststart.
- Pôster: pactum-poster.webp, quadro real do segundo 1 em 1920×1080 (~50 KB).
- Legendas: pactum.en.vtt e pactum.pt-BR.vtt, 12 cues cada, copiadas da exportação correspondente. O SHA-256 do original recebido é idêntico ao master do kit novo; não são legendas de outro corte.
- Créditos públicos: creditos.txt. Registro de origem preservado em docs/filme/CREDITOS-ORIGINAIS.txt. Hashes e metadados em docs/filme/midia.json.

A versão mantém a voz-guia sintética inglesa Microsoft Zira Desktop; não é uma locução humana contratada. Música Valley Sunset de Alejandro Magaña (A. M.), via Mixkit; imagens Mixkit e equipamentos NASA Ames, sem endosso. Fontes/licenças estão nos créditos; a publicação é do filme composto, não dos brutos de stock.

## Player e leitura

Configuração filmePactum em src/landing/midia.ts. Controles nativos, playsInline, preload=none e sem autoplay. Legendas EN/PT opcionais, sem texto queimado adicional. O pôster é carregado para apresentar a seção sem buscar o MP4 antecipadamente. A troca de idioma não remonta nem reinicia o player.

A largura permanece limitada à altura útil da janela em desktop, preservando o ajuste solicitado por Lucas. CTA Conheça nossa proposta / Discover our approach leva à âncora #como-funciona na mesma guia. Créditos abrem em nova guia. Se a mídia falhar, um aviso acessível substitui o player e mantém esse CTA.

## Reproduzir os derivados

O script scripts/preparar-filme.mjs usa FFmpeg/FFprobe já disponíveis no PATH, ou definidos por FFMPEG_BIN e FFPROBE_BIN, e o Playwright do projeto para exportar o pôster WebP. Nenhuma API ou serviço de vídeo externo é necessário para servir o site.

Execute `node scripts/preparar-filme.mjs <master-externo.mp4>`. A opção `--sem-transcodificar` reutiliza o MP4 web existente e regenera apenas pôster e metadados. Não sobrescrever o original para otimizar o arquivo servido. Masters e kit foram arquivados fora do repositório.

Para atualizar a voz ou montagem no futuro, substituir o master por tarefa própria e regenerar vídeo web/pôster, verificando também o alinhamento dos VTT.
