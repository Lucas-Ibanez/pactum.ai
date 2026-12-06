// Verificações locais reproduzíveis; não transmite conteúdo nem imprime segredos.
import { execFileSync } from "node:child_process";
import { readFile, readdir, stat } from "node:fs/promises";
import { extname, join, relative } from "node:path";

const raiz = process.cwd();
const falhas = [];
const texto = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".mjs",
  ".json",
  ".yml",
  ".yaml",
  ".html",
  ".css",
  ".md",
  ".toml",
  ".txt",
  ".py",
]);
const padroes = [
  ["chave privada", /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ["credencial AWS", /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/],
  ["token GitHub", /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{60,})\b/],
  ["token de API", /\bsk-(?:proj-|svcacct-)[A-Za-z0-9_-]{40,}\b/],
  ["token Slack", /\bxox[baprs]-[A-Za-z0-9-]{24,}\b/],
  ["credencial na URL", /https?:\/\/[^\s/:@]+:[^\s/@]+@/],
  ["token npm configurado", /(?:_authToken|_password)\s*=\s*[^\s$]+/],
];
const versionados = execFileSync(
  "git",
  ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
  { encoding: "utf8", windowsHide: true },
)
  .split("\0")
  .filter(Boolean);
let arquivos = 0;
for (const nome of new Set(versionados)) {
  if (!(await stat(nome).catch(() => null))?.isFile()) continue;
  arquivos++;
  if (
    /(^|\/)(?:\.env(?:\..*)?|id_rsa|id_ed25519|credentials|\.DS_Store)$/.test(nome) &&
    !nome.endsWith(".env.example")
  )
    falhas.push(`${nome}: arquivo sensível versionado`);
  if (/(^|\/)(?:node_modules|dist|test-results|playwright-report|\.tools|\.vercel)\//.test(nome))
    falhas.push(`${nome}: artefato local versionado`);
  if (!texto.has(extname(nome)) && nome !== ".npmrc") continue;
  const conteudo = await readFile(nome, "utf8");
  for (const [tipo, padrao] of padroes) {
    const ocorrencia = padrao.exec(conteudo);
    if (ocorrencia)
      falhas.push(
        `${nome}:${conteudo.slice(0, ocorrencia.index).split("\n").length}: possível ${tipo}`,
      );
  }
}

async function listar(pasta) {
  const entradas = await readdir(pasta, { withFileTypes: true });
  const arquivos = await Promise.all(
    entradas.map((e) => (e.isDirectory() ? listar(join(pasta, e.name)) : join(pasta, e.name))),
  );
  return arquivos.flat();
}
const saida = await listar("dist");
const permitidos = new Set([
  ".html",
  ".js",
  ".css",
  ".woff2",
  ".webp",
  ".mp4",
  ".vtt",
  ".svg",
  ".png",
  ".ico",
  ".txt",
  ".json",
  ".md",
  ".py",
]);
const anexos = new Set([
  "estudo/pactum-modelo-de-negocio-v1.md",
  "estudo/pactum-modelo-de-negocio-calculos.py",
]);
let bytes = 0;
for (const nome of saida) {
  const caminho = relative(join(raiz, "dist"), join(raiz, nome)).replaceAll("\\", "/");
  bytes += (await stat(nome)).size;
  if (!permitidos.has(extname(nome)) || /(^|\/)\./.test(caminho))
    falhas.push(`dist/${caminho}: recurso inesperado`);
  if ([".md", ".py"].includes(extname(nome)) && !anexos.has(caminho))
    falhas.push(`dist/${caminho}: fonte interna exposta`);
  if (extname(nome) === ".js") {
    const js = await readFile(nome, "utf8");
    if (js.includes("sourceMappingURL=")) falhas.push(`dist/${caminho}: referência a source map`);
  }
}
const midias = JSON.parse(await readFile("src/bastidores/midia.json", "utf8"));
for (const item of midias) {
  for (const url of new Set([
    item.src,
    item.poster,
    ...(item.kind === "video" ? [`/bastidores/${item.id}.vtt`] : []),
  ])) {
    if (
      !url.startsWith("/bastidores/") ||
      url.includes("..") ||
      !(await stat(join("dist", url)).catch(() => null))?.isFile()
    )
      falhas.push(`${item.id}: mídia ausente ou caminho inválido`);
  }
}
if (falhas.length) {
  console.error(falhas.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`${arquivos} arquivos revisados por padrões de segredos; nenhum achado.`);
  console.log(
    `dist: ${saida.length} arquivos, ${(bytes / 1e6).toFixed(2)} MB; apenas recursos distribuíveis, sem source maps.`,
  );
  console.log(
    "Mídias dos bastidores: todos os arquivos presentes. Esta verificação não substitui revisão humana nem monitora o histórico remoto.",
  );
}
