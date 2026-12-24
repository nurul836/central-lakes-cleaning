import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import sharp from "sharp";
import assert from "node:assert/strict";
import { pages, services } from "./data.ts";
const server = await preview({ preview: { host: "127.0.0.1", port: 4181 } });
const url = server.resolvedUrls.local[0];
const browser = await chromium.launch({ channel: "msedge" });
const errors = [];
fs.mkdirSync("screenshots", { recursive: true });
try {
  await Promise.all(
    [1440, 390, 820].map(async (width) => {
      const p = await browser.newPage({
        viewport: { width, height: width === 390 ? 844 : 960 },
        reducedMotion: "reduce",
      });
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (e) => {
        if (e.type() === "error")
          errors.push([e.location().url, e.text().slice(0, 150)]);
      });
      p.setDefaultTimeout(5500);
      for (const [i, x] of pages.entries()) {
        const dir = x.path ? x.path + "/" : "";
        await p.goto(url + dir);
        await p.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images].map((img) => {
              img.loading = "eager";
              return img.decode();
            }),
          );
        });
        const issue = await p.evaluate(
          (paths) => {
            let invalid = [...document.links]
              .filter(
                (a) =>
                  a.origin === location.origin &&
                  !paths.includes(
                    decodeURI(a.pathname).replace(/^\/|\/$/g, ""),
                  ),
              )
              .map((a) => a.href);
            if (document.documentElement.scrollWidth > innerWidth)
              invalid.push("overflow " + document.documentElement.scrollWidth);
            if (
              document.querySelectorAll("h1").length !== 1 ||
              !document
                .querySelector("[name=robots]")
                .content.includes("noindex")
            )
              invalid.push("SEO");
            return invalid;
          },
          pages.map((x) => x.path),
        );
        if (issue.length) errors.push([width, dir, issue]);
        const file =
          "screenshots/" +
          width +
          "-" +
          (dir.replaceAll("/", "-").slice(0, -1) || "home") +
          ".jpg";
        await p.screenshot({ path: file, fullPage: true, quality: 84 });
        if (i === 0)
          await sharp(file)
            .extract({
              left: 0,
              top: 0,
              width,
              height: width === 390 ? 844 : 925,
            })
            .resize(Math.min(1040, width))
            .toFile("screenshots/top" + width + ".jpg");
      }
      console.log(width, "done");
      if (width === 820) return;
      await p.goto(url);
      await p.click('[aria-label="Next photo"]');
      assert.match(
        await p.locator(".back img").getAttribute("src"),
        /home.webp/,
      );
      if (width === 390) await p.click("[aria-label=Menu]");
      await p.click("nav button");
      await p.click('.drop a[href="residential/"]');
      await p.click(".intro .btn");
      await p.waitForFunction(
        () => document.getElementById("service")?.value === "residential",
      );
      await p.click("form button");
      assert.equal(await p.locator("form:invalid").count(), 1);
      await p.getByLabel("Full name").fill("Test Guest");
      await p.getByLabel("Email", { exact: true }).fill("test@example.com");
      await p.getByLabel("Phone number").fill("027 123 4567");
      await p.selectOption("#area", "0");
      await p.getByLabel("Property type").selectOption("House");
      for (let field of ["Bedrooms", "Bathrooms"])
        await p.getByLabel(field).fill("2");
      await p.fill("#date", "2035-04-14");
      await p.click("form button");
      assert.match(await p.locator("[role=status]").innerText(), /checked/);
      for (let item of services) {
        await p.goto(url + item.path + "/");
        await p.click(".intro .btn");
        await p.waitForFunction(
          (v) => document.getElementById("service")?.value === v,
          item.path,
        );
      }
    }),
  );
  console.log(errors.slice(0, 10), errors.length);
  assert.equal(errors.length, 0);
} finally {
  await browser.close();
  await server.close();
}
