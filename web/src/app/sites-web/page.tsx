import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BoutonAppel, Coche, Fleche } from "@/components/ds/Bouton";
import { Entete } from "@/components/ds/Entete";
import { Contact } from "@/components/ds/Pied";
import { Chantier, FenetreAccueil, FenetreContact, FenetreRealisations, Parcours, Redimensionnement } from "@/components/interfaces/SitesWeb";
import { Offres } from "@/components/offres/Offres";
import { Scene } from "@/components/scroll/Scene";
import { Calque, ScrollFilm } from "@/components/scroll/ScrollFilm";
import { OFFRES } from "@/data/offres";
import { LIEN_APPEL } from "@/data/site";
import { euros, minimum } from "@/lib/prix";

const prixMin = euros(minimum(["vitrine", "tunnel"]));

export const metadata: Metadata = {
  title: "Création de site vitrine et tunnel de vente dans le Bas-Rhin",
  description: `Site vitrine ou tunnel de vente à partir de ${prixMin} : image de marque, maquette, développement, mise en ligne et référencement compris. Audit de votre site offert.`,
};

const BENEFICES = [
  { titre: "Il dit ce que vous faites en dix secondes.", texte: "Votre métier, votre zone, votre spécialité : le visiteur comprend sans chercher.", fenetre: <FenetreAccueil /> },
  { titre: "Il montre votre travail.", texte: "Des réalisations, des photos, des cas concrets, plutôt que des promesses.", fenetre: <FenetreRealisations /> },
  { titre: "Il rend le contact évident.", texte: "Un appel, un devis, un rendez-vous : toujours à portée de clic, sur mobile aussi.", fenetre: <FenetreContact /> },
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
  { href: "/video", titre: "Site et images", lien: "Voir la page Vidéo" },
  { href: "/automatisation-ia", titre: "Site et automatisation", lien: "Voir la page Automatisation IA" },
  { href: "/video", titre: "Tunnel et vidéo", lien: "Voir la page Vidéo" },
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

// Espace insécable avant : ; ? ! et avant « h » dans « 48 h ».
const typo = (s: string) => s.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/(\d) h\b/g, "$1\u00a0h");

// Page pilote. Le film d'ouverture (v1) est généré : sources dans films-src/sites-web, découpe par scripts/extraire-film.sh.
export default function SitesWeb() {
  return (
    <>
      <ScrollFilm
        dossier="/films/sites-web-v1"
        images={154}
        alt="Un ordinateur portable ouvert dans la pénombre ; son écran montre des panneaux lumineux en profondeur."
      >
        <Calque de={-1} a={0.18}>
          <p className="em-etiquette em-etiquette--image">Sites web et tunnels de vente</p>
          <h1 className="em-affichage">Un site à la hauteur de votre travail.</h1>
          <p className="em-chapeau" style={{ color: "var(--encre)" }}>
            Site vitrine ou tunnel de vente, conçu pour votre activité. Image de marque, maquette, développement, mise en ligne et
            référencement&nbsp;: tout est compris, à partir de {prixMin}.
          </p>
          {/* Sur mobile, la barre du bas porte déjà le bouton d'appel : ces deux boutons laissent la place à l'image. */}
          <div className="em-ouverture__actions max-md:hidden">
            <BoutonAppel />
            <a className="em-btn em-btn--secondaire em-btn--simple" href="#offres">
              Voir les offres et les prix
            </a>
          </div>
        </Calque>
        <Calque de={0.5} a={0.84} centre>
          <p className="em-titre-2" style={{ maxWidth: "24ch", textWrap: "balance" }}>
            Vous avez déjà un site&nbsp;? Son audit est offert, avec un compte rendu sous 48&nbsp;h.
          </p>
        </Calque>
      </ScrollFilm>

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="Ce que votre site doit faire" titre="Un bon site fait trois choses." />
        <ol className="em-piliers">
          {BENEFICES.map(({ titre, texte, fenetre }, i) => (
            <li key={titre} className={i === 1 ? "em-pilier em-pilier--haute" : "em-pilier"}>
              {fenetre}
              <span className="em-etiquette mt-4 self-start">{i + 1}</span>
              <h3 className="em-titre-3">{titre}</h3>
              <p className="em-corps-s">{typo(texte)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="prestations" className="v2-conteneur v2-bloc">
        <Entete etiquette="Site vitrine ou tunnel de vente" titre={typo("Site vitrine ou tunnel de vente : lequel vous faut-il ?")} />
        <Scene className="v2-deux">
          {PRESTATIONS.map((p) => (
            <article key={p.nom} className="em-offre">
              {p.visuel}
              <div>
                <h3 className="em-titre-2">{p.nom}</h3>
                <p className="em-chapeau" style={{ marginTop: "var(--espace-2)" }}>
                  {p.pour}
                </p>
              </div>
              <ul className="em-liste">
                {p.points.map((point) => (
                  <li key={point}>
                    <Coche />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="em-offre__pour">
                <strong>Le bon choix</strong>
                {p.choix}
              </p>
            </article>
          ))}
        </Scene>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="Ce que comprend un site Emovia" titre="Cinq étapes comprises dans chaque site." />
        <Chantier etapes={ETAPES.map(([titre, texte]) => [titre, typo(texte)])} />
      </section>

      <section id="offres" data-theme="jour" className="em-section v2-section">
        <div className="v2-conteneur flex flex-col gap-16">
          <Entete etiquette="Offres et prix" titre="Des prix annoncés avant le premier appel.">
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
        <Entete etiquette="Méthode" titre="Quatre rendez-vous. Vous validez à chacun." />
        {/* Image générée (Higgsfield) : une ambiance de travail, pas une réalisation. */}
        <figure className="em-media mb-4 aspect-[16/10] md:aspect-[21/9]">
          <Image
            src="/illustrations/sites-web-methode.webp"
            alt="Un bureau vu de dessus : un carnet de croquis de pages web, un nuancier bleu-noir et ambre, un ordinateur."
            fill
            sizes="(max-width: 1380px) 92vw, 1300px"
          />
        </figure>
        <ol className="em-etapes">
          {METHODE.map(([titre, texte]) => (
            <li key={titre} className="em-etape">
              <h3 className="em-titre-3">{titre}</h3>
              <p className="em-corps-s">{typo(texte)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="Pour aller plus loin" titre="Un site vit mieux avec de vraies images.">
          Photos et vidéos tournées chez vous, publications régulières, demandes traitées automatiquement&nbsp;: tout peut être réuni dans la
          même proposition.
        </Entete>
        <ul className="em-solutions">
          {PLUS_LOIN.map((l) => (
            <li key={l.titre}>
              <Link className="em-solution" href={l.href}>
                <h3 className="em-titre-3">{l.titre}</h3>
                <p className="em-corps-s">{l.lien}</p>
                <span className="em-solution__puce">
                  <Fleche />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="FAQ" titre="Questions fréquentes." />
        <div className="v2-faq">
          {FAQ.map(([question, reponse]) => (
            <details key={question} name="faq">
              <summary>{typo(question)}</summary>
              <p className="em-corps">{typo(reponse)}</p>
            </details>
          ))}
        </div>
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
