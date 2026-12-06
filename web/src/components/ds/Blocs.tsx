import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { typo } from "@/lib/typo";
import { Coche, Fleche } from "./Bouton";

// Les blocs que les pages services ont en commun. Les textes viennent de la V1 ; typo() pose les espaces insécables.

// Trois cartes côte à côte. `visuel` illustre une carte quand la page en fournit un.
export function Piliers({ items, numerote = true }: { items: { titre: string; texte: string; visuel?: ReactNode }[]; numerote?: boolean }) {
  return (
    <ol className="em-piliers">
      {items.map(({ titre, texte, visuel }, i) => (
        <li key={titre} className={i === 1 ? "em-pilier em-pilier--haute" : "em-pilier"}>
          {visuel}
          {numerote && <span className={visuel ? "em-etiquette mt-4 self-start" : "em-etiquette self-start"}>{i + 1}</span>}
          <h3 className="em-titre-3">{titre}</h3>
          <p className="em-corps-s">{typo(texte)}</p>
        </li>
      ))}
    </ol>
  );
}

// Une prestation à choisir : ce qu'elle fait, ses trois points, et pour qui elle est le bon choix.
export type Prestation = { nom: string; pour: string; points: string[]; choix: string; visuel?: ReactNode };

export function CartePrestation({ nom, pour, points, choix, visuel }: Prestation) {
  return (
    <article className="em-offre">
      {visuel}
      <div>
        <h3 className="em-titre-2">{nom}</h3>
        <p className="em-chapeau" style={{ marginTop: "var(--espace-2)" }}>
          {pour}
        </p>
      </div>
      <ul className="em-liste">
        {points.map((point) => (
          <li key={point}>
            <Coche />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <p className="em-offre__pour">
        <strong>Le bon choix</strong>
        {choix}
      </p>
    </article>
  );
}

// Les étapes de la méthode, numérotées par le CSS.
export function Etapes({ items }: { items: string[][] }) {
  return (
    <ol className="em-etapes">
      {items.map(([titre, texte]) => (
        <li key={titre} className="em-etape">
          <h3 className="em-titre-3">{titre}</h3>
          <p className="em-corps-s">{typo(texte)}</p>
        </li>
      ))}
    </ol>
  );
}

// Les liens « Pour aller plus loin » vers les autres pages.
export function Solutions({ items }: { items: { href: string; titre: string; texte: string }[] }) {
  return (
    <ul className="em-solutions">
      {items.map(({ href, titre, texte }) => (
        <li key={titre}>
          <Link className="em-solution" href={href}>
            <h3 className="em-titre-3">{titre}</h3>
            <p className="em-corps-s">{typo(texte)}</p>
            <span className="em-solution__puce">
              <Fleche />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Une seule réponse ouverte à la fois (attribut name des <details>).
export function Faq({ items }: { items: string[][] }) {
  return (
    <div className="v2-faq">
      {items.map(([question, reponse]) => (
        <details key={question} name="faq">
          <summary>{typo(question)}</summary>
          <p className="em-corps">{typo(reponse)}</p>
        </details>
      ))}
    </div>
  );
}

// Une image générée (Higgsfield) qui illustre une section : une ambiance, jamais une réalisation.
export function Illustration({ src, alt, className = "aspect-[16/10] md:aspect-[21/9]" }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`em-media ${className}`}>
      <Image src={src} alt={alt} fill sizes="(max-width: 1380px) 92vw, 1300px" />
    </figure>
  );
}
