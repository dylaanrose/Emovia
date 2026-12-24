import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Coche } from "@/components/ds/Bouton";
import { Scene } from "@/components/scroll/Scene";
import { Boucle } from "./Boucle";
import { Clip, Exemple, Navigateur } from "./Navigateur";
import { PasAPas, rang } from "./PasAPas";

// Les illustrations de la page Vidéo. Les images et les boucles viennent d'un vrai tournage au drone d'Emovia, le stade de la
// Meinau à Strasbourg (public/exemples/meinau, voir SOURCES-VISUELS.md). Le reste est dessiné en CSS (voir « Page Vidéo » dans
// globals.css) ; le drone qui traverse la page est une image générée, décorative. Le texte de la page dit déjà tout.

const ordre = (n: number) => ({ "--n": n }) as CSSProperties;

// Un plan de la vidéo d'exemple : trois formes aux couleurs de la marque. --n change la composition d'un plan à l'autre.
const Plan = ({ n = 0 }: { n?: number }) => (
  <span className="v2-plan" style={ordre(n)}>
    <i />
    <i />
    <i />
  </span>
);

const BRIEF = [
  ["Ce qu’elle doit montrer", "Votre offre, en une idée"],
  ["À qui", "Vos futurs clients"],
  ["Durée", "30 secondes"],
  ["Formats", "Paysage et portrait"],
];

const SCRIPT = ["Le problème de votre client.", "Votre solution, dite simplement.", "Comment vous joindre."];

// Un clip posé sur une piste : début et longueur en part de la piste. Les clips arrivent dans l'ordre de --n.
const clip = (x: number, w: number, n: number) => ({ "--x": x, "--w": w, "--n": n }) as CSSProperties;

// La piste son : une enveloppe en dents inégales, découpée dans un peigne de traits.
const ONDE = [3, 7, 5, 9, 4, 8, 6, 9, 3, 7, 5, 8, 4, 6, 9, 5, 7, 3, 8, 6];
const bord = (sens: number) => ONDE.map((a, k) => `${((k / (ONDE.length - 1)) * 100).toFixed(1)}% ${50 + sens * a * 5}%`);
const onde = `polygon(${[...bord(-1), ...bord(1).reverse()].join(",")})`;

// Les quatre plans du tournage, dans l'ordre du montage : la photo, puis son début et sa fin sur la piste (en part des 18 s du film).
// Le dernier finit un peu après 1 : au repos d'une scène pas à pas (tête en bout de piste), il reste le plan à l'image.
const PLANS: [string, number, number][] = [
  ["approche", 0, 0.33],
  ["pelouse", 0.33, 0.58],
  ["stade", 0.58, 0.8],
  ["ville", 0.8, 1.01],
];
const plan = ([nom, de, fin]: (typeof PLANS)[number], n: number) =>
  ({ ...clip(de, Math.min(fin, 1) - de, n), "--de": de, "--fin": fin, backgroundImage: `url(/exemples/meinau/${nom}-v.webp)` }) as CSSProperties;
const MONITEUR = "(max-width: 1080px) 62vw, 34vw";

