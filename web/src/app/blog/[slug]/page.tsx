import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Coche, Fleche } from "@/components/ds/Bouton";
import { Contact } from "@/components/ds/Pied";
import { Exemple } from "@/components/interfaces/Navigateur";
import { ARTICLES, CATEGORIES, PAGES, jour, minutes } from "@/data/articles";
import { adresse } from "@/data/site";
import { typo } from "@/lib/typo";

// Une page par article de data/articles.ts, toutes produites à la construction du site.
export const generateStaticParams = () => ARTICLES.map(({ slug }) => ({ slug }));
// Toute la page dépend de l'adresse, titre compris : rien de commun à précharger entre deux articles.
// La page se rend donc d'un bloc, ce qui garde aussi une vraie réponse 404 pour une adresse inconnue.
export const instant = false;

const trouver = (slug: string) => ARTICLES.find((a) => a.slug === slug);

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const a = trouver((await params).slug);
  return a ? { title: a.titre, description: a.description, ...adresse(`/blog/${a.slug}`, { type: "article" as const, publishedTime: a.date }) } : {};
}

export default async function Article({ params }: PageProps<"/blog/[slug]">) {
  const a = trouver((await params).slug);
  if (!a) notFound();

  return (
    <>
      <article className="v2-conteneur flex flex-col gap-12">
        <header className="v2-ouverture">
          <h1 className="v2-ouverture__titre">{typo(a.titre)}</h1>
          <div className="v2-ouverture__suite">
            <p className="em-chapeau">{typo(a.texte)}</p>
            <p className="em-legende">
              {CATEGORIES[a.cat]}, {minutes(a)}&nbsp;min de lecture. Publié le <time dateTime={a.date}>{jour(a)}</time>.
            </p>
          </div>
        </header>

        {/* La photo de la carte du blog arrive ici (même nom de transition). L'étiquette reste hors du déplacement. */}
        <figure className="v2-article__une">
          <ViewTransition name={`photo-${a.slug}`} share="morph" default="none">
            <span className="v2-article__photo">
              <Exemple src={a.photo} sizes="(max-width: 1080px) 92vw, 1040px" tot />
            </span>
          </ViewTransition>
          <span className="em-etiquette em-etiquette--image">Image d’illustration</span>
        </figure>

        {/* Le texte, en colonne de lecture sous le titre centré. */}
        <div className="v2-lecture flex flex-col gap-12">
          {a.sections.map((s, i) => (
            <section key={i} className="flex flex-col gap-4">
              {s.titre && <h2 className="em-titre-2">{typo(s.titre)}</h2>}
              {s.blocs.map((b, j) =>
                typeof b === "string" ? (
                  <p key={j} className="em-corps">
                    {typo(b)}
                  </p>
                ) : (
                  <ul key={j} className="em-liste">
                    {b.map((ligne) => (
                      <li key={ligne}>
                        <Coche />
                        <span>{typo(ligne)}</span>
                      </li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
          <p className="em-service__pied">
            <Link className="em-lien" href={PAGES[a.cat]}>
              Voir la page {CATEGORIES[a.cat]}
              <Fleche />
            </Link>
            <Link className="em-lien" href="/blog">
              Tous les articles
            </Link>
          </p>
        </div>
      </article>

      <Contact titre="Parlons de votre projet." action={null}>
        Un appel de 30&nbsp;minutes pour faire le point.
      </Contact>
    </>
  );
}
