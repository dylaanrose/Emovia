import type { Metadata } from "next";
import Link from "next/link";
import { Fleche } from "@/components/ds/Bouton";
import { Ouverture } from "@/components/ds/Ouverture";
import { Contact } from "@/components/ds/Pied";
import { ARTICLES, CATEGORIES } from "@/data/articles";
import { typo } from "@/lib/typo";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles sur le digital, la création de sites web, la vidéo, la communication digitale et l’automatisation IA pour les PME et indépendants.",
};

// Le filtre est en CSS : chaque bouton radio masque les articles des autres catégories (voir .v2-blog dans globals.css).
export default function Blog() {
  return (
    <>
      <Ouverture
        titre="Le blog d’Emovia."
        chapeau="Des articles sur les sites web, la vidéo, la communication digitale et l’automatisation IA."
      />

      <section className="v2-conteneur v2-bloc v2-blog">
        <fieldset className="em-choix-groupe">
          <legend className="sr-only">Filtrer les articles</legend>
          <label className="em-choix">
            <input type="radio" name="categorie" value="tous" defaultChecked />
            <span>Tous</span>
          </label>
          {Object.entries(CATEGORIES).map(([cle, nom]) => (
            <label key={cle} className="em-choix">
              <input type="radio" name="categorie" value={cle} />
              <span>{nom.replace(" digitale", "")}</span>
            </label>
          ))}
        </fieldset>
        <div className="em-piliers">
          {ARTICLES.map((a) => (
            <Link key={a.slug} data-cat={a.cat} className="em-pilier min-h-0" href={`/blog/${a.slug}`}>
              <span className="em-etiquette mb-8 self-start">{CATEGORIES[a.cat]}</span>
              <h2 className="em-titre-3">{typo(a.titre)}</h2>
              <p className="em-corps-s">{typo(a.texte)}</p>
              <span className="em-service__pied">
                Lire l’article
                <Fleche />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Contact titre="Parlons de votre projet." action={null}>
        Un appel de 30&nbsp;minutes pour faire le point.
      </Contact>
    </>
  );
}
