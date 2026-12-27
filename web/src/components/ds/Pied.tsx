import Link from "next/link";
import type { ReactNode } from "react";
import { APPEL, EMAIL, LIEN_APPEL, PAGES, SERVICES } from "@/data/site";
import { BoutonAppel, Fleche } from "./Bouton";
import { Logo } from "./Logo";

// Sans adresse e-mail publiée, on envoie vers le formulaire de la page Contact.
const email = EMAIL ? <a href={`mailto:${EMAIL}`}>{EMAIL}</a> : <Link href="/contact">Écrire un message</Link>;

// Le bandeau de contact ferme chaque page : c'est la cible de tous les liens « #contact ».
// Sans propriété, il porte le texte de l'accueil ; chaque page service donne le sien.
type ContactProps = { titre?: string; children?: ReactNode; action?: ReactNode };

export function Contact({
  titre = "Trente minutes pour faire le point.",
  children = <>Votre activité, votre objectif et la formule qui convient. Sans engagement.</>,
  action = EMAIL ? (
    <span className="em-corps-s">{email}</span>
  ) : (
    <Link className="em-lien" href="/contact">
      Écrire un message <Fleche />
    </Link>
  ),
}: ContactProps) {
  return (
    <section id="contact" className="v2-conteneur v2-contact" aria-labelledby="contact-titre">
      <div className="em-bandeau">
        <svg className="em-bandeau__anneau" viewBox="0 0 170 100" aria-hidden="true">
          <path
            fillRule="evenodd"
            fill="currentColor"
            d="M50 0H120A50 50 0 0 1 120 100H50A50 50 0 0 1 50 0ZM50 28.4H120A21.6 21.6 0 0 1 120 71.6H50A21.6 21.6 0 0 1 50 28.4Z"
          />
        </svg>
        <h2 id="contact-titre" className="em-titre-1" style={{ maxWidth: "16ch" }}>
          {titre}
        </h2>
        <p className="em-chapeau">{children}</p>
        <div className="em-bandeau__actions">
          <BoutonAppel />
          {action}
        </div>
      </div>
    </section>
  );
}

export function PiedDePage() {
  return (
    <footer className="em-pied v2-conteneur">
      <div>
        <Logo />
        <p className="em-corps-s">Sites web, vidéo, communication digitale et automatisation IA.</p>
      </div>
      <nav aria-label="Pied de page">
        <h3>Navigation</h3>
        <ul>
          <li>
            <Link href="/">Accueil</Link>
          </li>
          {PAGES.map(({ href, nom }) => (
            <li key={href}>
              <Link href={href}>{nom}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <h3>Expertises</h3>
        <ul>
          {SERVICES.map(({ href, nom }) => (
            <li key={href}>
              <Link href={href}>{nom}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3>Contact</h3>
        <ul>
          <li className="em-corps-s">{email}</li>
          <li>
            <a className="em-lien" href={LIEN_APPEL}>
              {APPEL} <Fleche />
            </a>
          </li>
        </ul>
      </div>
      <div className="em-pied__bas">
        <p className="em-legende">© 2026 Emovia Agency. Tous droits réservés.</p>
        <ul>
          <li>
            <Link href="/mentions-legales">Mentions légales</Link>
          </li>
          <li>
            <Link href="/cgv">CGV</Link>
          </li>
          <li>
            <Link href="/confidentialite">Confidentialité</Link>
          </li>
          <li>
            <Link href="/cookies">Cookies</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

// Sur téléphone et tablette, le bouton reste à portée de pouce (il n'est plus dans l'en-tête).
export function BarreActionMobile() {
  return (
    <div className="em-barre v2-barre">
      <BoutonAppel className="em-btn--large" />
    </div>
  );
}
