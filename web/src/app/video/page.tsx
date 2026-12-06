import type { Metadata } from "next";
import { BoutonAppel } from "@/components/ds/Bouton";
import { CartePrestation, Faq, Illustration, Piliers, Solutions, type Prestation } from "@/components/ds/Blocs";
import { Entete } from "@/components/ds/Entete";
import { Contact } from "@/components/ds/Pied";
import { Montage, Survol, VueDuCiel } from "@/components/interfaces/Video";
import { Offres } from "@/components/offres/Offres";
import { Scene } from "@/components/scroll/Scene";
import { Calque, ScrollFilm } from "@/components/scroll/ScrollFilm";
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

// Images générées (Higgsfield) : l'outil pour le motion design, un exemple de vue du ciel étiqueté « Exemple » pour le drone. Aucune n'est une réalisation.
const PRESTATIONS: Prestation[] = [
  {
    nom: "Motion design",
    pour: "Pour expliquer ce qui ne se filme pas.",
    points: ["Une idée par vidéo, dite simplement", "À vos couleurs, avec votre ton", "Sous-titrée, lisible sans le son"],
    choix: "Pour un service, une méthode, une offre nouvelle.",
    visuel: (
      <Illustration
        src="/illustrations/video-motion.webp"
        alt="Un poste de motion design : à l’écran, des formes animées et une ligne de temps avec ses images clés."
        className="em-media--m"
      />
    ),
  },
  {
    nom: "Drone immobilier",
    pour: "Pour donner envie de visiter.",
    points: ["Photos et vidéo, au sol et vues du ciel", "Tout est retouché et monté, prêt à publier", "Format portrait et format paysage pour vos réseaux"],
    choix: "Pour une annonce qui se remarque et un mandat qui se signe.",
    visuel: <VueDuCiel />,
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
      <ScrollFilm
        dossier="/films/video-v1"
        images={158}
        alt="Un appareil photo dans la pénombre ; au fond de son objectif, le diaphragme laisse passer une lueur ambrée."
      >
        <Calque de={-1} a={0.18}>
          <p className="em-etiquette em-etiquette--image">Motion design et drone</p>
          <h1 className="em-affichage">Ce que vous faites mérite d’être vu.</h1>
          <p className="em-chapeau">
            Une vidéo animée pour expliquer votre offre, un tournage au drone pour vendre un bien. Tout est compris, du scénario aux formats
            pour vos réseaux, à partir de {prixMin}.
          </p>
          <div className="em-ouverture__actions max-md:hidden">
            <BoutonAppel />
            <a className="em-btn em-btn--secondaire em-btn--simple" href="#offres">
              Voir les offres et les prix
            </a>
          </div>
        </Calque>
        <Calque de={0.5} a={0.84} centre>
          <p className="em-titre-2" style={{ maxWidth: "22ch", textWrap: "balance" }}>
            Expliquer ce qui ne se filme pas. Donner envie de visiter.
          </p>
        </Calque>
      </ScrollFilm>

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
