// Coordonnées et navigation : lues par l'en-tête, le pied de page et les pages.

// Adresse publique du site : base des canoniques, du plan du site et des aperçus de partage.
export const SITE = "https://www.emoviagence.com";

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
