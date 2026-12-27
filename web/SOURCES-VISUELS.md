# Sources des visuels

Les originaux sont dans `films-src/` (hors de git). Les fichiers servis sont dans `public/exemples/`.

## Libres de droits

Mixkit, « Mixkit Stock Video Free License » : usage commercial autorisé, sans mention obligatoire. Licence vérifiée sur la page de chaque vidéo le 10 décembre 2026. Attention, Mixkit publie aussi des vidéos en « Restricted License », interdites sur un site commercial : toujours regarder la page.

| Fichier servi | Source |
|---|---|
| `accueil/plants.webp`, `ia/jardin.webp` | Images tirées de https://mixkit.co/free-stock-video/gardener-taking-care-of-a-plant-in-a-pot-43702/ |
| `ia/jardin.mp4`, `ia/jardin-m.mp4` (téléphone) | La même vidéo, de 0,97 s à 8,8 s ; la fin se fond dans le début pour que la boucle ne saute pas |
| `blog/tour.webp` (article sur le motion design) | Image à 4 s de https://mixkit.co/free-stock-video/a-ceramic-artist-modeling-pottery-1973/ (licence vérifiée le 12 décembre 2026) |
| `blog/finition.webp` (article sur la mise en ligne) | Image à 5 s de https://mixkit.co/free-stock-video/small-clay-shaping-tool-1980/ (licence vérifiée le 12 décembre 2026) |

## Produits pour le site (Higgsfield, décembre 2026)

Tout le reste de `public/exemples/`. `accueil/etabli.webp` est un recadrage de `sites-web/atelier`, `accueil/maison.webp` un recadrage de la vue du ciel. `sites-web/atelier-grand.webp`, `video/ciel-grand.*` et `video/sejour-grand.*` sont les mêmes originaux en grand format ; les fichiers « -m » sont recadrés en portrait pour le téléphone, au même cadrage que `object-position` dans `globals.css` (54 % et 44 %).

## Captures des sites réalisés

`public/realisations/*-page.webp` (accueil) : captures des sites en ligne, faites le 10 décembre 2026 en 1440 × 900, assemblées écran par écran. Pas d'image générée ni retouchée.

| Fichier | Site | Ce qui est montré |
|---|---|---|
| `eclipsia-page.webp` | eclipsiagence.fr | Du haut de page à « Gestion des réseaux sociaux » |
| `fitbyval-page.webp` | off-season-football.fitbyval.fr | Du haut de page à « Pourquoi choisir le programme » |
| `ceremonia-page.webp` | ceremonia-rooftop.com, en français | De l'ouverture, feuilles écartées, à « Sur la rue principale d'Ubud » |
| `crescendeau-page.webp`, `crescendeau.webp` | crescendeau.fr, capturé le 24 décembre 2026 | Toute la page, cookies refusés. Une bande vide de 1 650 px sous l'ouverture (animation du site au défilement) est retirée |
| `crescendeau-travail.webp`, `crescendeau-contact.webp` (page Sites web) | Recadrages 16/10 de `crescendeau-page.webp` : la section « Avant, après » (à 2 360 px) et le formulaire de devis (à 4 440 px) | |
| `mur-sombre.webp` (accueil, fond du panneau Sites web) | Le haut des quatre captures `*-page.webp` (Ceremonia, Crescend’eau, FITBYVAL, Eclipsia) côte à côte, floutées et assombries : un arrière-plan, pas une réalisation montrée pour elle-même | |

## Tournages d'Emovia

`public/exemples/meinau/` (accueil, panneau Vidéo) : images extraites de `drone meinau.MOV` (racine du dépôt), tournage au drone de Dylan au stade de la Meinau, à Strasbourg. `stade.webp` à 13 s, `approche` à 0,5 s, `pelouse` à 8 s, `ville` à 17,5 s. Vraie réalisation : pas d'étiquette « Exemple ».

`facade-nuit.webp` (fond du panneau Vidéo de l'accueil) : photo au drone du stade de la Meinau et de Strasbourg la nuit, envoyée par Dylan le 24 décembre 2026 (4032 × 3024, réduite à 2400 × 1800).

Page Vidéo : `film.mp4` est le film entier (18 s, 960 px, sans le son), joué dans le moniteur du banc de montage, avec `film.webp` (image à 0,15 s). `survol.*` (de 2,35 à 4,55 s) et `terrain.*` (de 15,05 à 17,95 s) sont les deux boucles de la visite en plein écran, lues à l'endroit puis à l'envers pour boucler sans saut ; les fichiers « -m » sont recadrés au centre, en portrait, pour le téléphone. Les plans du banc, la carte « Drone immobilier » et l'étape « Diffusion » reprennent les images ci-dessus. Des images et boucles générées de `video/`, seule `ciel-grand.webp` sert encore (photo d'un article du blog).

## Film de présentation

`public/exemples/emovia/presentation.*` (accueil, panneau « Motion design » entre Vidéo et Communication ; page Vidéo, carte « Motion design ») : le film de présentation d'Emovia en motion design, fourni par Dylan le 27 décembre 2026 (`Emovia-film-presentation.mp4`, 1920 × 1080, 50 s, 52 Mo, gardé hors du dépôt). `presentation.mp4` : 1280 × 720, avec le son. `presentation-m.mp4` : 854 × 480, pour le téléphone. `presentation.webp` : l'image à 9 s (le logo et « L'émotion en mouvement. »), affichée avant la lecture et en mouvement réduit. `ouverture.webp` : la première image du film (à 0,2 s, 1600 × 900), fond du panneau « Motion design » de l'accueil. Vraie réalisation : pas d'étiquette « Exemple ». Son : produit avec Claude, d'après Dylan (27 décembre 2026).

## Portrait

`public/dylan.webp` : recadrage au format 4:5 de la photo `Dylan.JPG` (racine du dépôt), fournie par Dylan le 24 décembre 2026. Elle remplace l'ancien portrait tiré de `IMG_0188.webp`.
