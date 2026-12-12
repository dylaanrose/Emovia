import { Fragment, type CSSProperties, type ReactNode } from "react";

// Un texte découpé en mots, pour les animer l'un après l'autre. --n : le rang du mot (lu par « Lecture » dans globals.css).
export function Mots({ texte }: { texte: string }) {
  return texte.split(" ").map((mot, i) => (
    <Fragment key={i}>
      <span className="v2-mot" style={{ "--n": i } as CSSProperties}>
        {mot}
      </span>{" "}
    </Fragment>
  ));
}

// L'en-tête d'une section, centré : le titre, et une phrase d'introduction facultative.
// Le titre est découpé en mots pour qu'ils entrent l'un après l'autre au défilement (composant Mouvement).
// Les lecteurs d'écran lisent le titre d'un seul tenant (aria-label), pas mot à mot.
export function Entete({ titre, children }: { titre: string; children?: ReactNode }) {
  return (
    <header className="em-entete em-entete--centre">
      <h2 className="em-titre-1" aria-label={titre}>
        <span aria-hidden="true">
          <Mots texte={titre} />
        </span>
      </h2>
      {children && <p className="em-chapeau">{children}</p>}
    </header>
  );
}
