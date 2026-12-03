# Ouverture

Le premier écran : le mot emovia en très grand, le titre, une phrase, deux boutons, et les quatre expertises en étiquettes. Derrière, un seul halo de lumière.

## Ce que vous fournissez

- `<section class="em-ouverture">` contenant, dans l'ordre : `em-halo` (décoratif), le logo `em-ouverture__logo`, le `h1` en `em-titre-1`, un `em-chapeau`, `em-ouverture__actions` (un bouton Principal, un Secondaire), puis une liste `em-etiquettes` des quatre expertises.

## Règles

- Le logo en grand remplace un visuel : pas d'image de fond, pas d'illustration, pas de maquette d'écran flottante.
- Au chargement, le o part d'un rond et s'étire jusqu'à sa largeur (`duree-longue`, `courbe`), une seule fois. En mouvement réduit, il s'affiche déjà étiré.
- Un seul halo, en haut à droite, derrière le texte. Jamais de halo coloré.
- Pas d'étoiles ni de note tant qu'aucun avis vérifiable n'est affiché.
- Sous `rupture-mobile` : le logo prend toute la largeur, les boutons passent en `em-btn--large`.
