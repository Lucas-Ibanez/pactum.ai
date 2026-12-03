import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

// Exporta o SVG oficial sem redesenhar, recolorir ou modificar a marca.
const original = await readFile(
  new URL("../public/marca/pactum-symbol-color.svg", import.meta.url),
  "utf8",
);
const navegador = await chromium.launch();
const imagens = [];
try {
  const pagina = await navegador.newPage({ deviceScaleFactor: 1 });
  for (const tamanho of [16, 32, 48]) {
    await pagina.setViewportSize({ width: tamanho, height: tamanho });
    await pagina.setContent(
      `<style>html,body{margin:0;background:transparent}svg{display:block;width:${tamanho}px;height:${tamanho}px}</style>${original}`,
    );
    const png = await pagina.screenshot({ omitBackground: true });
    await writeFile(new URL(`../public/marca/pactum-favicon-${tamanho}.png`, import.meta.url), png);
    imagens.push({ tamanho, png });
  }
} finally {
  await navegador.close();
}

// ICO multirresolução com imagens PNG de 32 bits e canal alfa.
const cabecalho = Buffer.alloc(6 + imagens.length * 16);
cabecalho.writeUInt16LE(1, 2);
cabecalho.writeUInt16LE(imagens.length, 4);
let deslocamento = cabecalho.length;
imagens.forEach(({ tamanho, png }, indice) => {
  const inicio = 6 + indice * 16;
  cabecalho[inicio] = tamanho;
  cabecalho[inicio + 1] = tamanho;
  cabecalho.writeUInt16LE(1, inicio + 4);
  cabecalho.writeUInt16LE(32, inicio + 6);
  cabecalho.writeUInt32LE(png.length, inicio + 8);
  cabecalho.writeUInt32LE(deslocamento, inicio + 12);
  deslocamento += png.length;
});
await writeFile(
  new URL("../public/favicon.ico", import.meta.url),
  Buffer.concat([cabecalho, ...imagens.map((i) => i.png)]),
);
