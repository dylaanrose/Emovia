import Link from "next/link";
import { ViewTransition } from "react";
import { Exemple } from "@/components/interfaces/Navigateur";
import { ARTICLES, CATEGORIES, type Article, type Categorie } from "@/data/articles";
import { typo } from "@/lib/typo";
import { Fleche } from "./Bouton";
import { Entete } from "./Entete";

// La carte d'un article : sur le blog, et au bas de la page du service dont il parle.
// Sa photo porte le même nom de transition que l'en-tête de l'article : à l'ouverture, elle s'y déplace.
// Titre : h2 sur le blog (sous le titre de la page), h3 sous un titre de section.
export function CarteArticle({ a, tot, Titre = "h3" }: { a: Article; tot?: boolean; Titre?: "h2" | "h3" }) {
  return (
    <Link data-cat={a.cat} className="em-pilier min-h-0" href={`/blog/${a.slug}`}>
      <ViewTransition name={`photo-${a.slug}`} share="morph" default="none">
        <span className="v2-article__photo">
          <Exemple src={a.photo} sizes="(max-width: 768px) 92vw, 420px" tot={tot} />
        </span>
      </ViewTransition>
      <span className="em-etiquette mb-8 self-start">{CATEGORIES[a.cat]}</span>
      <Titre className="em-titre-3">{typo(a.titre)}</Titre>
      <p className="em-corps-s">{typo(a.texte)}</p>
      <span className="em-service__pied">
        Lire l’article
        <Fleche />
      </span>
    </Link>
  );
}

// Au bas d'une page de service : les articles du blog qui parlent de ce métier.
export function ArticlesLies({ cat }: { cat: Categorie }) {
  const articles = ARTICLES.filter((a) => a.cat === cat);
  if (!articles.length) return null;
  return (
    <section className="v2-conteneur v2-bloc">
      <Entete titre="À lire sur le blog." />
      <div className="em-piliers v2-lies">
        {articles.map((a) => (
          <CarteArticle key={a.slug} a={a} />
        ))}
      </div>
    </section>
  );
}
