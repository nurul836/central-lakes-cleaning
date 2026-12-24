import { createServer } from "vite";
import { renderToString } from "react-dom/server";
import React from "react";
import fs from "node:fs";
import { pages, business, services, towns } from "./data.ts";
const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});
const { App } = await vite.ssrLoadModule("/App.tsx");
const html = fs.readFileSync("dist/index.html", "utf8");
const site = "https://nurul836.github.io/central-lakes-cleaning/";
const company = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: business.name,
  telephone: business.tel.slice(4),
  email: business.email,
  areaServed: towns,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Wānaka",
    addressRegion: "Otago",
    addressCountry: "NZ",
  },
  image: site + "hero.webp",
  url: site,
  sameAs: [business.instagram],
};
let urls = "";
for (const x of pages) {
  const dir = "dist/" + (x.path ? x.path + "/" : "");
  const base = x.path ? "../".repeat(x.path.split("/").length) : "./";
  const url = site + (x.path ? encodeURI(x.path) + "/" : "");
  const title = x.title + " | " + business.name;
  const schema = services.includes(x)
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        name: x.title,
        description: x.desc,
        areaServed: towns,
        provider: company,
      }
    : company;
  const esc = (t) => t.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
  const meta =
    "<title>" +
    esc(title) +
    '</title><meta name="description" content="' +
    esc(x.desc) +
    '">' +
    Object.entries({
      title,
      description: x.desc,
      url,
      image: site + x.pic + ".webp",
      type: x.path.startsWith("post/") ? "article" : "website",
    })
      .map(
        ([key, v]) =>
          '<meta property="og:' + key + '" content="' + esc(v) + '">',
      )
      .join("") +
    '<script type="application/ld+json">' +
    JSON.stringify(schema) +
    "</script>";
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    dir + "index.html",
    html
      .replace("<head>", '<head><base href="' + base + '">')
      .replace(/<title>.*?<\/title>/, meta)
      .replace("<body>", '<body data-path="' + x.path + '">')
      .replace(
        '<div id="root"></div>',
        () =>
          '<div id="root">' +
          renderToString(React.createElement(App, { path: x.path })) +
          "</div>",
      ),
  );
  urls += "<url><loc>" + url + "</loc></url>";
}
fs.writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls +
    "</urlset>",
);
fs.writeFileSync("dist/robots.txt", "User-agent: *\nAllow: /\n");
fs.writeFileSync("dist/.nojekyll", "");
await vite.close();
