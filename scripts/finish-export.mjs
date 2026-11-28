import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const output = "out";
const home = await readFile(join(output, "index.html"), "utf8");
const canonicalPattern = /<link rel="canonical" href="([^"]+)"/;
const origin = new URL(home.match(canonicalPattern)[1]).origin;

async function exportedPages(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const pages = await Promise.all(entries.map(async (entry) => {
    const location = join(directory, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith("_")) return exportedPages(location);
    if (!entry.isFile() || !entry.name.endsWith(".html")) return [];
    const html = await readFile(location, "utf8");
    const canonical = html.match(canonicalPattern)?.[1];
    return canonical ? [canonical] : [];
  }));
  return pages.flat();
}

const urls = [...new Set(await exportedPages(output))].sort();
const locations = urls.map((url) => `  <url><loc>${url.replaceAll("&", "&amp;")}</loc></url>`).join("\n");

await Promise.all([
  writeFile(join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations}\n</urlset>\n`),
  writeFile(join(output, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`),
  writeFile(join(output, ".nojekyll"), ""),
]);
