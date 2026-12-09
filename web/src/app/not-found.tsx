import type { Metadata } from "next";
import Link from "next/link";
import { Contact } from "@/components/ds/Pied";

export const metadata: Metadata = { title: "Page introuvable" };

export default function Introuvable() {
  return (
    <>
      <section className="v2-conteneur v2-ouverture">
        <p className="em-etiquette">Erreur 404</p>
        <h1 className="v2-ouverture__titre">Cette page n’existe pas encore.</h1>
        <div className="v2-ouverture__suite">
          <p className="em-chapeau">Le site est en cours de refonte. Revenez à l’accueil pour continuer.</p>
          <Link className="em-btn em-btn--secondaire em-btn--simple" href="/">
            Revenir à l’accueil
          </Link>
        </div>
      </section>
      <Contact />
    </>
  );
}
