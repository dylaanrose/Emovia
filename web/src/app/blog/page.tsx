import type { Metadata } from "next";
import { CarteArticle } from "@/components/ds/CarteArticle";
import { Ouverture } from "@/components/ds/Ouverture";
import { Contact } from "@/components/ds/Pied";
import { ARTICLES, CATEGORIES } from "@/data/articles";
import { adresse } from "@/data/site";

export const metadata: Metadata = {
  ...adresse("/blog"),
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
          {ARTICLES.map((a, i) => (
            <CarteArticle key={a.slug} a={a} tot={i < 3} Titre="h2" />
          ))}
        </div>
      </section>

      <Contact titre="Parlons de votre projet." action={null}>
        Un appel de 30&nbsp;minutes pour faire le point.
      </Contact>
    </>
  );
}
