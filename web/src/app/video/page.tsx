import type { Metadata } from "next";
import { CartePrestation, Faq, Piliers, Solutions, type Prestation } from "@/components/ds/Blocs";
import { Entete } from "@/components/ds/Entete";
import { Ouverture } from "@/components/ds/Ouverture";
import { Contact } from "@/components/ds/Pied";
import { Boucle } from "@/components/interfaces/Boucle";
import { ImagesCles, Montage, Regie, Survol, VueDuCiel } from "@/components/interfaces/Video";
import { Offres } from "@/components/offres/Offres";
import { Scene } from "@/components/scroll/Scene";
import { combinaison, euros, minimum } from "@/lib/prix";
import { typo } from "@/lib/typo";

const prixMin = euros(minimum(["motion", "drone"]));
const lot = combinaison("tunnelVideo");

export const metadata: Metadata = {
  title: "Vidéo motion design et drone immobilier dans le Bas-Rhin",
  description: `Vidéo animée à partir de ${euros(minimum(["motion"]))}, photos et vidéo immobilières au drone à partir de ${euros(minimum(["drone"]))} le bien. Retouche, montage et formats pour vos réseaux compris.`,
};

const SITUATIONS = [
  { titre: "Votre offre ne s’explique pas en une phrase.", texte: "Une vidéo animée la fait comprendre en trente secondes, sans jargon." },
  { titre: "Vous avez un bien à vendre.", texte: "Des photos soignées et un film vu du ciel donnent envie de visiter avant même d’avoir lu l’annonce." },
  { titre: "Votre lieu se raconte mal en photo.", texte: "Un tournage au drone montre l’ensemble : un bâtiment, un chantier, un domaine, un stade." },
];

// Motion design : une animation dessinée en CSS. Drone : une vue du ciel générée (Higgsfield), étiquetée « Exemple ». Aucune n'est une réalisation.
const PRESTATIONS: Prestation[] = [
  {
    nom: "Motion design",
    pour: "Pour expliquer ce qui ne se filme pas.",
    points: ["Une idée par vidéo, dite simplement", "À vos couleurs, avec votre ton", "Sous-titrée, lisible sans le son"],
    choix: "Pour un service, une méthode, une offre nouvelle.",
    visuel: (
      <Boucle>
        <ImagesCles />
      </Boucle>
    ),
  },
  {
    nom: "Drone immobilier",
    pour: "Pour donner envie de visiter.",
    points: ["Photos et vidéo, au sol et vues du ciel", "Tout est retouché et monté, prêt à publier", "Format portrait et format paysage pour vos réseaux"],
    choix: "Pour une annonce qui se remarque et un mandat qui se signe.",
    visuel: (
      <Boucle>
        <VueDuCiel />
      </Boucle>
    ),
  },
];

const METHODE = [
  ["Échange", "Trente minutes pour définir ce que la vidéo doit montrer, et à qui."],
  ["Conception", "Vous validez le script et le storyboard, ou la date et le déroulé du tournage."],
  ["Production", "Animation ou tournage, puis montage. Vous voyez une première version et vous la corrigez."],
  ["Diffusion", "Vous recevez vos fichiers, prêts pour votre site, vos annonces et vos réseaux."],
];

const PLUS_LOIN = [
  { href: "/sites-web#offres", titre: "Tunnel et vidéo", texte: `Tunnel Vente et vidéo de 30 secondes : ${euros(lot.prix)} au lieu de ${euros(lot.avant)}.` },
  { href: "/sites-web", titre: "Site et vidéo", texte: "Voir la page Sites web" },
  { href: "/communication", titre: "Communication avec tournage", texte: "Voir la page Communication digitale" },
];

const FAQ = [
  ["Dois-je écrire le texte de la vidéo ?", "Non. Vous expliquez votre offre pendant l’appel. Le script vous est proposé, et vous le validez avant l’animation."],
  [
    "Que comprend le prix pour un bien immobilier ?",
    "Tout : les photos et les vidéos, au sol et au drone, la retouche, le montage, et les formats portrait et paysage pour vos réseaux sociaux.",
  ],
  ["Peut-on faire voler un drone partout ?", "Non. Certaines zones sont réglementées. La faisabilité du vol est vérifiée avant le tournage."],
  ["Et s’il pleut le jour du tournage ?", "Le tournage est reporté à une autre date."],
  ["Les fichiers m’appartiennent-ils ?", "Oui. Les vidéos et photos livrées sont à vous, pour tous vos supports."],
];

export default function Video() {
  return (
    <>
      <Ouverture
        etiquette="Motion design et drone"
        titre="Ce que vous faites mérite d’être vu."
        chapeau={
          <>
            Une vidéo animée pour expliquer votre offre, un tournage au drone pour vendre un bien. Tout est compris, du scénario aux formats
            pour vos réseaux, à partir de {prixMin}.
          </>
        }
        lien={{ href: "#offres", texte: "Voir les offres et les prix" }}
        mention="Expliquer ce qui ne se filme pas. Donner envie de visiter."
        visuel={
          <Boucle className="v2-boucle--lecture">
            <Regie tot />
          </Boucle>
        }
      />

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="Trois situations" titre="Trois situations où une vidéo fait la différence." />
        <Piliers items={SITUATIONS} />
      </section>

      <section id="prestations" className="v2-conteneur v2-bloc">
        <Entete etiquette="Expliquer ou montrer" titre={typo("Expliquer ou montrer : quelle vidéo vous faut-il ?")} />
        <Scene className="v2-deux">
          {PRESTATIONS.map((p) => (
            <CartePrestation key={p.nom} {...p} />
          ))}
        </Scene>
      </section>

      {/* Le drone traverse la page dans la marge entre deux sections, puis se pose sur le contact. */}
      <Survol />

      <section id="offres" data-theme="jour" className="em-section v2-section">
        <div className="v2-conteneur flex flex-col gap-16">
          <Entete etiquette="Offres et prix" titre="Des prix annoncés avant le premier appel.">
            Chaque prix dit ce qu’il comprend. Pas de supplément caché.
          </Entete>
          <Offres series={["motion", "drone"]} />
        </div>
      </section>

      <Survol className="v2-survol--retour" />

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="Méthode" titre="Quatre rendez-vous. Vous validez à chacun." />
        {/* Les quatre rendez-vous, une étape à la fois, pendant qu'une vidéo d'exemple se fabrique dans la fenêtre. */}
        <Montage etapes={METHODE} />
      </section>

      <Survol />

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="Pour aller plus loin" titre="Une vidéo sert mieux sur une page faite pour elle.">
          Votre vidéo peut ouvrir votre site, porter votre page de vente ou nourrir vos publications du mois.
        </Entete>
        <Solutions items={PLUS_LOIN} />
      </section>

      <Survol className="v2-survol--retour" />

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="FAQ" titre="Questions fréquentes." />
        <Faq items={FAQ} />
      </section>

      <Survol className="v2-survol--pose" />

      <Contact titre="Trente minutes pour cadrer votre vidéo.">
        Au programme&nbsp;: ce que vous voulez montrer, à qui, et la formule qui convient. Sans engagement.
      </Contact>
    </>
  );
}
