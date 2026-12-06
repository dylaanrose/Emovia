import Image from "next/image";
import Link from "next/link";
import { BoutonAppel, Coche, Fleche } from "@/components/ds/Bouton";
import { Etapes, Faq, Illustration, Piliers } from "@/components/ds/Blocs";
import { Entete } from "@/components/ds/Entete";
import { Contact } from "@/components/ds/Pied";
import { Capture, Navigateur } from "@/components/interfaces/Navigateur";
import { Portail } from "@/components/scroll/Portail";
import { Scene } from "@/components/scroll/Scene";
import { Calque, ScrollFilm } from "@/components/scroll/ScrollFilm";
import type { CleSerie } from "@/data/offres";
import { euros, minimum } from "@/lib/prix";
import { typo } from "@/lib/typo";

// Accueil. On entre par le o du logo (composant Portail), qui s'ouvre sur le film de l'atelier : la caméra longe
// le bureau et passe devant un objet par expertise. Les textes viennent de la V1.

// `image` est la première image du film de la page : la carte montre l'objet par lequel on y entre.
// `de` et `a` : le moment du film de l'accueil où la caméra passe devant cet objet.
// Relevés sur le film : la puce sort du cadre vers l'image 36, le téléphone vers la 58, l'appareil photo vers la 83,
// l'ordinateur vers la 118 (une image f correspond à p = 0,14 + (f - 1) × 0,86 / 157).
type Expertise = { href: string; nom: string; series: CleSerie[]; periode?: string; accroche: string; texte: string; image: string; de: number; a: number };

const EXPERTISES: Expertise[] = [
  {
    href: "/sites-web",
    nom: "Sites web",
    series: ["vitrine", "tunnel"],
    accroche: "Un site à la hauteur de votre travail.",
    texte: "Site vitrine et tunnel de vente. Image de marque, maquette, mise en ligne et référencement compris.",
    image: "/films/sites-web-v2/0001.webp",
    de: 0.59,
    a: 0.78,
  },
  {
    href: "/video",
    nom: "Vidéo",
    series: ["motion", "drone"],
    accroche: "Ce que vous faites mérite d’être vu.",
    texte: "Vidéo animée et drone immobilier. Montage et formats pour vos réseaux compris.",
    image: "/films/video-v1/0001.webp",
    de: 0.45,
    a: 0.59,
  },
  {
    href: "/communication",
    nom: "Communication digitale",
    series: ["comm"],
    periode: "par mois",
    accroche: "Votre savoir-faire, visible chaque semaine.",
    texte: "Vos publications créées et diffusées sur tous vos réseaux. Audit de votre présence compris.",
    image: "/films/communication-v1/0001.webp",
    de: 0.33,
    a: 0.45,
  },
  {
    href: "/automatisation-ia",
    nom: "Automatisation IA",
    series: ["ia"],
    accroche: "Votre temps vaut mieux que la saisie et les relances.",
    texte: "Demandes, relances et saisie prises en charge. Diagnostic et prise en main compris.",
    image: "/films/ia-v1/0001.webp",
    de: 0.19,
    a: 0.33,
  },
];

const prix = (e: Expertise) => euros(minimum(e.series)) + (e.periode ? ` ${e.periode}` : "");

const ENGAGEMENTS = [
  { titre: "Un seul interlocuteur.", texte: "Dylan suit votre projet du premier appel à la mise en ligne. Vous n’expliquez votre activité qu’une fois." },
  { titre: "Des prix annoncés.", texte: "Chaque prestation affiche son prix de départ et ce qu’il comprend. Le devis que vous recevez est ferme." },
  { titre: "Vous validez avant chaque étape.", texte: "Maquette, script, calendrier : rien n’est produit ni publié sans votre accord." },
];

