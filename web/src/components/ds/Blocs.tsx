import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { typo } from "@/lib/typo";
import { Scene } from "@/components/scroll/Scene";
import { Coche, Fleche } from "./Bouton";
import { Mots } from "./Entete";

// Les blocs que les pages services ont en commun. Les textes viennent de la V1 ; typo() pose les espaces insécables.

// Trois idées. Illustrées (`visuel`) : trois cartes numérotées, côte à côte. Sinon : trois grandes lignes, sans cadre ni numéro.
export function Piliers({ items }: { items: { titre: string; texte: string; visuel?: ReactNode }[] }) {
  if (!items.some((item) => item.visuel))
    return (
      <ul className="v2-lignes">
        {items.map(({ titre, texte }) => (
          <li key={titre}>
            <h3 className="em-titre-2">{titre}</h3>
            <p className="em-chapeau">{typo(texte)}</p>
          </li>
        ))}
      </ul>
    );
  return (
    <ol className="em-piliers">
      {items.map(({ titre, texte, visuel }, i) => (
        <li key={titre} className={i === 1 ? "em-pilier em-pilier--haute" : "em-pilier"}>
          {visuel}
          <span className="em-etiquette mt-4 self-start">{i + 1}</span>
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

// Les étapes de la méthode, numérotées par le CSS. Dans une Scene « v2-fil », chacune s'allume quand le trait l'atteint (--i sur --n).
export function Etapes({ items }: { items: string[][] }) {
  return (
    <ol className="em-etapes" style={{ "--n": items.length } as CSSProperties}>
      {items.map(([titre, texte], i) => (
        <li key={titre} className="em-etape" style={{ "--i": i } as CSSProperties}>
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

// Une bande de mots qui défile lentement, séparés par le o du logo (« Bande » dans globals.css).
// À placer dans un composant Boucle : il la fait défiler tant qu'elle est à l'écran et fournit le bouton d'arrêt.
// La liste est répétée pour boucler sans raccord ; les copies sont masquées aux lecteurs d'écran. À l'arrêt : une seule liste.
export function Bande({ titre, items }: { titre: string; items: string[] }) {
  return (
    <div className="v2-bande" role="group" aria-label={titre}>
      {[false, true, true].map((copie, n) => (
        <ul key={n} aria-hidden={copie || undefined}>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ))}
    </div>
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

// Dylan Rosé, sur l'accueil et sur À propos. Le portrait s'ouvre depuis la forme du o ; le texte s'éclaire mot à mot,
// au rythme de la lecture (voir .v2-portrait et .v2-lecture-mots dans globals.css).
export function Portrait({ id, texte, children }: { id?: string; texte: string; children?: ReactNode }) {
  return (
    <section id={id} className="v2-conteneur v2-portrait">
      <Scene className="v2-portrait__image" debut="top 90%" fin="center 60%">
        <Image src="/dylan.webp" alt="Portrait de Dylan Rosé" width={1440} height={1800} sizes="(max-width: 1080px) 92vw, 524px" />
      </Scene>
      <div className="v2-portrait__texte">
        <h2 className="em-titre-1">Dylan Rosé, votre interlocuteur.</h2>
        <Scene className="v2-lecture-mots" debut="top 80%" fin="bottom 72%">
          <p style={{ "--mots": texte.split(" ").length } as CSSProperties}>
            <Mots texte={texte} />
          </p>
        </Scene>
        {children}
      </div>
    </section>
  );
}
