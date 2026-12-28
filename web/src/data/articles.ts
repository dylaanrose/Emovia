// Articles du blog : seule source des titres, des résumés et des textes. Lus par /blog et /blog/[slug].
// Les articles ne citent aucun prix : ils renvoient à la page du service, qui les tient de data/offres.ts.

export const CATEGORIES = { sites: "Sites web", video: "Vidéo", comm: "Communication digitale", ia: "Automatisation IA" };
export type Categorie = keyof typeof CATEGORIES;
export const PAGES: Record<Categorie, string> = { sites: "/sites-web", video: "/video", comm: "/communication", ia: "/automatisation-ia" };

export type Article = {
  slug: string;
  cat: Categorie;
  titre: string;
  date: string; // mise en ligne, AAAA-MM-JJ : affichée sous le titre, reprise dans le plan du site et l'aperçu de partage
  texte: string; // résumé : carte du blog, chapeau de l'article
  description: string; // pour les moteurs de recherche et l'aperçu de partage : 130 à 155 caractères
  photo: string; // image d'illustration, dans public/exemples (sans .webp) : carte du blog et en-tête de l'article
  sections: { titre?: string; blocs: (string | string[])[] }[]; // un bloc : un paragraphe, ou une liste
};

// « 27 décembre 2026 »
export const jour = (a: Article) => new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(a.date));

// Temps de lecture, à 200 mots par minute.
export const minutes = (a: Article) => Math.ceil(a.sections.flatMap((s) => s.blocs).flat().join(" ").split(/\s+/).length / 200);

