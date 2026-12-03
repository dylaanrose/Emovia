# Champ

Les éléments du formulaire de contact : champ de texte, zone de texte, choix en pilules, messages d'erreur et de confirmation.

## Ce que vous fournissez

- `<div class="em-champ">` : un `<label class="em-champ__libelle">` relié au champ par `for`/`id`, le champ `em-champ__saisie` (`<input>` ou `<textarea>`), puis une aide facultative `em-champ__aide`. Un champ facultatif le dit dans son libellé.
- Erreur : `em-champ--erreur`, `aria-invalid="true"` sur le champ et un `em-message` (icône + phrase) relié par `aria-describedby`.
- Choix : `<fieldset class="em-choix-groupe">` avec sa `<legend>`, et un `<label class="em-choix">` par option. Les choix reprennent les quatre expertises.
- Confirmation : `em-message em-message--succes` à côté du bouton.

## Règles

- Le libellé reste visible au-dessus du champ ; pas de texte d'exemple à sa place.
- Demander le minimum : nom, e-mail, ce qui intéresse, le projet. Le téléphone est facultatif.
- Une erreur dit ce qui manque et comment corriger, sous le champ concerné.
- Champs de 56px de haut, texte saisi à 17px.
- Deux colonnes sur ordinateur, une seule sous `rupture-mobile`.
