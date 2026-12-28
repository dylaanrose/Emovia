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
  crescendeau: "Page d’accueil du site Crescend’eau",
  "crescendeau-travail": "Section « Avant, après » du site Crescend’eau",
  "crescendeau-contact": "Formulaire de demande de devis du site Crescend’eau",
};

export function Capture({ nom, sizes = "(max-width: 768px) 90vw, 45vw" }: { nom: keyof typeof CAPTURES; sizes?: string }) {
  return <Image src={`/realisations/${nom}.webp`} alt={CAPTURES[nom]} fill sizes={sizes} style={{ objectFit: "cover" }} />;
}

// Le même site, sur plusieurs écrans de haut : la page défile dans sa fenêtre (.v2-rea__page dans globals.css).
// tot : la page est en haut de l'écran, elle se charge sans attendre.
type PageProps = { nom: keyof typeof CAPTURES; hauteur: number; sizes: string; tot?: boolean };
export function Page({ nom, hauteur, sizes, tot }: PageProps) {
  return (
    <Image
      className="v2-rea__page"
      src={`/realisations/${nom}-page.webp`}
      alt={CAPTURES[nom]}
      width={1440}
      height={hauteur}
      sizes={sizes}
      loading={tot ? "eager" : "lazy"}
      fetchPriority={tot ? "high" : "auto"}
    />
  );
}

// Les photos d'exemple (public/exemples) : celles qu'aurait le client d'exemple de la page. Origine et licence : SOURCES-VISUELS.md.
// Toujours décoratives (alt vide) et toujours dans un cadre étiqueté « Exemple » : jamais présentées comme des réalisations.
// tot : la photo est en haut de page, elle se charge sans attendre.
type Photo = { src: string; sizes?: string; tot?: boolean; alt?: string }; // alt : seulement pour un vrai travail d'Emovia

export function Exemple({ src, sizes = "(max-width: 1080px) 92vw, 45vw", tot, alt = "" }: Photo) {
  return (
    <Image src={`/exemples/${src}.webp`} alt={alt} fill sizes={sizes} loading={tot ? "eager" : "lazy"} fetchPriority={tot ? "high" : "auto"} style={{ objectFit: "cover" }} />
  );
}

// Une boucle vidéo d'exemple : sa première image, puis la vidéo par-dessus quand le composant Boucle la lance.
// Jamais d'autoPlay : sans Boucle (carte de l'accueil, mouvement réduit, sans JavaScript), seule l'image est chargée.
// leger : il existe une version plus petite pour téléphone (« -m »).
export function Clip({ leger, ...photo }: Photo & { leger?: boolean }) {
  return (
    <>
      <Exemple {...photo} />
      <video className="v2-clip" muted loop playsInline preload="none" disableRemotePlayback tabIndex={-1}>
        {leger && <source src={`/exemples/${photo.src}-m.mp4`} type="video/mp4" media="(max-width: 768px)" />}
        <source src={`/exemples/${photo.src}.mp4`} type="video/mp4" />
      </video>
    </>
  );
}

export const MarqueExemple = () => <span className="em-etiquette">Exemple</span>;
