import type { Metadata } from "next";
import Link from "next/link";
import { Article, PageLegale } from "@/components/ds/PageLegale";
import { adresse, EDITEUR } from "@/data/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Les données recueillies par le formulaire de contact d’Emovia : leur usage, leur durée de conservation, vos droits et la manière de les exercer.",
  ...adresse("/confidentialite"),
};

const Email = () => (
  <a className="em-lien" href={`mailto:${EDITEUR.email}`}>
    {EDITEUR.email}
  </a>
);

// Reprise de la politique d'agoria.io, ramenée à ce que fait vraiment ce site : un formulaire de contact, rien d'autre.
export default function Confidentialite() {
  return (
    <PageLegale titre="Politique de confidentialité">
      <Article titre="1. Collecte des informations">
        <p className="em-corps">
          Ce site ne recueille des données personnelles que par son formulaire de contact&nbsp;: votre nom, votre adresse e-mail, les sujets qui
          vous intéressent et votre message, ainsi que votre téléphone et le nom de votre entreprise si vous les indiquez.
        </p>
        <p className="em-corps">
          Le responsable de ce traitement est Emovia, {EDITEUR.adresse}, représentée par {EDITEUR.directeur}.
        </p>
      </Article>

      <Article titre="2. Utilisation des informations">
        <p className="em-corps">
          Vos informations servent à répondre à votre demande de contact et, si vous devenez client, à suivre la relation commerciale. Elles ne
          servent ni à de la publicité, ni à l’envoi d’une newsletter.
        </p>
        <p className="em-corps">
          La prise de rendez-vous se fait sur Calendly, un service tiers&nbsp;: les informations que vous y saisissez sont traitées selon sa
          propre politique de confidentialité.
        </p>
      </Article>

      <Article titre="3. Protection des données">
        <p className="em-corps">
          Le site est servi en connexion chiffrée (HTTPS). Le formulaire n’enregistre rien sur le site&nbsp;: votre message est transmis par e-mail
          à Emovia. Il passe pour cela par deux prestataires techniques, l’hébergeur du site (Vercel) et le service d’envoi d’e-mails. Vos données
          ne sont ni vendues ni cédées à des tiers.
        </p>
        <p className="em-corps">
          Les données d’une demande de contact sont conservées au plus 3 ans après le dernier échange, sauf obligation légale de les garder plus
          longtemps (factures).
        </p>
      </Article>

      <Article titre="4. Cookies">
        <p className="em-corps">
          Le site lui-même ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience. Le calendrier de rendez-vous de la page
          d’accueil, fourni par Calendly, peut déposer les siens. Le détail figure dans la{" "}
          <Link className="em-lien" href="/cookies">
            politique des cookies
          </Link>
          .
        </p>
      </Article>

      <Article titre="5. Vos droits">
        <p className="em-corps">
          Vous disposez d’un droit d’accès, de modification ou de suppression de vos données personnelles. Pour toute demande, écrivez à{" "}
          <Email />. Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).
        </p>
      </Article>

      <Article titre="6. Contact">
        <p className="em-corps">
          Pour toute question concernant cette politique de confidentialité, vous pouvez écrire à <Email />.
        </p>
      </Article>
    </PageLegale>
  );
}
