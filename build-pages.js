import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { loadEnv } from "vite";
import { routes } from "./src/content.js";
const env = loadEnv("production", process.cwd(), "VITE_");
const origin = env.VITE_SITE_URL
  ? new URL(env.VITE_SITE_URL).origin
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : process.env.VERCEL_URL
      ? "https://" + process.env.VERCEL_URL
      : "http://localhost:4173";
const template = readFileSync("dist/index.html", "utf8");
for (const page of routes) {
  const url = origin + page.path;
  const title = page.title + " | SPECTACLE FOCUZ Photography";
  const image = origin + "/photos/" + page.photos[0] + ".webp";
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "SPECTACLE FOCUZ Photography",
    url: origin,
    image,
    telephone: env.VITE_PHONE,
    email: env.VITE_EMAIL,
    address: env.VITE_ADDRESS,
    sameAs: env.VITE_INSTAGRAM,
  };
  const html = template
    .replace(/<title>.*?<\/title>/, "<title>" + title + "</title>")
    .replace(
      /<meta\s+(name="description"|property="og:(title|description|image|url)")\s+content="[^"]*"/g,
      (_, attr, key) =>
        "<meta " +
        attr +
        ' content="' +
        ({ title, image, url }[key] || page.description) +
        '"',
    )
    .replace(
      "</head>",
      '<link rel="canonical" href="' +
        url +
        '"/><script type="application/ld+json">' +
        JSON.stringify(schema).replaceAll("<", "\\u003c") +
        "</script></head>",
    );
  const file = "dist" + (page.path === "/" ? "/index" : page.path) + ".html";
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}
writeFileSync(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    routes
      .map((p) => "<url><loc>" + origin + p.path + "</loc></url>")
      .join("\n") +
    "</urlset>",
);
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
