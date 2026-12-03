# Mouvement

Un seul geste : **le rond qui s'étire**. Le o du logo est un rond en mouvement ; dans l'interface, tout ce qui est rond s'étire de la même proportion (`etirement`, 1,7) quand on le survole.

## Où il apparaît

- À l'ouverture de la page d'accueil : le o du grand logo part d'un rond et s'étire, une seule fois (`duree-longue`).
- Sur un bouton : la puce ronde s'étire. Sur une carte de service : le rond de l'icône. Sur une ligne de solution : la puce de la flèche. Dans la navigation : la petite pilule de la page en cours.
- Le fichier Stewdio « Emovia — logo et motifs de mouvement » contient l'animation du logo et l'apparition des pilules de la palette.

## Règles

- Une seule courbe (`courbe`), trois durées : `duree-courte` pour une couleur, `duree` pour un étirement ou une flèche, `duree-longue` pour l'ouverture.
- Le mouvement répond à un geste du visiteur. Hors de l'ouverture, rien ne s'anime tout seul : pas d'apparition des sections au défilement, pas de boucle, pas de parallaxe.
- L'étirement se fait toujours vers la droite, dans le sens de la lecture, et revient en `duree`.
- Pas de curseur personnalisé, pas de son, pas d'écran de chargement.
- `prefers-reduced-motion` : les transitions deviennent instantanées, le logo s'affiche déjà étiré.

## Ce que vous fournissez

- Une transition : `transition: width var(--duree) var(--courbe)`, la largeur passant de `h` à `calc(h * var(--etirement))`. Ne pas écrire de durée ou de rapport en dur.
- Le logo animé : `Emovia.logo({ etirement })`, de 1 (un rond) à 1,7.
