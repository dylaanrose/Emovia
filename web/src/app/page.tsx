import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { BoutonAppel, Fleche } from "@/components/ds/Bouton";
import { Bande, Etapes, Faq, Piliers, Portrait } from "@/components/ds/Blocs";
import { Entete } from "@/components/ds/Entete";
import { Accroche, Ouverture } from "@/components/ds/Ouverture";
import { Contact } from "@/components/ds/Pied";
import { Demande } from "@/components/interfaces/Automatisation";
import { Boucle } from "@/components/interfaces/Boucle";
import { Fil } from "@/components/interfaces/Communication";
import { Capture, Exemple, Navigateur } from "@/components/interfaces/Navigateur";
import { Realisations } from "@/components/interfaces/Realisations";
import { Film, RegieMeinau } from "@/components/interfaces/Video";
import { Portail } from "@/components/scroll/Portail";
import { Scene } from "@/components/scroll/Scene";
import type { CleSerie } from "@/data/offres";
import { RESERVATION } from "@/data/site";
import { euros, minimum } from "@/lib/prix";
import { typo } from "@/lib/typo";

// Titre et description viennent du layout ; la page ne déclare que sa propre adresse.
export const metadata: Metadata = { alternates: { canonical: "/" } };

// Accueil. Le nom en grand ouvre seul la page ; au défilement, on entre dans son o et les expertises sont au bout (Portail).
// Après elles viennent les engagements et les réalisations ; l'accroche (titre, chapeau, boutons) vient après la FAQ. Les textes viennent de la V1.

// `photo` : le métier d'exemple du service, en fond de tout le panneau. Le texte est posé dessus, sur une plaque de verre.
// `visuel`, posé dessus aussi : l'illustration qui ouvre la page du service, en miniature.
// Elle est à l'arrêt (sans composant Boucle) et joue sa boucle au survol du panneau (« Panneaux » dans globals.css).
// Sites web n'a pas de photo de métier : son fond est le mur des quatre sites livrés (realisations/mur-sombre.webp), flou.
// `joue` : le visuel est le film de présentation, avec ses boutons (son, pause). Le panneau n'est alors pas un lien d'un seul
// bloc (un bouton ne va pas dans un lien) : seul « Voir les formules » l'est.
type Expertise = {
  href: string;
  nom: string;
  series: CleSerie[];
  periode?: string;
  accroche: string;
  texte: string;
  photo?: string;
  visuel: ReactNode;
  joue?: boolean;
};

const EXPERTISES: Expertise[] = [
  {
    href: "/sites-web",
    nom: "Sites web",
    series: ["vitrine", "tunnel"],
    accroche: "Un site à la hauteur de votre travail.",
    texte: "Site vitrine et tunnel de vente. Image de marque, maquette, mise en ligne et référencement compris.",
    visuel: (
      <Navigateur adresse="eclipsiagence.fr">
        <Capture nom="eclipsia" sizes="(max-width: 1080px) 92vw, 560px" />
      </Navigateur>
    ),
  },
  {
    href: "/video",
    nom: "Vidéo",
    series: ["drone"],
    accroche: "Ce que vous faites mérite d’être vu.",
    texte: "Prise de vue au drone et caméra stabilisée. Montage et formats pour vos réseaux compris.",
    photo: "meinau/facade-nuit",
    visuel: <RegieMeinau />,
  },
  // Le motion design a son panneau, après la vidéo : le film de présentation d'Emovia y joue dans sa fenêtre.
  // Fond : la première image du film. Textes repris de la carte « Motion design » de la page Vidéo.
  {
    href: "/video#offres",
    nom: "Motion design",
    series: ["motion"],
    accroche: "Pour expliquer ce qui ne se filme pas.",
    texte: "Une idée par vidéo, dite simplement, à vos couleurs. Sous-titrée, lisible sans le son.",
    photo: "emovia/ouverture",
    joue: true,
    visuel: (
      <Navigateur adresse="film-emovia.mp4">
        <Film sizes="(max-width: 1080px) 92vw, 560px" />
      </Navigateur>
    ),
  },
  {
    href: "/communication",
    nom: "Communication digitale",
    series: ["comm"],
    periode: "par mois",
    accroche: "Votre savoir-faire, visible chaque semaine.",
    texte: "Vos publications créées et diffusées sur tous vos réseaux. Audit de votre présence compris.",
    photo: "communication/comptoir",
    visuel: <Fil />,
  },
  {
    href: "/automatisation-ia",
    nom: "Automatisation IA",
    series: ["ia"],
    accroche: "Votre temps vaut mieux que la saisie et les relances.",
    texte: "Demandes, relances et saisie prises en charge. Diagnostic et prise en main compris.",
    photo: "accueil/plants",
    visuel: <Demande />,
  },
];

// Le premier écran : la promesse et, dans le bandeau, ce que le client y gagne. Le titre qui l'attend dans le o la prolonge.
const GAINS = ["+ de temps", "+ de visibilité", "+ de bénéfices"];

const ENGAGEMENTS = [
  { titre: "Un seul interlocuteur.", texte: "Dylan suit votre projet du premier appel à la mise en ligne." },
  { titre: "Des prix annoncés.", texte: "Chaque prestation affiche son prix de départ. Le devis reçu est ferme." },
  { titre: "Vous validez chaque étape.", texte: "Rien n’est produit ni publié sans votre accord." },
];

const PORTRAIT = typo(
  "Photographe, vidéaste et webdesigner dans le Bas-Rhin. Emovia, c’est l’émotion en mouvement : le geste d’un artisan, l’atmosphère d’un lieu, ce que chaque projet cherche à transmettre.",
);

