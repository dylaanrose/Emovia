import type { Metadata } from "next";
import { Etapes, Faq, Piliers, Solutions } from "@/components/ds/Blocs";
import { ArticlesLies } from "@/components/ds/CarteArticle";
import { Entete } from "@/components/ds/Entete";
import { Ouverture } from "@/components/ds/Ouverture";
import { Contact } from "@/components/ds/Pied";
import { Boucle } from "@/components/interfaces/Boucle";
import { Calendrier, Fil, Tournage } from "@/components/interfaces/Communication";
import { Offres } from "@/components/offres/Offres";
import { Scene } from "@/components/scroll/Scene";
import { euros, minimum } from "@/lib/prix";
import { adresse } from "@/data/site";

const prixMin = euros(minimum(["comm"]));

export const metadata: Metadata = {
  ...adresse("/communication"),
  title: "Communication digitale et réseaux sociaux dans le Bas-Rhin",
  description: `Vos publications créées et programmées chaque mois, à partir de ${prixMin}. Sujets, textes, visuels et tournage chez vous selon la formule.`,
};

const RAISONS = [
  { titre: "Le temps manque.", texte: "La publication passe toujours après les clients. Elle est ici programmée un mois à l’avance." },
  { titre: "On ne sait plus quoi dire.", texte: "Les sujets sont proposés pour vous : vos réalisations, vos coulisses, les questions de vos clients." },
  { titre: "Il n’y a pas d’images.", texte: "Un tournage chez vous fournit les photos et les vidéos de tout un mois." },
];

const PRIS_EN_CHARGE = [
  { titre: "Trouver les sujets.", texte: "Une ligne éditoriale claire : de quoi parler, sur quel ton, sur quels réseaux." },
  { titre: "Écrire et mettre en image.", texte: "Chaque publication est rédigée et illustrée, à vos couleurs." },
  { titre: "Publier et suivre.", texte: "Tout est programmé au bon moment. Chaque mois, vous savez ce qui a été vu." },
];

const METHODE = [
  ["Échange", "Trente minutes pour regarder votre présence actuelle."],
  ["Ligne éditoriale", "Le premier mois, vos sujets, votre ton et vos réseaux sont fixés avec vous."],
  ["Calendrier", "Chaque mois, vous validez les publications à venir."],
  ["Publication et point", "Tout part aux dates prévues. En fin de mois, vous voyez ce qui a marché."],
];

const PLUS_LOIN = [
  { href: "/sites-web", titre: "Sites web", texte: "Un site pour accueillir les clients que vos publications attirent." },
  { href: "/video", titre: "Vidéo", texte: "Une vidéo à publier, qui explique votre offre en trente secondes." },
];

const FAQ = [
  ["Sur quels réseaux publiez-vous ?", "Ceux où sont vos clients. Ils sont choisis avec vous pendant le premier appel."],
  ["Puis-je relire avant publication ?", "Oui. Vous validez le calendrier du mois. Rien n’est publié sans votre accord."],
  [
    "Dois-je fournir les photos ?",
    "Avec Essentiel et Régulier, oui : les publications partent de vos photos. Avec tournage, les images sont réalisées chez vous chaque mois.",
  ],
  ["La publicité payante est-elle comprise ?", "Non. Les formules couvrent les publications. La publicité peut faire l’objet d’un devis à part."],
  [
    "Quels résultats puis-je attendre ?",
    "Une présence régulière et des contenus qui vous ressemblent. Les chiffres sont suivis chaque mois, sans promesse de résultat garanti.",
  ],
];

export default function Communication() {
  return (
    <>
      <Ouverture
        sujet="Communication digitale et réseaux sociaux"
        titre={
          <>
            Votre <span className="whitespace-nowrap">savoir-faire</span>, visible chaque semaine.
          </>
        }
        chapeau={
          <>
            Vos sujets, vos publications et leur programmation&nbsp;: vous validez seulement le calendrier du mois. À partir de {prixMin} par
            mois.
          </>
        }
        lien={{ href: "#offres", texte: "Voir les formules et les prix" }}
        visuel={
          <Boucle>
            <Fil tot />
          </Boucle>
        }
      />

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Pourquoi on arrête de publier." />
        <Piliers items={RAISONS} />
        <Tournage />
      </section>

      <section id="prestations" className="v2-conteneur v2-bloc">
        <Entete titre="Ce que vous n’avez plus à faire." />
        <Boucle>
          <Calendrier />
        </Boucle>
        <Piliers items={PRIS_EN_CHARGE} />
      </section>

      <section id="offres" data-theme="jour" className="em-section v2-section">
        <div className="v2-conteneur flex flex-col gap-16">
          <Entete titre="Des prix annoncés avant le premier appel." />
          <Offres series={["comm"]} />
        </div>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Un appel, puis un rythme simple chaque mois." />
        <Scene className="v2-fil" debut="top 80%" fin="bottom 60%">
          <Etapes items={METHODE} />
        </Scene>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="À combiner avec vos publications." />
        <Solutions items={PLUS_LOIN} />
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Questions fréquentes." />
        <Faq items={FAQ} />
      </section>

      <ArticlesLies cat="comm" />

      <Contact titre="Trente minutes pour faire le point sur votre présence.">
        Sans engagement.
      </Contact>
    </>
  );
}
