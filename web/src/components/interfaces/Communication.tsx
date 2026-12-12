import type { CSSProperties } from "react";
import { Coche } from "@/components/ds/Bouton";
import { Scene } from "@/components/scroll/Scene";
import { Exemple, MarqueExemple } from "./Navigateur";

// Les illustrations de la page Communication : le mois d'un commerce d'exemple, une boulangerie. Ses photos sont
// générées (Higgsfield) et étiquetées « Exemple » : ce ne sont pas des réalisations. Mise en forme : « Page
// Communication » dans globals.css. Décoratif : le texte de la page dit déjà tout, d'où aria-hidden.

// vient(a) : dans une boucle, l'élément change d'état à ce moment du tour, de 0 à 1.
const vient = (a: number) => ({ "--a": a }) as CSSProperties;
const photo = (nom: string) => `communication/${nom}`;

// Les publications de la semaine : jour, photo, légende, et le moment du tour où chacune arrive à l'écran du téléphone.
const SEMAINE = [
  { jour: "Lundi", nom: "croissants", texte: "Sortie du four, dès l’aube.", a: 0.07 },
  { jour: "Mercredi", nom: "mains", texte: "Le pétrissage, à la main.", a: 0.16 },
  { jour: "Vendredi", nom: "four", texte: "La fournée du vendredi.", a: 0.32, video: true },
  { jour: "Dimanche", nom: "tartes", texte: "Les tartes du dimanche.", a: 0.48 },
];
const POST = "(max-width: 1080px) 32vw, 18vw";

const trait = { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Actions = () => (
  <p className="v2-tel__actions">
    <svg {...trait}>
      <path d="M8 13.5S2.5 10 2.5 6.2A3 3 0 0 1 8 4.6a3 3 0 0 1 5.5 1.6C13.5 10 8 13.5 8 13.5Z" />
    </svg>
    <svg {...trait}>
      <path d="M2.5 8a5.5 5.5 0 1 1 2.6 4.7l-2.6.8.8-2.6A5.4 5.4 0 0 1 2.5 8Z" />
    </svg>
    <svg {...trait}>
      <path d="m13.5 2.5-6.3 6.3m6.3-6.3-4 11-2.3-4.7-4.7-2.3 11-4Z" />
    </svg>
  </p>
);

// ——— L'ouverture de la page : le fil du commerce défile d'une publication à l'autre pendant que le programme de la
// semaine se coche, en boucle (composant Boucle). Au repos : la dernière publication, tout est publié. ———

export const Fil = ({ tot }: { tot?: boolean }) => (
  <div className="v2-cadre v2-reseau" aria-hidden="true">
    <div className="v2-tel" data-theme="jour">
      <p className="v2-tel__compte">
        <i />
        votre.boulangerie
      </p>
      <div className="v2-tel__fil">
        {[...SEMAINE, { nom: "pains", texte: "", video: false }].map(({ nom, texte, video }, n) => (
          <article key={nom}>
            <span className={video ? "v2-tel__video" : undefined}>
              <Exemple src={photo(nom)} sizes={POST} tot={tot && n === 3} />
              {video && <em>Vidéo</em>}
            </span>
            <Actions />
            <p>
              <b>votre.boulangerie</b> {texte}
            </p>
          </article>
        ))}
      </div>
    </div>
    <div className="v2-reseau__plan">
      <p className="v2-reseau__titre">
        Cette semaine
        <MarqueExemple />
      </p>
      <ol>
        {SEMAINE.map(({ jour, nom, texte, a }) => (
          <li key={nom} className="v2-moment" style={vient(a)}>
            <span>
              <Exemple src={photo(nom)} sizes="96px" />
            </span>
            <p>
              <b>{jour}</b>
              {texte}
            </p>
            <em>Programmé</em>
            <strong>
              <Coche />
              Publié
            </strong>
          </li>
        ))}
      </ol>
      <p className="v2-reseau__accord">
        <Coche />
        Calendrier validé par vous
      </p>
    </div>
  </div>
);

// ——— Le tournage : les photos du mois, côte à côte. Fermée, une photo est une haute pilule ; ouverte, elle s'étire jusqu'au
// carré et montre sa légende. Au défilement (--p de Scene), l'ouverture passe de l'une à l'autre ; au survol, c'est la
// photo survolée qui s'ouvre. Sur téléphone : une rangée de photos ouvertes, à faire glisser au doigt. ———

const TOURNAGE = [
  ["comptoir", "Avant l’ouverture."],
  ["pains", "Les pains du jour."],
  ["croissants", "Sortie du four, dès l’aube."],
  ["mains", "Le pétrissage, à la main."],
  ["tartes", "Les tartes du dimanche."],
  ["four", "La fournée du vendredi."],
  ["cafe", "Le café du matin."],
];

export const Tournage = () => (
  <Scene className="v2-tournage">
    <ul aria-label="Exemple : les photos d’un tournage dans une boulangerie">
      {TOURNAGE.map(([nom, texte], n) => (
        <li key={nom} style={{ "--i": n } as CSSProperties}>
          <figure>
            <span>
              <Exemple src={photo(nom)} sizes="(max-width: 768px) 100vw, 580px" />
            </span>
            <MarqueExemple />
            <figcaption>{texte}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Scene>
);

// ——— Le calendrier du mois : quatre semaines, trois publications par semaine (lundi, mercredi, vendredi).
// Dans une boucle, il se remplit publication après publication. Au repos : le mois complet. ———

const MOIS = ["croissants", "mains", "four", "pains", "cafe", "tartes", "comptoir", "croissants", "four", "mains", "pains", "tartes"];
const JOURS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
const AUJOURDHUI = 9; // le mercredi de la deuxième semaine

export const Calendrier = () => (
  <figure className="v2-mois" aria-hidden="true">
    <figcaption>
      <b>Le calendrier du mois</b>
      <span>{MOIS.length} publications, validées par vous</span>
      <MarqueExemple />
    </figcaption>
    <div className="v2-mois__grille">
      {JOURS.map((jour) => (
        <small key={jour}>{jour}</small>
      ))}
      {Array.from({ length: 28 }, (_, n) => {
        const rang = Math.floor(n / 7) * 3 + [0, 2, 4].indexOf(n % 7); // le rang de la publication du jour, s'il y en a une
        return (
          <span key={n} className={n === AUJOURDHUI ? "v2-mois__jour v2-mois__jour--aujourdhui" : "v2-mois__jour"}>
            {[0, 2, 4].includes(n % 7) && (
              <span className="v2-vient" style={vient(0.06 + rang * 0.045)}>
                <Exemple src={photo(MOIS[rang])} sizes="(max-width: 768px) 13vw, 180px" />
              </span>
            )}
            <i>{n + 1}</i>
          </span>
        );
      })}
    </div>
  </figure>
);