export const ARTICLES: Article[] = [
  {
    slug: "site-vitrine-ou-tunnel-de-vente",
    date: "2026-12-27",
    description: "Le site vitrine présente votre activité, le tunnel de vente vend une offre précise. Trois questions pour choisir le format adapté à votre besoin.",
    cat: "sites",
    photo: "sites-web/atelier-grand",
    titre: "Site vitrine ou tunnel de vente : lequel choisir ?",
    texte: "Deux formats, deux objectifs. Les questions à se poser avant de commencer.",
    sections: [
      {
        blocs: [
          "Un site vitrine et un tunnel de vente se ressemblent à l’écran : des pages, des textes, des boutons. Ils ne servent pourtant pas à la même chose. Le premier présente votre activité. Le second vend une offre précise. Choisir le mauvais format, c’est payer un outil qui ne répond pas à votre besoin.",
        ],
      },
      {
        titre: "Ce que fait un site vitrine",
        blocs: [
          "Un site vitrine répond aux questions qu’un futur client se pose avant de vous appeler : que faites-vous, où, pour qui, et à quoi ressemble votre travail ? Il compte plusieurs pages, une par service ou par sujet, et chacune peut être trouvée sur Google.",
          "C’est le bon format si vos clients vous cherchent en ligne, ou s’ils vérifient votre sérieux après une recommandation. Un artisan, un commerce, un cabinet, une agence immobilière : tous ont d’abord besoin d’être trouvés, compris et contactés.",
          "Son travail se fait dans la durée. Le référencement demande du temps pour s’installer. Une fois en place, le site reçoit des visites sans que vous ayez à payer chaque clic.",
        ],
      },
      {
        titre: "Ce que fait un tunnel de vente",
        blocs: [
          "Un tunnel de vente tient en une idée : une page, une offre, une action. Pas de menu, pas de page À propos, rien qui détourne le visiteur. Il lit, il comprend, puis il paie, prend rendez-vous ou laisse ses coordonnées.",
          "C’est le bon format si vous avez une offre précise à vendre : une prestation à prix fixe, une formation, un produit phare, un devis à demander. Selon sa formule, le tunnel encaisse le paiement, envoie l’e-mail de confirmation et relance ceux qui n’ont pas terminé.",
          "Sa limite : il ne se trouve pas tout seul. Un tunnel a besoin qu’on lui amène des visiteurs, par une publicité, une publication, un e-mail ou un code à scanner sur un prospectus.",
        ],
      },
      {
        titre: "Trois questions pour trancher",
        blocs: [
          [
            "D’où viendront vos visiteurs ? De Google : site vitrine. D’une publicité ou de vos réseaux : tunnel.",
            "Que vendez-vous ? Un ensemble de services : site vitrine. Une offre précise, avec un prix : tunnel.",
            "Que doit faire le visiteur ? Vous appeler ou demander un devis : site vitrine. Payer ou s’inscrire tout de suite : tunnel.",
          ],
          "Si vos trois réponses penchent du même côté, le choix est fait.",
        ],
      },
      {
        titre: "Et si la réponse est : les deux ?",
        blocs: [
          "C’est fréquent, et ce n’est pas un problème. Les deux formats se complètent : le site vitrine installe votre présence et rassure, le tunnel vend une offre quand vous la mettez en avant.",
          "Dans ce cas, commencez par celui qui répond à votre besoin du moment. Vous démarrez et personne ne vous connaît en ligne ? Le site vitrine d’abord. Vous avez déjà un site et une offre à lancer le mois prochain ? Le tunnel d’abord. Le second viendra ensuite, avec la même image de marque.",
        ],
      },
      {
        titre: "À retenir",
        blocs: [
          "Un site vitrine se choisit pour être trouvé. Un tunnel de vente se choisit pour vendre. Avant de comparer des devis, écrivez en une phrase ce que la page doit déclencher : c’est elle qui désigne le format.",
        ],
      },
    ],
  },
  {
    slug: "a-quoi-sert-une-video-en-motion-design",
    date: "2026-12-27",
    description: "Le motion design, c’est de l’image animée sans caméra. Ses trois usages courants, la durée à choisir, et les cas où filmer vaut mieux.",
    cat: "video",
    photo: "blog/tour",
    titre: "À quoi sert une vidéo en motion design ?",
    texte: "Expliquer une offre, présenter un produit, accompagner un lancement.",
    sections: [
      {
        blocs: [
          "Le motion design, c’est de l’image animée sans caméra : des textes, des pictogrammes, des formes et vos propres visuels, mis en mouvement et accompagnés de musique. On y pense rarement en premier. C’est pourtant souvent le format le plus adapté quand il n’y a rien à filmer.",
        ],
      },
      {
        titre: "Expliquer ce qui ne se filme pas",
        blocs: [
          "Un bien immobilier, un atelier, un plat : cela se filme. Un service de comptabilité, une méthode d’accompagnement, le fonctionnement d’un abonnement : beaucoup moins. On peut filmer quelqu’un qui en parle, mais on ne voit toujours pas de quoi il s’agit.",
          "Une vidéo animée montre l’idée elle-même. Les étapes apparaissent l’une après l’autre, un schéma se construit sous les yeux du spectateur. En trente secondes, il a compris ce qu’une page de texte peine à faire passer.",
        ],
      },
      {
        titre: "Trois usages courants",
        blocs: [
          [
            "Expliquer une offre. Placée en haut de votre page d’accueil ou de votre page de vente, la vidéo dit ce que vous proposez avant que le visiteur ait fait défiler l’écran.",
            "Présenter un produit ou un fonctionnement. Comment se passe une commande, ce que contient une formule, ce qui change pour le client.",
            "Accompagner un lancement. Une ouverture, une nouvelle offre, un événement : une vidéo courte donne quelque chose à publier et à partager.",
          ],
          "Le logo animé est un cas à part. Il dure quelques secondes, ouvre vos autres vidéos et donne la même signature à tout ce que vous publiez.",
        ],
      },
      {
        titre: "Ce qui rend une vidéo utile",
        blocs: [
          "Une idée par vidéo. Vouloir tout dire en trente secondes, c’est ne rien faire retenir. Si vous avez trois messages, il vous faut trois vidéos, ou une plus longue construite en trois temps.",
          "Le texte avant l’image. Une vidéo animée commence par un script, puis un storyboard : la suite des plans, dessinée avant d’être animée. C’est à ce stade que les corrections coûtent le moins. Une fois l’animation lancée, changer une phrase oblige à refaire un plan.",
          "Lisible sans le son. Sur les réseaux sociaux, beaucoup de vidéos sont vues en silence. Des sous-titres et des textes à l’écran font passer le message dans tous les cas.",
          "Deux formats. Le format paysage sert pour un site ou un écran, le format portrait pour un téléphone. Prévoir les deux dès le départ évite de recadrer après coup.",
        ],
      },
      {
        titre: "Quelle durée choisir ?",
        blocs: [
          "Trente secondes suffisent pour une idée simple : ce que vous faites, pour qui, et comment vous contacter. Une minute convient à une offre qui demande une explication, ou à une page de vente. Au-delà, mieux vaut souvent deux vidéos courtes qu’une longue.",
        ],
      },
      {
        titre: "Quand filmer vaut mieux",
        blocs: [
          "Le motion design n’est pas la réponse à tout. Si vous avez un lieu, un geste ou un résultat à montrer, des images réelles feront mieux qu’une animation : on croit ce qu’on voit. Les deux se combinent d’ailleurs très bien, avec des plans filmés et des textes animés par-dessus.",
          "La bonne question n’est pas « animation ou tournage ? », mais « que doit avoir compris le spectateur à la fin ? ». La réponse indique le format.",
        ],
      },
    ],
  },
  {
    slug: "trois-taches-a-automatiser-en-premier",
    date: "2026-12-27",
    description: "Répondre à une nouvelle demande, relancer un devis, arrêter de recopier : trois tâches simples à automatiser dans une petite entreprise.",
    cat: "ia",
    photo: "ia/jardin",
    titre: "Trois tâches à automatiser en premier",
    texte: "Les tâches répétitives les plus simples à confier à un outil.",
    sections: [
      {
        blocs: [
          "Automatiser ne veut pas dire tout confier à une machine. Il s’agit de repérer les gestes que vous refaites à l’identique plusieurs fois par semaine, et de les faire exécuter par vos outils. Trois tâches reviennent dans presque toutes les petites entreprises. Elles sont simples à mettre en place, et l’on voit vite ce qu’elles changent.",
        ],
      },
      {
        titre: "Reconnaître une tâche à automatiser",
        blocs: [
          [
            "Elle revient souvent, toujours de la même façon.",
            "Elle suit une règle que vous pourriez expliquer à un nouveau collègue en deux phrases.",
            "Une erreur se remarque et se corrige facilement.",
          ],
          "Si une tâche demande du jugement à chaque fois, gardez-la. Si elle demande surtout de la mémoire et de la ponctualité, un outil la tiendra mieux que vous en pleine semaine chargée.",
        ],
      },
      {
        titre: "1. Répondre à une nouvelle demande",
        blocs: [
          "Une demande arrive par votre formulaire pendant que vous êtes chez un client. Sans automatisation, elle attend le soir, parfois le lendemain. Entre-temps, la personne a pu écrire à quelqu’un d’autre.",
          "Avec une automatisation, elle reçoit dans la minute un message qui confirme la réception et annonce la suite. Sa fiche contact est créée, et un rappel s’inscrit dans votre agenda. Vous répondez sur le fond plus tard, mais le premier contact a eu lieu.",
        ],
      },
      {
        titre: "2. Relancer un devis sans réponse",
        blocs: [
          "Un devis sans réponse n’est pas toujours un refus. Souvent, le client a simplement été occupé. La relance fait partie du travail, et c’est celle qu’on oublie le plus.",
          "L’automatisation envoie un message quelques jours après le devis, puis un second si besoin, et s’arrête dès que le client répond. Vous écrivez les messages une fois, avec vos mots. Ils partent ensuite au bon moment, sans que vous ayez à y penser.",
        ],
      },
      {
        titre: "3. Arrêter de recopier",
        blocs: [
          "Le nom et le téléphone d’un client sont saisis dans le formulaire, puis recopiés dans le tableau de suivi, dans l’agenda, dans l’outil de facturation. Chaque recopie prend du temps et ajoute un risque d’erreur.",
          "Relier ces outils règle le problème : l’information est saisie une fois, puis reportée partout. C’est l’automatisation la moins visible, et souvent celle qui libère le plus de temps.",
        ],
      },
      {
        titre: "Ce qu’il vaut mieux garder en main",
        blocs: [
          "Tout ce qui engage votre entreprise mérite votre regard : un prix, une réponse à une réclamation, un message délicat. Une IA peut préparer le brouillon ; vous relisez et vous validez. La règle est simple : l’outil prépare, vous décidez de ce qui part seul et de ce qui attend votre accord.",
        ],
      },
      {
        titre: "Par où commencer",
        blocs: [
          "Pendant une semaine, notez chaque tâche que vous faites pour la deuxième fois. Choisissez-en une seule, la plus fréquente, et commencez par elle. Avant la mise en place, demandez quels outils seront utilisés, ce que coûtent leurs abonnements et ce que deviennent vos données.",
          "Une automatisation qui fonctionne donne envie d’en ajouter une deuxième. C’est le bon ordre.",
        ],
      },
    ],
  },
  {
    slug: "construire-un-calendrier-de-publication",
    date: "2026-12-27",
    description: "Canaux, rubriques, rythme : comment décider une fois par mois de ce qui sera publié, remplir le calendrier et garder de la place pour l’imprévu.",
    cat: "comm",
    photo: "communication/croissants",
    titre: "Construire un calendrier de publication",
    texte: "Choisir ses canaux, ses sujets et son rythme, puis s’y tenir.",
    sections: [
      {
        blocs: [
          "La plupart des entreprises n’arrêtent pas de publier par manque d’idées. Elles arrêtent parce que la publication se décide au dernier moment, entre deux clients, et qu’elle passe toujours après le reste. Un calendrier déplace cette décision : on choisit une fois par mois ce qui sera publié, puis on n’y pense plus.",
        ],
      },
      {
        titre: "Choisir ses canaux",
        blocs: [
          "Commencez par la question la plus simple : où sont vos clients ? Un restaurant ou une boutique sont attendus sur Instagram et sur leur fiche Google. Un prestataire qui travaille pour d’autres entreprises a plus à gagner sur LinkedIn.",
          "Mieux vaut deux réseaux tenus qu’un compte ouvert partout et laissé à l’abandon. Un profil dont la dernière publication date de l’an dernier fait douter que l’entreprise soit encore en activité.",
        ],
      },
      {
        titre: "Définir trois ou quatre rubriques",
        blocs: [
          "Devant une page blanche, on ne sait pas quoi dire. Avec des rubriques fixes, la question devient plus simple : quelle réalisation montrer cette semaine ? Quatre rubriques suffisent à la plupart des activités.",
          [
            "Vos réalisations : un chantier terminé, un plat, un avant-après.",
            "Vos coulisses : l’atelier, l’équipe, la préparation.",
            "Les questions de vos clients : celles qu’on vous pose chaque semaine au comptoir ou au téléphone.",
            "Vos actualités : horaires, nouveautés, fermetures, événements.",
          ],
        ],
      },
      {
        titre: "Fixer un rythme que vous tiendrez",
        blocs: [
          "Une publication par semaine pendant un an vaut mieux que cinq la première semaine et plus rien ensuite. Partez du temps dont vous disposez vraiment, pas de celui que vous aimeriez avoir. Il sera toujours possible d’augmenter le rythme quand la routine sera installée.",
        ],
      },
      {
        titre: "Remplir le mois",
        blocs: [
          "Un calendrier de publication est un simple tableau. Une ligne par publication, et cinq colonnes : la date, le réseau, la rubrique, le texte, le visuel. Un tableur ou une feuille de papier suffit.",
          "Le plus efficace est de tout préparer en une fois. Réservez deux heures en début de mois : choisissez les sujets, écrivez les textes, rassemblez les photos. Si les images manquent, une demi-journée de prises de vue fournit de quoi illustrer plusieurs semaines.",
          "Programmez ensuite les publications avec l’outil de planification de chaque réseau. Elles partiront aux dates prévues, même pendant une semaine chargée.",
        ],
      },
      {
        titre: "Garder de la place pour l’imprévu",
        blocs: [
          "Un calendrier n’interdit pas de publier sur le moment. Un événement, une belle lumière sur un chantier, le message d’un client : ajoutez-les. Le calendrier garantit le minimum ; le reste vient en plus.",
        ],
      },
      {
        titre: "Faire le point chaque mois",
        blocs: [
          "Avant de préparer le mois suivant, regardez ce qui a été vu, commenté ou partagé. Gardez les rubriques qui fonctionnent, modifiez les autres. Au fil des mois, vous verrez ce que vos clients attendent de vous, et le calendrier deviendra plus simple à remplir.",
        ],
      },
    ],
  },
  {
    slug: "preparer-une-prise-de-vue-drone",
    date: "2026-12-27",
    description: "Ce qui se prépare avant un vol de drone : ce qu’on veut montrer, le repérage du lieu, les autorisations, le créneau et le lieu le jour du tournage.",
    cat: "video",
    photo: "video/ciel-grand",
    titre: "Préparer une prise de vue drone",
    texte: "Repérage, autorisations et météo : ce qui se décide avant le vol.",
    sections: [
      {
        blocs: [
          "Un vol de drone dure quelques minutes. Ce qui fait la qualité des images se joue avant : le choix de ce qu’on montre, la vérification du lieu, l’heure du tournage. Voici ce qui se prépare, et ce que vous pouvez faire de votre côté pour que la séance se passe bien.",
        ],
      },
      {
        titre: "Savoir ce qu’on veut montrer",
        blocs: [
          "Vu du ciel, on comprend ce qu’une photo au sol ne montre pas : la taille d’un terrain, la position d’une maison dans son quartier, l’accès à un bâtiment, l’avancement d’un chantier.",
          "Avant le tournage, listez deux ou trois points à faire ressortir. Pour un bien immobilier : le jardin, la vue, la proximité du centre. Pour une entreprise : le site dans son ensemble, les accès, la surface. Cette liste décide des plans à tourner.",
        ],
      },
      {
        titre: "Repérer le lieu",
        blocs: [
          "Le repérage se fait d’abord sur carte, puis sur place. On y cherche les obstacles (arbres, lignes électriques, bâtiments voisins), un endroit dégagé pour décoller et atterrir, et l’orientation du bâtiment, qui indique à quelle heure sa façade principale sera éclairée.",
        ],
      },
      {
        titre: "Vérifier les autorisations",
        blocs: [
          "On ne fait pas voler un drone partout. Les règles dépendent du lieu : un vol en agglomération, près d’un aérodrome ou d’un site sensible n’obéit pas aux mêmes conditions qu’un vol en pleine campagne. Certaines zones sont interdites, d’autres demandent une déclaration ou une autorisation.",
          "Ces vérifications reviennent au télépilote : c’est lui qui consulte la carte des zones de vol et qui fait les démarches nécessaires. Certaines prennent plusieurs jours, d’où l’intérêt de fixer la date à l’avance. De votre côté, assurez-vous d’avoir l’accord du propriétaire du lieu, et prévenez les voisins directs : cela évite les inquiétudes le jour du vol.",
          "Le respect de la vie privée fait partie de la préparation : on évite de filmer les personnes et les propriétés voisines, et on les retire du montage au besoin.",
        ],
      },
      {
        titre: "Choisir le créneau",
        blocs: [
          "La lumière compte autant que le lieu. En milieu de journée, le soleil écrase les reliefs et durcit les ombres. Le matin ou en fin de journée, la lumière est plus douce et donne du volume aux bâtiments. Le créneau se choisit aussi selon l’orientation repérée plus tôt.",
          "Reste la météo. La pluie et le vent fort empêchent de voler. La date se confirme donc quelques jours avant, avec une date de repli prévue dès le départ. En cas de pluie, le tournage est simplement reporté.",
        ],
      },
      {
        titre: "Préparer le lieu le jour du tournage",
        blocs: [
          [
            "Déplacer les voitures garées devant le bâtiment.",
            "Ranger le jardin, la terrasse et les abords : poubelles, tuyaux, outils.",
            "Ouvrir les volets et, pour les plans intérieurs, allumer les lumières.",
            "Prévoir un accès à tout le terrain, portail compris.",
          ],
          "Vu du ciel, tout se voit. Un peu de rangement avant le vol vaut mieux qu’une retouche après.",
        ],
      },
      {
        titre: "En résumé",
        blocs: [
          "Une liste de ce qu’il faut montrer, un lieu repéré, des autorisations vérifiées, un créneau choisi pour la lumière et un site prêt : c’est ce qui sépare de simples images vues du ciel d’images qui donnent envie de venir voir sur place.",
        ],
      },
    ],
  },
  {
    slug: "cinq-points-a-verifier-avant-la-mise-en-ligne",
    date: "2026-12-27",
    description: "Contenus, affichage sur mobile, formulaires, liens, mentions légales : cinq vérifications à faire dans l’ordre avant de mettre un site en ligne.",
    cat: "sites",
    photo: "blog/finition",
    titre: "Cinq points à vérifier avant la mise en ligne",
    texte: "Contenus, affichage mobile, formulaires, liens et mentions légales.",
    sections: [
      {
        blocs: [
          "Un site peut être beau et ne pas fonctionner : un formulaire qui n’envoie rien, un numéro de téléphone erroné, un paragraphe de faux texte oublié en bas de page. Ces défauts se voient dès la première visite. Cinq vérifications, faites dans l’ordre, les écartent avant la mise en ligne.",
        ],
      },
      {
        titre: "1. Les contenus",
        blocs: [
          "Relisez chaque page à voix haute, comme le ferait un client. Vérifiez les fautes, mais surtout les informations : numéro de téléphone, adresse, horaires, prix, zone d’intervention. Une coquille dans un titre est gênante ; un chiffre faux dans un numéro vous fait perdre des appels.",
          "Cherchez aussi ce qui ne devrait plus être là : textes provisoires, photos d’exemple, pages vides. Tout ce qui est en ligne doit être définitif.",
        ],
      },
      {
        titre: "2. L’affichage sur mobile",
        blocs: [
          "Une grande partie de vos visiteurs arriveront depuis leur téléphone. Ouvrez donc le site sur un vrai téléphone, pas seulement dans une fenêtre réduite sur votre ordinateur.",
          [
            "Le texte se lit-il sans zoomer ?",
            "Les boutons sont-ils assez grands pour le pouce ?",
            "Le menu s’ouvre-t-il et se referme-t-il ?",
            "Le numéro de téléphone lance-t-il un appel quand on le touche ?",
          ],
        ],
      },
      {
        titre: "3. Les formulaires",
        blocs: [
          "Remplissez chaque formulaire et envoyez un vrai message. Vérifiez qu’il arrive dans la bonne boîte, sans finir dans les courriers indésirables, et que le visiteur voit un message de confirmation. Testez aussi le cas d’erreur : que se passe-t-il si l’on oublie un champ obligatoire ?",
          "S’il y a un paiement ou une prise de rendez-vous, allez jusqu’au bout avec un achat test ou un faux rendez-vous.",
        ],
      },
      {
        titre: "4. Les liens",
        blocs: [
          "Cliquez sur tout : le menu, les boutons, le pied de page, les icônes des réseaux sociaux. Un lien qui ne mène nulle part donne l’image d’un site inachevé. Vérifiez qu’une adresse erronée affiche une page d’erreur claire, avec un retour vers l’accueil.",
          "Si le nouveau site en remplace un ancien, les anciennes adresses doivent rediriger vers les nouvelles pages. Sans cela, les liens déjà enregistrés par Google ou par vos clients tombent dans le vide.",
        ],
      },
      {
        titre: "5. Les mentions légales",
        blocs: [
          "Un site professionnel doit dire qui le publie. La page de mentions légales indique l’identité de l’entreprise, ses coordonnées et l’hébergeur du site. Si vous recueillez des données personnelles, par un formulaire de contact par exemple, le site doit aussi expliquer ce que vous en faites. Et si vous utilisez des outils de mesure qui déposent des cookies, le consentement du visiteur peut être nécessaire.",
          "Les obligations exactes dépendent de votre activité : en cas de doute, faites relire cette page par un professionnel.",
        ],
      },
      {
        titre: "Juste après la mise en ligne",
        blocs: [
          "Refaites le tour une fois le site publié à son adresse définitive. Le cadenas de la connexion sécurisée s’affiche-t-il ? Le titre et la description apparaissent-ils correctement quand vous partagez le lien ? Mettez à jour l’adresse du site sur votre fiche Google et sur vos réseaux. Un mois plus tard, un nouveau tour de contrôle confirmera que tout fonctionne toujours.",
        ],
      },
    ],
  },
];
