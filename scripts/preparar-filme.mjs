import { chromium } from "@playwright/test";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { isAbsolute, resolve } from "node:path";

const raiz = new URL("../", import.meta.url);
if (!process.argv[2] || process.argv[2].startsWith("--"))
  throw new Error("Uso: node scripts/preparar-filme.mjs <original.mp4> [--sem-transcodificar]");
const original = resolve(process.argv[2]);
const video = "public/landing/filme-pactum/pactum-43s.mp4";
const poster = "public/landing/filme-pactum/pactum-poster.webp";
const quadro = "design/capturas/filme-integracao/poster.png";
const ffmpeg = process.env.FFMPEG_BIN ?? "ffmpeg";
const ffprobe = process.env.FFPROBE_BIN ?? "ffprobe";
const absoluto = (p) => (isAbsolute(p) ? p : fileURLToPath(new URL(p, raiz)));

function executar(programa, args) {
  const r = spawnSync(programa, args, { encoding: "utf8", windowsHide: true });
  if (r.error || r.status !== 0) throw r.error ?? new Error(r.stderr);
  return r.stdout;
}

await mkdir(absoluto("public/landing/filme-pactum/"), { recursive: true });
await mkdir(absoluto("design/capturas/filme-integracao/"), { recursive: true });
await mkdir(absoluto("docs/filme/"), { recursive: true });
if (!process.argv.includes("--sem-transcodificar")) {
  executar(ffmpeg, [
    "-hide_banner",
    "-loglevel",
    "error",
    "-i",
    absoluto(original),
    "-map",
    "0:v:0",
    "-map",
    "0:a:0",
    "-c:v",
    "libx264",
    "-preset",
    "medium",
    "-crf",
    "22",
    "-pix_fmt",
    "yuv420p",
    "-color_primaries",
    "bt709",
    "-color_trc",
    "bt709",
    "-colorspace",
    "bt709",
    "-c:a",
    "aac",
    "-b:a",
    "160k",
    "-movflags",
    "+faststart",
    "-y",
    absoluto(video),
  ]);
}
executar(ffmpeg, [
  "-hide_banner",
  "-loglevel",
  "error",
  "-ss",
  "1",
  "-i",
  absoluto(original),
  "-frames:v",
  "1",
  "-y",
  absoluto(quadro),
]);
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const png = await readFile(absoluto(quadro));
  const webp = await page.evaluate(
    async (data) => {
      const img = new Image();
      img.src = data;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 1920;
      canvas.height = 1080;
      canvas.getContext("2d").drawImage(img, 0, 0);
      return canvas.toDataURL("image/webp", 0.88).split(",")[1];
    },
    `data:image/png;base64,${png.toString("base64")}`,
  );
  await writeFile(absoluto(poster), Buffer.from(webp, "base64"));
} finally {
  await browser.close();
}
const arquivos = [];
for (const p of [original, video, poster]) {
  const data = await readFile(absoluto(p));
  arquivos.push({
    arquivo: p === original ? "original externo (não distribuído)" : p,
    bytes: data.length,
    sha256: createHash("sha256").update(data).digest("hex"),
  });
}
const metadata = JSON.parse(
  executar(ffprobe, [
    "-v",
    "error",
    "-show_entries",
    "format=duration,size:stream=codec_name,width,height,r_frame_rate,sample_rate,channels,color_space",
    "-of",
    "json",
    absoluto(video),
  ]),
);
await writeFile(
  absoluto("docs/filme/midia.json"),
  JSON.stringify(
    {
      versao: "Filme de marca com voz-guia sintética em inglês",
      posterSegundo: 1,
      arquivos,
      metadata,
    },
    null,
    2,
  ) + "\n",
);
console.log(arquivos.map((a) => `${a.arquivo}: ${(a.bytes / 1e6).toFixed(2)} MB`).join("\n"));
