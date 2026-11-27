// Confere links internos do site gerado (_site). Links externos não são abertos:
// lojas bloqueiam robôs, e o teste não deve depender delas.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const RAIZ = "_site", PREFIXO = "/blog/";
const arquivos = (d) => readdirSync(d).flatMap((n) => {
  const p = join(d, n);
  return statSync(p).isDirectory() ? arquivos(p) : p.endsWith(".html") ? [p] : [];
});

let quebrados = 0;
for (const arq of arquivos(RAIZ)) {
  const html = readFileSync(arq, "utf8");
  for (const [, href] of html.matchAll(/(?:href|src)="([^"#?]*)[^"]*"/g)) {
    if (!href || /^(https?:|mailto:|\/\/)/.test(href)) continue;
    if (!href.startsWith(PREFIXO)) { console.log(`${arq}: link sem prefixo ${PREFIXO}: ${href}`); quebrados++; continue; }
    const alvo = join(RAIZ, href.slice(PREFIXO.length));
    const ok = existsSync(alvo) && (statSync(alvo).isFile() || existsSync(join(alvo, "index.html")));
    if (!ok) { console.log(`${arq}: link quebrado: ${href}`); quebrados++; }
  }
}
if (quebrados) { console.log(`${quebrados} link(s) com problema.`); process.exit(1); }
console.log("Links internos ok.");
