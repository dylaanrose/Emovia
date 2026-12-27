// Offres Emovia : seule source des prix et du contenu des formules. Prix en euros, sans TVA (franchise en base, art. 293 B du CGI).
// Porté tel quel de site/assets/data/offres.js (V1) ; src/lib/prix.test.ts vérifie que les deux restent identiques.
// Les pages n'écrivent aucun prix en dur : elles passent par src/lib/prix.ts.

export type CleSerie = "vitrine" | "tunnel" | "motion" | "drone" | "comm" | "ia";
export type LigneCarte = [string, string] | string;
export type Offre = {
  nom: string;
  prix: number;
  accroche: string;
  idealePour: string;
  carte: LigneCarte[];
  aPartirDe?: boolean;
  biens?: number; // forfait drone : nombre de biens
  periode?: string;
};
export type Serie = {
  onglet: string;
  aPartirDe?: boolean;
  audit?: boolean;
  compris?: string;
  note?: string | string[];
  offres: Offre[];
};
type Offres = Record<CleSerie, Serie> & {
  combinaisons: Record<"tunnelVideo", { prix: number; formules: [CleSerie, string][] }>;
  nonCompris: string;
  pageSupplementaire: number;
  maintenanceParMois: number;
  mentionAudit: string;
};

export const OFFRES: Offres = {
  vitrine: {
    onglet: 'Site vitrine',
    aPartirDe: true, audit: true,
    offres: [
      {
        nom: 'Présence', prix: 500,
        accroche: 'Une page pour exister en ligne et être contacté.',
        idealePour: 'indépendants et artisans qui démarrent en ligne.',
        carte: [
          ['Image de marque', 'moodboard, couleurs et typographies'],
          ['Maquette', 'la page, mobile et ordinateur'],
          ['Développement', 'une page en sections, formulaire de contact, bouton d\'appel'],
          ['Mise en ligne', 'domaine, sécurité, tests, prise en main'],
          ['Référencement de base', 'titres, descriptions, vitesse, indexation'],
          'Un aller-retour de corrections'
        ]
      },
      {
        nom: 'Vitrine', prix: 800,
        accroche: 'Un site complet pour détailler vos services et être trouvé sur Google.',
        idealePour: 'TPE et commerces qui veulent recevoir des demandes chaque semaine.',
        carte: [
          ['Image de marque', 'moodboard et design system de votre site'],
          ['Maquette', 'accueil et page intérieure, mobile et ordinateur'],
          ['Développement', 'jusqu\'à 5 pages'],
          ['Mise en ligne', 'domaine, sécurité, fiche Google, prise en main'],
          ['Référencement local', 'un mot-clé par page, plan du site'],
          'Deux allers-retours de corrections'
        ]
      },
      {
        nom: 'Sur mesure', prix: 1500,
        accroche: 'Un site à votre image, avec vos réalisations au premier plan.',
        idealePour: 'entreprises installées dont le site n\'est plus au niveau de leur travail.',
        carte: [
          ['Image de marque', 'moodboard et design system complet, charte en PDF'],
          ['Maquette', 'chaque page, avec un prototype cliquable'],
          ['Développement', 'jusqu\'à 10 pages, réalisations, animations, prise de rendez-vous'],
          ['Mise en ligne', 'domaine, sécurité, fiche Google, reprise des adresses, formation d\'une heure'],
          ['Référencement avancé', 'mots-clés, données structurées, suivi des positions à 30 jours'],
          'Trois allers-retours de corrections'
        ]
      }
    ]
  },
  tunnel: {
    onglet: 'Tunnel de vente',
    aPartirDe: true, audit: true,
    offres: [
      {
        nom: 'Capture', prix: 500,
        accroche: 'Une page pour transformer vos visiteurs en contacts.',
        idealePour: 'proposer un devis, un guide ou une inscription.',
        carte: [
          ['Offre et message', 'cadrage de votre offre et de votre cible'],
          ['Image de marque', 'moodboard, couleurs et typographies, ou reprise de votre charte'],
          ['Maquette', 'la page de capture'],
          ['Développement', 'page de capture, page de remerciement, formulaire relié à vos outils'],
          ['Mise en ligne', 'domaine, tests, prise en main'],
          ['Mesure', 'nombre d\'inscriptions'],
          'Un aller-retour de corrections'
        ]
      },
      {
        nom: 'Vente', prix: 800,
        accroche: 'Un parcours complet pour vendre une offre en ligne.',
        idealePour: 'vendre une prestation, une formation ou un produit phare.',
        carte: [
          ['Offre et message', 'cadrage et plan de la page de vente'],
          ['Image de marque', 'moodboard et design system des pages du tunnel'],
          ['Maquette', 'page de capture et page de vente'],
          ['Développement', 'page de vente, paiement en ligne ou prise de rendez-vous, e-mail de confirmation'],
          ['Mise en ligne', 'domaine, tests, achat test, prise en main'],
          ['Mesure', 'visites et ventes'],
          'Deux allers-retours de corrections'
        ]
      },
      {
        nom: 'Complet', prix: 1500,
        accroche: 'Un tunnel qui relance, mesure et s\'améliore.',
        idealePour: 'entreprises qui investissent déjà en publicité ou en contenus.',
        carte: [
          ['Offre et message', 'plan des e-mails et de l\'offre complémentaire'],
          ['Image de marque', 'moodboard et design system des pages et des e-mails'],
          ['Maquette', 'toutes les pages du tunnel'],
          ['Développement', 'suite de 5 e-mails, offre complémentaire, deux versions de la page comparées'],
          ['Mise en ligne', 'tests, achat test, point à 30 jours pour ajuster'],
          ['Mesure', 'tableau de suivi complet'],
          'Trois allers-retours de corrections'
        ]
      }
    ]
  },
  motion: {
    onglet: 'Motion design',
    note: 'Options sur devis : voix off, illustrations dessinées sur mesure, secondes supplémentaires.',
    offres: [
      { nom: 'Logo animé', prix: 150, aPartirDe: true,
        accroche: 'Votre logo prend vie en quelques secondes.',
        idealePour: 'ouvrir vos vidéos et animer l\'arrivée sur votre site.',
        carte: [
          ['Intention', 'où votre logo animé sera utilisé (site, vidéos, réseaux)'],
          ['Scénario', 'une piste d\'animation proposée à partir de votre logo'],
          ['Animation', '3 à 5 secondes'],
          ['Son', 'une signature sonore'],
          ['Livraison', 'fichiers pour le site, la vidéo et les réseaux, dont une version à fond transparent'],
          ['Corrections', 'un aller-retour']
        ] },
      { nom: 'Vidéo 30 secondes', prix: 300, aPartirDe: true,
        accroche: 'Votre offre expliquée en une demi-minute.',
        idealePour: 'présenter un service sur votre site ou vos réseaux.',
        carte: [
          ['Intention', 'le message, le public et l\'endroit où la vidéo sera vue'],
          ['Scénario', 'script rédigé à partir de vos éléments, storyboard validé avant l\'animation'],
          ['Animation', '30 secondes à vos couleurs, avec textes, pictogrammes et vos visuels'],
          ['Son', 'musique'],
          ['Livraison', 'format portrait et format paysage, avec sous-titres'],
          ['Corrections', 'deux allers-retours']
        ] },
      { nom: 'Vidéo 1 minute', prix: 500, aPartirDe: true,
        accroche: 'Une vidéo complète pour expliquer et convaincre.',
        idealePour: 'une offre qui demande une explication, une page de vente, un lancement.',
        carte: [
          ['Intention', 'le message, le public, et le choix de l\'angle parmi deux pistes'],
          ['Scénario', 'script écrit par Emovia, storyboard validé avant l\'animation'],
          ['Animation', '60 secondes à vos couleurs'],
          ['Son', 'musique et bruitages'],
          ['Livraison', 'format portrait et format paysage, avec sous-titres, et une version courte de 15 secondes pour les réseaux'],
          ['Corrections', 'trois allers-retours']
        ] }
    ]
  },
  drone: {
    onglet: 'Drone immobilier',
    note: 'Un chantier, un événement, un club à filmer ? Demandez un devis.',
    // biens : nombre de biens du forfait. Prix par bien, {economie} et {pourcentage} (face au tarif d'un bien) sont calculés.
    offres: [
      { nom: '1 bien', prix: 400, biens: 1,
        accroche: 'Un bien mis en valeur, au sol et vu du ciel.',
        idealePour: 'un bien d\'exception, ou un premier essai.',
        carte: [
          ['Préparation', 'les atouts du bien vus avec vous, vérification des zones de vol, créneau choisi selon la lumière'],
          ['Tournage', 'photos et vidéos au sol, intérieur et extérieur, photos et vidéos au drone'],
          ['Retouche', 'toutes les photos retouchées'],
          ['Montage', 'une vidéo montée'],
          ['Livraison', 'format paysage et format portrait pour vos réseaux sociaux']
        ] },
      { nom: 'Pack 3 biens', prix: 990, biens: 3,
        accroche: 'Trois biens, {economie} d\'économie.',
        idealePour: 'agents et mandataires qui rentrent plusieurs mandats.',
        carte: [
          ['Préparation', 'les atouts de chaque bien vus avec vous, vérification des zones de vol'],
          ['Tournage', 'photos et vidéos au sol et au drone, pour chacun des trois biens'],
          ['Retouche', 'toutes les photos retouchées'],
          ['Montage', 'une vidéo montée par bien'],
          ['Livraison', 'format paysage et format portrait pour chaque bien'],
          ['Économie', '{pourcentage} par rapport au tarif à l\'unité']
        ] },
      { nom: 'Pack 6 biens', prix: 1790, biens: 6,
        accroche: 'Six biens, {economie} d\'économie.',
        idealePour: 'agences qui veulent la même qualité sur toutes leurs annonces.',
        carte: [
          ['Préparation', 'les atouts de chaque bien vus avec vous, vérification des zones de vol'],
          ['Tournage', 'photos et vidéos au sol et au drone, pour chacun des six biens'],
          ['Retouche', 'toutes les photos retouchées'],
          ['Montage', 'une vidéo montée par bien'],
          ['Livraison', 'format paysage et format portrait pour chaque bien'],
          ['Économie', '{pourcentage} par rapport au tarif à l\'unité']
        ] }
    ]
  },
  comm: {
    onglet: 'Communication digitale',
    compris: 'Réseaux couverts : Instagram, Facebook, LinkedIn, TikTok, YouTube, votre fiche Google, et tout autre réseau que vous utilisez.',
    note: ['Non compris : le budget publicitaire et la gestion des publicités.', 'Une ouverture, un événement, un lancement ? Demandez un devis pour un besoin ponctuel.'],
    // Prix de la grille claude/emovia-offres-et-tarifs.md, pas encore confirmés par Dylan.
    offres: [
      { nom: 'Essentiel', prix: 290, aPartirDe: true, periode: 'par mois',
        accroche: 'Une publication par semaine sur tous vos réseaux, sans y passer vos soirées.',
        idealePour: 'indépendants et artisans qui veulent rester visibles.',
        carte: [
          ['Audit', 'vos réseaux actuels passés en revue, compte rendu remis avant la première publication'],
          ['Ligne éditoriale', 'vos sujets et votre ton, fixés avec vous'],
          ['Création', '4 publications par mois, textes et visuels'],
          ['Calendrier', 'les publications du mois, validées par vous avant mise en ligne'],
          ['Publication', 'sur tous vos réseaux sociaux, adaptée au format de chacun']
        ] },
      { nom: 'Régulier', prix: 490, aPartirDe: true, periode: 'par mois',
        accroche: 'Deux publications par semaine sur tous vos réseaux, et un point chaque mois.',
        idealePour: 'TPE et commerces qui veulent faire venir des clients.',
        carte: [
          ['Audit', 'vos réseaux actuels passés en revue, compte rendu remis avant la première publication'],
          ['Ligne éditoriale', 'vos sujets et votre ton, fixés avec vous'],
          ['Création', '8 publications par mois, textes et visuels'],
          ['Calendrier', 'les publications du mois, validées par vous avant mise en ligne'],
          ['Publication', 'sur tous vos réseaux sociaux, adaptée au format de chacun'],
          ['Échanges', 'réponses aux commentaires'],
          ['Suivi', 'un point mensuel avec les chiffres']
        ] },
      { nom: 'Avec tournage', prix: 790, aPartirDe: true, periode: 'par mois',
        accroche: 'Vos publications nourries par un tournage chez vous chaque mois.',
        idealePour: 'entreprises qui veulent montrer leur équipe et leur savoir-faire.',
        carte: [
          ['Audit', 'vos réseaux actuels passés en revue, compte rendu remis avant la première publication'],
          ['Ligne éditoriale', 'vos sujets et votre ton, fixés avec vous'],
          ['Tournage', 'une demi-journée chez vous chaque mois, photos et vidéos'],
          ['Création', '8 publications par mois, dont 4 vidéos courtes montées'],
          ['Calendrier', 'les publications du mois, validées par vous avant mise en ligne'],
          ['Publication', 'sur tous vos réseaux sociaux, adaptée au format de chacun'],
          ['Échanges', 'réponses aux commentaires'],
          ['Suivi', 'un point mensuel avec les chiffres']
        ] }
    ]
  },
  ia: {
    onglet: 'Automatisation IA',
    aPartirDe: true,
    compris: 'Compris dans chaque formule : le diagnostic, le schéma validé par vous, la mise en place, les tests et la prise en main.',
    note: ['Non compris : les abonnements aux outils.', 'Option : suivi et ajustements à partir de 49 € par mois.'],
    offres: [
      { nom: 'Automatisation simple', prix: 250,
        accroche: 'Une tâche répétitive en moins dans votre semaine.',
        idealePour: 'indépendants et artisans qui perdent du temps sur une tâche précise.',
        carte: [
          ['Diagnostic', 'la tâche à automatiser, repérée avec vous'],
          ['Schéma', 'le déroulé de l\'automatisation, validé avant la mise en place'],
          ['Mise en place', 'une automatisation reliant jusqu\'à 3 de vos outils'],
          ['Tests', 'essais sur des cas réels'],
          ['Prise en main', 'explication pour l\'utiliser et la modifier']
        ] },
      { nom: 'Parcours complet', prix: 600,
        accroche: 'Chaque demande traitée, du premier message au rendez-vous.',
        idealePour: 'TPE qui reçoivent des demandes chaque semaine.',
        carte: [
          ['Diagnostic', 'le parcours d\'une demande chez vous, étape par étape'],
          ['Schéma', 'le déroulé complet, validé avant la mise en place'],
          ['Mise en place', 'jusqu\'à 3 automatisations reliées (fiche contact, réponse, relance, prise de rendez-vous)'],
          ['Tests', 'essais sur des cas réels'],
          ['Prise en main', 'formation de votre équipe'],
          ['Ajustements', 'réglages pendant 30 jours']
        ] },
      { nom: 'Assistant IA sur mesure', prix: 1200,
        accroche: 'Un assistant qui connaît votre entreprise et prépare vos réponses.',
        idealePour: 'entreprises qui répondent souvent aux mêmes questions.',
        carte: [
          ['Diagnostic', 'les questions et les demandes qui reviennent le plus'],
          ['Schéma', 'ce que l\'assistant fait seul et ce qui attend votre accord'],
          ['Mise en place', 'un assistant alimenté par vos documents, relié à votre site ou à votre messagerie'],
          ['Tests', 'essais sur de vraies questions de clients'],
          ['Prise en main', 'formation de votre équipe'],
          ['Ajustements', 'réglages pendant 30 jours']
        ] }
    ]
  },
  // Offres combinées : prix du lot ; « au lieu de » = somme des formules citées.
  combinaisons: {
    tunnelVideo: { prix: 1000, formules: [['tunnel', 'Vente'], ['motion', 'Vidéo 30 secondes']] }
  },
  nonCompris: 'la rédaction complète des textes (sauf Sur mesure), les photos et vidéos, les abonnements aux outils, le budget publicitaire.',
  pageSupplementaire: 90,
  maintenanceParMois: 49,
  mentionAudit: 'Audit offert. Compte rendu sous 48 h.'
};
