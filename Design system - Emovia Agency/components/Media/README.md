# Media

Le cadre de toute image ou vidéo, et son emplacement en pointillés tant que le visuel n'existe pas.

## Ce que vous fournissez

- Un visuel : `<figure class="em-media">` contenant l'`<img>` ou la `<video>`, avec un texte alternatif. Formats : 16/10 par défaut, `em-media--paysage` (16/9), `em-media--portrait` (4/5), `em-media--carre`. Légende facultative : `em-media__legende` avec une `em-etiquette--image`.
- Un emplacement : `em-media em-emplacement` avec une étiquette d'état et `em-emplacement__plan` : le nom du visuel en gras, puis ce qu'il doit montrer.

## Règles

- Les images sont les vôtres et celles de vos clients : sites réalisés, vidéos, prises de vue au drone. Pas de banque d'images, pas d'image générée présentée comme une réalisation.
- `rayon-l` pour un grand visuel ; `em-media--m` dans une grille et sur mobile.
- Un emplacement en pointillés n'est jamais publié.
- Un texte posé sur une image passe par `em-etiquette--image` ou par `voile`.
- Une vidéo ne démarre jamais avec le son ; une boucle muette a un bouton pour l'arrêter.
