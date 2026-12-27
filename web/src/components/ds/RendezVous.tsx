"use client";

import { useState } from "react";
import { RESERVATION } from "@/data/site";
import { Fleche } from "./Bouton";

// Aperçu de la prise de rendez-vous, en bas de l'accueil. Le calendrier vient de Calendly, un service tiers qui pose ses
// propres cookies : il ne se charge qu'au clic. Tant que la personne ne l'a pas demandé, la page ne fait appel à aucun tiers
// (c'est ce qu'annonce la page Cookies). Sans JavaScript, le bouton reste un lien vers Calendly.
// Le titre et la durée sont ceux de la page Calendly.
export function RendezVous() {
  const [ouvert, ouvrir] = useState(false);

  if (ouvert)
    return (
      <div className="em-carte v2-rdv v2-rdv--ouvert">
        <iframe ref={(cadre) => cadre?.focus()} src={`${RESERVATION}?embed_type=Inline`} title="Calendrier de prise de rendez-vous, fourni par Calendly" />
      </div>
    );

  return (
    <div className="em-carte v2-rdv">
      <p className="em-titre-3">Découverte de votre projet</p>
      <p className="em-corps">30&nbsp;min en visio, sans engagement.</p>
      <a
        className="em-btn em-btn--primaire"
        href={RESERVATION}
        onClick={(e) => {
          e.preventDefault();
          ouvrir(true);
        }}
      >
        Afficher les créneaux
        <span className="em-btn__puce">
          <Fleche />
        </span>
      </a>
      <p className="em-legende">Le calendrier est fourni par Calendly. Il se charge quand vous cliquez.</p>
    </div>
  );
}
