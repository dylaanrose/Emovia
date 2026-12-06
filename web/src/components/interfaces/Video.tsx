import type { CSSProperties, ReactNode } from "react";
import { Coche } from "@/components/ds/Bouton";
import { PasAPas, rang } from "./PasAPas";

// L'illustration de la page Vidéo : une vidéo d'exemple (« votre-video.mp4 ») se fabrique pendant le défilement,
// du brief aux fichiers livrés. Tout est dessiné en CSS (voir « Page Vidéo » dans globals.css) : aucune image,
// aucun rush, donc rien qui puisse passer pour une réalisation. Décoratif : le texte de la page dit déjà tout.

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
      <div className="v2-chantier__calque v2-montage" style={rang(2)}>
        <div className="v2-montage__moniteur">
          <Plan />
          <small>Première version</small>
        </div>
        <div className="v2-montage__chutier">
          <small>Plans</small>
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <Plan key={n} n={n} />
          ))}
        </div>
        <div className="v2-montage__pistes">
          <span className="v2-montage__regle" />
          <p>
            <small>Titres</small>
            <i className="v2-montage__titre" style={clip(0.34, 0.3, 3)} />
          </p>
          <p>
            <small>Image</small>
            <i style={clip(0, 0.3, 0)} />
            <i style={clip(0.3, 0.34, 1)} />
            <i style={clip(0.64, 0.36, 2)} />
          </p>
          <p>
            <small>Son</small>
            <i className="v2-montage__son" style={{ ...clip(0, 1, 4), clipPath: onde }} />
          </p>
          <span className="v2-montage__tete" />
        </div>
      </div>

      {/* 4. Diffusion : un fichier par usage. Chacun prend une largeur proportionnelle à son format : les trois aperçus ont la même hauteur. */}
      <div className="v2-chantier__calque v2-export" style={rang(3)}>
        {FORMATS.map(({ format, usage, l, h }, n) => (
          <div key={format} style={{ ...ordre(n), flexGrow: l / h }}>
            <span style={{ aspectRatio: `${l} / ${h}` }}>
              <Plan n={n} />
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
