import { chromium } from "@playwright/test";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

// Exporta a composição inteira a partir de um original externo ao repositório.
if (!process.argv[2])
  throw new Error("Uso: node scripts/gerar-imagem-reportagem.mjs <original.jpg>");
const original = resolve(process.argv[2]);
const destino = new URL("../public/reportagem/", import.meta.url);
const dados = await readFile(original);
await mkdir(destino, { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const largura of [600, 900, 1500, 2400]) {
    const resultado = await page.evaluate(
      async ({ fonte, largura }) => {
        const imagem = new Image();
        imagem.src = fonte;
        await imagem.decode();
        const canvas = document.createElement("canvas");
        canvas.width = Math.min(largura, imagem.naturalWidth);
        canvas.height = Math.round((canvas.width * imagem.naturalHeight) / imagem.naturalWidth);
        const contexto = canvas.getContext("2d");
        contexto.imageSmoothingQuality = "high";
        contexto.drawImage(imagem, 0, 0, canvas.width, canvas.height);
        return { dados: canvas.toDataURL("image/webp", 0.86).split(",")[1], altura: canvas.height };
      },
      { fonte: `data:image/jpeg;base64,${dados.toString("base64")}`, largura },
    );
    const buffer = Buffer.from(resultado.dados, "base64");
    await writeFile(new URL(`pactum-2035-${largura}.webp`, destino), buffer);
    console.log(`${largura} × ${resultado.altura}: ${Math.round(buffer.length / 1024)} KB`);
  }
} finally {
  await browser.close();
}
