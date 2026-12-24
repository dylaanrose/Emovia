// Coordonnées et navigation : lues par l'en-tête, le pied de page et les pages.

export const RESERVATION = ""; // lien de prise de rendez-vous, à fournir
export const EMAIL = ""; // à fournir

// Tant que le lien de réservation manque, le bouton mène au bandeau de contact de la page.
export const LIEN_APPEL = RESERVATION || "#contact";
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
