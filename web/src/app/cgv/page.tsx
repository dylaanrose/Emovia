import type { Metadata } from "next";
import Link from "next/link";
import { Article, PageLegale } from "@/components/ds/PageLegale";
import { adresse } from "@/data/site";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description:
    "Conditions générales de vente d’Emovia : services, commande et devis, paiement, délais, validation des livrables, garanties et protection des données.",
  ...adresse("/cgv"),
};

// Reprises des CGV d'agoria.io. Ajouts : vidéo, communication digitale, et les conditions déjà écrites sur les pages de service.
export default function Cgv() {
  return (
    <PageLegale titre="Conditions générales de vente">
      <Article titre="1. Services proposés">
        <p className="em-corps">
          Emovia propose des services de création de site web et de tunnel de vente, de vidéo (motion design, prise de
          vue au drone et caméra stabilisée), de communication digitale (création et publication de contenus sur vos réseaux sociaux) et
          d’automatisation IA. Les présentes conditions s’appliquent à l’ensemble de ces prestations.
        </p>
        <p className="em-corps">
          Les tarifs en vigueur figurent sur la page de chaque service. TVA non applicable, article 293 B du CGI. Le prix définitif est celui du
          devis.
        </p>
      </Article>

      <Article titre="2. Processus de commande">
        <p className="em-corps">
          La collaboration débute par un appel de 30 minutes, sans engagement, pour faire le point sur votre présence en ligne et analyser vos
          besoins. Une proposition détaillée vous est ensuite présentée sous forme de devis. Le projet est validé à l’acceptation du devis.
        </p>
      </Article>

      <Article titre="3. Conditions financières">
        <p className="em-corps">
          Pour une prestation ponctuelle (site web, vidéo, automatisation), le paiement s’effectue après la livraison du produit final. Une facture
          est émise et le règlement doit être effectué dans un délai de deux semaines. Tout retard de paiement entraînera des pénalités de 10&nbsp;%
          du montant total.
        </p>
        <p className="em-corps">
          Pour une prestation mensuelle (communication digitale, suivi d’une automatisation), le rythme de facturation est indiqué sur le devis.
        </p>
        <p className="em-corps">
          Ne sont pas compris dans les tarifs&nbsp;: le budget publicitaire et la gestion des publicités, les abonnements aux outils reliés par
          une automatisation, ainsi que les options proposées sur devis (voix off, rédaction complète des textes, prises de vue pour un site).
        </p>
      </Article>

      <Article titre="4. Délais et modalités d’exécution">
        <p className="em-corps">
          Pour un site web, le délai maximum d’exécution et de livraison est fixé à 6 semaines à partir de la validation du projet et de la
          réception de vos contenus. Pour les autres prestations, le délai est indiqué sur le devis.
        </p>
        <p className="em-corps">
          Un vol de drone n’a lieu que là où il est autorisé&nbsp;: la faisabilité est vérifiée avant le tournage. En cas de pluie, le tournage est
          reporté à une autre date.
        </p>
      </Article>

      <Article titre="5. Validation et propriété des livrables">
        <p className="em-corps">
          Sites web&nbsp;: vous validez le moodboard avant la maquette. Le site, le nom de domaine et les contenus sont à votre nom.
        </p>
        <p className="em-corps">
          Vidéo&nbsp;: le script vous est proposé et vous le validez avant l’animation. Les vidéos et photos livrées vous appartiennent, pour tous
          vos supports.
        </p>
        <p className="em-corps">
          Communication digitale&nbsp;: vous validez le calendrier du mois. Rien n’est publié sans votre accord.
        </p>
        <p className="em-corps">
          Automatisation IA&nbsp;: les outils vous sont présentés avant la mise en place, et le montant de leur abonnement vous est indiqué. Rien
          n’est installé sans votre accord.
        </p>
      </Article>

      <Article titre="6. Garanties et responsabilités">
        <p className="em-corps">
          Emovia est couverte par une assurance Responsabilité Civile Professionnelle (N°RCPH278371808) qui garantit les conséquences pécuniaires de
          la responsabilité civile professionnelle. Cette garantie s’applique en cas de dommages causés aux tiers dans le cadre de ses activités.
        </p>
        <p className="em-corps">
          En communication digitale, les chiffres sont suivis chaque mois, sans promesse de résultat garanti.
        </p>
      </Article>

      <Article titre="7. Protection des données">
        <p className="em-corps">
          Le traitement des données personnelles est décrit dans la{" "}
          <Link className="em-lien" href="/confidentialite">
            politique de confidentialité
          </Link>
          . Les données collectées sont utilisées uniquement dans le cadre de la relation commerciale. Elles ne sont ni vendues ni cédées à des
          tiers.
        </p>
      </Article>

      <Article titre="8. Droit applicable et litiges">
        <p className="em-corps">
          Les présentes CGV sont soumises au droit français. En cas de litige, une solution amiable sera recherchée avant toute action judiciaire.
          À défaut, les tribunaux de Paris seront seuls compétents.
        </p>
      </Article>
    </PageLegale>
  );
}
