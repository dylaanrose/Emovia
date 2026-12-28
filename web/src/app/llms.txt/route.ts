import { ARTICLES } from "@/data/articles";
import { EMAIL, PAGES, SERVICES, SITE } from "@/data/site";

// /llms.txt : le site présenté aux assistants IA, en texte simple. Construit depuis les mêmes listes que le menu et le blog.
const ligne = (nom: string, chemin: string, texte?: string) => `- [${nom}](${SITE}${chemin})${texte ? ` : ${texte}` : ""}`;

export function GET() {
  const texte = [
    "# Emovia Agency",
    "",
    "> Sites web, vidéo, communication digitale et automatisation IA pour les entreprises du Bas-Rhin. Un seul interlocuteur : Dylan Rosé.",
    "",
    "## Services",
    ...SERVICES.map((s) => ligne(s.nom, s.href)),
    "",
    "## Pages",
    ...PAGES.map((p) => ligne(p.nom, p.href)),
    "",
    "## Articles",
    ...ARTICLES.map((a) => ligne(a.titre, `/blog/${a.slug}`, a.description)),
    "",
    "## Contact",
    `- ${EMAIL}`,
    "",
  ].join("\n");
  return new Response(texte, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
