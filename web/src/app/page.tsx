import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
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
import { euros, minimum } from "@/lib/prix";
import { typo } from "@/lib/typo";

// Accueil. Le nom en grand ouvre seul la page ; au défilement, on entre dans son o et les expertises sont au bout (Portail).
// Après elles viennent les engagements et les réalisations ; l'accroche (titre, chapeau, boutons) vient après la FAQ. Les textes viennent de la V1.

// `photo` : le métier d'exemple du service, en fond de tout le panneau. Le texte est posé dessus, sur une plaque de verre.
// `visuel`, posé dessus aussi : l'illustration qui ouvre la page du service, en miniature.
// Elle est à l'arrêt (sans composant Boucle) et joue sa boucle au survol du panneau (« Panneaux » dans globals.css).
// Sites web n'a pas de photo de métier : son fond est le mur des quatre sites livrés (realisations/mur-sombre.webp), flou.
type Expertise = { href: string; nom: string; series: CleSerie[]; periode?: string; accroche: string; texte: string; photo?: string; visuel: ReactNode };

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
    series: ["motion", "drone"],
    accroche: "Ce que vous faites mérite d’être vu.",
    texte: "Vidéo animée et drone immobilier. Montage et formats pour vos réseaux compris.",
    photo: "meinau/facade-nuit",
    visuel: <RegieMeinau />,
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

// Le film de présentation d'Emovia a son panneau, entre Vidéo et Communication : FILM est le rang de ce panneau.
const FILM = 2;
const rang = (i: number) => ({ "--i": i }) as CSSProperties;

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
          <Entete titre="Grâce à quatre axes de développement." />
        </div>
      </Portail>
      <section id="services" className="v2-conteneur" aria-label="Nos expertises">
        <ul className="v2-panneaux">
          {EXPERTISES.map((e, i) => (
            <Fragment key={e.href}>
              {i === FILM && (
                <li style={rang(FILM)}>
                  <div className="v2-panneau v2-panneau--film">
                    <Film sizes="(max-width: 1440px) 92vw, 1312px" />
                  </div>
                </li>
              )}
              <li style={rang(i < FILM ? i : i + 1)}>
                <Link className="v2-panneau" href={e.href}>
                  <div className="v2-panneau__fond">
                    {e.photo ? (
                      <Exemple src={e.photo} sizes="(max-width: 1440px) 92vw, 1312px" />
                    ) : (
                      <Image src="/realisations/mur-sombre.webp" alt="" fill sizes="(max-width: 1440px) 92vw, 1312px" style={{ objectFit: "cover" }} />
                    )}
                  </div>
                  <div className="v2-panneau__texte">
                    <h3 className="em-titre-2">{e.nom}</h3>
                    <p className="em-chapeau">{e.accroche}</p>
                    <p className="em-corps-s">{e.texte}</p>
                    <p className="v2-panneau__pied">
                      <span>
                        À partir de <strong>{euros(minimum(e.series))}</strong> {e.periode}
                      </span>
                      <span className="v2-panneau__lien">
                        Voir les formules
                        <span className="em-btn__puce">
                          <Fleche />
                        </span>
                      </span>
                    </p>
                  </div>
                  <div className="v2-panneau__photo">
                    <div className="v2-panneau__visuel">{e.visuel}</div>
                  </div>
                </Link>
              </li>
            </Fragment>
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
    </>
  );
}
