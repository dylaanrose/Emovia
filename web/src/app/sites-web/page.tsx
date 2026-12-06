import type { Metadata } from "next";
import { BoutonAppel } from "@/components/ds/Bouton";
import { Offres } from "@/components/offres/Offres";
import { Calque, ScrollFilm } from "@/components/scroll/ScrollFilm";
import { OFFRES } from "@/data/offres";
import { euros, minimum } from "@/lib/prix";

const prixMin = euros(minimum(["vitrine", "tunnel"]));

export const metadata: Metadata = {
  title: "Création de site vitrine et tunnel de vente dans le Bas-Rhin",
  description: `Site vitrine ou tunnel de vente à partir de ${prixMin} : image de marque, maquette, développement, mise en ligne et référencement compris. Audit de votre site offert.`,
};

// Page en construction. Le film est une séquence d'essai (v0) : le vrai film de l'ordinateur arrive au lot 5,
// les sections illustrées au lot 6.
export default function SitesWeb() {
  return (
    <>
      <ScrollFilm dossier="/films/sites-web-v0" images={96} imagesMobile={48} alt="Séquence d’essai : capture du site Eclipsia.">
        <Calque de={-1} a={0.28}>
          <p className="em-etiquette em-etiquette--image">Sites web et tunnels de vente</p>
          <h1 className="em-affichage" style={{ maxWidth: "14ch" }}>
            Un site à la hauteur de votre travail.
          </h1>
          <p className="em-chapeau" style={{ color: "var(--encre)" }}>
            Site vitrine ou tunnel de vente, conçu pour votre activité. Image de marque, maquette, développement, mise en ligne et
            référencement&nbsp;: tout est compris, à partir de {prixMin}.
          </p>
          <div className="em-ouverture__actions">
            <BoutonAppel />
            <a className="em-btn em-btn--secondaire em-btn--simple" href="#offres">
              Voir les offres et les prix
            </a>
          </div>
        </Calque>
        <Calque de={0.42} a={0.8}>
          <p className="em-titre-2" style={{ maxWidth: "22ch" }}>
            Vous avez déjà un site&nbsp;? Son audit est offert, avec un compte rendu sous 48&nbsp;h.
          </p>
        </Calque>
      </ScrollFilm>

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
