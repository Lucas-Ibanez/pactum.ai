// Legendas PT automáticas derivadas das transcrições locais, sem mudar os originais.
import { readFile, writeFile } from "node:fs/promises";

const midias = JSON.parse(
  await readFile(new URL("../src/bastidores/midia.json", import.meta.url), "utf8"),
);
const tempo = (s) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
const quebrar = (texto) => texto.replace(/(.{1,46})(?:\s+|$)/g, "$1\n").trim();
for (const item of midias.filter((m) => m.kind === "video")) {
  const segmentos = JSON.parse(
    await readFile(new URL(`../docs/bastidores/${item.id}.json`, import.meta.url), "utf8"),
  );
  const conteudo = segmentos
    .map(
      (s, i) =>
        `${i + 1}\n${tempo(s.start)} --> ${tempo(Math.min(s.end, item.duration))}\n${quebrar(s.text)}\n`,
    )
    .join("\n");
  await writeFile(
    new URL(`../public/bastidores/${item.id}.vtt`, import.meta.url),
    `WEBVTT\n\nNOTE Transcrição automática em português; pode conter imprecisões.\n\n${conteudo}`.trimEnd() +
      "\n",
  );
}
console.log("Faixas PT automáticas preparadas para todos os vídeos.");
