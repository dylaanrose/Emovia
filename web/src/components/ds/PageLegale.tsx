import type { ReactNode } from "react";
import { Contact } from "@/components/ds/Pied";

// Gabarit commun aux pages légales : titre centré, puis le texte en colonne de lecture.
export const PageLegale = ({ titre, children }: { titre: string; children: ReactNode }) => (
  <>
    <article className="v2-conteneur flex flex-col gap-12">
      <header className="v2-ouverture">
        <h1 className="v2-ouverture__titre">{titre}</h1>
      </header>
      <div className="v2-lecture flex flex-col gap-12">
        {children}
        <p className="em-legende">Dernière mise à jour&nbsp;: 27 décembre 2026.</p>
      </div>
    </article>
    <Contact />
  </>
);

export const Article = ({ titre, children }: { titre: string; children: ReactNode }) => (
  <section className="flex flex-col gap-3">
    <h2 className="em-titre-3">{titre}</h2>
    {children}
  </section>
);
