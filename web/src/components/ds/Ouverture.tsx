import type { ReactNode } from "react";
import { BoutonAppel } from "./Bouton";
import { Logo } from "./Logo";

// Le haut de chaque page, partout la même structure : étiquette, titre, chapeau, deux boutons, mention, visuel.
// Sur l'accueil (`logo`), le nom en grand ouvre seul la page : il en est le titre, et l'accroche vient plus bas.
// Mise en page : « Ouverture » dans globals.css.
type Texte = {
  titre: ReactNode;
  chapeau: ReactNode;
  lien?: { href: string; texte: string }; // le second bouton, à côté de « Réserver un appel »
  mention?: ReactNode;
};
type Props = Partial<Texte> & { etiquette: string; visuel?: ReactNode; logo?: boolean };

export function Ouverture({ etiquette, titre, chapeau, lien, mention, visuel, logo }: Props) {
  return (
    <section className={`v2-conteneur v2-ouverture${logo ? " v2-ouverture--logo" : ""}${visuel ? " v2-ouverture--visuel" : ""}`}>
      <p className="em-etiquette">{etiquette}</p>
      {logo && (
        <h1 className="v2-ouverture__logo">
          <Logo className="v2-grandlogo" />
          <span className="sr-only"> Agency&nbsp;: sites web, vidéo, communication et automatisation IA dans le Bas-Rhin</span>
        </h1>
      )}
      {titre && <Accroche titre={titre} chapeau={chapeau} lien={lien} mention={mention} />}
      {visuel && <div className="v2-ouverture__visuel">{visuel}</div>}
    </section>
  );
}

// Le titre et sa suite (chapeau, boutons, mention). Dans une ouverture, c'est le titre de la page ;
// repris seul plus bas (accueil, après la FAQ), c'est un titre de section (`Titre="h2"`).
export function Accroche({ titre, chapeau, lien, mention, Titre = "h1" }: Texte & { Titre?: "h1" | "h2" }) {
  return (
    <>
      <Titre className="v2-ouverture__titre">{titre}</Titre>
      <div className="v2-ouverture__suite">
        <p className="em-chapeau">{chapeau}</p>
        <div className="em-ouverture__actions">
          {/* Sous 1081px, le bouton d'appel est dans la barre du bas (BarreActionMobile). */}
          <BoutonAppel className="max-lg:hidden" />
          {lien && (
            <a className="em-btn em-btn--secondaire em-btn--simple" href={lien.href}>
              {lien.texte}
            </a>
          )}
        </div>
        {mention && <p className="em-legende">{mention}</p>}
      </div>
    </>
  );
}
