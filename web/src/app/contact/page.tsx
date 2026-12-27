import type { Metadata } from "next";
import Image from "next/image";
import { BoutonAppel } from "@/components/ds/Bouton";
import { EMAIL, RESERVATION } from "@/data/site";
import { Formulaire } from "./Formulaire";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description:
    "Écrivez à Emovia Agency : quelques lignes sur votre projet de site web, de vidéo, de communication digitale ou d’automatisation IA. Dylan Rosé vous répond par e-mail.",
};

// Pas d'Ouverture ici : son bouton d'appel ferait doublon avec le formulaire, juste en dessous.
export default function PageContact() {
  return (
    <>
      <header className="v2-conteneur v2-ouverture">
        <h1 className="v2-ouverture__titre">Parlons de votre projet.</h1>
        <div className="v2-ouverture__suite">
          <p className="em-chapeau">Quelques lignes sur votre activité et ce que vous cherchez. Dylan vous répond par e-mail.</p>
        </div>
      </header>

      {/* id="contact" : les boutons « Réserver un appel » de la page mènent ici tant que le lien de réservation manque. */}
      <section id="contact" className="v2-conteneur v2-ecrire" aria-label="Formulaire de contact">
        <Formulaire />
        <aside className="v2-ecrire__cote">
          <div className="v2-ecrire__qui">
            <Image src="/dylan.webp" alt="" width={1440} height={1800} sizes="72px" />
            <p>
              <strong>Dylan Rosé</strong>
              <span className="em-corps-s">Votre interlocuteur chez Emovia</span>
            </p>
          </div>
          <h2 className="em-titre-4">Après votre message</h2>
          <p className="em-corps">
            Dylan vous propose un appel de 30&nbsp;min. Vous expliquez votre activité et ce que vous voulez obtenir. Vous repartez avec la formule
            adaptée et son prix. Sans engagement.
          </p>
          {RESERVATION && <BoutonAppel />}
          {EMAIL && (
            <p className="em-corps-s">
              Vous préférez l’e-mail&nbsp;? <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          )}
        </aside>
      </section>
    </>
  );
}
