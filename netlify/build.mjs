// Assembles the Netlify site in dist/. The app itself lives on GitHub Pages;
// Netlify serves the family progress page, the art-styles samples, and the
// /api functions. Its index.html forwards to the GitHub app.
import { cpSync, mkdirSync, rmSync, copyFileSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
for (const f of ["parent.html", "styles.html"]) copyFileSync(f, "dist/" + f);
for (const d of ["data", "audio"]) cpSync(d, "dist/" + d, { recursive: true });
copyFileSync("netlify/redirect.html", "dist/index.html");
console.log("dist/ ready");
