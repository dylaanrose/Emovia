import type { MetadataRoute } from "next";
import { SITE } from "../data/site.ts";

// Même interrupteur que la balise robots du layout : sans INDEXATION=oui, rien n'est ouvert aux moteurs de recherche.
export default function robots(): MetadataRoute.Robots {
  return process.env.INDEXATION === "oui"
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
