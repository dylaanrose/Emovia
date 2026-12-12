import type { CSSProperties } from "react";
import { Coche } from "@/components/ds/Bouton";
import { Scene } from "@/components/scroll/Scene";
import { Boucle } from "./Boucle";
import { Clip, Exemple, MarqueExemple } from "./Navigateur";

// Les illustrations de la page Automatisation IA : les demandes que reçoit un indépendant d'exemple, un paysagiste.
// Les photos jointes sont générées (Higgsfield) et étiquetées « Exemple ». Mise en forme : « Page Automatisation IA »
// dans globals.css. Décoratif : le texte de la page dit déjà tout, d'où aria-hidden.

// vient(a) : dans une boucle, l'élément arrive ou change d'état à ce moment du tour, de 0 à 1.
const vient = (a: number) => ({ "--a": a }) as CSSProperties;

const INFOS = [
  ["Client", "Mme Martin"],
  ["Demande", "Taille de haie"],
  ["Longueur", "20 mètres"],
  ["Pièce jointe", "1 photo"],
];

// ——— L'ouverture de la page : une demande arrive, l'IA en tire les informations et rédige la réponse, qui attend
// l'accord. En boucle (composant Boucle) ; au repos : les trois cartes, la réponse prête à valider. ———

export const Demande = ({ tot }: { tot?: boolean }) => (
  <div className="v2-cadre" aria-hidden="true">
    <div className="v2-demande">
      <div className="v2-demande__recue v2-vient" style={vient(0.05)}>
        <small>
          <i>1</i>Demande reçue
          <MarqueExemple />
        </small>
        <span className="v2-vient" style={vient(0.1)}>
          <Exemple src="ia/haie" sizes="(max-width: 1080px) 36vw, 20vw" tot={tot} />
        </span>
        <p>Bonjour, pourriez-vous tailler ma haie de thuyas&nbsp;? Elle fait environ 20&nbsp;mètres. Je joins une photo.</p>
        <small>Formulaire du site, 14:02</small>
      </div>
      <div className="v2-demande__infos v2-vient" style={vient(0.2)}>
        <small>
          <i>2</i>Informations extraites
        </small>
        {INFOS.map(([champ, valeur], n) => (
          <p key={champ} className="v2-vient" style={vient(0.24 + n * 0.04)}>
            {champ}
            <b>{valeur}</b>
          </p>
        ))}
      </div>
      <div className="v2-demande__reponse v2-vient" style={vient(0.42)}>
        <small>
          <i>3</i>Réponse rédigée
        </small>
        <p className="v2-vient" style={vient(0.47)}>
          Bonjour Madame Martin, merci pour votre demande. Pour 20&nbsp;mètres de haie, je vous propose de passer jeudi pour établir le devis.
        </p>
        <p className="v2-demande__actions v2-vient" style={vient(0.56)}>
          <strong>Valider et envoyer</strong>
          <span>Modifier</span>
        </p>
      </div>
    </div>
  </div>
);

// ——— Pendant ce temps : l'indépendant a les mains dans les plantes (vidéo libre de droits, voir SOURCES-VISUELS.md), les
// notifications arrivent sur l'image au défilement (--p de Scene). Chacune est d'abord un rond, qui s'étire. ———

const NOTIFICATIONS = [
  ["14:02", "Demande reçue"],
  ["14:03", "Réponse rédigée"],
  ["", "En attente de votre accord"],
];

export const PendantCeTemps = () => (
  <Scene className="v2-terrain" debut="top 90%" fin="bottom 85%">
    <Boucle className="v2-terrain__cadre">
      <Clip src="ia/jardin" sizes="100vw" leger />
      <ul aria-hidden="true">
        {NOTIFICATIONS.map(([heure, texte], n) => (
          <li key={texte} style={{ "--i": n } as CSSProperties}>
            <i />
            {heure && <small>{heure}</small>}
            {texte}
          </li>
        ))}
      </ul>
      <span className="em-etiquette em-etiquette--image">Vidéo d’illustration</span>
    </Boucle>
  </Scene>
);

// ——— L'IA prépare, vous décidez : les tâches se cochent une à une, la dernière attend l'accord. ———

const TACHES = ["Demande lue et classée", "Fiche contact créée", "Devis préparé", "Rappel programmé jeudi matin"];

export const Taches = () => (
  <figure className="v2-taches" aria-hidden="true">
    <div className="v2-taches__demande">
      <span>
        <Exemple src="ia/terrasse" sizes="(max-width: 768px) 92vw, 520px" />
        <MarqueExemple />
      </span>
      <p>
        <b>Nouvelle demande</b>
        Remise en état d’une terrasse en bois, photo jointe.
      </p>
    </div>
    <ol>
      {TACHES.map((tache, n) => (
        <li key={tache} className="v2-moment" style={vient(0.1 + n * 0.1)}>
          <i>
            <Coche />
          </i>
          {tache}
          <small>Fait par l’IA</small>
        </li>
      ))}
      <li className="v2-taches__accord v2-vient" style={vient(0.54)}>
        <i />
        Envoi du devis au client
        <strong>Valider</strong>
      </li>
    </ol>
  </figure>
);
