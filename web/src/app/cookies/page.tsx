import type { Metadata } from "next";
import { Article, PageLegale } from "@/components/ds/PageLegale";

export const metadata: Metadata = { title: "Politique des cookies", alternates: { canonical: "/cookies" } };

// Reprise de la page d'agoria.io, ramenée à la réalité de ce site : aucun cookie déposé, donc aucun bandeau.
export default function Cookies() {
  return (
    <PageLegale titre="Politique des cookies">
      <Article titre="1. Qu’est-ce qu’un cookie&nbsp;?">
        <p className="em-corps">
          Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur, tablette, mobile) lors de la visite d’un site web. Il permet
          de stocker des informations relatives à votre navigation.
        </p>
      </Article>

      <Article titre="2. Les cookies que nous utilisons">
        <p className="em-corps">
          Ce site ne dépose aucun cookie sur votre terminal&nbsp;: ni cookie de mesure d’audience, ni cookie publicitaire, ni cookie de réseau
          social. Les polices, les images et les vidéos sont servies par le site lui-même, sans service tiers. C’est pourquoi aucun bandeau de
          consentement ne s’affiche.
        </p>
        <p className="em-corps">
          Une seule exception, à votre demande&nbsp;: en bas de la page d’accueil, le calendrier de prise de rendez-vous est fourni par Calendly.
          Il ne se charge que si vous cliquez sur «&nbsp;Afficher les créneaux&nbsp;». Calendly peut alors déposer ses propres cookies et vous
          présente son propre choix.
        </p>
      </Article>

      <Article titre="3. Gestion des cookies">
        <p className="em-corps">
          Vous pouvez à tout moment configurer votre navigateur pour bloquer ou supprimer les cookies. Ce réglage ne change rien à l’utilisation
          de ce site.
        </p>
      </Article>

      <Article titre="4. Si cela change">
        <p className="em-corps">
          Si un outil de mesure d’audience est ajouté un jour, cette page sera mise à jour et votre consentement sera recueilli au préalable par
          un bandeau. Ces cookies auraient une durée de vie maximale de 13 mois, au terme de laquelle votre consentement serait à nouveau recueilli.
        </p>
      </Article>
    </PageLegale>
  );
}
