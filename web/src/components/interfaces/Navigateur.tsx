import Image from "next/image";
import type { ReactNode } from "react";

// Une fenêtre de navigateur aux couleurs d'Emovia : trois points, une adresse, puis l'écran.
// Elle ne copie l'habillage d'aucun navigateur existant. Tout ce qu'elle contient se mesure en cqi
// (centièmes de sa largeur) : la même illustration tient dans une carte ou en grand.
type Props = { adresse: ReactNode; outils?: ReactNode; className?: string; children: ReactNode };

export function Navigateur({ adresse, outils, className = "", children }: Props) {
  return (
    <div className={`v2-navig ${className}`}>
      <div className="v2-navig__barre" aria-hidden="true">
        <span className="v2-navig__points" />
        <span className="v2-navig__adresse">{adresse}</span>
        <span className="v2-navig__outils">{outils}</span>
      </div>
      <div className="v2-navig__ecran">{children}</div>
    </div>
  );
}

// Les vraies captures des sites réalisés (public/realisations). Jamais d'image générée ici.
const CAPTURES = {
  ceremonia: "Page d’accueil du site Ceremonia",
  fitbyval: "Page d’accueil du site FITBYVAL",
  eclipsia: "Page d’accueil du site Eclipsia",
};

// decor : la capture sert de simple photo dans une illustration, elle n'est pas annoncée aux lecteurs d'écran.
export function Capture({ nom, decor, sizes = "(max-width: 768px) 90vw, 45vw" }: { nom: keyof typeof CAPTURES; decor?: boolean; sizes?: string }) {
  return <Image src={`/realisations/${nom}.webp`} alt={decor ? "" : CAPTURES[nom]} fill sizes={sizes} style={{ objectFit: "cover" }} />;
}

// Les photos d'exemple (public/exemples), générées avec Higgsfield : celles qu'aurait le client d'exemple de la page.
// Toujours décoratives (alt vide) et toujours dans un cadre étiqueté « Exemple » : jamais présentées comme des réalisations.
// tot : la photo est en haut de page, elle se charge sans attendre.
type Photo = { src: string; sizes?: string; tot?: boolean };

export function Exemple({ src, sizes = "(max-width: 1080px) 92vw, 45vw", tot }: Photo) {
  return (
    <Image src={`/exemples/${src}.webp`} alt="" fill sizes={sizes} loading={tot ? "eager" : "lazy"} fetchPriority={tot ? "high" : "auto"} style={{ objectFit: "cover" }} />
  );
}

// Une boucle vidéo d'exemple : sa première image, puis la vidéo par-dessus quand le composant Boucle la lance.
// Jamais d'autoPlay : sans Boucle (carte de l'accueil, mouvement réduit, sans JavaScript), seule l'image est chargée.
export function Clip(photo: Photo) {
  return (
    <>
      <Exemple {...photo} />
      <video className="v2-clip" src={`/exemples/${photo.src}.mp4`} muted loop playsInline preload="none" disableRemotePlayback tabIndex={-1} />
    </>
  );
}

export const MarqueExemple = () => <span className="em-etiquette">Exemple</span>;
