import { Fragment, type ReactNode } from "react";

// L'en-tête d'une section : une étiquette, le titre, et une phrase d'introduction facultative.
// Le titre est découpé en mots pour qu'ils entrent l'un après l'autre au défilement (composant Mouvement).
// Les lecteurs d'écran lisent le titre d'un seul tenant (aria-label), pas mot à mot.
export function Entete({ etiquette, titre, children }: { etiquette: string; titre: string; children?: ReactNode }) {
  return (
    <header className="em-entete">
      <p className="em-etiquette">{etiquette}</p>
      <h2 className="em-titre-1" aria-label={titre}>
        <span aria-hidden="true">
          {titre.split(" ").map((mot, i) => (
            <Fragment key={i}>
              <span className="v2-mot">{mot}</span>{" "}
            </Fragment>
          ))}
        </span>
      </h2>
      {children && <p className="em-chapeau">{children}</p>}
    </header>
  );
}
