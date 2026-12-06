import type { Metadata } from "next";
import { BoutonAppel } from "@/components/ds/Bouton";
import { Offres } from "@/components/offres/Offres";
import { OFFRES } from "@/data/offres";
import { euros, minimum } from "@/lib/prix";

const prixMin = euros(minimum(["vitrine", "tunnel"]));

export const metadata: Metadata = {
  title: "Création de site vitrine et tunnel de vente dans le Bas-Rhin",
  description: `Site vitrine ou tunnel de vente à partir de ${prixMin} : image de marque, maquette, développement, mise en ligne et référencement compris. Audit de votre site offert.`,
};

// Page en construction : l'entrée dans l'ordinateur (lots 4 et 5) et les sections illustrées (lot 6) viendront s'insérer ici.
export default function SitesWeb() {
  return (
    <>
      <section className="v2-conteneur flex flex-col items-start gap-8">
        <p className="em-etiquette">Sites web et tunnels de vente</p>
        <h1 className="em-affichage" style={{ maxWidth: "14ch" }}>
          Un site à la hauteur de votre travail.
        </h1>
        <p className="em-chapeau">
          Site vitrine ou tunnel de vente, conçu pour votre activité. Image de marque, maquette, développement, mise en ligne et
          référencement&nbsp;: tout est compris, à partir de {prixMin}.
        </p>
        <div className="em-ouverture__actions">
          <BoutonAppel />
          <a className="em-btn em-btn--secondaire em-btn--simple" href="#offres">
            Voir les offres et les prix
          </a>
        </div>
        <p className="em-corps-s">Vous avez déjà un site&nbsp;? Son audit est offert, avec un compte rendu sous 48&nbsp;h.</p>
      </section>

      <section id="offres" data-theme="jour" className="em-section v2-section">
        <div className="v2-conteneur flex flex-col gap-16">
          <header className="em-entete">
            <p className="em-etiquette">Offres et prix</p>
            <h2 className="em-titre-1">Des prix annoncés avant le premier appel.</h2>
            <p className="em-chapeau">
              Les trois formules suivent les mêmes cinq étapes. Ce qui change, c’est la profondeur de chacune. Le devis final dépend du nombre
              de pages et des contenus à créer.
            </p>
          </header>
          <Offres series={["vitrine", "tunnel"]} />
          <div className="flex flex-col gap-3">
            <p className="em-corps-s">
              <strong>Non compris&nbsp;:</strong> {OFFRES.nonCompris}
            </p>
            <p className="em-corps-s">
              <strong>Options&nbsp;:</strong> page supplémentaire {euros(OFFRES.pageSupplementaire)}, hébergement et maintenance à partir de{" "}
              {euros(OFFRES.maintenanceParMois)} par mois, création ou refonte du logo sur devis.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
