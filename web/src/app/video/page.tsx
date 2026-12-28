import type { Metadata } from "next";
import { CartePrestation, Etapes, Faq, Piliers, Solutions, type Prestation } from "@/components/ds/Blocs";
import { ArticlesLies } from "@/components/ds/CarteArticle";
import { Entete } from "@/components/ds/Entete";
import { Ouverture } from "@/components/ds/Ouverture";
import { Contact } from "@/components/ds/Pied";
import { Boucle } from "@/components/interfaces/Boucle";
import { Film, Formats, Montage, RegieMeinau, Survol, Visite } from "@/components/interfaces/Video";
import { Offres } from "@/components/offres/Offres";
import { Scene } from "@/components/scroll/Scene";
import { euros, minimum } from "@/lib/prix";
import { typo } from "@/lib/typo";
import { adresse } from "@/data/site";

const prixMin = euros(minimum(["motion", "drone"]));

export const metadata: Metadata = {
  ...adresse("/video"),
  title: "Vidéo motion design et drone immobilier dans le Bas-Rhin",
  description: `Vidéo animée à partir de ${euros(minimum(["motion"]))}, photos et vidéo immobilières au drone à partir de ${euros(minimum(["drone"]))} le bien. Retouche, montage et formats pour vos réseaux compris.`,
};

const SITUATIONS = [
  { titre: "Votre offre ne s’explique pas en une phrase.", texte: "Une vidéo animée la fait comprendre en trente secondes, sans jargon." },
  { titre: "Vous avez un bien à vendre.", texte: "Des photos soignées et un film vu du ciel donnent envie de visiter." },
  { titre: "Votre lieu se raconte mal en photo.", texte: "Un tournage au drone montre l’ensemble : un bâtiment, un chantier, un domaine, un stade." },
];

// Motion design : le film de présentation d'Emovia. Drone : une image du vrai tournage de la Meinau.
const PRESTATIONS: Prestation[] = [
  {
    nom: "Motion design",
    pour: "Pour expliquer ce qui ne se filme pas.",
    points: ["Une idée par vidéo, dite simplement", "À vos couleurs, avec votre ton", "Sous-titrée, lisible sans le son"],
    choix: "Pour un service, une méthode, une offre nouvelle.",
    visuel: <Film sizes="(max-width: 768px) 92vw, 45vw" />,
  },
  {
    nom: "Drone immobilier",
    pour: "Pour donner envie de visiter.",
    points: ["Photos et vidéo, au sol et vues du ciel", "Tout est retouché et monté, prêt à publier", "Format portrait et format paysage pour vos réseaux"],
    choix: "Pour une annonce qui se remarque et un mandat qui se signe.",
    visuel: <Formats />,
  },
];

// La fabrication d'une vidéo en motion design, étape par étape. Chaque texte reprend ce que les formules promettent
// (data/offres.ts : intention, scénario, animation, son, livraison) : ne rien y ajouter qui n'y figure pas.
const FABRICATION = [
  ["Intention", "Le message, le public et l’endroit où la vidéo sera vue. Tout part de ce que vous expliquez pendant l’appel."],
  ["Script", "Le texte de la vidéo, rédigé à partir de vos éléments. Vous le relisez et vous le validez."],
  ["Storyboard", "La vidéo dessinée plan par plan. Vous validez le déroulé et le rythme avant la première animation."],
  ["Direction artistique", "Vos couleurs, vos typographies, le style des pictogrammes."],
  ["Animation", "Chaque plan est mis en mouvement. Vous recevez une première version et vous la corrigez."],
  ["Son", "Une musique, et des bruitages selon la formule, calés sur l’image. La voix off est en option."],
  ["Livraison", "Vos fichiers en paysage et en portrait, sous-titrés, prêts pour votre site et vos réseaux."],
];

const METHODE = [
  ["Échange", "Trente minutes pour définir ce que la vidéo doit montrer, et à qui."],
  ["Conception", "Vous validez le script et le storyboard, ou la date et le déroulé du tournage."],
  ["Production", "Animation ou tournage, puis montage. Vous voyez une première version et vous la corrigez."],
  ["Diffusion", "Vous recevez vos fichiers, prêts pour votre site, vos annonces et vos réseaux."],
];

