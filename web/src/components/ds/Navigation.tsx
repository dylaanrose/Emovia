"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { PAGES, SERVICES } from "@/data/site";
import { BoutonAppel, Fleche } from "./Bouton";
import { Logo } from "./Logo";

// Les deux panneaux (Services, menu mobile) sont des popovers natifs : le navigateur gère
// l'ouverture au clavier, Échap, le clic à côté et le retour du focus sur le bouton.
// Il reste à refermer le panneau quand on suit un lien, car l'en-tête n'est pas rechargé.
const fermer = (e: MouseEvent<HTMLElement>) => {
  if ((e.target as Element).closest("a")) e.currentTarget.hidePopover();
};

export function Navigation() {
  const chemin = usePathname();
  const courant = (href: string) => (chemin === href ? ("page" as const) : undefined);

  const lienMenu = ({ href, nom }: { href: string; nom: string }) => (
    <li key={href}>
      <Link className="em-menu__lien" href={href} aria-current={courant(href)}>
        {nom} <Fleche />
      </Link>
    </li>
  );

  return (
    <header className="v2-tete">
      <nav className="em-nav" aria-label="Principale">
        <Link className="em-nav__logo" href="/" aria-label="Emovia, accueil">
          <Logo />
        </Link>
        <ul className="em-nav__liens">
          <li>
            <Link className="em-nav__lien" href="/" aria-current={courant("/")}>
              Accueil
            </Link>
          </li>
          <li>
            <button className="em-nav__lien" type="button" popoverTarget="nav-services">
              Services
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 6l4 4 4-4" />
              </svg>
            </button>
          </li>
          {PAGES.map(({ href, nom }) => (
            <li key={href}>
              <Link className="em-nav__lien" href={href} aria-current={courant(href)}>
                {nom}
              </Link>
            </li>
          ))}
          <li>
            <a className="em-nav__lien" href="#contact">
              Contact
            </a>
          </li>
        </ul>
        <BoutonAppel className="em-btn--s v2-tete__appel" />
        <button className="em-btn em-btn--secondaire em-btn--simple em-btn--s v2-tete__menu" type="button" popoverTarget="nav-menu">
          Menu
        </button>
      </nav>

      <div id="nav-services" popover="auto" className="em-menu v2-tete__panneau" onClick={fermer}>
        <ul className="em-menu__liens">{SERVICES.map(lienMenu)}</ul>
      </div>

      <div id="nav-menu" popover="auto" className="em-menu v2-tete__panneau" onClick={fermer}>
        <ul className="em-menu__liens">
          {[{ href: "/", nom: "Accueil" }, ...SERVICES, ...PAGES].map(lienMenu)}
          <li>
            <a className="em-menu__lien" href="#contact">
              Contact <Fleche />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