// Le banc de montage : le moniteur, le chutier et les pistes (voir « Le montage » dans globals.css), avec les plans du vrai
// tournage au drone d'Emovia, le stade de la Meinau à Strasbourg.
// boucle : la lecture tourne en boucle (composant Boucle). film : le moniteur passe le vrai film, calé sur la tête de lecture
// (la boucle qui le contient dure alors 18 s, classe v2-boucle--film). --secondes : la durée affichée par le chrono (30 par défaut).
type BancProps = { boucle?: boolean; film?: boolean; className?: string; style?: CSSProperties };
function Banc({ boucle, film, className = "", style }: BancProps) {
  return (
    <div className={`v2-montage ${boucle ? "v2-montage--boucle" : ""} ${className}`} style={style}>
      <div className="v2-montage__moniteur">
        {film ? (
          <span style={{ "--de": 0 } as CSSProperties}>
            <Clip src="meinau/film" sizes={MONITEUR} tot />
          </span>
        ) : (
          PLANS.map(([nom, de]) => (
            <span key={nom} style={{ "--de": de } as CSSProperties}>
              <Exemple src={`meinau/${nom}`} sizes={MONITEUR} />
            </span>
          ))
        )}
        <b>Stade de la Meinau, Strasbourg</b>
        <small />
      </div>
      <div className="v2-montage__chutier">
        <small>Plans</small>
        {PLANS.map((p, n) => (
          <span key={p[0]} className="v2-montage__plan" style={plan(p, n)} />
        ))}
      </div>
      <div className="v2-montage__pistes">
        <span className="v2-montage__regle" />
        <p>
          <small>Titres</small>
          <i className="v2-montage__titre" style={clip(0.03, 0.2, 4)} />
        </p>
        <p className="v2-montage__image">
          <small>Image</small>
          {PLANS.map((p, n) => (
            <i key={p[0]} className="v2-montage__plan" style={plan(p, n)} />
          ))}
        </p>
        <p>
          <small>Son</small>
          <i className="v2-montage__son" style={{ ...clip(0, 1, 5), clipPath: onde }} />
        </p>
        <span className="v2-montage__tete" />
      </div>
    </div>
  );
}

// ——— Le banc en fenêtre : en miniature sur l'accueil (les plans défilent au survol), en grand en ouverture de la page Vidéo (film) ———
// C'est une vraie réalisation : pas d'étiquette « Exemple ».

export const RegieMeinau = ({ film }: { film?: boolean }) => (
  <Navigateur adresse="drone-meinau.mp4">
    <div aria-hidden="true">
      <Banc boucle film={film} style={{ "--secondes": 18 } as CSSProperties} />
    </div>
  </Navigateur>
);

// Les trois fichiers livrés : format, usage, largeur et hauteur.
const FORMATS = [
  { format: "Paysage 16:9", usage: "Site", l: 16, h: 9 },
  { format: "Carré 1:1", usage: "Annonces", l: 1, h: 1 },
  { format: "Portrait 9:16", usage: "Réseaux", l: 9, h: 16 },
];

// etapes : [titre, texte] des quatre rendez-vous, dans l'ordre des quatre calques ci-dessous.
export function Montage({ etapes }: { etapes: ReactNode[][] }) {
  return (
    <PasAPas className="v2-chantier--4" etapes={etapes} adresse="votre-video.mp4">
      {/* 1. Échange : le brief se remplit */}
      <div className="v2-chantier__calque v2-brief" style={rang(0)}>
        <small>Le brief</small>
        {BRIEF.map(([champ, valeur], n) => (
          <p key={champ} style={ordre(n)}>
            <span>{champ}</span>
            <b>{valeur}</b>
          </p>
        ))}
      </div>

      {/* 2. Conception : le script, puis le storyboard, puis la validation */}
      <div className="v2-chantier__calque v2-story" style={rang(1)}>
        <div className="v2-story__script">
          <small>Script</small>
          {SCRIPT.map((ligne, n) => (
            <p key={ligne} style={ordre(n)}>
              {ligne}
            </p>
          ))}
        </div>
        <div className="v2-story__planche">
          {[0, 1, 2, 3].map((n) => (
            <span key={n} style={ordre(n)}>
              <Plan n={n} />
              <small>Plan {n + 1}</small>
            </span>
          ))}
        </div>
        <p className="v2-chantier__bulle">
          <Coche />
          Script et storyboard validés
        </p>
      </div>

      {/* 3. Production : les plans se posent sur les pistes, puis la tête de lecture parcourt la première version */}
      <Banc className="v2-chantier__calque" style={rang(2)} />

      {/* 4. Diffusion : un fichier par usage. Chacun prend une largeur proportionnelle à son format : les trois aperçus ont la même hauteur. */}
      <div className="v2-chantier__calque v2-export" style={rang(3)}>
        {FORMATS.map(({ format, usage, l, h }, n) => (
          <div key={format} style={{ ...ordre(n), flexGrow: l / h }}>
            <span style={{ aspectRatio: `${l} / ${h}` }}>
              <Exemple src="meinau/ville" sizes={MONITEUR} />
            </span>
            <b>{usage}</b>
            <small>{format}</small>
            <i />
          </div>
        ))}
        <p className="v2-chantier__bulle">
          <Coche />
          Fichiers livrés
        </p>
      </div>
    </PasAPas>
  );
}

