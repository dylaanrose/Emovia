// Coordonnées et navigation : lues par l'en-tête, le pied de page et les pages.

// Adresse publique du site : base des canoniques, du plan du site et des aperçus de partage.
export const SITE = "https://www.emoviagence.com";

// Aperçu de partage commun à toutes les pages. L'image est app/opengraph-image.jpg : Next ne la reprend d'elle-même
// que pour l'accueil, une page qui déclare `openGraph` doit la nommer (son texte : app/opengraph-image.alt.txt).
export const PARTAGE = {
  siteName: "Emovia Agency",
  locale: "fr_FR",
  type: "website" as const,
  images: [
    {
      url: "/opengraph-image.jpg",
      width: 1200,
      height: 630,
      alt: "Emovia : votre visibilité à 360°. Sites web, vidéo, réseaux sociaux et automatisation IA dans le Bas-Rhin, devant une vue au drone du stade de la Meinau la nuit.",
    },
  ],
};

// L'adresse d'une page, dans ses métadonnées : sa canonique et l'adresse de son aperçu de partage, toujours la même.
// Une page qui déclare `openGraph` remplace celui du layout en entier : d'où la reprise de PARTAGE ici.
export const adresse = <T extends object>(chemin: string, partage?: T) => ({
  alternates: { canonical: chemin },
  openGraph: { ...PARTAGE, url: chemin, ...partage },
});

export const RESERVATION = "https://calendly.com/emovia/decouverte"; // prise de rendez-vous, sur Calendly
export const EMAIL = "studio@emoviagence.com";

// Tous les boutons « Réserver un appel » mènent au calendrier en bas de l'accueil (section #rendez-vous), pour réserver sans quitter le site.
export const LIEN_APPEL = "/#rendez-vous";
export const APPEL = "Réserver un appel de 30\u00a0min";

export const SERVICES = [
  { href: "/sites-web", nom: "Sites web" },
  { href: "/video", nom: "Vidéo" },
  { href: "/communication", nom: "Communication digitale" },
  { href: "/automatisation-ia", nom: "Automatisation IA" },
];

export const PAGES = [
  { href: "/a-propos", nom: "À propos" },
  { href: "/blog", nom: "Blog" }, { href: "/contact", nom: "Contact" },
];

// Éditeur du site : mentions reprises de l'ancien site agoria.io, inchangées (Dylan, 27 décembre 2026).
export const EDITEUR = {
  siret: "88120338400030",
  adresse: "60 rue François Ier, 75008 Paris",
  directeur: "Dylan Rosé",
  telephone: "06 27 80 33 39",
  email: EMAIL,
};
