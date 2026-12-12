import type { Metadata } from "next";
import { CartePrestation, Etapes, Faq, Piliers, Solutions } from "@/components/ds/Blocs";
import { Entete } from "@/components/ds/Entete";
import { Ouverture } from "@/components/ds/Ouverture";
import { Contact } from "@/components/ds/Pied";
import { Boucle } from "@/components/interfaces/Boucle";
import { Exemple } from "@/components/interfaces/Navigateur";
import {
  Chantier,
  FenetreAccueil,
  FenetreContact,
  FenetreRealisations,
  Parcours,
  Redimensionnement,
  SiteArtisan,
} from "@/components/interfaces/SitesWeb";
import { Offres } from "@/components/offres/Offres";
import { Scene } from "@/components/scroll/Scene";
import { OFFRES } from "@/data/offres";
import { LIEN_APPEL } from "@/data/site";
import { euros, minimum } from "@/lib/prix";
import { typo } from "@/lib/typo";

const prixMin = euros(minimum(["vitrine", "tunnel"]));

export const metadata: Metadata = {
  title: "Création de site vitrine et tunnel de vente dans le Bas-Rhin",
  description: `Site vitrine ou tunnel de vente à partir de ${prixMin} : image de marque, maquette, développement, mise en ligne et référencement compris. Audit de votre site offert.`,
};

const BENEFICES = [
  { titre: "Il dit ce que vous faites en dix secondes.", texte: "Votre métier, votre zone, votre spécialité : le visiteur comprend sans chercher.", visuel: <FenetreAccueil /> },
  { titre: "Il montre votre travail.", texte: "Des réalisations, des photos, des cas concrets, plutôt que des promesses.", visuel: <FenetreRealisations /> },
  { titre: "Il rend le contact évident.", texte: "Un appel, un devis, un rendez-vous : toujours à portée de clic, sur mobile aussi.", visuel: <FenetreContact /> },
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
    "Un moodboard pose l’ambiance : couleurs, typographies, style d’images. Il devient le design system de votre site, la règle qui garde toutes les pages cohérentes.",
  ],
  ["Maquette", "Vous voyez votre site, sur mobile et sur ordinateur, avant qu’il soit développé. Vous corrigez sur la maquette, pas sur le site fini."],
  [
    "Développement",
    "La maquette validée devient un vrai site : rapide, lisible sur tous les écrans, avec vos formulaires et vos boutons d’appel.",
  ],
  ["Mise en ligne", "Nom de domaine, connexion sécurisée, tests, puis prise en main pour modifier vos textes vous-même."],
  [
    "Référencement",
    "Chaque page est préparée pour Google : titres, descriptions, vitesse. Selon la formule, le travail va jusqu’à la recherche de mots-clés et au suivi de vos positions.",
  ],
];

const METHODE = [
  [
    "Échange",
    "Trente minutes pour comprendre votre activité, vos clients et ce que le site doit déclencher. Vous recevez un devis ferme sous 48 h.",
  ],
  ["Conception", "Vous validez le moodboard, puis la maquette de votre site, avant qu’une ligne de code soit écrite."],
  ["Production", "Le site est développé, testé sur mobile et sur ordinateur, puis relu avec vous."],
  ["Lancement", "Mise en ligne, référencement, prise en main, et un point un mois plus tard sur les premières demandes reçues."],
];

const PLUS_LOIN = [
  { href: "/video", titre: "Site et images", texte: "Voir la page Vidéo" },
  { href: "/automatisation-ia", titre: "Site et automatisation", texte: "Voir la page Automatisation IA" },
  { href: "/video", titre: "Tunnel et vidéo", texte: "Voir la page Vidéo" },
];

const FAQ = [
  [
    "Combien de temps faut-il ?",
    "Une semaine pour une page, deux à trois semaines pour un site vitrine, quatre à six semaines pour un site sur mesure, à partir du moment où vos contenus sont prêts.",
  ],
  [
    "Qu’est-ce qu’un moodboard ?",
    "Une planche qui réunit les couleurs, les typographies et le style d’images envisagés pour votre site. Vous la validez avant la maquette : on s’accorde sur l’ambiance avant de dessiner les pages.",
  ],
  ["Le site m’appartient-il ?", "Oui. Le site, le nom de domaine et les contenus sont à votre nom."],
  [
    "Dois-je fournir les textes et les photos ?",
    "Vous fournissez la matière : ce que vous faites, pour qui, vos réalisations. La mise en forme est comprise. La rédaction complète et les prises de vue sont proposées en option.",
  ],
  [
    "Je n’ai pas de logo. Est-ce un problème ?",
    "Non. Le moodboard et le design system donnent une identité à votre site. La création d’un logo est proposée en complément, sur devis.",
  ],
  [
    "Pourquoi « à partir de » ?",
    "Parce que le prix dépend du nombre de pages et des contenus à créer. Le devis que vous recevez après l’appel est ferme : il ne bouge plus.",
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
        titre="Un site à la hauteur de votre travail."
        chapeau={
          <>
            Site vitrine ou tunnel de vente, conçu pour votre activité. Image de marque, maquette, développement, mise en ligne et
            référencement&nbsp;: tout est compris, à partir de {prixMin}.
          </>
        }
        lien={{ href: "#offres", texte: "Voir les offres et les prix" }}
        mention={<>Vous avez déjà un site&nbsp;? Son audit est offert, avec un compte rendu sous 48&nbsp;h.</>}
        visuel={
          <Boucle>
            <SiteArtisan tot />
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

      {/* L'atelier de l'ébéniste d'exemple : la photo s'ouvre depuis la forme du o jusqu'aux bords de l'écran, puis son site se construit. */}
      <Scene className="v2-atelier" debut="top 90%" fin="center 50%">
        <Exemple src="sites-web/atelier-grand" sizes="100vw" />
        <span className="em-etiquette em-etiquette--image">Image d’illustration</span>
      </Scene>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Cinq étapes comprises dans chaque site." />
        <Chantier etapes={ETAPES.map(([titre, texte]) => [titre, typo(texte)])} />
      </section>

      <section id="offres" data-theme="jour" className="em-section v2-section">
        <div className="v2-conteneur flex flex-col gap-16">
          <Entete titre="Des prix annoncés avant le premier appel.">
            Les trois formules suivent les mêmes cinq étapes. Ce qui change, c’est la profondeur de chacune. Le devis final dépend du nombre de
            pages et des contenus à créer.
          </Entete>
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
        <Entete titre="Un site vit mieux avec de vraies images.">
          Photos et vidéos tournées chez vous, publications régulières, demandes traitées automatiquement&nbsp;: tout peut être réuni dans la
          même proposition.
        </Entete>
        <Solutions items={PLUS_LOIN} />
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Questions fréquentes." />
        <Faq items={FAQ} />
      </section>

      <Contact
        titre="Trente minutes pour savoir ce qu’il vous faut."
        action={
          <a className="em-lien" href={LIEN_APPEL}>
            Demander l’audit offert de mon site
          </a>
        }
      >
        Au programme&nbsp;: votre activité, votre site actuel s’il existe, et la formule qui convient. Sans engagement.
      </Contact>
    </>
  );
}
