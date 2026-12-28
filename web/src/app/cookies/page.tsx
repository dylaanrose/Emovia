import type { Metadata } from "next";
import { Article, PageLegale } from "@/components/ds/PageLegale";
import { adresse } from "@/data/site";

export const metadata: Metadata = {
  title: "Politique des cookies",
  description: "Le site d’Emovia ne dépose aucun cookie. Seul le calendrier de rendez-vous de l’accueil, fourni par Calendly, peut déposer les siens.",
  ...adresse("/cookies"),
};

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
          Le site lui-même ne dépose aucun cookie sur votre terminal&nbsp;: ni cookie de mesure d’audience, ni cookie publicitaire, ni cookie de
          réseau social. Les polices, les images et les vidéos sont servies par le site lui-même.
        </p>
        <p className="em-corps">
          Une exception&nbsp;: en bas de la page d’accueil, le calendrier de prise de rendez-vous est fourni par Calendly, un service tiers. Il se
          charge quand vous approchez du bas de la page. Calendly dépose alors les cookies nécessaires à son fonctionnement et vous demande votre
          accord, dans le calendrier, pour ses cookies facultatifs. Le site n’affiche donc pas de bandeau de consentement à lui&nbsp;: celui de
          Calendly s’affiche dans le calendrier.
        </p>
      </Article>

      <Article titre="3. Gestion des cookies">
        <p className="em-corps">
          Vous pouvez à tout moment configurer votre navigateur pour bloquer ou supprimer les cookies. Le site reste lisible sans
          cookie.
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
