import { OFFRES, type CleSerie, type Offre, type Serie } from "@/data/offres";
import { APPEL, LIEN_APPEL } from "@/data/site";
import { euros, eurosSeuls, forfait } from "@/lib/prix";

// Typographie française des textes de données : apostrophe courbe, espace insécable avant : ; ? ! € %.
const typo = (s: string) => s.replace(/'/g, "’").replace(/ ([:;?!€%])/g, " $1");
const capitale = (s: string) => s[0].toUpperCase() + s.slice(1);

// « Libellé : suite » -> libellé en gras.
function gras(txt: string) {
  const i = txt.indexOf(" :");
  if (i < 0) return typo(txt);
  return (
    <>
      <strong>{typo(txt.slice(0, i))}&nbsp;:</strong>
      {typo(txt.slice(i + 2))}
    </>
  );
}

const Coche = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4.5 10.5l3.5 3.5 7.5-8" />
  </svg>
);

function Carte({ o, s }: { o: Offre; s: Serie }) {
  const { parBien, remplir } = forfait(o, s);
  return (
    <article className="em-offre">
      <div className="em-offre__prix">
        {(o.aPartirDe || s.aPartirDe) && <span className="em-legende">À partir de</span>}
        <p className="em-chiffre">{euros(o.prix)}</p>
        {parBien > 0 && <span className="em-legende">soit {eurosSeuls(parBien)} par bien</span>}
        {o.periode && <span className="em-legende">{o.periode}</span>}
      </div>
      <div>
        <h3 className="em-titre-3">{o.nom}</h3>
        <p className="em-corps-s" style={{ marginTop: "var(--espace-2)" }}>
          {typo(remplir(o.accroche))}
        </p>
      </div>
      <ul className="em-liste">
        {o.carte.map((l) => (
          <li key={String(l)}>
            <Coche />
            <span>
              {typeof l === "string" ? (
                typo(l)
              ) : (
                <>
                  <strong>{l[0]}</strong>&nbsp;: {typo(remplir(l[1]))}
                </>
              )}
            </span>
          </li>
        ))}
      </ul>
      <p className="em-offre__pour">
        <strong>Idéale pour</strong>
        {capitale(typo(o.idealePour))}
      </p>
      {s.audit && <p className="em-legende">{typo(OFFRES.mentionAudit)}</p>}
      {/* Bouton secondaire : trois boutons orange côte à côte, ce serait trop. */}
      <a className="em-btn em-btn--secondaire em-btn--simple em-btn--s em-btn--large" href={LIEN_APPEL}>
        {APPEL}
      </a>
    </article>
  );
}

// Les offres d'une page. Avec plusieurs séries, des boutons radio choisissent la série affichée :
// le changement se fait en CSS (voir .v2-offres dans globals.css), donc au clavier et sans JavaScript.
export function Offres({ series }: { series: CleSerie[] }) {
  return (
    <div className="v2-offres">
      {series.length > 1 && (
        <fieldset className="em-choix-groupe">
          <legend className="sr-only">Type d’offre</legend>
          {series.map((k, i) => (
            <label key={k} className="em-choix">
              <input type="radio" name={`offres-${series.join("-")}`} defaultChecked={i === 0} />
              <span>{OFFRES[k].onglet}</span>
            </label>
          ))}
        </fieldset>
      )}
      <div className="v2-offres__panneaux">
        {series.map((k) => {
          const s = OFFRES[k];
          const lignes = [s.compris ?? [], s.note ?? []].flat();
          return (
            <div key={k} aria-label={series.length > 1 ? s.onglet : undefined} role={series.length > 1 ? "group" : undefined}>
              <div className="em-offres">
                {s.offres.map((o) => (
                  <Carte key={o.nom} o={o} s={s} />
                ))}
              </div>
              {lignes.map((l) => (
                <p key={l} className="em-corps-s">
                  {gras(l)}
                </p>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
