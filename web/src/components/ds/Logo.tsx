import type { CSSProperties } from "react";
import { tracerLogo } from "./trace-logo";

// Le mot « emovia », le o étiré en pilule. Le o est fait de deux demi-ronds reliés par deux barres : pour l'étirer,
// seules des transformations bougent (les barres s'allongent, le demi-rond droit et « via » glissent), ce qui joue
// aussi sur Safari. --avance est la longueur des barres (ce dont le o s'allonge entre le rond et la pilule),
// --barre la part de la largeur du logo qu'elles occupent. Le o porte data-o pour le teinter.
// Les mouvements (survol, chargement du grand logo) sont dans globals.css, à « Logo ».
// rideau : sur l'accueil, un fond percé du creux du o, qui cache ce qui attend derrière (voir « Passage » dans globals.css).
export function Logo({ etirement, rideau, className = "em-logo" }: { etirement?: number; rideau?: boolean; className?: string }) {
  const { viewBox, traces, o } = tracerLogo(etirement);
  const r = o.h / 2;
  const gauche = o.x + r; // centres des deux demi-ronds
  const droite = o.x + o.l - r;
  // Chaque demi-rond se prolonge de 24 unités sous les barres (2 px sur téléphone) : sans ce recouvrement,
  // le lissage des bords laisse un filet visible à la jonction des pièces.
  const demi = (cx: number, sens: 0 | 1) => {
    const bout = cx + (sens ? -24 : 24);
    return `M${bout} ${o.y}H${cx}A${r} ${r} 0 0 ${sens} ${cx} ${o.y + o.h}H${bout}V${o.y + o.h - o.t}H${cx}A${r - o.t} ${r - o.t} 0 0 ${1 - sens} ${cx} ${o.y + o.t}H${bout}Z`;
  };
  const creux = `M${gauche} ${o.y + o.t}H${droite}A${r - o.t} ${r - o.t} 0 0 1 ${droite} ${o.y + o.h - o.t}H${gauche}A${r - o.t} ${r - o.t} 0 0 1 ${gauche} ${o.y + o.t}Z`;
  const rang = traces.findIndex((t) => t.n === "o");
  const lettre = (t: (typeof traces)[number]) => <path key={t.n} fill="currentColor" transform={t.transform} d={t.d} />;
  const barre = (y: number) => <rect className="v2-logo__barre" x={gauche} y={y} width={droite - gauche} height={o.t} />;

  return (
    <svg className={`v2-logo ${className}`} viewBox={viewBox} role="img" aria-label="Emovia" style={{ "--avance": `${gauche - droite}px`, "--barre": (droite - gauche) / Number(viewBox.split(" ")[2]) } as CSSProperties}>
      {rideau && <path className="v2-logo__rideau" fillRule="evenodd" d={`M-12000 -12000H17000V13000H-12000Z${creux}`} />}
      {traces.slice(0, rang).map(lettre)}
      <g data-o fill="currentColor">
        <path d={demi(gauche, 0)} />
        {barre(o.y)}
        {barre(o.y + o.h - o.t)}
        <path className="v2-logo__suite" d={demi(droite, 1)} />
      </g>
      <g className="v2-logo__suite">{traces.slice(rang + 1).map(lettre)}</g>
    </svg>
  );
}
