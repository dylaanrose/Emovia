import type { CSSProperties, ReactNode } from "react";
import { Scene } from "@/components/scroll/Scene";
import { MarqueExemple, Navigateur } from "./Navigateur";

// Une scène « pas à pas » : la liste des étapes à gauche, une fenêtre à droite. Pendant le défilement, la scène reste
// à l'écran et montre une étape à la fois : son texte, et le calque de même rang dans la fenêtre.
// Les enfants sont les calques (className « v2-chantier__calque », style rang(i)), un par étape, dans l'ordre.
// Au repos (sans JavaScript ou en mouvement réduit) : toute la liste, et le dernier calque dans son état fini.

export const rang = (i: number) => ({ "--i": i }) as CSSProperties;

type Props = {
  etapes: ReactNode[][]; // [titre, texte] pour chaque étape
  adresse: ReactNode; // ce qu'affiche la barre de la fenêtre
  className?: string;
  children: ReactNode;
};

export function PasAPas({ etapes, adresse, className = "", children }: Props) {
  return (
    <Scene className={`v2-chantier ${className}`} debut="top top" fin="bottom bottom">
      {/* --pas : la part du défilement que prend une étape. */}
      <div className="v2-chantier__cadre" style={{ "--pas": 1 / etapes.length } as CSSProperties}>
        <div className="v2-chantier__texte">
          <ol className="em-etapes v2-chantier__etapes">
            {etapes.map(([titre, texte], i) => (
              <li key={i} className="em-etape" style={rang(i)}>
                <h3 className="em-titre-3">{titre}</h3>
                <p className="em-corps-s">{texte}</p>
              </li>
            ))}
          </ol>
          <div className="v2-chantier__jalons" aria-hidden="true" />
        </div>
        <Navigateur className="v2-chantier__ecran" adresse={adresse} outils={<MarqueExemple />}>
          <div aria-hidden="true">{children}</div>
        </Navigateur>
      </div>
    </Scene>
  );
}
