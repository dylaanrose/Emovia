import type { Metadata } from "next";
import Link from "next/link";
import { Fleche } from "@/components/ds/Bouton";
import { Piliers, Portrait } from "@/components/ds/Blocs";
import { Entete } from "@/components/ds/Entete";
import { Ouverture } from "@/components/ds/Ouverture";
import { Contact } from "@/components/ds/Pied";
import { typo } from "@/lib/typo";
import { adresse } from "@/data/site";

export const metadata: Metadata = {
  ...adresse("/a-propos"),
  title: "À propos",
  description:
    "Dylan Rosé, votre interlocuteur unique chez Emovia Agency. Sites web, vidéo, communication digitale et automatisation IA dans le Bas-Rhin.",
};

const REPERES = [
  ["30 min", "Un appel pour faire le point", "Un premier échange pour comprendre votre activité et vos objectifs."],
  ["1", "Un seul interlocuteur", "Dylan suit votre projet du premier appel à la mise en ligne."],
  ["5", "Cinq expertises réunies", "Sites web, vidéo, motion design, communication digitale et automatisation IA, sans multiplier les prestataires."],
];

const EXPERTISES = [
  { href: "/sites-web", nom: "Sites web", texte: "Site vitrine et tunnel de vente." },
  { href: "/video", nom: "Vidéo", texte: "Prise de vue au drone et caméra stabilisée." },
  { href: "/video#offres", nom: "Motion design", texte: "Pour expliquer ce qui ne se filme pas." },
  { href: "/communication", nom: "Communication digitale", texte: "Des contenus réguliers sur vos canaux." },
  { href: "/automatisation-ia", nom: "Automatisation IA", texte: "Les tâches répétitives confiées à des outils d’IA." },
];

// L'histoire d'Emovia, en trois grandes lignes : le nom, ce que les projets captent, ce à quoi ils servent.
const HISTOIRE = [
  {
    titre: "Émotion et mouvement",
    texte:
      "Emovia réunit ces deux mots : une image en mouvement fait ressentir ce qu’on éprouverait sur place, devant votre lieu ou votre savoir-faire.",
  },
  {
    titre: "Ce que chaque projet capte",
    texte:
      "Le geste d’un artisan, la réaction d’un joueur après un but, l’atmosphère d’un lieu : ces moments se retrouvent dans chaque photo, vidéo et site.",
  },
  {
    titre: "Au service de votre activité",
    texte:
      "Chaque projet part de votre objectif : être trouvé, recevoir des demandes, gagner du temps. Les premiers résultats sont regardés ensemble.",
  },
];

const PORTRAIT = typo(
  "Photographe, vidéaste et webdesigner dans le Bas-Rhin, Dylan est votre contact unique chez Emovia, de l’appel de découverte à la mise en ligne. Il a conçu les sites de Crescend’eau, d’Eclipsia, de FITBYVAL et de Ceremonia, un restaurant sur les toits d’Ubud.",
);

export default function APropos() {
  return (
    <>
      <Ouverture
        titre="Un interlocuteur, cinq métiers."
        chapeau={
          <>
            Emovia, c’est Dylan Rosé&nbsp;: sites web, vidéo, motion design, communication digitale et automatisation IA pour les entreprises du Bas-Rhin.
          </>
        }
        lien={{ href: "#expertises", texte: "Voir les expertises" }}
      />

      <section className="v2-conteneur v2-bloc">
        <Entete titre="L’histoire d’Emovia." />
        <Piliers items={HISTOIRE} />
      </section>

      <Portrait texte={PORTRAIT}>
        <Link className="em-lien" href="/#realisations">
          Voir les réalisations
          <Fleche />
        </Link>
      </Portrait>

      <section className="v2-conteneur v2-bloc">
        <Entete titre="Pour travailler ensemble." />
        <ol className="em-piliers">
          {REPERES.map(([chiffre, titre, texte], i) => (
            <li key={titre} className={i === 1 ? "em-pilier em-pilier--haute min-h-0" : "em-pilier min-h-0"}>
              <p className="em-chiffre mb-8">{chiffre.replace(" ", "\u00a0")}</p>
              <h3 className="em-titre-3">{titre}</h3>
              <p className="em-corps-s">{texte}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="expertises" className="v2-conteneur v2-bloc">
        <Entete titre="Cinq axes de développement." />
        <ul className="em-solutions">
          {EXPERTISES.map((e) => (
            <li key={e.href}>
              <Link className="em-solution" href={e.href}>
                <h3 className="em-titre-3">{e.nom}</h3>
                <p className="em-corps-s">{e.texte}</p>
                <span className="em-solution__puce">
                  <Fleche />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Contact titre="Parlons de votre projet." action={null}>
        Un appel de 30&nbsp;minutes pour faire le point.
      </Contact>
    </>
  );
}
