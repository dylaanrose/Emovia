import type { Metadata } from "next";
import { CartePrestation, Etapes, Faq, Piliers, Solutions } from "@/components/ds/Blocs";
import { ArticlesLies } from "@/components/ds/CarteArticle";
import { Entete } from "@/components/ds/Entete";
import { Ouverture } from "@/components/ds/Ouverture";
import { Contact } from "@/components/ds/Pied";
import { Boucle } from "@/components/interfaces/Boucle";
import { Capture, Navigateur } from "@/components/interfaces/Navigateur";
import { Realisations } from "@/components/interfaces/Realisations";
import { Chantier, Parcours, Redimensionnement, SiteCrescendeau } from "@/components/interfaces/SitesWeb";
import { Offres } from "@/components/offres/Offres";
import { Scene } from "@/components/scroll/Scene";
import { OFFRES } from "@/data/offres";
import { adresse, LIEN_APPEL } from "@/data/site";
import { euros, minimum } from "@/lib/prix";
import { typo } from "@/lib/typo";

const prixMin = euros(minimum(["vitrine", "tunnel"]));

export const metadata: Metadata = {
  ...adresse("/sites-web"),
  title: "Création de site vitrine et tunnel de vente dans le Bas-Rhin",
  description: `Site vitrine ou tunnel de vente à partir de ${prixMin} : image de marque, maquette, développement, mise en ligne et référencement compris. Audit de votre site offert.`,
};

// Trois passages du vrai site de Crescend’eau : son ouverture, ses photos avant et après, son formulaire de devis.
const extrait = (nom: "crescendeau" | "crescendeau-travail" | "crescendeau-contact") => (
  <Navigateur adresse="crescendeau.fr">
    <Capture nom={nom} sizes="(max-width: 1080px) 92vw, 30vw" />
  </Navigateur>
);

const BENEFICES = [
  { titre: "Il dit ce que vous faites en dix secondes.", texte: "Votre métier, votre zone, votre spécialité : le visiteur comprend sans chercher.", visuel: extrait("crescendeau") },
  { titre: "Il montre votre travail.", texte: "Des réalisations, des photos, des cas concrets, plutôt que des promesses.", visuel: extrait("crescendeau-travail") },
  { titre: "Il rend le contact évident.", texte: "Un appel, un devis, un rendez-vous : toujours à portée de clic, sur mobile aussi.", visuel: extrait("crescendeau-contact") },
];

const PRESTATIONS = [
  {
    nom: "Site vitrine",
    pour: "Pour être trouvé, compris et contacté.",
    points: [
      "Vos services et vos réalisations, expliqués simplement",
      "Lisible sur mobile, là où vos clients vous cherchent",
      "Un bouton d’appel ou de devis sur chaque page",
    ],
    choix: "Si vos clients vous cherchent sur Google ou vérifient votre sérieux avant d’appeler.",
    visuel: <Redimensionnement />,
  },
  {
    nom: "Tunnel de vente",
    pour: "Pour vendre une offre précise, sans détour.",
    points: ["Une page, une offre, une action", "Paiement ou prise de rendez-vous en ligne", "Des relances par e-mail, selon la formule"],
    choix: "Si vous avez une offre à vendre et des visiteurs à convaincre.",
    visuel: <Parcours />,
  },
];

const ETAPES = [
  [
    "Image de marque",
    "Un moodboard fixe vos couleurs, vos typographies et votre style d’images : toutes les pages restent cohérentes.",
  ],
  ["Maquette", "Vous voyez et corrigez votre site, sur mobile et sur ordinateur, avant son développement."],
  [
    "Développement",
    "La maquette validée devient un site rapide, lisible sur tous les écrans.",
  ],
  ["Mise en ligne", "Nom de domaine, connexion sécurisée et tests, puis prise en main pour modifier vos textes."],
  [
    "Référencement",
    "Chaque page est préparée pour Google. Selon la formule, jusqu’aux mots-clés et au suivi de vos positions.",
  ],
];

const METHODE = [
  [
    "Échange",
    "Trente minutes pour comprendre votre activité. Vous recevez un devis ferme sous 48 h.",
  ],
  ["Conception", "Vous validez le moodboard, puis la maquette."],
  ["Production", "Le site est développé, testé, puis relu avec vous."],
  ["Lancement", "Mise en ligne, prise en main, et un point un mois plus tard sur les premières demandes."],
];

