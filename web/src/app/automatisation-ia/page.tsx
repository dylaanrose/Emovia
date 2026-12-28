import type { Metadata } from "next";
import { Etapes, Faq, Piliers, Solutions } from "@/components/ds/Blocs";
import { ArticlesLies } from "@/components/ds/CarteArticle";
import { Entete } from "@/components/ds/Entete";
import { Ouverture } from "@/components/ds/Ouverture";
import { Contact } from "@/components/ds/Pied";
import { Demande, PendantCeTemps, Taches } from "@/components/interfaces/Automatisation";
import { Boucle } from "@/components/interfaces/Boucle";
import { Offres } from "@/components/offres/Offres";
import { Scene } from "@/components/scroll/Scene";
import { euros, minimum } from "@/lib/prix";
import { adresse } from "@/data/site";

const prixMin = euros(minimum(["ia"]));

export const metadata: Metadata = {
  ...adresse("/automatisation-ia"),
  title: "Automatisation IA pour TPE et artisans dans le Bas-Rhin",
  description: `Demandes, relances et saisie automatisées à partir de ${prixMin}. Diagnostic, mise en place, tests et prise en main compris.`,
};

const SITUATIONS = [
  {
    titre: "Une demande arrive pendant que vous êtes chez un client.",
    texte: "Elle reçoit une réponse dans la minute, une fiche contact est créée, un rappel est programmé.",
  },
  { titre: "Un devis reste sans réponse.", texte: "La relance part toute seule, au bon moment, sans que vous ayez à y penser." },
  { titre: "Les mêmes informations sont recopiées dans trois outils.", texte: "Elles sont saisies une fois, puis reportées partout." },
];

const MAIN = [
  { titre: "Elle trie, rédige et recopie.", texte: "Les tâches longues et répétitives, faites en quelques secondes." },
  { titre: "Vous validez ce qui compte.", texte: "Vous choisissez ce qui part seul et ce qui attend votre accord." },
  {
    titre: "Tout vous est expliqué avant.",
    texte: "Les outils, leur coût et l’usage de vos données vous sont présentés avant la mise en place.",
  },
];

const METHODE = [
  ["Échange", "Trente minutes pour repérer les tâches qui vous prennent le plus de temps."],
  ["Conception", "Vous validez le schéma de l’automatisation et les outils retenus."],
  ["Production", "Mise en place, puis tests sur vos cas réels."],
  ["Lancement", "Mise en service et prise en main par votre équipe."],
];

const PLUS_LOIN = [
  { href: "/sites-web", titre: "Sites web", texte: "Un formulaire sur votre site, et les demandes se traitent toutes seules." },
  { href: "/communication", titre: "Communication digitale", texte: "Vos publications créées et programmées chaque mois." },
];

const FAQ = [
  ["Faut-il changer d’outils ?", "Non, dans la plupart des cas. L’automatisation relie les outils que vous utilisez déjà."],
  [
    "Mon équipe n’est pas à l’aise avec l’informatique. Est-ce un problème ?",
    "Non. La prise en main est comprise, et l’automatisation tourne sans manipulation de votre part.",
  ],
  ["L’IA répond-elle seule à mes clients ?", "Seulement si vous le décidez. Vous choisissez ce qui part seul et ce qui attend votre accord."],
  ["Combien coûtent les outils ?", "Leur abonnement reste à votre charge. Son montant vous est indiqué avant la mise en place."],
  [
    "Que deviennent mes données ?",
    "Leur usage vous est présenté avant la mise en place : quels outils les reçoivent, et pour quoi faire. Rien n’est installé sans votre accord.",
  ],
  [
    "Et si l’automatisation s’arrête de fonctionner ?",
    "Les réglages sont compris pendant 30 jours dans les formules Parcours complet et Assistant IA. Un suivi mensuel est proposé ensuite.",
  ],
];

export default function AutomatisationIA() {
  return (
    <>
      <Ouverture
        sujet="Automatisation IA pour TPE et artisans"
        titre="Votre temps vaut mieux que la saisie et les relances."
        chapeau={
          <>
            Emovia repère ce qui peut être automatisé, le met en place et forme votre équipe. Diagnostic compris, à partir de {prixMin}.
          </>
        }
        lien={{ href: "#offres", texte: "Voir les formules et les prix" }}
        visuel={
          <Boucle>
            <Demande tot />
          </Boucle>
        }
      />

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Des situations que vous connaissez." />
        <Piliers items={SITUATIONS} />
      </section>

      {/* Le titre donne le sens de la vidéo : la personne travaille (ici, une pépinière), les demandes avancent sans elle. */}
      <section className="v2-conteneur v2-bloc">
        <Entete titre="Vous êtes au travail. Pendant ce temps, la demande avance." />
      </section>
      <PendantCeTemps />

      <section id="prestations" className="v2-conteneur v2-bloc">
        <Entete titre="L’IA prépare. Vous décidez." />
        <Boucle>
          <Taches />
        </Boucle>
        <Piliers items={MAIN} />
      </section>

      <section id="offres" data-theme="jour" className="em-section v2-section">
        <div className="v2-conteneur flex flex-col gap-16">
          <Entete titre="Des prix annoncés avant le premier appel." />
          <Offres series={["ia"]} />
        </div>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Quatre rendez-vous. Vous validez à chacun." />
        <Scene className="v2-fil" debut="top 80%" fin="bottom 60%">
          <Etapes items={METHODE} />
        </Scene>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="À combiner avec l’automatisation." />
        <Solutions items={PLUS_LOIN} />
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Questions fréquentes." />
        <Faq items={FAQ} />
      </section>

      <ArticlesLies cat="ia" />

      <Contact titre="Trente minutes pour repérer ce qui vous prend du temps.">
        Sans engagement.
      </Contact>
    </>
  );
}
