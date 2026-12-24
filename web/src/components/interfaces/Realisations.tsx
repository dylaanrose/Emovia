import { Fleche } from "@/components/ds/Bouton";
import { Scene } from "@/components/scroll/Scene";
import { Navigateur, Page } from "./Navigateur";

// Les vraies réalisations, avec leurs vraies captures (public/realisations). `hauteur` : celle de la capture, pour 1440 px de large.
// Affichées sur l'accueil et sur la page Sites web.
const REALISATIONS = [
  {
    cle: "crescendeau",
    nom: "Crescend’eau",
    type: "Site vitrine · Nettoyage professionnel",
    texte: "Une entreprise de nettoyage professionnel à Obernai. Le site présente ses prestations et ses secteurs, jusqu’à la demande de devis.",
    url: "https://www.crescendeau.fr/",
    hauteur: 5756,
  },
  {
    cle: "eclipsia",
    nom: "Eclipsia",
    type: "Site vitrine · Agence marketing",
    texte: "Une agence marketing. Le site présente ses services et ses tarifs, jusqu’à la demande de diagnostic.",
    url: "https://www.eclipsiagence.fr/",
    hauteur: 4128,
  },
  {
    cle: "fitbyval",
    nom: "FITBYVAL",
    type: "Page de vente · Préparation physique",
    texte: "Un programme de préparation physique pour footballeurs. La page l’explique phase par phase, jusqu’à l’achat.",
    url: "https://off-season-football.fitbyval.fr/",
    hauteur: 3916,
  },
  {
    cle: "ceremonia",
    nom: "Ceremonia",
    type: "Site vitrine · Restaurant rooftop à Bali",
    texte: "Un restaurant sur les toits d’Ubud. Le site montre le lieu et la carte, en trois langues, et permet de réserver une table.",
    url: "https://www.ceremonia-rooftop.com/",
    hauteur: 4212,
  },
] as const;

export function Realisations() {
  return REALISATIONS.map((r) => (
    <article key={r.cle} className="v2-rea">
      <div className="flex flex-col items-start gap-6">
        <p className="em-legende">{r.type}</p>
        <h3 className="em-titre-1">{r.nom}</h3>
        <p className="em-chapeau">{r.texte}</p>
        <a className="em-lien" href={r.url} target="_blank" rel="noopener">
          Voir le site {r.nom}
          <span className="sr-only"> (nouvel onglet)</span>
        </a>
      </div>
      {/* L'écran se redresse en entrant dans la page, puis le site défile dans sa fenêtre (voir .v2-rea dans globals.css).
          Le lien posé dessus double le lien du texte, pour la souris seulement. */}
      <Scene className="v2-rea__ecran" debut="top 95%" fin="bottom 10%">
        <Navigateur adresse={new URL(r.url).hostname.replace("www.", "")}>
          <Page nom={r.cle} hauteur={r.hauteur} sizes="(max-width: 768px) 92vw, 728px" />
        </Navigateur>
        <a className="v2-rea__lien" href={r.url} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
          <span>
            Voir le site
            <Fleche />
          </span>
        </a>
      </Scene>
    </article>
  ));
}
