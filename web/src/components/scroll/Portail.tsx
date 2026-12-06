import { tracerLogo } from "@/components/ds/trace-logo";

// Le portail de l'accueil : un rideau de la couleur du fond, percé du trou du o, avec le logo par-dessus.
// Au défilement, le CSS (.v2-portail dans globals.css) grossit le tout autour du centre du o jusqu'à ce que
// le trou dépasse l'écran : on passe à travers. C'est un tracé, donc net à toutes les tailles.
// À placer dans un <ScrollFilm>, dont il lit la variable --p. Sans mode film, il n'est pas affiché.

const COTE = 23425; // côté du dessin en unités du logo : à l'échelle 1, le logo en occupe un cinquième

export function Portail() {
  const { traces, creux } = tracerLogo();
  return (
    <svg className="v2-portail" viewBox={`${-COTE / 2} ${-COTE / 2} ${COTE} ${COTE}`} aria-hidden="true">
      {/* L'origine du dessin est le centre du o : c'est autour d'elle que le CSS grossit ce groupe. */}
      <g className="v2-portail__zoom">
        <g transform={`translate(${-creux.cx} ${-creux.cy})`}>
          {/* Le rideau déborde largement du dessin : il couvre l'écran même à la plus petite échelle. */}
          <path
            className="v2-portail__rideau"
            fillRule="evenodd"
            d={`M${creux.cx - COTE} ${creux.cy - COTE}h${2 * COTE}v${2 * COTE}h${-2 * COTE}Z${creux.d}`}
          />
          {traces.map((t) => (
            <path key={t.n} className={t.transform ? undefined : "v2-portail__o"} fillRule="evenodd" fill="currentColor" transform={t.transform} d={t.d} />
          ))}
        </g>
      </g>
    </svg>
  );
}
