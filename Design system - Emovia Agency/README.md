Emovia Agency est une agence digitale fondée par Dylan Rosé dans le Bas-Rhin. Emovia, c'est « l'émotion en mouvement ». L'agence met quatre expertises en avant : **sites web** (site vitrine, tunnel de vente), **vidéo** (motion design, prise de vue drone), **communication digitale** et **automatisation IA**.

L'idée du système tient en un geste : **le rond qui s'étire**. Le o du logo est un rond en mouvement, devenu pilule. Tout ce qui est rond dans l'interface s'étire de la même façon au survol. Le reste est calme : une seule gamme de bleus-gris, une police de titre large, beaucoup d'air.

## Voix et rédaction

- Vouvoyer le visiteur et parler de son entreprise avant de parler de l'agence : « Donnez du mouvement à votre présence digitale. »
- Mots concrets : site vitrine, tunnel de vente, prise de vue drone, relances, devis. Pas de jargon (« solutions innovantes », « écosystème digital », « à 360° »).
- Un titre est une phrase courte avec son point. Une description commence par ce que le client obtient.
- L'action s'appelle partout « Réserver un appel de 30 min ».
- Casse : capitale initiale seulement, y compris dans les titres et les boutons. Le logo est en minuscules.
- Typographie française : guillemets « », apostrophe ’, espace insécable avant : ; ? ! et avant € et min.
- Pas d'emoji, pas de point d'exclamation, pas de superlatif.
- Ne rien affirmer qui ne soit vérifiable : pas de nombre de projets, de délai garanti, de note en étoiles ni de témoignage sans preuve. Un contenu manquant porte l'étiquette « à fournir » ou « à définir ».

## Couleur

La palette compte six teintes, du bleu-noir au gris clair : `abysse`, `nuit`, `ardoise`, `acier`, `brume`, `givre`. Il n'y a pas de couleur d'accent : le contraste fait le travail.

Deux thèmes, appliqués avec `data-theme` sur la page ou sur une section (`class="em-section"`).

- **Nuit** (par défaut) : `fond` en `abysse`, cartes en `nuit`, texte en `givre`. Pour l'ouverture, les services, les solutions, le pied de page.
- **Jour** : `fond` en `givre`, texte en `abysse`. Pour une section de respiration : la méthode, les offres. Deux sections Jour au plus par page, jamais à la suite.
- Utiliser les rôles, pas les teintes : `fond`, `surface`, `surface-haute`, `encre`, `encre-douce`, `trait`, `trait-fort`, `action`, `sur-action`.
- Texte : `encre` pour les titres et le texte principal, `encre-douce` pour les descriptions et les légendes. Il n'y a pas de troisième niveau.
- `action` est le contraste le plus fort de l'écran : le bouton principal, un choix sélectionné, une seule carte de pilier. Jamais deux aplats `action` côte à côte.
- `trait` pour les contours décoratifs ; `trait-fort` pour un contour qui porte du sens (champ, bouton secondaire).
- `halo` : une lueur douce, une seule par écran, derrière l'ouverture ou une carte. Pas d'autre dégradé.
- `erreur` et `succes` sont hors palette ; ils ne servent qu'aux formulaires.
- Sur une image, le texte est en `givre` sur `voile`.

## Typographie

Deux polices.

- **Unbounded** (`--font-titre`) pour les titres et les grandes valeurs : large, ronde, en graisse 400 pour les grands corps et 500 pour les petits. Styles `affichage`, `titre-1` à `titre-4`, `chiffre`.
- **Funnel Sans** (`--font-texte`) pour tout le reste : `chapeau`, `corps`, `corps-s`, `legende`, `bouton`, `etiquette`.
- Unbounded est large : garder les titres courts (huit mots au plus en `titre-1`) et l'interlettrage serré des styles.
- Jamais de capitales continues, d'italique ni de mot coloré dans un titre.
- Texte courant en `corps` (18px), jamais en dessous de 16px, 75 signes par ligne au plus (`bloc-texte`).
- Aligné à gauche ; centré seulement pour un en-tête court au-dessus d'une grille symétrique.
- Sous `rupture-mobile`, prendre les styles `m-…` ; les classes `em-titre-1`, `em-corps`… font la transition seules.

## Grille et espacement

