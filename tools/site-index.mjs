// One sitemap.xml and one llms.txt at the site's root, from the ones each project's page writes (syrmos-site, graphos-site and
// harax-site each write their own, in their built folder). The pages workflow runs it on the assembled site; it is never published.
//   node tools/site-index.mjs _site
// sitemap.xml: every address of all three, once, in order. llms.txt: Syrmos's, which speaks for Pomentum as a whole, with graphos's
// and harax's use cases and pages added before its closing "## Pomentum" list.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const site = process.argv[2];
if (!site) throw new Error("usage: node tools/site-index.mjs <assembled site>");
const PROJECTS = ["syrmos", "graphos", "harax"];
const read = (p) => readFileSync(join(site, p, "sitemap.xml"), "utf8");

const seen = new Set();
const urls = PROJECTS.flatMap((p) => [...read(p).matchAll(/<url>[\s\S]*?<\/url>/g)].map((m) => m[0])).filter((u) => {
  const loc = /<loc>([^<]+)<\/loc>/.exec(u)?.[1];
  if (!loc || seen.has(loc)) return false;
  seen.add(loc);
  return true;
});
writeFileSync(join(site, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  ${u}`).join("\n")}\n</urlset>\n`);

const syrmos = readFileSync(join(site, "syrmos", "llms.txt"), "utf8");
// each other project's own, without its title and summary: the root file has Pomentum's
const bodyOf = (name) => {
  const text = readFileSync(join(site, name, "llms.txt"), "utf8");
  const body = text.replace(/^# [^\n]*\n+(> [^\n]*\n)+\n*/, "").trim();
  if (!body.startsWith(name)) throw new Error("site-index: llms.txt is not in the shape expected");
  return body;
};
const others = ["graphos", "harax"].map(bodyOf).join("\n\n");
const at = syrmos.indexOf("\n## Pomentum");
if (at < 0) throw new Error("site-index: llms.txt is not in the shape expected");
writeFileSync(join(site, "llms.txt"), `${syrmos.slice(0, at).trimEnd()}\n\n${others}\n${syrmos.slice(at)}`.replace(/\n{3,}/g, "\n\n"));

for (const p of PROJECTS) for (const f of ["sitemap.xml", "llms.txt"]) rmSync(join(site, p, f));
console.log(`site-index: ${urls.length} addresses in sitemap.xml; llms.txt for ${PROJECTS.join(" and ")}`);
