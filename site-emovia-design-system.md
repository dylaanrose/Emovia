# Site Emovia Agency — design system (Claude Design)

Mis à jour le 18 novembre 2026. Ce document décrit la troisième version du design system, repartie de zéro à la demande de Dylan.

- Design system : https://claude.ai/artifact/Ya5RuAYPKFoPQ64uwDNDaT
- Animations (Stewdio) : https://www.stewdio.ai/files/63ab69cf-9c0b-491f-8598-6b693572d2d9
- Ancien site servant de modèle de structure : https://agoria.io/

## État

Le 18 novembre 2026, Dylan a demandé de tout recommencer : nouvelle palette, nouvelle police, nouveau logo, structure reprise de son ancien site Agoria. Cette demande remplace les deux directions précédentes :

- version 1 (bleu et or, Geist, Fraunces) ;
- version 2 « Dans l'objectif » (Archivo, bleu nuit mat, O en objectif laiton), décrite dans `claude/site-emovia-brief-visuel.md`. Ce brief n'est plus la référence pour le site.

Les logos des versions 1 et 2 restent dans le groupe « Archives » du design system, préfixés `v1-` et `v2-`. Ils ne doivent pas être utilisés. L'ancien fichier Stewdio (diaphragme) est obsolète.

Le design system attend la validation de Dylan. La maquette haute fidélité ne commence qu'après.

## Décisions de Dylan

- Palette imposée : #06141B, #11212D, #253745, #4A5C6A, #9BA8AB, #CCD0CF.
- Services à mettre en avant : site vitrine, tunnel de vente, vidéo motion design, prise de vue drone, communication digitale, automatisation IA.
- Structure par sections inspirée d'agoria.io, avec une interface plus aboutie.
- Logo refait de zéro.
- Figma en lecture seule : ne rien écrire dans son fichier.

## Ce que contient la version 3

- Couleurs : les six teintes nommées abysse, nuit, ardoise, acier, brume, givre, et des rôles (fond, surface, surface-haute, encre, encre-douce, trait, trait-fort, action, sur-action, halo, verre, voile, erreur, succes, focus). Deux thèmes : Nuit (par défaut) et Jour (sections de respiration).
- Typographie : Unbounded pour les titres, Funnel Sans pour le texte. 19 styles, ordinateur et mobile.
- Espacements de 4 à 160 px, rayons de 12, 20 et 32 px plus la pilule, grille 12 colonnes (contenu 1312 px, marges 64 px, 20 px sur mobile), durées de 160, 320 et 720 ms.
- Logo : « emovia » en minuscules, le o étiré en pilule (proportion 1,7). Cinq fichiers SVG : logo clair, logo sombre, symbole clair, symbole sombre, icône d'application.
- Geste de marque : « le rond qui s'étire ». Les éléments ronds de l'interface s'allongent au survol, comme le o du logo.
- 18 composants : Logo, Titre, Etiquette, Bouton, Navigation, BarreActionMobile, PiedDePage, Ouverture, CartePilier, Bandeau, CarteService, EtapeMethode, LigneSolution, CarteOffre, CarteEquipe, Media, Champ, Mouvement.
- Fichier Stewdio : « Logo — le o qui s'étire » (1920 × 1080, 3,6 s) et « Palette — pilules en cascade » (1080 × 1350, 4 s).

## Structure de la page d'accueil, reprise d'Agoria

1. Navigation : Accueil, Services, À propos, Blog, Contact, bouton « Réserver un appel de 30 min ».
2. Ouverture : logo en grand, titre, texte, deux boutons.
3. Trois piliers.
4. Quatre expertises.
5. Méthode en quatre étapes.
6. Liste des six prestations.
7. Équipe : Dylan Rosé.
8. Offres.
9. Bandeau d'appel et pied de page.

## Choix faits par Claude, à valider par Dylan

- Regroupement en quatre expertises : Sites web (site vitrine, tunnel de vente), Vidéo (motion design, prise de vue drone), Communication digitale, Automatisation IA. Les six prestations apparaissent une à une dans la liste.
- Vouvoiement (Agoria tutoyait).
- Titre d'ouverture : « Donnez du mouvement à votre présence digitale. »
- Trois piliers : « 30 min — un appel pour faire le point », « 1 — un seul interlocuteur », « 4 — quatre expertises réunies ». Les chiffres d'Agoria (6 semaines, 500 €) n'ont pas été repris.
- Étapes : Échange, Conception, Production, Lancement.
- Quatre offres sans prix (« — € HT », « Prix à définir »).
- Lien « Blog » conservé dans la navigation.
- Ajouts à la palette : deux gris intermédiaires (#72828A, #BCC3C3) et les couleurs d'erreur et de succès des formulaires.
- Logo : piste « le o en mouvement » retenue ; pistes « Strates » et « Le point qui file » écartées, visibles dans le composant Logo.

## Outils

- Mobbin : inutilisable, le connecteur exige une offre payante.
- Figma : non utilisé. Limite d'appels de l'offre Starter atteinte le 17 novembre, et le fichier correspond à l'ancienne direction.
- Utilisés : compétence frontend-design, logo-design-skill, Stewdio.

## Reste à faire

- Validation du design system par Dylan.
- À fournir : prix des offres, portrait, captures et vidéos de réalisations, e-mail de contact, mentions légales.
- Regarder les deux animations dans Stewdio : elles sont enregistrées, leur lecture n'a pas pu être vérifiée par Claude.
- Recherche d'antériorité du logo avant tout dépôt.
- Maquette haute fidélité, ordinateur (1440 px) et mobile (390 px).
