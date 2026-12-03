# Bouton

Une pilule de 52px de haut qui porte, à droite, une puce ronde avec la flèche. Au survol, la puce s'étire en pilule : c'est le geste du o du logo.

## Variantes

- **Principal** (`em-btn--primaire`) : l'aplat `action`, le contraste le plus fort de l'écran. Réservé à « Réserver un appel de 30 min ». Un seul visible par écran.
- **Secondaire** (`em-btn--secondaire`) : contour. L'alternative posée à côté : « Voir nos expertises », « Estimer mon projet ».
- **Icône** (`em-btn--icone`) : un rond de 52px avec la flèche, qui s'étire au survol. Toujours avec un `aria-label`.
- **Lien** (`em-lien`) : texte souligné suivi de la flèche, en fin de section ou dans une carte.

## Ce que vous fournissez

- Un `<a>` pour aller quelque part, un `<button>` pour agir ; `em-btn` + la variante ; le libellé ; la puce `<span class="em-btn__puce">` avec la flèche. Sans puce : ajouter `em-btn--simple`.
- `em-btn--s` (44px) dans la navigation ; `em-btn--large` (pleine largeur) sur mobile.

## Règles

- Libellé : un verbe à l'infinitif puis l'objet, capitale initiale seulement. L'action garde le même nom partout : « Réserver un appel de 30 min ».
- Deux boutons côte à côte au plus : un Principal et un Secondaire.
- L'étirement est le seul effet de survol : pas de changement de taille du bouton, pas d'ombre, pas de lueur.
- Désactivé : attribut `disabled`, opacité 45 %, et la raison écrite à côté.
