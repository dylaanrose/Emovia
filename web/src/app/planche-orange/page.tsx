import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { BoutonAppel, Fleche } from "@/components/ds/Bouton";
import { Logo } from "@/components/ds/Logo";
import { Contact } from "@/components/ds/Pied";

export const metadata: Metadata = { title: "Planche d’essai : trois oranges" };

// Contrastes mesurés (WCAG) sur les deux fonds sombres du site.
const ORANGES = [
  { nom: "Braise", hex: "#FF6B1A", note: "Ma proposition. Un orange franc, à l’opposé du bleu-noir.", contraste: "6,6:1 sur abysse, 5,8:1 sur nuit" },
  { nom: "Vermillon", hex: "#FF4D2E", note: "Plus rouge : plus nerveux, plus proche d’une alerte.", contraste: "5,7:1 sur abysse, 5,0:1 sur nuit" },
  { nom: "Ambre", hex: "#FF9A1F", note: "Plus jaune : plus chaleureux, moins tranchant.", contraste: "8,8:1 sur abysse, 7,7:1 sur nuit" },
];

const pastille = "grid h-[34px] min-w-[58px] place-items-center rounded-full font-display text-sm";

export default function PlancheOrange() {
  return (
    <>
      <div className="v2-conteneur flex flex-col gap-12">
        <header className="em-entete">
          <h1 className="em-titre-1">Trois oranges à l’essai.</h1>
          <p className="em-chapeau">
            Les mêmes éléments, trois teintes : le bouton, le o du logo, un choix sélectionné, un chiffre clé, une barre de lecture, puis une
            section claire. Dites-moi laquelle garder.
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-3">
          {ORANGES.map((o) => (
            // data-theme est répété ici pour que le bouton prenne l'orange de cette colonne.
            <article
              key={o.hex}
              data-theme="nuit"
              className="em-section flex flex-col overflow-hidden rounded-[var(--rayon-l)] border border-trait"
              style={{ "--braise": o.hex } as CSSProperties}
            >
              <div className="flex grow flex-col gap-8 p-8">
                <header className="flex flex-col gap-3">
                  <span className="h-16 rounded-[var(--rayon-m)] bg-braise" aria-hidden="true" />
                  <h2 className="em-titre-2">{o.nom}</h2>
                  <p className="em-legende">
                    {o.hex} · {o.contraste}
                  </p>
                  <p className="em-corps-s min-h-[50px]">{o.note}</p>
                </header>

                <div className="flex flex-wrap gap-3">
                  <BoutonAppel />
                  <a className="em-btn em-btn--secondaire" href="#contact">
                    Voir les offres
                    <span className="em-btn__puce">
                      <Fleche />
                    </span>
                  </a>
                </div>

                <Logo className="h-auto w-full max-w-[280px] text-encre [&_[data-o]]:fill-braise" />

                <fieldset className="em-choix-groupe">
                  <legend>Un choix sélectionné</legend>
                  <label className="em-choix">
                    <input type="radio" name={`choix-${o.nom}`} defaultChecked />
                    <span>Site vitrine</span>
                  </label>
                  <label className="em-choix">
                    <input type="radio" name={`choix-${o.nom}`} />
                    <span>Tunnel de vente</span>
                  </label>
                </fieldset>

                <div className="em-carte mt-auto flex flex-col gap-4 p-6">
                  <span className="em-etiquette self-start">Exemple</span>
                  <p className="em-chiffre text-braise">+38&nbsp;%</p>
                  <p className="em-corps-s">Un chiffre clé, tel qu’il apparaîtra dans les illustrations.</p>
                  <div className="h-1.5 rounded-full bg-trait" aria-hidden="true">
                    <div className="h-full w-[62%] rounded-full bg-braise" />
                  </div>
                </div>
              </div>

              <div data-theme="jour" className="em-section flex flex-col items-start gap-6 p-8">
                <p className="em-legende">Section claire : l’orange se limite à la flèche et aux repères, jamais au texte.</p>
                <BoutonAppel />
                <div className="flex w-full items-center gap-3" aria-hidden="true">
                  <span className={`${pastille} bg-[var(--abysse)] text-braise`}>01</span>
                  <span className="h-0.5 grow rounded-full bg-braise" />
                  <span className={`${pastille} bg-surface-haute`}>02</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="em-corps-s" style={{ maxWidth: "var(--bloc-texte)" }}>
          Quelle que soit la teinte retenue, l’orange reste rare : un dixième de l’écran au plus, jamais un mot orange dans un titre, jamais
          deux aplats orange côte à côte.
        </p>
      </div>
      <Contact />
    </>
  );
}
