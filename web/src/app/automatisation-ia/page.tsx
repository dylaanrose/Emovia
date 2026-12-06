import type { Metadata } from "next";
import { BoutonAppel } from "@/components/ds/Bouton";
import { Etapes, Faq, Illustration, Piliers, Solutions } from "@/components/ds/Blocs";
import { Entete } from "@/components/ds/Entete";
import { Contact } from "@/components/ds/Pied";
import { Offres } from "@/components/offres/Offres";
import { Calque, ScrollFilm } from "@/components/scroll/ScrollFilm";
import { euros, minimum } from "@/lib/prix";

const prixMin = euros(minimum(["ia"]));

export const metadata: Metadata = {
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
    texte: "Les outils utilisés, leur coût et l’usage de vos données vous sont présentés avant la mise en place.",
  },
];

const METHODE = [
  ["Échange", "Trente minutes pour repérer les tâches qui vous prennent le plus de temps."],
  ["Conception", "Vous validez le schéma de l’automatisation et les outils retenus."],
  ["Production", "Mise en place, puis tests sur vos cas réels."],
  ["Lancement", "Mise en service et prise en main par votre équipe."],
];

const PLUS_LOIN = [
  { href: "/sites-web", titre: "Sites web", texte: "Voir la page Sites web" },
  { href: "/communication", titre: "Communication digitale", texte: "Voir la page Communication digitale" },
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
    "Les outils utilisés et l’usage de vos données vous sont présentés avant la mise en place. Rien n’est installé sans votre accord.",
  ],
  [
    "Et si l’automatisation s’arrête de fonctionner ?",
    "Les réglages sont compris pendant 30 jours dans les formules Parcours complet et Assistant IA. Un suivi mensuel est proposé ensuite.",
  ],
];

export default function AutomatisationIA() {
  return (
    <>
      <ScrollFilm
        dossier="/films/ia-v1"
        images={158}
        alt="Une puce électronique sur son circuit imprimé ; des pistes de cuivre s’allument en ambre autour d’elle."
      >
        <Calque de={-1} a={0.18}>
          <p className="em-etiquette em-etiquette--image">Automatisation IA</p>
          <h1 className="em-affichage">Votre temps vaut mieux que la saisie et les relances.</h1>
          <p className="em-chapeau">
            Emovia repère ce qui peut être automatisé dans votre quotidien, le met en place et forme votre équipe. Diagnostic compris, à partir
            de {prixMin}.
          </p>
          <div className="em-ouverture__actions max-md:hidden">
            <BoutonAppel />
            <a className="em-btn em-btn--secondaire em-btn--simple" href="#offres">
              Voir les formules et les prix
            </a>
          </div>
        </Calque>
        {/* Plus tard que sur les autres pages : entre 0,55 et 0,68 le film traverse un passage très clair où le texte ne se lit pas. */}
        <Calque de={0.7} a={0.94} centre>
          <p className="em-titre-2" style={{ maxWidth: "24ch", textWrap: "balance" }}>
            Vous choisissez ce qui part seul et ce qui attend votre accord.
          </p>
        </Calque>
      </ScrollFilm>

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="Trois situations" titre="Trois situations que vous connaissez." />
        <Piliers items={SITUATIONS} />
      </section>

      <section id="prestations" className="v2-conteneur v2-bloc">
        <Entete etiquette="Vous gardez la main" titre="L’IA prépare. Vous décidez." />
        <Illustration
          src="/illustrations/ia-parcours.webp"
          alt="Un ordinateur portable sur un bureau : à l’écran, un parcours d’automatisation en cinq étapes reliées, dont une en ambre."
        />
        <Piliers items={MAIN} numerote={false} />
      </section>

      <section id="offres" data-theme="jour" className="em-section v2-section">
        <div className="v2-conteneur flex flex-col gap-16">
          <Entete etiquette="Offres et prix" titre="Des prix annoncés avant le premier appel.">
            Trois niveaux, de la tâche isolée à l’assistant sur mesure.
          </Entete>
          <Offres series={["ia"]} />
        </div>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="Méthode" titre="Quatre rendez-vous. Vous validez à chacun." />
        <Etapes items={METHODE} />
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="Pour aller plus loin" titre="Une automatisation commence souvent par un formulaire.">
          Votre site peut recevoir les demandes et les traiter tout seul. Les deux se conçoivent ensemble.
        </Entete>
        <Solutions items={PLUS_LOIN} />
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="FAQ" titre="Questions fréquentes." />
        <Faq items={FAQ} />
      </section>

      <Contact titre="Trente minutes pour repérer ce qui vous prend du temps.">
        Au programme&nbsp;: vos tâches de la semaine, ce qui peut être automatisé, et la formule qui convient. Sans engagement.
      </Contact>
    </>
  );
}