// Les vraies réalisations, avec leurs vraies captures (public/realisations).
const REALISATIONS = [
  {
    cle: "eclipsia",
    nom: "Eclipsia",
    type: "Site vitrine · Agence marketing",
    texte: "Une agence qui révèle l’identité des entreprises. Le site présente ses services et ses tarifs, jusqu’à la demande de diagnostic.",
    points: ["L’univers de la marque, de l’ombre à la lumière.", "Les services expliqués simplement.", "Les prix affichés, à la carte et en packs."],
    url: "https://www.eclipsiagence.fr/",
  },
  {
    cle: "fitbyval",
    nom: "FITBYVAL",
    type: "Page de vente · Préparation physique",
    texte: "Off Season Football, un programme de préparation physique pour footballeurs. La page présente le programme et conduit jusqu’à l’achat.",
    points: ["Le programme expliqué phase par phase.", "Le format et le contenu détaillés.", "Les questions traitées avant l’achat."],
    url: "https://off-season-football.fitbyval.fr/",
  },
  {
    cle: "ceremonia",
    nom: "Ceremonia",
    type: "Site vitrine · Restaurant rooftop à Bali",
    texte: "Un restaurant et bar sur les toits d’Ubud. Le site fait découvrir le lieu, la carte et l’ambiance, et permet de réserver une table.",
    points: ["L’ambiance du lieu dès la première image.", "La carte, l’histoire et les avis réunis.", "Le site en anglais, en français et en espagnol."],
    url: "https://www.ceremonia-rooftop.com/",
  },
] as const;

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
      <ScrollFilm
        className="v2-film--accueil"
        dossier="/films/accueil-v1"
        images={158}
        longueur={400}
        depart={0.14}
        alt="Un bureau dans la pénombre : une puce électronique, un téléphone, un appareil photo et un ordinateur portable, éclairés d’ambre."
      >
        <Portail />
        {/* Le titre s'efface avant que le logo, en grossissant, n'arrive sur lui. */}
        <Calque de={-1} a={0.055} className="v2-film__calque--titre">
          <h1 className="em-affichage">Votre travail mérite d’être vu, compris et choisi.</h1>
          <p className="em-chapeau">
            Sites web, vidéo, communication et automatisation IA pour les entreprises du Bas-Rhin. Un seul interlocuteur, des prix annoncés, à
            partir de {euros(minimum())}.
          </p>
          <div className="em-ouverture__actions max-md:hidden">
            <BoutonAppel />
            <a className="em-btn em-btn--secondaire em-btn--simple" href="#services">
              Voir les expertises et les prix
            </a>
          </div>
          <p className="em-legende max-md:hidden">Pour les artisans, commerces, indépendants, agences immobilières et clubs sportifs.</p>
        </Calque>
        {/* Un calque par objet, au moment où la caméra passe devant. Sans mode film, la section Expertises suffit : ils ne sont pas affichés. */}
        {EXPERTISES.map((e) => (
          <Calque key={e.href} de={e.de} a={e.a} className="v2-film__calque--film">
            <p className="em-etiquette em-etiquette--image">{e.nom}</p>
            <p className="em-titre-1">{e.accroche}</p>
            <p className="em-chapeau">À partir de {prix(e)}</p>
            <Link className="em-btn em-btn--secondaire" href={e.href} aria-label={`Entrer : ${e.nom}`}>
              Entrer
              <span className="em-btn__puce">
                <Fleche />
              </span>
            </Link>
          </Calque>
        ))}
        <Calque de={0.81} a={0.97} centre className="v2-film__calque--film">
          <p className="em-titre-2" style={{ maxWidth: "20ch", textWrap: "balance" }}>
            Quatre expertises, une seule agence.
          </p>
        </Calque>
      </ScrollFilm>

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="Engagements" titre="Trois engagements, dès le premier appel." />
        <Piliers items={ENGAGEMENTS} />
      </section>

      <section id="services" className="v2-conteneur v2-bloc">
        <Entete etiquette="Expertises" titre="Quatre expertises, une seule agence.">
          Chacune se commande seule. Elles donnent leur pleine mesure ensemble.
        </Entete>
        <div className="em-services">
          {EXPERTISES.map((e) => (
            <Link key={e.href} className="em-service" href={e.href}>
              <Illustration src={e.image} alt="" className="em-media--m" />
              <div className="em-service__corps">
                <h3 className="em-titre-2">{e.nom}</h3>
                <p className="em-legende">À partir de {prix(e)}</p>
                <p className="em-chapeau" style={{ color: "var(--encre)" }}>
                  {e.accroche}
                </p>
                <p className="em-corps-s">{e.texte}</p>
              </div>
              <span className="em-service__pied">
                Voir les formules
                <Fleche />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="v2-conteneur v2-bloc">
        <p className="em-etiquette self-start">Réalisations</p>
        {REALISATIONS.map((r) => (
          <article key={r.cle} className="v2-rea">
            <div className="flex flex-col items-start gap-6">
              <p className="em-legende">{r.type}</p>
              <h2 className="em-titre-1">{r.nom}</h2>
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
            {/* L'écran se redresse à mesure qu'il entre dans la page (voir .v2-rea dans globals.css). */}
            <Scene className="v2-rea__ecran" debut="top 95%" fin="center 55%">
              <Navigateur adresse={new URL(r.url).hostname.replace("www.", "")}>
                <Capture nom={r.cle} sizes="(max-width: 1080px) 92vw, 56vw" />
              </Navigateur>
            </Scene>
          </article>
        ))}
        <BoutonAppel className="self-start" />
      </section>

      <section data-theme="jour" className="em-section v2-section">
        <div className="v2-conteneur flex flex-col gap-16">
          <Entete etiquette="Méthode" titre="Quatre rendez-vous. Vous validez à chacun." />
          {/* Un trait ambre se trace au-dessus des étapes pendant qu'elles défilent. */}
          <Scene className="v2-fil" debut="top 80%" fin="top 30%">
            <Etapes items={METHODE} />
          </Scene>
        </div>
      </section>

      <section id="a-propos" className="v2-conteneur v2-bloc">
        <div className="em-equipe">
          <figure className="em-media em-media--portrait">
            <Image src="/dylan-rose.webp" alt="Portrait de Dylan Rosé" width={960} height={1200} sizes="(max-width: 768px) 90vw, 30vw" />
          </figure>
          <div className="em-equipe__texte">
            <p className="em-etiquette">Interlocuteur</p>
            <h2 className="em-titre-1">Dylan Rosé, votre interlocuteur.</h2>
            <p className="em-chapeau">
              {typo(
                "Photographe, vidéaste et webdesigner dans le Bas-Rhin. Emovia, c’est l’émotion en mouvement : le geste précis d’un artisan dans son atelier, la réaction d’un joueur après un but, l’atmosphère d’un lieu quand on y entre pour la première fois. C’est ce que chaque projet cherche à transmettre.",
              )}
            </p>
            <BoutonAppel />
          </div>
        </div>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="FAQ" titre="Avant de nous appeler." />
        <Faq items={FAQ} />
      </section>

      <Contact />
    </>
  );
}
