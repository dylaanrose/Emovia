import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Coche } from "@/components/ds/Bouton";
import { Scene } from "@/components/scroll/Scene";
import { Boucle } from "./Boucle";
import { Clip, Exemple, MarqueExemple, Navigateur } from "./Navigateur";
import { PasAPas, rang } from "./PasAPas";

// Les illustrations de la page Vidéo. La vidéo d'exemple (« votre-video.mp4 ») est celle d'une maison à vendre : ses plans
// sont des photos et deux boucles vidéo générées (Higgsfield), toujours étiquetées « Exemple », jamais présentées comme
// des réalisations. Le reste est dessiné en CSS (voir « Page Vidéo » dans globals.css). Décoratif : le texte de la page dit déjà tout.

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

// Les quatre plans de la vidéo d'exemple, dans l'ordre du montage : la photo, puis son début et sa fin sur la piste.
// Le dernier finit un peu après 1 : au repos d'une scène pas à pas (tête en bout de piste), il reste le plan à l'image.
const PLANS: [string, number, number][] = [
  ["ciel", 0, 0.26],
  ["facade", 0.26, 0.5],
  ["cuisine", 0.5, 0.72],
  ["sejour", 0.72, 1.01],
];
const plan = ([nom, de, fin]: (typeof PLANS)[number], n: number) =>
  ({ ...clip(de, Math.min(fin, 1) - de, n), "--de": de, "--fin": fin, backgroundImage: `url(/exemples/video/${nom}-v.webp)` }) as CSSProperties;
const MONITEUR = "(max-width: 1080px) 62vw, 34vw";

// Le banc de montage : le moniteur, le chutier et les pistes (voir « Le montage » dans globals.css).
// boucle : la lecture tourne en boucle (composant Boucle), et les plans tournés en vidéo jouent pour de bon.
function Banc({ boucle, tot, className = "", style }: { boucle?: boolean; tot?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <div className={`v2-montage ${boucle ? "v2-montage--boucle" : ""} ${className}`} style={style}>
      <div className="v2-montage__moniteur">
        {PLANS.map(([nom, de], n) => (
          <span key={nom} style={{ "--de": de } as CSSProperties}>
            {boucle && (nom === "ciel" || nom === "sejour") ? (
              <Clip src={`video/${nom}`} sizes={MONITEUR} tot={tot && n === 0} />
            ) : (
              <Exemple src={`video/${nom}`} sizes={MONITEUR} />
            )}
          </span>
        ))}
        <b>Maison familiale avec jardin</b>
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

// ——— L'ouverture de la page : la vidéo d'exemple en cours de montage, lue en boucle (composant Boucle) ———

export const Regie = ({ tot }: { tot?: boolean }) => (
  <Navigateur adresse="votre-video.mp4" outils={<MarqueExemple />}>
    <div aria-hidden="true">
      <Banc boucle tot={tot} />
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
              <Exemple src="video/sejour" sizes={MONITEUR} />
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

// La visite : les deux boucles de la maison d'exemple, en plein écran. Au défilement, le drone descend vers la baie éclairée,
// puis on y entre : le séjour s'ouvre dans la forme du o, au même endroit (voir « La visite » dans globals.css).
// Vidéos générées (Higgsfield), étiquetées « Exemple » : ce ne sont pas des réalisations.
// Sans JavaScript ou en mouvement réduit : les deux images, côte à côte.
export function Visite() {
  return (
    <Scene className="v2-visite" debut="top top" fin="bottom bottom">
      <Boucle className="v2-visite__cadre">
        <div className="v2-visite__plan v2-visite__ciel">
          <figure role="img" aria-label="Exemple de vidéo immobilière au drone : une maison et son jardin vus du ciel, à la tombée du jour.">
            <Clip src="video/ciel-grand" sizes="100vw" leger />
            <figcaption className="v2-vol" aria-hidden="true">
              <span className="v2-vol__rec">REC</span>
              <span className="v2-vol__batterie">86&nbsp;%</span>
              <span className="v2-vol__altitude">
                ALT <b /> m<i />
                18 km/h
              </span>
            </figcaption>
          </figure>
          <MarqueExemple />
          <p>Vue du ciel.</p>
        </div>
        <div className="v2-visite__plan v2-visite__sejour">
          <figure role="img" aria-label="La même maison, de l’intérieur : le séjour éclairé, ouvert sur la terrasse.">
            <Clip src="video/sejour-grand" sizes="100vw" leger />
          </figure>
          <MarqueExemple />
          <p>Puis de l’intérieur.</p>
        </div>
      </Boucle>
    </Scene>
  );
}

// Le visuel de la carte « Drone immobilier » : la même image livrée dans les deux formats, paysage et portrait.
// Le portrait glisse à sa place pendant que la carte monte dans l'écran (--p de la scène qui la contient).
export const Formats = () => (
  <figure className="em-media em-media--m v2-formats" aria-hidden="true">
    {["Paysage", "Portrait"].map((format) => (
      <span key={format}>
        <Exemple src="video/facade" sizes="(max-width: 768px) 80vw, 40vw" />
        <small>{format}</small>
      </span>
    ))}
    <MarqueExemple />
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
