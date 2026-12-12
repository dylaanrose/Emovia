import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { BoutonAppel, Coche, Fleche } from "@/components/ds/Bouton";
import { Bande, Etapes, Faq, Piliers } from "@/components/ds/Blocs";
import { Entete, Mots } from "@/components/ds/Entete";
import { Accroche, Ouverture } from "@/components/ds/Ouverture";
import { Contact } from "@/components/ds/Pied";
import { Demande } from "@/components/interfaces/Automatisation";
import { Boucle } from "@/components/interfaces/Boucle";
import { Fil } from "@/components/interfaces/Communication";
import { Exemple, Navigateur, Page } from "@/components/interfaces/Navigateur";
import { SiteArtisan } from "@/components/interfaces/SitesWeb";
import { Regie } from "@/components/interfaces/Video";
import { Portail } from "@/components/scroll/Portail";
import { Scene } from "@/components/scroll/Scene";
import type { CleSerie } from "@/data/offres";
import { euros, minimum } from "@/lib/prix";
import { typo } from "@/lib/typo";

// Accueil. Le nom en grand ouvre seul la page ; au défilement, on entre dans son o et les expertises sont au bout (Portail).
// Après elles viennent les engagements et les réalisations ; l'accroche (titre, chapeau, boutons) vient après la FAQ. Les textes viennent de la V1.

// `photo` : le métier d'exemple du service. `visuel`, posé dessus : l'illustration qui ouvre la page du service, en miniature.
// Elle est à l'arrêt (sans composant Boucle) et joue sa boucle au survol du panneau (« Panneaux » dans globals.css).
type Expertise = { href: string; nom: string; series: CleSerie[]; periode?: string; accroche: string; texte: string; photo: string; visuel: ReactNode };