const PLUS_LOIN = [
  { href: "/video", titre: "Vidéo", texte: "Une vidéo pour ouvrir votre site ou porter votre page de vente." },
  { href: "/communication", titre: "Communication digitale", texte: "Des publications régulières qui amènent des visiteurs sur votre site." },
  { href: "/automatisation-ia", titre: "Automatisation IA", texte: "Les demandes reçues par votre site, traitées toutes seules." },
];

const FAQ = [
  [
    "Combien de temps faut-il ?",
    "Une semaine pour une page, deux à trois semaines pour un site vitrine, quatre à six semaines pour un site sur mesure, à partir du moment où vos contenus sont prêts.",
  ],
  [
    "Qu’est-ce qu’un moodboard ?",
    "Une planche des couleurs, des typographies et du style d’images de votre site. Vous la validez avant la maquette.",
  ],
  ["Le site m’appartient-il ?", "Oui. Le site, le nom de domaine et les contenus sont à votre nom."],
  [
    "Dois-je fournir les textes et les photos ?",
    "Vous fournissez la matière : ce que vous faites, pour qui, vos réalisations. La rédaction complète et les prises de vue sont en option.",
  ],
  [
    "Je n’ai pas de logo. Est-ce un problème ?",
    "Non. Le moodboard donne une identité à votre site. Un logo peut être créé en complément, sur devis.",
  ],
  [
    "Pourquoi « à partir de » ?",
    "Le prix dépend du nombre de pages et des contenus à créer. Le devis reçu après l’appel est ferme.",
  ],
  ["J’ai déjà un site. Peut-on le refaire ?", "Oui. L’audit offert indique ce qui peut être gardé et ce qui doit être repris."],
  [
    "Et après la mise en ligne ?",
    `Vous pouvez modifier vos textes vous-même. L’hébergement et la maintenance sont proposés à partir de ${euros(OFFRES.maintenanceParMois)} par mois.`,
  ],
];

export default function SitesWeb() {
  return (
    <>
      <Ouverture
        sujet="Création de site vitrine et tunnel de vente"
        titre="Un site à la hauteur de votre travail."
        chapeau={
          <>
            Site vitrine ou tunnel de vente&nbsp;: image de marque, maquette, mise en ligne et référencement compris, à partir de {prixMin}.
          </>
        }
        lien={{ href: "#offres", texte: "Voir les offres et les prix" }}
        mention={<>Vous avez déjà un site&nbsp;? Son audit est offert, avec un compte rendu sous 48&nbsp;h.</>}
        visuel={
          <Boucle className="v2-boucle--lecture v2-defile">
            <SiteCrescendeau />
          </Boucle>
        }
      />

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Un bon site fait trois choses." />
        <Piliers items={BENEFICES} />
      </section>

      <section id="prestations" className="v2-conteneur v2-bloc">
        <Entete titre={typo("Site vitrine ou tunnel de vente : lequel vous faut-il ?")} />
        <Scene className="v2-deux">
          {PRESTATIONS.map((p) => (
            <CartePrestation key={p.nom} {...p} />
          ))}
        </Scene>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Des sites déjà en ligne." />
        <Realisations />
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Cinq étapes comprises dans chaque site." />
        <Chantier etapes={ETAPES.map(([titre, texte]) => [titre, typo(texte)])} />
      </section>

      <section id="offres" data-theme="jour" className="em-section v2-section">
        <div className="v2-conteneur flex flex-col gap-16">
          <Entete titre="Des prix annoncés avant le premier appel." />
          <Offres series={["vitrine", "tunnel"]} />
          <div className="flex flex-col gap-3">
            <p className="em-corps-s">
              <strong>Non compris&nbsp;:</strong> {OFFRES.nonCompris}
            </p>
            <p className="em-corps-s">
              <strong>Options&nbsp;:</strong> page supplémentaire {euros(OFFRES.pageSupplementaire)}, hébergement et maintenance à partir de{" "}
              {euros(OFFRES.maintenanceParMois)} par mois, création ou refonte du logo sur devis.
            </p>
          </div>
        </div>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Quatre rendez-vous. Vous validez à chacun." />
        <Scene className="v2-fil" debut="top 80%" fin="bottom 60%">
          <Etapes items={METHODE} />
        </Scene>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="À combiner avec votre site." />
        <Solutions items={PLUS_LOIN} />
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Questions fréquentes." />
        <Faq items={FAQ} />
      </section>

      <ArticlesLies cat="sites" />

      <Contact
        titre="Trente minutes pour savoir ce qu’il vous faut."
        action={
          <a className="em-lien" href={LIEN_APPEL}>
            Demander l’audit offert de mon site
          </a>
        }
      >
        Sans engagement.
      </Contact>
    </>
  );
}