const PLUS_LOIN = [
  { href: "/sites-web", titre: "Sites web", texte: "Un site ou une page de vente où votre vidéo est vue." },
  { href: "/communication", titre: "Communication digitale", texte: "Des publications régulières qui diffusent votre vidéo." },
];

const FAQ = [
  ["Dois-je écrire le texte de la vidéo ?", "Non. Vous expliquez votre offre pendant l’appel. Le script vous est proposé, et vous le validez avant l’animation."],
  [
    "Que comprend le prix pour un bien immobilier ?",
    "Tout : photos et vidéos au sol et au drone, retouche, montage, et formats pour vos réseaux.",
  ],
  ["Peut-on faire voler un drone partout ?", "Non. Certaines zones sont réglementées. La faisabilité du vol est vérifiée avant le tournage."],
  ["Et s’il pleut le jour du tournage ?", "Le tournage est reporté à une autre date."],
  ["Les fichiers m’appartiennent-ils ?", "Oui. Les vidéos et photos livrées sont à vous, pour tous vos supports."],
];

export default function Video() {
  return (
    <>
      <Ouverture
        sujet="Vidéo motion design et drone immobilier"
        titre="Ce que vous faites mérite d’être vu."
        chapeau={
          <>
            Une vidéo animée pour expliquer votre offre, un tournage au drone pour vendre un bien. Scénario, montage et formats compris, à partir
            de {prixMin}.
          </>
        }
        lien={{ href: "#offres", texte: "Voir les offres et les prix" }}
        visuel={
          <Boucle className="v2-boucle--lecture v2-boucle--film" son>
            <RegieMeinau film />
          </Boucle>
        }
      />

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Quand une vidéo fait la différence." />
        <Piliers items={SITUATIONS} />
      </section>

      <section id="prestations" className="v2-conteneur v2-bloc">
        <Entete titre={typo("Expliquer ou montrer : quelle vidéo vous faut-il ?")} />
        <Scene className="v2-deux">
          {PRESTATIONS.map((p) => (
            <CartePrestation key={p.nom} {...p} />
          ))}
        </Scene>
      </section>

      <section id="fabrication" className="v2-conteneur v2-bloc">
        <Entete titre="Comment se fabrique une vidéo en motion design." />
        {/* Le trait ambre descend le long des sept étapes ; chacune s'allume quand il l'atteint. */}
        <Scene className="v2-fil v2-fil--colonne" debut="top 80%" fin="bottom 60%">
          <Etapes items={FABRICATION} />
        </Scene>
      </section>

      {/* Le drone traverse la page dans la marge entre deux sections, puis se pose sur le contact. Ici, il annonce ce qu'il filme. */}
      <Survol />

      <Visite />

      <section id="offres" data-theme="jour" className="em-section v2-section">
        <div className="v2-conteneur flex flex-col gap-16">
          <Entete titre="Des prix annoncés avant le premier appel." />
          <Offres series={["motion", "drone"]} />
        </div>
      </section>

      <Survol className="v2-survol--retour" />

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Quatre rendez-vous. Vous validez à chacun." />
        {/* Les quatre rendez-vous, une étape à la fois, pendant qu'une vidéo se fabrique dans la fenêtre (les plans de la Meinau). */}
        <Montage etapes={METHODE} />
      </section>

      <Survol />

      <section className="v2-conteneur v2-bloc">
        <Entete titre="À combiner avec votre vidéo." />
        <Solutions items={PLUS_LOIN} />
      </section>

      <Survol className="v2-survol--retour" />

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Questions fréquentes." />
        <Faq items={FAQ} />
      </section>

      <Survol className="v2-survol--pose" />

      <ArticlesLies cat="video" />

      <Contact titre="Trente minutes pour cadrer votre vidéo.">
        Sans engagement.
      </Contact>
    </>
  );
}