const METHODE = [
  ["Échange", "Trente minutes pour comprendre votre activité et votre objectif."],
  ["Conception", "Maquette, script ou calendrier : vous voyez tout avant la réalisation."],
  ["Production", "Une première version, que vous corrigez."],
  ["Lancement", "Mise en ligne ou diffusion, et un point sur les premiers résultats."],
];

const FAQ = [
  [
    "Pourquoi des prix « à partir de » ?",
    "Le prix de départ correspond à une formule précise, décrite sur chaque page. Le devis reçu après l’appel est ferme.",
  ],
  ["Puis-je commander une seule prestation ?", "Oui. Un site, une vidéo ou un mois de publications se commandent seuls."],
  [
    "Que se passe-t-il pendant l’appel de 30 minutes ?",
    "Vous expliquez votre activité et ce que vous voulez obtenir. Vous repartez avec la formule adaptée et son prix. Sans engagement.",
  ],
];

function Panneau({ href, nom, series, periode, accroche, texte, photo, visuel, joue }: Expertise) {
  const formules = (
    <>
      Voir les formules
      <span className="em-btn__puce">
        <Fleche />
      </span>
    </>
  );
  const contenu = (
    <>
      <div className="v2-panneau__fond">
        {photo ? (
          <Exemple src={photo} sizes="(max-width: 1440px) 92vw, 1312px" />
        ) : (
          <Image src="/realisations/mur-sombre.webp" alt="" fill sizes="(max-width: 1440px) 92vw, 1312px" style={{ objectFit: "cover" }} />
        )}
      </div>
      <div className="v2-panneau__texte">
        <h3 className="em-titre-2">{nom}</h3>
        <p className="em-chapeau">{accroche}</p>
        <p className="em-corps-s">{texte}</p>
        <p className="v2-panneau__pied">
          <span>
            À partir de <strong>{euros(minimum(series))}</strong> {periode}
          </span>
          {joue ? (
            <Link className="v2-panneau__lien" href={href}>
              {formules}
            </Link>
          ) : (
            <span className="v2-panneau__lien">{formules}</span>
          )}
        </p>
      </div>
      <div className="v2-panneau__photo">
        <div className="v2-panneau__visuel">{visuel}</div>
      </div>
    </>
  );
  return joue ? (
    <div className="v2-panneau">{contenu}</div>
  ) : (
    <Link className="v2-panneau" href={href}>
      {contenu}
    </Link>
  );
}

export default function Accueil() {
  return (
    <>
      <Portail>
        <Ouverture logo />
        <div className="v2-conteneur v2-passage__bande">
          <p className="v2-passage__promesse em-titre-2">Votre visibilité à 360°.</p>
          <Boucle>
            <Bande titre="Ce que vous y gagnez" items={GAINS} />
          </Boucle>
        </div>
        <div className="v2-conteneur v2-passage__suite">
          <Entete titre="Grâce à cinq axes de développement." />
        </div>
      </Portail>
      <section id="services" className="v2-conteneur" aria-label="Nos expertises">
        <ul className="v2-panneaux">
          {EXPERTISES.map((e, i) => (
            <li key={e.href} style={{ "--i": i } as CSSProperties}>
              <Panneau {...e} />
            </li>
          ))}
        </ul>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Ce sur quoi vous pouvez compter." />
        <Piliers items={ENGAGEMENTS} />
      </section>

      <section id="realisations" className="v2-conteneur v2-bloc">
        <Entete titre="Des sites déjà en ligne." />
        <Realisations />
        <BoutonAppel className="self-center" />
      </section>

      <section data-theme="jour" className="em-section v2-section">
        <div className="v2-conteneur flex flex-col gap-16">
          <Entete titre="Quatre rendez-vous. Vous validez à chacun." />
          {/* Un trait ambre relie les étapes pendant qu'elles défilent ; chacune s'allume quand il l'atteint. */}
          <Scene className="v2-fil" debut="top 80%" fin="bottom 60%">
            <Etapes items={METHODE} />
          </Scene>
        </div>
      </section>

      <Portrait id="a-propos" texte={PORTRAIT}>
        <BoutonAppel />
      </Portrait>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Avant de nous appeler." />
        <Faq items={FAQ} />
      </section>

      <section className="v2-conteneur v2-ouverture v2-ouverture--suite">
        <Accroche
          Titre="h2"
          titre="Votre travail mérite d’être vu, compris et choisi."
          chapeau={
            <>
              Sites web, vidéo, réseaux sociaux et automatisation IA dans le Bas-Rhin, à partir de {euros(minimum())}.
            </>
          }
          lien={{ href: "#services", texte: "Voir les expertises et les prix" }}
          mention="Pour les artisans, commerces, indépendants, agences immobilières et clubs sportifs."
        />
      </section>

      <Contact />

      {/* Le rendez-vous sans quitter le site : le calendrier Calendly, dernière section avant le pied de page.
          loading="lazy" : Calendly (service tiers, avec ses cookies) n'est appelé qu'à l'approche du bas de la page. */}
      <section id="rendez-vous" className="v2-conteneur v2-bloc">
        <Entete titre="Choisissez votre créneau." />
        <div className="em-carte v2-rdv">
          <iframe loading="lazy" src={RESERVATION} title="Calendrier de prise de rendez-vous, fourni par Calendly" />
        </div>
        <p className="em-legende v2-rdv__secours">
          Le calendrier ne s’affiche pas&nbsp;? <a href={RESERVATION}>Ouvrir la page de rendez-vous</a>
        </p>
      </section>
    </>
  );
}