// Le drone de la page : à placer entre deux sections. Il traverse l'écran dans la marge qui les sépare, pendant que
// cette marge monte dans l'écran : il ne recouvre donc aucun texte. Image générée (Higgsfield), détourée, décorative.
// Variantes : « v2-survol--retour » (il revient de droite à gauche) et « v2-survol--pose » (il se pose sur le bloc suivant).
// Sans JavaScript ou en mouvement réduit, il n'est pas affiché (voir « Le drone » dans globals.css).
export function Survol({ className = "" }: { className?: string }) {
  return (
    <Scene className={`v2-survol ${className}`} debut="top 96%" fin="top 14%">
      <span className="v2-survol__sillage" />
      <Image className="v2-survol__drone" src="/illustrations/drone.webp" alt="" width={640} height={338} sizes="(max-width: 768px) 120px, 260px" />
    </Scene>
  );
}

// La visite : deux boucles du tournage de la Meinau, en plein écran. Au défilement, le drone descend vers le terrain éclairé,
// puis la vue à la verticale du terrain s'ouvre dans la forme du o, au même endroit (voir « La visite » dans globals.css).
// Sans JavaScript ou en mouvement réduit : les deux images, côte à côte.
export function Visite() {
  return (
    <Scene className="v2-visite" debut="top top" fin="bottom bottom">
      <Boucle className="v2-visite__cadre">
        <div className="v2-visite__plan v2-visite__ciel">
          <figure role="img" aria-label="Tournage au drone d’Emovia : le stade de la Meinau, à Strasbourg, vu du ciel la nuit.">
            <Clip src="meinau/survol" sizes="100vw" leger />
            <figcaption className="v2-vol" aria-hidden="true">
              <span className="v2-vol__rec">REC</span>
              <span className="v2-vol__batterie">86&nbsp;%</span>
              <span className="v2-vol__altitude">
                ALT <b /> m<i />
                18 km/h
              </span>
            </figcaption>
          </figure>
          <span className="em-etiquette">Tournage Emovia</span>
          <p>Vue du ciel.</p>
        </div>
        <div className="v2-visite__plan v2-visite__suite">
          <figure role="img" aria-label="Le même stade, filmé à la verticale du terrain.">
            <Clip src="meinau/terrain" sizes="100vw" leger />
          </figure>
          <span className="em-etiquette">Tournage Emovia</span>
          <p>Puis au-dessus du terrain.</p>
        </div>
      </Boucle>
    </Scene>
  );
}

// Le visuel de la carte « Drone immobilier » : la même image livrée dans les deux formats, paysage et portrait (tournage de la Meinau).
// Le portrait glisse à sa place pendant que la carte monte dans l'écran (--p de la scène qui la contient).
export const Formats = () => (
  <figure className="em-media em-media--m v2-formats" aria-hidden="true">
    {["Paysage", "Portrait"].map((format) => (
      <span key={format}>
        <Exemple src="meinau/pelouse" sizes="(max-width: 768px) 80vw, 40vw" />
        <small>{format}</small>
      </span>
    ))}
  </figure>
);

// Le visuel de la carte « Motion design » : une animation et sa ligne de temps. Les formes vont d'une image clé à l'autre
// pendant que la tête de lecture avance, en boucle (composant Boucle). Tout est dessiné : rien ici n'est une réalisation.
const CLES: [string, number[]][] = [
  ["Position", [0, 0.55, 1]],
  ["Échelle", [0.2, 0.8]],
  ["Opacité", [0, 0.35]],
];

export const ImagesCles = () => (
  <figure className="em-media em-media--m v2-cles" aria-hidden="true">
    <Plan />
    <figcaption>
      {CLES.map(([nom, temps]) => (
        <p key={nom}>
          <small>{nom}</small>
          {temps.map((x) => (
            <i key={x} style={{ "--x": x } as CSSProperties} />
          ))}
        </p>
      ))}
      <span className="v2-cles__tete" />
    </figcaption>
  </figure>
);