const EXPERTISES: Expertise[] = [
  {
    href: "/sites-web",
    nom: "Sites web",
    series: ["vitrine", "tunnel"],
    accroche: "Un site à la hauteur de votre travail.",
    texte: "Site vitrine et tunnel de vente. Image de marque, maquette, mise en ligne et référencement compris.",
    photo: "accueil/etabli",
    visuel: <SiteArtisan />,
  },
  {
    href: "/video",
    nom: "Vidéo",
    series: ["motion", "drone"],
    accroche: "Ce que vous faites mérite d’être vu.",
    texte: "Vidéo animée et drone immobilier. Montage et formats pour vos réseaux compris.",
    photo: "accueil/maison",
    visuel: <Regie />,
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

const PUBLICS = ["Artisans", "Commerces", "Indépendants", "Agences immobilières", "Clubs sportifs"];

const ENGAGEMENTS = [
  { titre: "Un seul interlocuteur.", texte: "Dylan suit votre projet du premier appel à la mise en ligne. Vous n’expliquez votre activité qu’une fois." },
  { titre: "Des prix annoncés.", texte: "Chaque prestation affiche son prix de départ et ce qu’il comprend. Le devis que vous recevez est ferme." },
  { titre: "Vous validez avant chaque étape.", texte: "Maquette, script, calendrier : rien n’est produit ni publié sans votre accord." },
];

// Les vraies réalisations, avec leurs vraies captures (public/realisations). `hauteur` : celle de la capture, pour 1440 px de large.
const REALISATIONS = [
  {
    cle: "eclipsia",
    nom: "Eclipsia",
    type: "Site vitrine · Agence marketing",
    texte: "Une agence qui révèle l’identité des entreprises. Le site présente ses services et ses tarifs, jusqu’à la demande de diagnostic.",
    points: ["L’univers de la marque, de l’ombre à la lumière.", "Les services expliqués simplement.", "Les prix affichés, à la carte et en packs."],
    url: "https://www.eclipsiagence.fr/",
    hauteur: 4128,
  },
  {
    cle: "fitbyval",
    nom: "FITBYVAL",
    type: "Page de vente · Préparation physique",
    texte: "Off Season Football, un programme de préparation physique pour footballeurs. La page présente le programme et conduit jusqu’à l’achat.",
    points: ["Le programme expliqué phase par phase.", "Le format et le contenu détaillés.", "Les questions traitées avant l’achat."],
    url: "https://off-season-football.fitbyval.fr/",
    hauteur: 3916,
  },
  {
    cle: "ceremonia",
    nom: "Ceremonia",
    type: "Site vitrine · Restaurant rooftop à Bali",
    texte: "Un restaurant et bar sur les toits d’Ubud. Le site fait découvrir le lieu, la carte et l’ambiance, et permet de réserver une table.",
    points: ["L’ambiance du lieu dès la première image.", "La carte, l’histoire et les avis réunis.", "Le site en anglais, en français et en espagnol."],
    url: "https://www.ceremonia-rooftop.com/",
    hauteur: 4212,
  },
] as const;

const PORTRAIT = typo(
  "Photographe, vidéaste et webdesigner dans le Bas-Rhin. Emovia, c’est l’émotion en mouvement : le geste précis d’un artisan dans son atelier, la réaction d’un joueur après un but, l’atmosphère d’un lieu quand on y entre pour la première fois. C’est ce que chaque projet cherche à transmettre.",
);

const METHODE = [
  ["Échange", "Trente minutes pour comprendre votre activité, vos clients et votre objectif."],
  ["Conception", "Vous voyez ce qui sera fait avant que ce soit fait : maquette, script ou calendrier."],
  ["Production", "Réalisation, puis une première version que vous corrigez."],
  ["Lancement", "Mise en ligne ou diffusion, et un point sur les premiers résultats."],
];

const FAQ = [
  [
    "Pourquoi des prix « à partir de » ?",
    "Parce que le prix dépend de ce qu’il vous faut vraiment. Le prix de départ correspond à une formule précise, décrite sur chaque page. Le devis que vous recevez après l’appel est ferme.",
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
          <Boucle>
            <Bande titre="Pour qui" items={PUBLICS} />
          </Boucle>
        </div>
        <div className="v2-conteneur v2-passage__suite">
          <Entete titre="Quatre expertises, une seule agence.">
            Chacune se commande seule. Elles donnent leur pleine mesure ensemble.
          </Entete>
        </div>
      </Portail>
      <section id="services" className="v2-conteneur" aria-label="Nos expertises">
        <ul className="v2-panneaux">
          {EXPERTISES.map((e, i) => (
            <li key={e.href} style={{ "--i": i } as CSSProperties}>
              <Link className="v2-panneau" href={e.href}>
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
                  <Exemple src={e.photo} sizes="(max-width: 1080px) 92vw, 58vw" />
                  <div className="v2-panneau__visuel">{e.visuel}</div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Trois engagements, dès le premier appel." />
        <Piliers items={ENGAGEMENTS} />
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Trois réalisations, trois métiers." />
        {REALISATIONS.map((r) => (
          <article key={r.cle} className="v2-rea">
            <div className="flex flex-col items-start gap-6">
              <p className="em-legende">{r.type}</p>
              <h3 className="em-titre-1">{r.nom}</h3>
              <p className="em-chapeau">{r.texte}</p>
              <ul className="em-liste">
                {r.points.map((point) => (
                  <li key={point}>
                    <Coche />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a className="em-lien" href={r.url} target="_blank" rel="noopener">
                Voir le site {r.nom}
                <span className="sr-only"> (nouvel onglet)</span>
              </a>
            </div>
            {/* L'écran se redresse en entrant dans la page, puis le site défile dans sa fenêtre (voir .v2-rea dans globals.css).
                Le lien posé dessus double le lien du texte, pour la souris seulement. */}
            <Scene className="v2-rea__ecran" debut="top 95%" fin="bottom 10%">
              <Navigateur adresse={new URL(r.url).hostname.replace("www.", "")}>
                <Page nom={r.cle} hauteur={r.hauteur} sizes="(max-width: 768px) 92vw, 728px" />
              </Navigateur>
              <a className="v2-rea__lien" href={r.url} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
                <span>
                  Voir le site
                  <Fleche />
                </span>
              </a>
            </Scene>
          </article>
        ))}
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

      {/* Le portrait s'ouvre depuis la forme du o ; le texte s'éclaire mot à mot, au rythme de la lecture. */}
      <section id="a-propos" className="v2-conteneur v2-portrait">
        <Scene className="v2-portrait__image" debut="top 90%" fin="center 60%">
          <Image src="/dylan-rose.webp" alt="Portrait de Dylan Rosé" width={1440} height={1800} sizes="(max-width: 1080px) 92vw, 524px" />
        </Scene>
        <div className="v2-portrait__texte">
          <h2 className="em-titre-1">Dylan Rosé, votre interlocuteur.</h2>
          <Scene className="v2-lecture-mots" debut="top 80%" fin="bottom 72%">
            <p style={{ "--mots": PORTRAIT.split(" ").length } as CSSProperties}>
              <Mots texte={PORTRAIT} />
            </p>
          </Scene>
          <BoutonAppel />
        </div>
      </section>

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
              Sites web, vidéo, communication et automatisation IA pour les entreprises du Bas-Rhin. Un seul interlocuteur, des prix annoncés, à
              partir de {euros(minimum())}.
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
