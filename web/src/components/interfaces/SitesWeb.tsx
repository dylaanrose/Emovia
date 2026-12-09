import type { CSSProperties } from "react";
import { Coche } from "@/components/ds/Bouton";
import { Capture, Exemple, MarqueExemple, Navigateur } from "./Navigateur";
import { PasAPas, rang } from "./PasAPas";

// Les illustrations de la page Sites web. Elles montrent un site d'exemple (« votre-site.fr », celui d'un ébéniste,
// avec des photos générées) et les vraies captures des sites réalisés. Elles sont décoratives : le texte de la page
// dit déjà tout, d'où aria-hidden.

const icone = { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Cadenas = () => (
  <svg {...icone}>
    <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
    <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
  </svg>
);
const Ecran = () => (
  <svg {...icone}>
    <rect x="1.5" y="2.5" width="13" height="8.5" rx="1.5" />
    <path d="M5.5 14h5M8 11v3" />
  </svg>
);
const Telephone = () => (
  <svg {...icone}>
    <rect x="4.5" y="1.5" width="7" height="13" rx="1.8" />
    <path d="M7.2 12.2h1.6" />
  </svg>
);

// vient(a) : dans une boucle, l'élément (classe v2-vient) revient à ce moment du tour, de 0 à 1.
const vient = (a: number) => ({ "--a": a }) as CSSProperties;

const MenuSite = () => (
  <div className="v2-site__nav v2-vient" style={vient(0.05)}>
    <b>Votre logo</b>
    <span>Réalisations</span>
    <span>Atelier</span>
    <span>Contact</span>
  </div>
);

const REALISATIONS = ["table", "bibliotheque", "escalier"];
const PETITE = "(max-width: 1080px) 30vw, 17vw";

// La page d'accueil du site d'exemple. filaire : la même page en maquette filaire (mêmes blocs, sans contenu).
// complet : avec ses trois réalisations, pour l'ouverture de la page. tot : la photo se charge sans attendre.
function SiteExemple({ filaire, complet, tot }: { filaire?: boolean; complet?: boolean; tot?: boolean }) {
  return (
    <div className={filaire ? "v2-site v2-site--filaire" : "v2-site"} data-theme={filaire ? undefined : "jour"}>
      <MenuSite />
      <div className="v2-site__texte">
        <strong className="v2-vient" style={vient(0.2)}>
          Meubles sur mesure.
        </strong>
        <p className="v2-vient" style={vient(0.26)}>
          Tables, bibliothèques, escaliers&nbsp;: dessinés et fabriqués à l’atelier.
        </p>
        <i className="v2-vient" style={vient(0.32)}>
          Demander un devis
        </i>
      </div>
      <div className="v2-site__image v2-vient" style={vient(0.12)}>
        {!filaire && <Exemple src="sites-web/atelier" sizes="(max-width: 1080px) 42vw, 25vw" tot={tot} />}
      </div>
      {complet && (
        <div className="v2-site__reas">
          {REALISATIONS.map((nom, n) => (
            <span key={nom} className="v2-vient" style={vient(0.42 + n * 0.05)}>
              <Exemple src={`sites-web/${nom}`} sizes={PETITE} />
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ——— L'ouverture de la page : le site d'exemple se monte, en boucle (composant Boucle) ———

export const SiteArtisan = ({ tot }: { tot?: boolean }) => (
  <Navigateur adresse="votre-site.fr" outils={<MarqueExemple />}>
    <div aria-hidden="true">
      <SiteExemple complet tot={tot} />
    </div>
  </Navigateur>
);

// ——— Un bon site fait trois choses : trois pages du site d'exemple ———

export const FenetreAccueil = () => (
  <Navigateur adresse="votre-site.fr" outils={<MarqueExemple />}>
    <div aria-hidden="true">
      <SiteExemple />
    </div>
  </Navigateur>
);

export const FenetreRealisations = () => (
  <Navigateur adresse="votre-site.fr/realisations" outils={<MarqueExemple />}>
    <div className="v2-site v2-site--pleine" data-theme="jour" aria-hidden="true">
      <MenuSite />
      <div className="v2-galerie">
        {REALISATIONS.map((nom) => (
          <span key={nom}>
            <Exemple src={`sites-web/${nom}`} sizes={PETITE} />
          </span>
        ))}
      </div>
    </div>
  </Navigateur>
);

export const FenetreContact = () => (
  <Navigateur adresse="votre-site.fr/contact" outils={<MarqueExemple />}>
    <div className="v2-site v2-site--pleine" data-theme="jour" aria-hidden="true">
      <MenuSite />
      <div className="v2-site__texte">
        <strong>Parlons de votre projet.</strong>
        <div className="v2-site__actions">
          <i>Appeler</i>
          <span>Demander un devis</span>
          <span>Prendre rendez-vous</span>
        </div>
      </div>
    </div>
  </Navigateur>
);

// Une ligne de repères : le trait orange va de l'un à l'autre pendant le défilement.
const Reperes = ({ noms }: { noms: string[] }) => (
  <ol className="v2-parcours" aria-hidden="true">
    {noms.map((nom, i) => (
      <li key={nom} style={rang(i)}>
        {nom}
      </li>
    ))}
  </ol>
);

// ——— Site vitrine : la même page, de l'ordinateur au téléphone, pendant le défilement ———

export const Redimensionnement = () => (
  <div className="v2-redim flex flex-col gap-6">
    <div className="v2-redim__cadre">
      <Navigateur
        adresse="Ceremonia"
        outils={
          <>
            <Ecran />
            <Telephone />
          </>
        }
      >
        <Capture nom="ceremonia" />
      </Navigateur>
    </div>
    <Reperes noms={["Ordinateur", "Mobile"]} />
  </div>
);

// ——— Tunnel de vente : une vraie page de vente, puis le parcours du visiteur ———

export const Parcours = () => (
  <div className="flex flex-col gap-6">
    <Navigateur adresse="FITBYVAL">
      <Capture nom="fitbyval" />
    </Navigateur>
    <Reperes noms={["Visite", "Intérêt", "Offre", "Achat"]} />
  </div>
);

// ——— Cinq étapes : le site d'exemple se construit pendant le défilement ———

const CODE = [
  "<header>",
  '  <a href="/">Votre logo</a>',
  "  <nav>Réalisations · Atelier · Contact</nav>",
  "</header>",
  "<main>",
  "  <h1>Meubles sur mesure.</h1>",
  "  <p>Tables, bibliothèques, escaliers…</p>",
  '  <a class="bouton">Demander un devis</a>',
  '  <img src="atelier.webp" alt="">',
  "</main>",
];

// etapes : [titre, texte] pour chacune des cinq étapes, dans l'ordre des cinq calques ci-dessous.
export function Chantier({ etapes }: { etapes: string[][] }) {
  return (
    <PasAPas
      etapes={etapes}
      adresse={
        <>
          <Cadenas />
          votre-site.fr
          <span>Recherche</span>
        </>
      }
    >
      {/* 1. Image de marque : la planche d'ambiance */}
      <div className="v2-chantier__calque v2-planche" style={rang(0)}>
        <div className="v2-planche__large">
          <small>Couleurs</small>
          <p className="v2-planche__teintes">
            {["abysse", "ardoise", "brume", "givre", "ambre"].map((c) => (
              <span key={c} style={{ background: `var(--${c})` }} />
            ))}
          </p>
        </div>
        <div>
          <Exemple src="sites-web/atelier" sizes={PETITE} />
        </div>
        <div>
          <b>Aa</b>
          <small>Unbounded · titres</small>
        </div>
        <div>
          <Exemple src="sites-web/table" sizes={PETITE} />
        </div>
        <div>
          <b style={{ fontFamily: "var(--font-texte)" }}>Aa</b>
          <small>Funnel Sans · textes</small>
        </div>
        <div className="v2-planche__large">
          <small>Formes</small>
          <p className="v2-planche__formes">
            <span>Demander un devis</span>
            <span />
            <span />
          </p>
        </div>
      </div>

      {/* 2. Maquette : la page en filaire, puis dessinée */}
      <div className="v2-chantier__calque" style={rang(1)}>
        <SiteExemple filaire />
        <div className="v2-chantier__dessin">
          <SiteExemple />
        </div>
      </div>

      {/* 3. Développement : le code à gauche, la page qui se monte à droite */}
      <div className="v2-chantier__calque v2-code" style={rang(2)}>
        <pre>
          {CODE.map((ligne, n) => (
            <span key={n} style={{ "--n": n } as CSSProperties}>
              {ligne.split(/(<[^>]+>)/).map((m, k) => (m.startsWith("<") ? <i key={k}>{m}</i> : m))}
            </span>
          ))}
        </pre>
        <div className="v2-code__apercu">
          <SiteExemple />
        </div>
      </div>

      {/* 4. Mise en ligne */}
      <div className="v2-chantier__calque" style={rang(3)}>
        <SiteExemple />
        <p className="v2-chantier__bulle">
          <Coche />
          En ligne, connexion sécurisée
        </p>
      </div>

      {/* 5. Référencement : la page dans les résultats, et sa note de performance */}
      <div className="v2-chantier__calque v2-recherche" data-theme="jour" style={rang(4)}>
        <p className="v2-recherche__champ">meubles sur mesure alsace</p>
        <div className="v2-recherche__resultat">
          <small>votre-site.fr</small>
          <strong>Meubles sur mesure en Alsace</strong>
          <span>Tables, bibliothèques, escaliers&nbsp;: les réalisations, l’atelier, et un devis en quelques clics.</span>
        </div>
        <div className="v2-jauge">
          <svg viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15" />
            <circle cx="18" cy="18" r="15" pathLength={100} />
          </svg>
          <b>98</b>
          <small>Performance</small>
        </div>
        <div className="v2-recherche__suivant" />
        <div className="v2-recherche__suivant" />
        <div className="v2-recherche__suivant" />
      </div>
    </PasAPas>
  );
}
