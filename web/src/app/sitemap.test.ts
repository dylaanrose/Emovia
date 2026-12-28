// pnpm test — chaque page d'app/ figure dans le plan du site et déclare sa propre adresse (canonique et aperçu de partage).
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname } from "node:path";
import { test } from "node:test";
import { adresse, SITE } from "../data/site.ts";
import robots from "./robots.ts";
import sitemap from "./sitemap.ts";

const app = new URL(".", import.meta.url);
const pages = (readdirSync(app, { recursive: true }) as string[]).filter((f) => f.endsWith("page.tsx"));

test("le plan du site liste chaque page, et chaque page a sa canonique", () => {
  const urls = sitemap().map((u) => u.url);
  assert.equal(new Set(urls).size, urls.length);
  for (const fichier of pages) {
    const chemin = dirname(fichier) === "." ? "" : "/" + dirname(fichier);
    const source = readFileSync(new URL(fichier, app), "utf8");
    if (chemin.includes("[")) {
      assert.ok(source.includes("adresse(`" + chemin.replace("[slug]", "${a.slug}") + "`"), `adresse de ${fichier}`);
      assert.ok(urls.some((u) => u.startsWith(SITE + chemin.replace("[slug]", ""))), `articles de ${fichier}`);
      continue;
    }
    assert.ok(urls.includes(SITE + chemin), `${chemin || "/"} manque dans sitemap.ts`);
    assert.ok(source.includes(`adresse("${chemin || "/"}")`), `adresse de ${fichier}`);
  }
});

test("une page qui déclare son adresse garde l'image de l'aperçu de partage", () => {
  const { alternates, openGraph } = adresse("/video", { type: "article" });
  assert.equal(alternates.canonical, "/video");
  assert.equal(openGraph.url, "/video");
  assert.equal(openGraph.type, "article");
  assert.equal(openGraph.images[0].url, "/opengraph-image.jpg");
});

test("robots : tout est ouvert avec INDEXATION=oui, tout est fermé sinon", () => {
  delete process.env.INDEXATION;
  assert.deepEqual(robots(), { rules: { userAgent: "*", disallow: "/" } });
  process.env.INDEXATION = "oui";
  try {
    assert.deepEqual(robots(), { rules: { userAgent: "*", allow: "/" }, sitemap: "https://www.emoviagence.com/sitemap.xml" });
  } finally {
    delete process.env.INDEXATION;
  }
});
