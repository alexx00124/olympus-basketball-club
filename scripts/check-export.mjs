#!/usr/bin/env node
// Verifica el resultado de `next build` (output: export) tanto en localhost
// (NEXT_PUBLIC_BASE_PATH vacío) como bajo una subruta de GitHub Pages.
// Comprueba que .nojekyll esté presente y que todos los enlaces y recursos
// locales de HTML/CSS respeten el prefijo y existan en out/.

import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, posix, relative, resolve, sep } from "node:path";

const root = process.cwd();
const outDir = resolve(root, "out");

function parseBasePath() {
  const flagIndex = process.argv.indexOf("--base-path");
  const inline = process.argv.find((arg) => arg.startsWith("--base-path="));
  const raw = inline
    ? inline.slice("--base-path=".length)
    : flagIndex !== -1
      ? process.argv[flagIndex + 1] ?? ""
      : process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const normalized = raw.replace(/\/+$/, "");
  return normalized === "/" ? "" : normalized;
}

const basePath = parseBasePath();

function fail(message) {
  console.error(`check-export: ${message}`);
  process.exit(1);
}

if (!existsSync(outDir) || !statSync(outDir).isDirectory()) {
  fail(`no existe el directorio de exportación ${outDir}; ejecuta npm run build primero`);
}

if (!existsSync(join(outDir, "index.html"))) {
  fail("falta out/index.html");
}

const nojekyll = join(outDir, ".nojekyll");
if (!existsSync(nojekyll)) {
  writeFileSync(nojekyll, "");
  console.log("check-export: creado out/.nojekyll (evita que Jekyll Ignore _next)");
}

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

const allFiles = walk(outDir);
const inspectFiles = allFiles.filter((file) => /\.(html|css)$/i.test(file));
const errors = [];
let checkedRefs = 0;

function toPosixRelative(file) {
  return relative(outDir, file).split(sep).join("/");
}

function urlDirOf(file) {
  const rel = toPosixRelative(file);
  return rel.endsWith("/index.html") ? rel.slice(0, -"index.html".length) : posix.dirname(rel);
}

function candidatesFor(sitePath) {
  const clean = sitePath === "/" ? "/index.html" : sitePath;
  const stripped = clean.replace(/^\/+/, "");
  if (stripped.endsWith("/")) return [`${stripped}index.html`];
  if (posix.extname(stripped)) return [stripped];
  return [`${stripped}/index.html`, `${stripped}.html`, stripped];
}

function fileExists(sitePath) {
  return candidatesFor(sitePath).some((candidate) => {
    const full = resolve(outDir, candidate);
    return full.startsWith(outDir + sep) && existsSync(full) && statSync(full).isFile();
  });
}

function checkReference(file, rawRef, kind) {
  const ref = rawRef.trim().split(/[\s,]+/)[0];
  if (!ref) return;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(ref)) return;

  const [pathname] = ref.split(/[?#]/, 1);
  if (!pathname) return;

  let sitePath;
  if (pathname.startsWith("/")) {
    if (basePath) {
      if (pathname !== basePath && !pathname.startsWith(`${basePath}/`)) {
        errors.push(`${toPosixRelative(file)}: ${kind} "${rawRef}" no lleva el prefijo "${basePath}"`);
        return;
      }
      sitePath = pathname.slice(basePath.length) || "/";
    } else {
      sitePath = pathname;
    }
  } else {
    sitePath = posix.normalize(posix.join("/", urlDirOf(file), pathname));
  }

  checkedRefs++;
  if (!fileExists(sitePath)) {
    errors.push(
      `${toPosixRelative(file)}: ${kind} "${rawRef}" apunta a "${sitePath}", que no existe en out/`,
    );
  }
}

const attrRegex = /\b(?:src|href|poster|action)\s*=\s*(["'])([^"']+)\1/gi;
const srcsetRegex = /\bsrcset\s*=\s*(["'])([^"']+)\1/gi;
const cssUrlRegex = /url\(\s*(["']?)([^)"']+)\1\s*\)/gi;
const cssImportRegex = /@import\s+(["'])([^"']+)\1/gi;

for (const file of inspectFiles) {
  const content = readFileSync(file, "utf8");
  const isCss = /\.css$/i.test(file);
  const patterns = isCss
    ? [[cssUrlRegex, "CSS url"], [cssImportRegex, "CSS @import"]]
    : [[attrRegex, "atributo"], [srcsetRegex, "srcset"]];

  for (const [regex, kind] of patterns) {
    regex.lastIndex = 0;
    for (const match of content.matchAll(regex)) {
      checkReference(file, match[2], kind);
    }
  }
}

if (errors.length > 0) {
  console.error(`check-export: ${errors.length} referencia(s) inválida(s) con basePath "${basePath || "/"}"`);
  for (const error of errors.slice(0, 30)) console.error(`  - ${error}`);
  if (errors.length > 30) console.error(`  ... y ${errors.length - 30} más`);
  process.exit(1);
}

console.log(
  `check-export: OK (basePath "${basePath || "/"}", ${inspectFiles.length} archivos HTML/CSS, ${checkedRefs} referencias locales verificadas, .nojekyll presente)`,
);
