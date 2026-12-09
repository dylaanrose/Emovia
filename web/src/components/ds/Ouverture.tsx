import type { CSSProperties, ReactNode } from "react";
import { BoutonAppel } from "./Bouton";
import { tracerLogo } from "./trace-logo";

// Le haut de chaque page, partout la même structure : étiquette, titre, chapeau, deux boutons, mention, visuel.
// Sur l'accueil (`logo`), le nom en grand tient lieu de visuel. Mise en page : « Ouverture » dans globals.css.
type Props = {
  etiquette: string;
  titre: ReactNode;
  chapeau: ReactNode;
  lien?: { href: string; texte: string }; // le second bouton, à côté de « Réserver un appel »
  mention?: ReactNode;
  visuel?: ReactNode;
  logo?: boolean;
};

export function Ouverture({ etiquette, titre, chapeau, lien, mention, visuel, logo }: Props) {
  return (
    <section className={`v2-conteneur v2-ouverture${logo ? " v2-ouverture--logo" : ""}${visuel ? " v2-ouverture--visuel" : ""}`}>
      <p className="em-etiquette">{etiquette}</p>
      {logo && (
        <div className="v2-ouverture__logo">
          <GrandLogo />
        </div>
      )}
      <h1 className="v2-ouverture__titre">{titre}</h1>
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
      {visuel && <div className="v2-ouverture__visuel">{visuel}</div>}
    </section>
  );
}

// Le logo, avec un o qui s'anime : au chargement c'est un rond, qui s'étire en pilule et pousse « via ».
// Le o est fait de deux demi-ronds reliés par deux barres. Seules des transformations bougent (les barres s'allongent,
// le demi-rond droit et « via » glissent), pour que l'animation joue aussi sur Safari. Au repos : le logo étiré.
function GrandLogo() {
  const { viewBox, traces, o } = tracerLogo();
  const r = o.h / 2;
  const gauche = o.x + r; // centres des deux demi-ronds
  const droite = o.x + o.l - r;
  // Chaque demi-rond se prolonge de 24 unités sous les barres (2 px sur téléphone) : sans ce recouvrement,
  // le lissage des bords laisse un filet visible à la jonction des pièces.
  const demi = (cx: number, sens: 0 | 1) => {
    const bout = cx + (sens ? -24 : 24);
    return `M${bout} ${o.y}H${cx}A${r} ${r} 0 0 ${sens} ${cx} ${o.y + o.h}H${bout}V${o.y + o.h - o.t}H${cx}A${r - o.t} ${r - o.t} 0 0 ${1 - sens} ${cx} ${o.y + o.t}H${bout}Z`;
  };
  const rang = traces.findIndex((t) => t.n === "o");
  const lettre = (t: (typeof traces)[number]) => <path key={t.n} fill="currentColor" transform={t.transform} d={t.d} />;
  const barre = (y: number) => <rect className="v2-grandlogo__barre" x={gauche} y={y} width={droite - gauche} height={o.t} />;

  return (
    <svg
      className="v2-grandlogo"
      viewBox={viewBox}
      role="img"
      aria-label="Emovia"
      style={{ "--avance": `${gauche - droite}px` } as CSSProperties}
    >
      {traces.slice(0, rang).map(lettre)}
      <g className="v2-grandlogo__o">
        <path d={demi(gauche, 0)} />
        {barre(o.y)}
        {barre(o.y + o.h - o.t)}
        <path className="v2-grandlogo__suite" d={demi(droite, 1)} />
      </g>
      <g className="v2-grandlogo__suite">{traces.slice(rang + 1).map(lettre)}</g>
    </svg>
  );
}
