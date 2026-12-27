"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Fleche } from "@/components/ds/Bouton";
import { SERVICES } from "@/data/site";
import { envoyer, type Etat } from "./actions";

type ChampProps = {
  name: "nom" | "email" | "telephone" | "entreprise" | "message";
  libelle: string;
  etat: Etat;
  type?: string;
  autoComplete?: string;
  maxLength: number;
  facultatif?: boolean;
  aide?: string;
  large?: boolean;
  multiligne?: boolean;
};

// Un champ du système de design : libellé, saisie, aide, et l'erreur renvoyée par le serveur.
function Champ({ name, libelle, etat, type = "text", facultatif, aide, large, multiligne, ...reste }: ChampProps) {
  const erreur = name === "nom" || name === "email" || name === "message" ? etat.erreurs?.[name] : undefined;
  const decrit = [aide && `${name}-aide`, erreur && `${name}-erreur`].filter(Boolean).join(" ") || undefined;
  const saisie = {
    id: name,
    name,
    className: "em-champ__saisie",
    required: !facultatif,
    defaultValue: etat.valeurs?.[name],
    "aria-invalid": erreur ? true : undefined,
    "aria-describedby": decrit,
    ...reste,
  };
  return (
    <div className={`em-champ${erreur ? " em-champ--erreur" : ""}${large ? " v2-formulaire__large" : ""}`}>
      <label className="em-champ__libelle" htmlFor={name}>
        {libelle}
        {facultatif && <small> (facultatif)</small>}
      </label>
      {multiligne ? <textarea rows={6} {...saisie} /> : <input type={type} {...saisie} />}
      {aide && (
        <p className="em-champ__aide" id={`${name}-aide`}>
          {aide}
        </p>
      )}
      {erreur && (
        <p className="em-message" id={`${name}-erreur`}>
          {erreur}
        </p>
      )}
    </div>
  );
}

export function Formulaire() {
  const [etat, action, enCours] = useActionState(envoyer, {} as Etat);

  if (etat.ok)
    return (
      <div className="v2-formulaire__envoye" role="status">
        {/* Le focus passe sur le titre : le formulaire vient de disparaître sous le curseur du lecteur d'écran. */}
        <h2 className="em-titre-2" tabIndex={-1} ref={(titre) => titre?.focus()}>
          Message envoyé.
        </h2>
        <p className="em-chapeau">Merci. Dylan vous répond par e-mail, à l’adresse indiquée.</p>
      </div>
    );

  return (
    <form className="v2-formulaire" action={action}>
      <Champ name="nom" libelle="Nom" etat={etat} autoComplete="name" maxLength={120} />
      <Champ name="email" libelle="E-mail" etat={etat} type="email" autoComplete="email" maxLength={200} />
      <Champ name="telephone" libelle="Téléphone" etat={etat} type="tel" autoComplete="tel" maxLength={40} facultatif />
      <Champ name="entreprise" libelle="Entreprise" etat={etat} autoComplete="organization" maxLength={120} facultatif />

      <fieldset className="em-choix-groupe v2-formulaire__large">
        <legend>
          Ce qui vous intéresse <small>(facultatif)</small>
        </legend>
        {SERVICES.map(({ nom }) => (
          <label className="em-choix" key={nom}>
            <input type="checkbox" name="sujet" value={nom} defaultChecked={etat.sujets?.includes(nom)} />
            <span>{nom}</span>
          </label>
        ))}
      </fieldset>

      <Champ
        name="message"
        libelle="Votre projet"
        etat={etat}
        maxLength={5000}
        aide="Votre activité, ce que vous voulez obtenir, et vos délais si vous en avez."
        large
        multiligne
      />

      {/* Champ piège : caché aux personnes, rempli par les robots. */}
      <div className="v2-formulaire__piege" aria-hidden="true">
        <label htmlFor="site">Site</label>
        <input id="site" name="site" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="v2-formulaire__envoi v2-formulaire__large">
        <button className="em-btn em-btn--primaire" type="submit" disabled={enCours}>
          {enCours ? "Envoi en cours…" : "Envoyer le message"}
          <span className="em-btn__puce">
            <Fleche />
          </span>
        </button>
        <p className="em-corps-s">
          Vos coordonnées servent uniquement à vous répondre.{" "}
          <Link className="em-lien" href="/confidentialite">
            Lire la politique de confidentialité
          </Link>
        </p>
        {etat.message && (
          <p className="em-message" role="alert">
            {etat.message}
          </p>
        )}
      </div>
    </form>
  );
}
