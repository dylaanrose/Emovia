import type { MetadataRoute } from "next";
import { ARTICLES } from "../data/articles.ts";
import { PAGES, SERVICES, SITE } from "../data/site.ts";

const LEGALES = ["/mentions-legales", "/cgv", "/confidentialite", "/cookies"];

// Toutes les pages et tous les articles. sitemap.test.ts échoue si une page d'app/ manque ici.
export default function sitemap(): MetadataRoute.Sitemap {
  const chemins = ["", ...SERVICES.map((s) => s.href), ...PAGES.map((p) => p.href), ...LEGALES];
  // Seuls les articles portent une date : celle de leur mise en ligne.
  return [...chemins.map((chemin) => ({ url: SITE + chemin })), ...ARTICLES.map((a) => ({ url: `${SITE}/blog/${a.slug}`, lastModified: a.date }))];
}
