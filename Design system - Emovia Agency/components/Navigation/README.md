# Navigation

Une barre en pilule, translucide, qui flotte en haut de la page : le logo, cinq liens et le bouton « Réserver un appel de 30 min ».

## Ce que vous fournissez

- `<nav class="em-nav">` : le logo (`em-nav__logo`), la liste `em-nav__liens` (« Accueil », « Services », « À propos », « Blog », « Contact ») et un `em-btn--primaire em-btn--s`.
- La page en cours porte `aria-current="page"` : une petite pilule s'étire devant le lien.
- Sous `rupture-mobile` : `em-nav em-nav--mobile` avec le logo et un bouton « Menu », qui ouvre le panneau `em-menu` : les liens, puis le bouton en pleine largeur.

## Règles

- Collée en haut au défilement, à `espace-4` du bord. Prévoir `espace-24` de marge haute sur la première section.
- Cinq liens au plus. Retirer « Blog » tant qu'aucun article n'est publié.
- Le bouton de la barre est toujours « Réserver un appel de 30 min ».
- Le bouton Menu annonce son état avec `aria-expanded` ; le panneau se ferme avec Échap et rend le focus au bouton.
