import type { CSSProperties } from "react";
import { Coche } from "@/components/ds/Bouton";
import { Scene } from "@/components/scroll/Scene";
import { Capture, Navigateur } from "./Navigateur";

// Les illustrations de la page Sites web. Elles montrent un site d'exemple (« votre-site.fr ») et les vraies
// captures des sites réalisés. Elles sont décoratives : le texte de la page dit déjà tout, d'où aria-hidden.

const rang = (i: number) => ({ "--i": i }) as CSSProperties;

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

const MenuSite = () => (
  <div className="v2-site__nav">
    <b>Votre logo</b>
    <span>Services</span>
    <span>Réalisations</span>
    <span>Contact</span>
  </div>
);

// La page d'accueil du site d'exemple. filaire : la même page en maquette filaire (mêmes blocs, sans contenu).
function SiteExemple({ filaire }: { filaire?: boolean }) {
  return (
    <div className={filaire ? "v2-site v2-site--filaire" : "v2-site"} data-theme={filaire ? undefined : "jour"}>
      <MenuSite />
      <div className="v2-site__texte">
        <strong>Votre métier, votre ville.</strong>
        <p>Ce que vous faites, et pour qui.</p>
        <i>Demander un devis</i>
      </div>
      <div className="v2-site__image">{!filaire && <Capture nom="ceremonia" decor />}</div>
    </div>
  );
}

// ——— Un bon site fait trois choses : trois pages du site d'exemple ———

export const FenetreAccueil = () => (
  <Navigateur adresse="votre-site.fr">
    <div aria-hidden="true">
      <SiteExemple />
    </div>
  </Navigateur>
);

export const FenetreRealisations = () => (
  <Navigateur adresse="votre-site.fr/realisations">
    <div className="v2-site v2-site--pleine" data-theme="jour">
      <div aria-hidden="true" style={{ display: "contents" }}>
        <MenuSite />
      </div>
      <div className="v2-galerie">
        <span>
          <Capture nom="ceremonia" sizes="(max-width: 768px) 55vw, 16vw" />
        </span>
        <span>
          <Capture nom="fitbyval" sizes="(max-width: 768px) 35vw, 10vw" />
        </span>
        <span>
          <Capture nom="eclipsia" sizes="(max-width: 768px) 35vw, 10vw" />
        </span>
      </div>
    </div>
  </Navigateur>
);

export const FenetreContact = () => (
  <Navigateur adresse="votre-site.fr/contact">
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
  "  <nav>Services · Réalisations · Contact</nav>",
  "</header>",
  "<main>",
  "  <h1>Votre métier, votre ville.</h1>",
  "  <p>Ce que vous faites, et pour qui.</p>",
  '  <a class="bouton">Demander un devis</a>',
  '  <img src="atelier.webp" alt="">',
  "</main>",
];

// etapes : [titre, texte] pour chacune des cinq étapes, dans l'ordre des cinq calques ci-dessous.
export function Chantier({ etapes }: { etapes: string[][] }) {
  return (
    <Scene className="v2-chantier" debut="top top" fin="bottom bottom">
      <div className="v2-chantier__cadre">
        <div className="v2-chantier__texte">
          <ol className="em-etapes v2-chantier__etapes">
            {etapes.map(([titre, texte], i) => (
              <li key={titre} className="em-etape" style={rang(i)}>
                <h3 className="em-titre-3">{titre}</h3>
                <p className="em-corps-s">{texte}</p>
              </li>
            ))}
          </ol>
          <div className="v2-chantier__jalons" aria-hidden="true" />
        </div>

        <Navigateur
          className="v2-chantier__ecran"
          adresse={
            <>
              <Cadenas />
              votre-site.fr
              <span>Recherche</span>
            </>
          }
        >
          <div aria-hidden="true">
            {/* 1. Image de marque : la planche d'ambiance */}
            <div className="v2-chantier__calque v2-planche" style={rang(0)}>
              <div className="v2-planche__large">
                <small>Couleurs</small>
                <p className="v2-planche__teintes">
                  {["abysse", "ardoise", "brume", "givre", "braise"].map((c) => (
                    <span key={c} style={{ background: `var(--${c})` }} />
                  ))}
                </p>
              </div>
              <div>
                <Capture nom="ceremonia" decor sizes="20vw" />
              </div>
              <div>
                <b>Aa</b>
                <small>Unbounded · titres</small>
              </div>
              <div>
                <Capture nom="fitbyval" decor sizes="20vw" />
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
              <p className="v2-recherche__champ">votre métier votre ville</p>
              <div className="v2-recherche__resultat">
                <small>votre-site.fr</small>
                <strong>Votre métier à Votre ville</strong>
                <span>Ce que vous faites, pour qui, et comment vous joindre : services, réalisations, devis.</span>
              </div>
              <div className="v2-jauge">
                <svg viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15" />
                  <circle cx="18" cy="18" r="15" pathLength={100} />
                </svg>
                <b>98</b>
                <small>Performance</small>
                <span className="em-etiquette">Exemple</span>
              </div>
              <div className="v2-recherche__suivant" />
              <div className="v2-recherche__suivant" />
              <div className="v2-recherche__suivant" />
            </div>
          </div>
        </Navigateur>
      </div>
    </Scene>
  );
}
