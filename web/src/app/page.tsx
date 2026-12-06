import Link from "next/link";
import { BoutonAppel } from "@/components/ds/Bouton";
import { Contact } from "@/components/ds/Pied";
import { euros, minimum } from "@/lib/prix";

// Ouverture provisoire : le portail o et l'atelier arrivent au lot 7.
export default function Accueil() {
  return (
    <>
      <section className="v2-conteneur flex flex-col items-start gap-8">
        <h1 className="em-affichage" style={{ maxWidth: "16ch" }}>
          Votre travail mérite d’être vu, compris et choisi.
        </h1>
        <p className="em-chapeau">
          Sites web, vidéo, communication et automatisation IA pour les entreprises du Bas-Rhin. Un seul interlocuteur, des prix annoncés, à
          partir de {euros(minimum())}.
        </p>
        <div className="em-ouverture__actions">
          <BoutonAppel />
          <Link className="em-btn em-btn--secondaire em-btn--simple" href="/planche-orange">
            Voir la planche des oranges
          </Link>
        </div>
        <p className="em-etiquette em-etiquette--etat">Accueil en construction</p>
      </section>
      <Contact />
    </>
  );
}
