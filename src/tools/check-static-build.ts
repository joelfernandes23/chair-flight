import { readFile } from "node:fs/promises";
import { join } from "node:path";

const publicRoot = ".output/public";
const expectedPages = [
  ["index.html", "Chair Flight is "],
  ["about/index.html", "About"],
  ["blog/index.html", "Blog"],
  ["privacy/index.html", "Privacy"],
  ["terms/index.html", "Terms of service"],
];

for (const [file, heading] of expectedPages) {
  const html = await readFile(join(publicRoot, file), "utf8");
  if (!html.match(/<h1\b[^>]*>([^<]*)/i)?.[1].startsWith(heading)) {
    throw new Error(`Missing expected heading "${heading}" in ${file}`);
  }
}
