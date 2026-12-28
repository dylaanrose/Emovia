import type { Metadata } from "next";
import Link from "next/link";
import { Article, PageLegale } from "@/components/ds/PageLegale";
import { adresse, EDITEUR } from "@/data/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site www.emoviagence.com : éditeur, hébergement, nom de domaine et propriété intellectuelle.",
  ...adresse("/mentions-legales"),
};

export default function MentionsLegales() {
  return (
    <PageLegale titre="Mentions légales">
      <Article titre="1. Éditeur du site">
        <p className="em-corps">
          Ce site est édité par Emovia, micro-entreprise immatriculée au Registre du Commerce et des Sociétés (RCS) de Paris.
        </p>
        <p className="em-corps">
          SIRET&nbsp;: {EDITEUR.siret}
          <br />
          TVA non applicable, article 293 B du CGI
          <br />
          Siège social&nbsp;: {EDITEUR.adresse}
          <br />
          Directeur de la publication&nbsp;: {EDITEUR.directeur}
          <br />
          Téléphone&nbsp;:{" "}
          <a className="em-lien" href={`tel:+33${EDITEUR.telephone.replaceAll(" ", "").slice(1)}`}>
            {EDITEUR.telephone}
          </a>
          <br />
          E-mail&nbsp;:{" "}
          <a className="em-lien" href={`mailto:${EDITEUR.email}`}>
            {EDITEUR.email}
          </a>
        </p>
      </Article>

      <Article titre="2. Hébergement et nom de domaine">
        <p className="em-corps">
          Ce site est hébergé par&nbsp;:
          <br />
          Vercel Inc.
          <br />
          440 N Barranca Avenue #4133
          <br />
          Covina, CA 91723, États-Unis
          <br />
          vercel.com
        </p>
        <p className="em-corps">
          Son nom de domaine est enregistré auprès de&nbsp;:
          <br />
          IONOS SARL
          <br />
          7, place de la Gare, BP 70109
          <br />
          57200 Sarreguemines Cedex
          <br />
          Téléphone&nbsp;: 0970 808 911
        </p>
      </Article>

      <Article titre="3. Propriété intellectuelle">
        <p className="em-corps">
          L’ensemble du contenu de ce site (textes, images, vidéos, etc.) est protégé par le droit d’auteur. Toute reproduction ou représentation,
          totale ou partielle, par quelque procédé que ce soit, sans l’autorisation expresse d’Emovia est interdite et constituerait une
          contrefaçon.
        </p>
      </Article>

      <Article titre="4. Données personnelles et cookies">
        <p className="em-corps">
          Le traitement de vos données est décrit dans la{" "}
          <Link className="em-lien" href="/confidentialite">
            politique de confidentialité
          </Link>
          , et l’usage des cookies dans la{" "}
          <Link className="em-lien" href="/cookies">
            politique des cookies
          </Link>
          . Les prestations sont régies par les{" "}
          <Link className="em-lien" href="/cgv">
            conditions générales de vente
          </Link>
          .
        </p>
      </Article>
    </PageLegale>
  );
}
