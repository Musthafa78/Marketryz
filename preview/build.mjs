/* Bundles the real components into one self-contained HTML file for previewing. */
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const at = (p) => path.join(root, p), uri = (p, t) => `data:${t};base64,${readFileSync(at(p)).toString("base64")}`;
const shims = { "next/link": "preview/shim-link.tsx", "next/navigation": "preview/shim-navigation.ts", "next/dynamic": "preview/shim-dynamic.tsx" };
const out = await build({
  entryPoints: [at("preview/main.tsx")], bundle: true, minify: true, write: false, format: "iife", jsx: "automatic", charset: "utf8", tsconfig: at("tsconfig.json"), legalComments: "none",
  define: { "process.env.NODE_ENV": '"production"', "process.env": "{}" },
  plugins: [{ name: "shim", setup(b) {
    b.onResolve({ filter: /^next\/(link|navigation|dynamic)$/ }, (a) => ({ path: at(shims[a.path]) }));
    b.onLoad({ filter: /lib[\\/]logo\.ts$/ }, () => ({ contents: `export const LOGO=${JSON.stringify(uri("public/logo.png", "image/png"))};export const LOGO_SM=${JSON.stringify(uri("public/logo-sm.png", "image/png"))};export const LOGO_FULL=${JSON.stringify(uri("public/logo-full.png", "image/png"))};`, loader: "ts" }));
  } }],
});
execFileSync("npx", ["tailwindcss", "-i", "app/globals.css", "-o", "/tmp/preview.css", "--minify"], { cwd: root, stdio: "ignore" });
const font = `@font-face{font-family:'Plus Jakarta Sans Variable';font-weight:200 800;font-display:swap;src:url(${uri("node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2", "font/woff2")})}`;
const js = out.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
mkdirSync(at("dist"), { recursive: true });
writeFileSync(at("dist/marketryz-preview.html"), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Marketryz — website preview</title><meta name="claude:search" content="A clickable preview of the Marketryz corporate website: services, solutions, industries, simulated demos, enquiry forms and an admin design mockup. Light enterprise design with a navigation mega menu. Forms have no backend and store nothing."><style>${font}${readFileSync("/tmp/preview.css", "utf8")}</style></head><body><div id="root"></div><script>window.__PREVIEW__=true</script><script>${js}</script></body></html>`);
console.log("preview bytes", readFileSync(at("dist/marketryz-preview.html")).length);