- Ordinateur : maquette de 1440px, 12 colonnes, marges `marge-page` (64px), gouttières `gouttiere` (24px).
- Mobile : maquette de 390px, 4 colonnes, marges `marge-page-mobile` (20px).
- Les cartes d'un bento sont séparées de `espace-4` (16px), `espace-3` sur mobile.
- Entre deux sections : `espace-40` (160px) sur ordinateur, `espace-24` (96px) sur mobile. Entre un en-tête et son contenu : `espace-16`.
- Échelle de 4px, de `espace-1` à `espace-40`. Pas de valeur hors échelle.

## Formes et profondeur

- La pilule (`rayon-rond`) pour tout ce qui se clique ou s'étiquette : boutons, étiquettes, choix, navigation, numéros d'étape.
- `rayon-l` pour les grandes cartes, les médias et le bandeau ; `rayon-m` pour les cartes et sur mobile ; `rayon-s` pour les champs.
- Une carte se détache par sa teinte, un contour `trait` et `ombre-carte` : un liseré de lumière en haut, une ombre douce en bas. Pas d'ombre dure, pas de bordure colorée.
- Le verre (`verre` + flou de 20px) est réservé à la barre de navigation.

## Structure d'une page d'accueil

L'ordre reprend celui de l'ancien site Agoria, avec les nouveaux contenus.

1. `Navigation`, puis `Ouverture` : le logo en grand, le titre, deux boutons, les quatre expertises.
2. `CartePilier` : trois piliers, trois teintes.
3. `CarteService` : les quatre expertises en bento.
4. `EtapeMethode` : la méthode en quatre étapes (thème Jour).
5. `LigneSolution` : les six prestations, une par ligne.
6. `CarteEquipe` : Dylan Rosé.
7. `CarteOffre` : les offres et leurs prix (thème Jour).
8. `Bandeau` : « Réserver un appel de 30 min », puis `PiedDePage`.

Sur mobile, `BarreActionMobile` garde le bouton à portée de pouce.

## Mouvement

- Le rond qui s'étire : rapport `etirement` (1,7), durée `duree`, courbe `courbe`. Il apparaît à l'ouverture (le o du logo, une fois) et au survol des boutons, des icônes de service, des puces de flèche.
- Le mouvement répond à un geste. Pas d'apparition des sections au défilement, pas de boucle, pas de parallaxe, pas de curseur personnalisé.
- `prefers-reduced-motion` : transitions instantanées, logo déjà étiré.

## Imagerie

- Les visuels sont les réalisations de l'agence : captures de sites, vidéos, prises de vue au drone, portrait de Dylan. Pas de banque d'images, pas d'image générée présentée comme une réalisation.
- Tant qu'un visuel manque, afficher un emplacement en pointillés qui dit ce qu'il montrera (composant `Media`).
- Toute image a un texte alternatif qui décrit la scène.

## États et accessibilité

- Focus clavier : l'ombre `anneau-focus` sur tout élément interactif.
- Désactivé : opacité 45 %, et la raison écrite à côté.
- Erreur et confirmation : toujours une icône et une phrase, jamais la couleur seule.
- Chaque couleur de texte indique dans sa note les fonds sur lesquels elle se lit. `encre` sur `fond` : 12:1 ; `encre-douce` sur `fond` : 7,6:1 en Nuit, 7,9:1 en Jour.
- Sur téléphone : cibles de `cible-tactile` (48px) au moins.

## Iconographie

- Icônes au trait de 1,75px, extrémités arrondies, en `currentColor`, dans une grille de 24px (16px dans un bouton).
- Le système en dessine huit : la flèche, la coche, l'alerte, la validation, et une par expertise (fenêtre, lecture, bulle, étincelle). Pour un besoin nouveau, prendre Lucide à la même épaisseur et le signaler.
- Pas d'emoji, pas d'icône pleine, pas d'icône colorée.

## Logo

- Le mot « emovia » en minuscules Unbounded, le o étiré en pilule. Fichiers dans `assets/Logos/`, règles dans `components/Logo/README.md`.
- `emovia-logo-clair.svg` sur fond sombre, `emovia-logo-sombre.svg` sur fond clair, `emovia-symbole-…svg` pour le o seul, `emovia-icone-app.svg` pour une icône.
- `assets/Archives/` contient les logos des deux directions précédentes. Ne pas les utiliser.
