import type { Metadata } from "next";
import { Contact } from "@/components/ds/Pied";

export const metadata: Metadata = { title: "Mentions légales" };

const AFournir = ({ quoi }: { quoi: string }) => (
  <p className="em-corps flex flex-wrap items-center gap-3">
    {quoi} <span className="em-etiquette em-etiquette--etat">à fournir</span>
  </p>
);

export default function MentionsLegales() {
  return (
    <>
      <article className="v2-conteneur flex flex-col gap-12">
        <header className="v2-ouverture">
          <h1 className="v2-ouverture__titre">Mentions légales</h1>
        </header>

        {/* Le texte, en colonne de lecture sous le titre centré. */}
        <div className="v2-lecture flex flex-col gap-12">
          <section className="flex flex-col gap-3">
            <h2 className="em-titre-3">Éditeur du site</h2>
            <p className="em-corps">Emovia Agency</p>
            <AFournir quoi="Raison sociale" />
            <AFournir quoi="Forme juridique" />
            <AFournir quoi="Siret" />
            <AFournir quoi="Adresse" />
            <AFournir quoi="E-mail" />
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="em-titre-3">Directeur de la publication</h2>
            <p className="em-corps">Dylan Rosé</p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="em-titre-3">Hébergement</h2>
            <AFournir quoi="Hébergeur" />
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="em-titre-3">Propriété intellectuelle</h2>
            <p className="em-corps">
              L’ensemble du contenu de ce site (textes, images, graphismes, logo) est la propriété exclusive d’Emovia Agency. Toute reproduction,
              représentation ou diffusion sans autorisation préalable est interdite.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="em-titre-3">Données personnelles</h2>
            <p className="em-corps">
              Ce site ne collecte pas de données personnelles en dehors des informations transmises volontairement via le formulaire de contact. Ces
              données ne sont utilisées qu’à des fins de réponse à votre demande et ne sont pas cédées à des tiers. Conformément au RGPD, vous
              disposez d’un droit d’accès, de rectification et de suppression de vos données.
            </p>
          </section>
        </div>
      </article>
      <Contact />
    </>
  );
}
