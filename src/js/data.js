// Contenus du site Donilab (source : donilab.ml, tableur du site et présentation institutionnelle).
// Modifier ici pour mettre à jour les listes affichées sur les pages.

// Bandeau partenaires : [logo, lien, nom]
export const PARTNER_LOGOS = [
  ['logo_12', 'programmes.html#orange-corners', 'Orange Corners Mali'], ['logo_08', 'programmes.html#sembe-rewbe', 'Sembe Rewbe'],
  ['logo_09', 'programmes.html#facej', 'FACEJ'], ['logo_10', 'programmes.html#wefi-karite', 'WeFi'],
  ['logo_11', 'programmes.html#go-green', 'Go Green'], ['logo_13', 'programmes.html#tisal', 'TISAL'],
  ['logo_14', 'programmes.html#skill-up', 'Skill Up'], ['logo_15', 'programmes.html#construire-le-mali', 'Construire le Mali'],
  ['africinnov', 'a-propos.html', 'Label Afric’innov'],
];

// Bandeau « Ils nous font confiance » (accueil, avant l'appel à candidater) : [fichier dans img/confiance, nom]
export const TRUST_LOGOS = [
  ['banque-mondiale', 'Banque mondiale'], ['pnud', 'PNUD'], ['whh', 'Welthungerhilfe'], ['snv', 'SNV'],
  ['oif', 'Organisation internationale de la Francophonie'], ['hcr', 'HCR'], ['oim', 'OIM'],
  ['union-europeenne', 'Union européenne'], ['luxdev', 'LuxDev'], ['giz', 'GIZ'],
  ['pays-bas', 'Pays-Bas (RVO)'], ['afd', 'Agence française de développement'],
];

export const FIGURES = [
  { icon: 'people', value: 1872, dec: 0, suffix: '', label: 'entrepreneurs accompagnés depuis 2015' },
  { icon: 'cube', value: 980, dec: 0, suffix: '', label: 'entreprises soutenues' },
  { icon: 'accel', value: 579, dec: 0, suffix: '', label: 'emplois directs créés' },
  { icon: 'coins', value: 1.15, dec: 2, suffix: ' Md', label: 'FCFA mobilisés pour les entreprises' },
];

// Photos hébergées sur le site actuel de Donilab (donilab.ml)
export const DL = 'img/dl/'; // photos de donilab.ml converties en WebP (légères)
export const PHOTOS = {
  hero: DL + '1736996016966.webp',      // espace de coworking Donilab
  group: DL + '1737047477466.webp',     // jeunes entrepreneurs
  handshake: DL + '1738062937762.webp', // partenariat
};

// [nom, poste, photo]
export const TEAM = [
  ['Tidiane Ball', 'Directeur', DL + '1737457699937.webp'],
  ['Adama Aliou Maiga', 'Informaticien', DL + '1742201409671.webp'],
  ['Zancho Madeleine Dembélé', 'Chargée des ressources humaines', DL + '1737458082016.webp'],
  ['Issa Koné', 'Responsable administratif et financier', DL + '1742201558120.webp'],
  ['Dienebou Keita', 'Responsable communication', DL + '1737460393308.webp'],
  ['Hawa Traoré', 'Chargée des programmes', DL + '1737460669011.webp'],
  ['Wé Diarra', 'Responsable suivi-évaluation', DL + '1737460761727.webp'],
  ['Djrilla Maiga', 'Photographe et réalisateur', DL + '1742201442764.webp'],
  ['Idrissa Sylla', 'Graphiste', DL + '1742201476685.webp'],
  ['Kadidiatou Sissoko', 'Assistante comptable', DL + '1742201633669.webp'],
  ['Ousmane Serry', 'Chargé d’accompagnement', DL + '1742201673937.webp'],
  ['Djenebou Diabaté', 'Assistante de projet', DL + '1737548505573.webp'],
  ['Esaïe Diallo', 'Assistant chargé d’accompagnement', DL + '1737548792960.webp'],
  ['N’Daga Jean Luc Koné', 'Chargé d’accompagnement', DL + '1737548869887.webp'],
  ['Sidiki Diarra', 'Chargé d’accompagnement', DL + '1737548949114.webp'],
  ['Amara Koné', 'Comptable', DL + '1742201973441.webp'],
  ['Kadiatou Diarra', 'Chargée d’accompagnement', DL + '1742202773010.webp'],
];

export const EXPERTISES = [
  {
    id: 'acceleration', icon: 'accel', title: 'Accélération', photo: 'prog_12',
    who: 'Entreprises en démarrage ou en croissance',
    text: 'Accélérer, c’est donner à votre projet l’élan pour franchir un cap décisif. Nos programmes d’accélération ont un seul objectif : transformer une bonne idée en une entreprise solide et pérenne.',
    gains: ['Business model et plan d’affaires clarifiés', 'Accès aux financements et aux investisseurs', 'Mentorat et mise en réseau'],
  },
  {
    id: 'formation', icon: 'form', title: 'Formation', photo: 'prog_16',
    who: 'Celles et ceux qui veulent créer, innover ou améliorer leur entreprise',
    text: 'L’entrepreneuriat ne s’improvise pas. La formation est au cœur de l’accompagnement Donilab : un apprentissage continu, accessible et concret.',
    gains: ['Gestion financière et comptable', 'Marketing digital et techniques de vente', 'Leadership et prise de parole'],
  },
  {
    id: 'coworking', icon: 'cube', title: 'Coworking', photo: 'office_bamako',
    who: 'Freelances, créateurs, associations, startups',
    text: 'Un espace de travail ouvert, stimulant et convivial, pour toutes celles et ceux qui croient à la puissance du travail collaboratif.',
    gains: ['Connexion haut débit et espaces climatisés', 'Salles de formation et de réunion', 'Une communauté d’entrepreneurs au quotidien'],
  },
  {
    id: 'donifab', icon: 'fab', title: 'DoniFab', photo: 'prog_11',
    who: 'Ouvert à tous, en solo ou en équipe',
    text: 'Notre fablab est un atelier de fabrication numérique où l’on passe de l’idée au prototype : expérimenter, tester, créer, réparer, fabriquer.',
    gains: ['Prototypage et fabrication numérique', 'Laboratoire de robotique', 'Accompagnement technique par notre équipe'],
  },
];

export const SECTORS = [
  ['agro', 'Agrobusiness'], ['usine', 'Transformation agroalimentaire'], ['leaf', 'Croissance verte'], ['tech', 'Nouvelles technologies'],
  ['globe', 'Migration et diaspora'], ['energie', 'Énergie renouvelable'], ['sante', 'Santé'], ['edu', 'Éducation'],
];

// Fiches programmes. Chaque programme s'ouvre en fenêtre (pop-up) avec une adresse
// partageable : programmes.html#<slug>. Textes repris de la présentation Donilab.
// featured : programme phare (affiché en grand en haut de la page, pas dans la grille).
// gallery : photos de la galerie de chaque fiche. Un identifiant Unsplash (photo d'illustration)
// ou un chemin d'image du site (ex. 'img/programmes/tisal-1.jpg') pour une vraie photo du programme.
export const unsplash = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
export const galleryUrl = (g, w) => (/^\d{10,}-/.test(g) ? unsplash(g, w) : g);

export const PROGRAMMES = [
  {
    slug: 'orange-corners', gallery: ['1655720357872-ce227e4164ba', '1655720348590-c739c860beed', '1653669486397-b802144ae64a'], featured: true, photo: 'prog_12', logo: 'logo_12', cat: 'Jeunes', name: 'Orange Corners Mali',
    meta: 'Ministère des Affaires étrangères des Pays-Bas',
    text: 'Formation, mentorat, réseau, financement et espaces de travail pour les jeunes entrepreneurs.',
    fig: '189', figLabel: 'entreprises à fort potentiel en 5 ans',
    intro: [
      'Orange Corners est une initiative du ministère des Affaires étrangères des Pays-Bas, offrant aux jeunes entrepreneurs d’Afrique, d’Asie et du Moyen-Orient une formation, un mentorat, un réseau, un financement et des installations pour démarrer et développer leur entreprise.',
      'Le programme vise à sélectionner et à accompagner des jeunes entrepreneurs, leur donnant les moyens de contribuer au développement économique du Mali ainsi qu’à la création d’entreprises et d’emplois.',
    ],
    target: 'Les jeunes entrepreneurs de 18 à 35 ans vivant dans les régions de Sikasso, Ségou et le District de Bamako.',
    impact: 'Contribuer, sur une période de 5 ans, au développement de 189 entreprises à fort potentiel dans les zones d’intervention du projet, et ainsi participer au développement économique et social du Mali.',
    facts: { partners: 'Ministère des Affaires étrangères des Pays-Bas', zones: 'Bamako, Ségou, Sikasso', duration: '5 ans' },
  },
  {
    slug: 'sembe-rewbe', gallery: ['1509099863731-ef4bff19e808', '1515658323406-25d61c141a6e', '1509099896299-af46ad97ff57'], photo: 'prog_08', logo: 'logo_08', cat: 'Femmes', name: 'Sembe Rewbe',
    meta: 'Avec la GIZ · site de Sénou, Bamako',
    text: 'Aider 20 jeunes femmes déplacées internes à lancer leur activité de transformation du lait et des céréales.',
    fig: '+200 %', figLabel: 'd’objectifs atteints',
    intro: [
      'Programme d’accompagnement à l’entrepreneuriat de jeunes femmes déplacées internes du site de Sénou, ayant antérieurement bénéficié d’une formation sur les techniques de transformation du lait et des céréales.',
      'Ce programme s’appuie sur le projet de Renforcement de la participation socio-économique des déplacé(e)s internes, des réfugié(e)s et des communautés hôtes vulnérables au Mali (PAPSE), notamment sur la formation professionnelle et sociale, la collaboration avec le secteur privé, la cohésion sociale et le développement communal.',
    ],
    target: '20 jeunes femmes déplacées internes du site d’accueil de Sénou.',
    impact: 'Avec un dépassement des objectifs de plus de 200 %, le programme Sembe Rewbe a eu un impact considérable sur les bénéficiaires : de leur autonomisation à la création d’une autre source de revenu, leur permettant de soutenir et de contribuer au développement de leur communauté.',
    facts: { partners: 'GIZ · projet PAPSE', zones: 'Site de Sénou, Bamako', slogan: 'La Force des Femmes' },
  },
  {
    slug: 'facej', gallery: ['1622295023825-6e319464b810', '1584365098838-50ccef838f4a', '1573496528388-2c5e0088d40f'], photo: 'prog_09', logo: 'logo_09', cat: 'Jeunes', name: 'FACEJ',
    meta: 'Fonds de l’Ambassade du Danemark',
    text: 'Appuyer les jeunes sortant d’une formation à créer leur entreprise, avec un accompagnement technique et financier.',
    fig: '193,6 M', figLabel: 'FCFA levés, 40 entreprises formalisées',
    intro: [
      'Le Fonds d’appui à la création d’entreprise par les jeunes (FACEJ), créé par l’Ambassade du Danemark, est mis en œuvre par un gestionnaire de fonds, le consortium PLAN-BØRNEfonden et Swisscontact. Il travaille avec un ensemble de « facilitateurs » qui interviennent dans les zones cibles du FACEJ et sont spécialisés dans l’accompagnement des jeunes pour créer ou renforcer leur entreprise.',
      'Ce Fonds a pour objectif d’appuyer les jeunes sortant d’une formation technique, professionnelle ou supérieure à démarrer leur entreprise.',
    ],
    target: '1 200 jeunes entrepreneurs de 18 à 35 ans, évoluant dans divers secteurs d’activités génératrices de revenus.',
    impact: 'Formalisation juridique et bancaire de 40 entreprises qui composent le tissu économique, avec 193 622 482 FCFA levés pour leur développement.',
    facts: { partners: 'Ambassade du Danemark · PLAN-BØRNEfonden · Swisscontact' },
  },
  {
    slug: 'wefi-karite', gallery: ['1607868894064-2b6e7ed1b324', '1553775927-a071d5a6a39a', '1779357807569-18d3df9df645'], photo: 'prog_10', logo: 'logo_10', cat: 'Femmes', name: 'WeFi · filière karité',
    meta: 'Initié par la Banque mondiale',
    text: 'Renforcer la compétitivité des femmes de la filière karité pour accéder aux marchés internationaux et au financement.',
    fig: '12 842', figLabel: 'femmes formées, 50 coopératives',
    intro: [
      'Le Mali est le deuxième pays d’Afrique le mieux doté en parcs de karité, dont l’exploitation mobilise environ 3 millions de femmes en milieu rural, selon le Fonds pour l’application des normes et le développement du commerce.',
      'Initié par la Banque mondiale et exécuté par Donilab, le programme WeFi vise à renforcer la compétitivité des femmes afin qu’elles rivalisent avec les normes internationales et accèdent aux marchés et au financement, pour renforcer toute la chaîne de valeur du karité.',
    ],
    target: '50 coopératives et 10 MPME de femmes, soit 10 000 femmes travaillant dans la filière karité au Mali.',
    impact: 'Formation et amélioration de la compétitivité de 50 coopératives et 10 MPME, soit 12 842 femmes dans la transformation et la commercialisation du karité sur le marché international.',
    facts: { partners: 'Banque mondiale', zones: 'Mali' },
  },
  {
    slug: 'go-green', gallery: ['1753881110611-00755160afd2', '1741874299706-2b8e16839aaa', '1761839257144-297ce252742e'], photo: 'prog_11', logo: 'logo_11', cat: 'Économie verte', name: 'Go Green',
    meta: 'SNV · Ambassade des Pays-Bas',
    text: 'Favoriser l’emploi et l’entrepreneuriat vert des jeunes : agriculture durable, énergie, eau, élevage.',
    fig: '92', figLabel: 'MPME accompagnées dans 4 régions',
    intro: [
      'Le projet Emplois et Entrepreneuriat Verts par et pour les Jeunes au Mali « GO GREEN » est une initiative de la SNV Mali, financée par l’Ambassade des Pays-Bas au Mali. Il vise à favoriser l’insertion professionnelle des jeunes Maliens par l’employabilité et l’entrepreneuriat dans l’économie verte.',
      'En mettant l’accent sur l’agriculture durable, l’agroalimentaire, l’énergie renouvelable, la gestion de l’eau, la technologie, la pêche et l’élevage durable, le projet veut concilier croissance économique et préservation de l’environnement.',
    ],
    target: '92 MPME des régions de Sikasso, Ségou, Mopti et du District de Bamako.',
    impact: 'Une résilience accrue des jeunes femmes et des jeunes hommes dans les régions d’intervention, grâce à une croissance accélérée de l’économie verte locale. Plus d’emplois verts pour la jeunesse contribuent à l’adaptation au changement climatique et à la stabilité sociale.',
    facts: { partners: 'SNV Mali · Ambassade des Pays-Bas', zones: 'Bamako, Sikasso, Ségou, Mopti' },
  },
  {
    slug: 'tisal', gallery: ['1509099381441-ea3c0cf98b94', '1660680298766-935033b988c6', '1710149484964-d966b771c204'], photo: 'prog_13', logo: 'logo_13', cat: 'Agriculture', name: 'Tisal',
    meta: 'WHH · Humanité & Inclusion · 2024–2028',
    text: 'Rendre les systèmes alimentaires de Ségou, Mopti et Bandiagara plus inclusifs et plus résilients.',
    fig: '150', figLabel: 'groupements accompagnés sur 4 ans',
    intro: [
      'Le projet TISAL, « Transformation Inclusive des Systèmes Alimentaires Locaux dans le centre du Mali », vise à renforcer durablement les moyens de subsistance des jeunes adultes en consolidant des chaînes de valeur centrales et résilientes dans les systèmes alimentaires des régions de Ségou, Mopti et Bandiagara.',
      'Il est mis en œuvre par un consortium composé de l’ONG Welthungerhilfe (WHH, chef de file), de Humanité & Inclusion (HI) et de Donilab, avec une approche intégrée fondée sur la résilience, l’inclusion socio-économique des personnes en situation de handicap et le renforcement des capacités locales.',
    ],
    target: '150 groupements : coopératives, associations et MPME, identifiés et accompagnés par Donilab.',
    impact: 'Des chaînes de valeur alimentaires plus résilientes et plus inclusives dans le centre du Mali, avec 150 groupements accompagnés pendant les 4 ans du projet.',
    facts: { partners: 'Welthungerhilfe · Humanité & Inclusion · Coopération allemande', zones: 'Ségou, Mopti, Bandiagara', duration: 'Novembre 2024 à décembre 2028', budget: '1 584 000 € (part Donilab)' },
  },
  {
    slug: 'skill-up', gallery: ['1535090467336-9501f96eef89', '1688240817677-d28b8e232dd4', '1661328992560-55256f06bdad'], photo: 'prog_14', logo: 'logo_14', cat: 'Économie verte', name: 'Skill Up!',
    meta: 'Welthungerhilfe · 2022–2026',
    text: 'Promouvoir les emplois verts des jeunes dans la région de Ségou, avec les écoles de formation technique.',
    fig: '144', figLabel: 'MPME accompagnées, 379 jeunes formés',
    intro: [
      'Le projet Skill Up! vise à promouvoir les emplois verts pour les jeunes dans des secteurs porteurs d’avenir de la région de Ségou.',
      'Démarré en avril 2022 pour une durée de quatre ans, il s’inscrit dans la recherche d’une croissance qui repose sur la valorisation des ressources humaines et le développement des secteurs porteurs, en particulier l’économie verte.',
    ],
    target: 'Les jeunes et les MPME de la région de Ségou, en lien avec les Écoles de Formation Technique et Professionnelle (EFTP).',
    impact: 'Depuis le début du projet, Donilab a accompagné 144 MPME et suivi la formation de 379 jeunes dans les EFTP de la région de Ségou.',
    facts: { partners: 'Welthungerhilfe', zones: 'Région de Ségou', duration: 'Avril 2022 à mars 2026' },
  },
  {
    slug: 'construire-le-mali', gallery: ['1573497019418-b400bb3ab074', '1573166953836-06864dc70a21', '1668752515680-075bf648d8fa'], photo: 'prog_15', logo: 'logo_15', cat: 'Diaspora', name: 'Construire le Mali',
    meta: '5 incubateurs · 2019–2021',
    text: 'Accompagner les Maliens de la diaspora qui veulent investir et entreprendre dans leur pays.',
    fig: '100', figLabel: 'entrepreneurs de la diaspora',
    intro: [
      'Construire le Mali était un programme d’accompagnement des Maliens de la diaspora souhaitant investir dans leur pays.',
      'Il a été mis en œuvre par cinq incubateurs, dont Donilab.',
    ],
    target: 'Les Maliens de la diaspora qui souhaitent créer leur entreprise au Mali.',
    impact: '100 Maliens de la diaspora accompagnés dans la création de leur entreprise au Mali.',
    facts: { partners: '5 incubateurs, dont Donilab', duration: '2019 à 2021', budget: '1 200 000 €' },
  },
  {
    slug: 'boot-camps', gallery: ['1639432040765-522194e914f7', '1793697601868-d8770f76bc07', '1757085242641-d829ddde7191'], photo: 'prog_16', logo: 'logo_16', cat: 'Jeunes', name: 'Boot camps entrepreneuriat',
    meta: 'Avec le PNUD · Koulikoro, Mopti, Gao',
    text: 'Trois boot camps et du coaching individuel pour renforcer les compétences entrepreneuriales des jeunes.',
    fig: '120', figLabel: 'jeunes formés, dont 60 femmes',
    intro: [
      'Renforcer les capacités de 120 jeunes, dont 60 femmes, sur des thématiques clés de l’entrepreneuriat dans les régions de Koulikoro, Mopti et Gao, à travers trois boot camps et des séances de coaching individuel.',
    ],
    target: '120 jeunes, dont 60 femmes, des régions de Koulikoro, Mopti et Gao.',
    impact: 'L’objectif du projet a été atteint avec succès : 120 jeunes formés et coachés.',
    facts: { partners: 'PNUD', zones: 'Koulikoro, Mopti, Gao', duration: '3 mois', budget: '63 856 530 FCFA' },
  },
  {
    slug: 'pistes-paix', gallery: ['1795437488114-cf3819a4705b', '1788081112978-602de27d30a5', '1781427012209-7667265cf769'], photo: '', logo: '', cat: 'Territoires', name: 'Pistes et Infrastructures pour la Paix',
    meta: 'Programme PIP III · Kayes et Kita',
    text: 'Renforcer l’impact économique des pistes rurales grâce à des activités génératrices de revenus pour les communautés.',
    fig: '4 ans', figLabel: 'au service de Kayes et Kita',
    intro: [
      'Programme de réhabilitation des routes rurales, phase III, « Pistes et Infrastructures pour la Paix » (PIP). Son objectif global est de contribuer à la stabilisation des régions de Kayes et Kita par le développement économique, grâce à la construction de routes rurales et à des activités connexes.',
      'Donilab exécute la composante 2 du programme : des activités menées autour des pistes sélectionnées, qui renforcent leur impact socio-économique et la résilience des communautés.',
    ],
    target: 'Les communautés vivant autour des pistes rurales réhabilitées dans les régions de Kayes et Kita.',
    impact: 'Des pistes qui profitent davantage aux communautés : activités génératrices de revenus, échanges facilités et résilience renforcée.',
    facts: { partners: 'Programme PIP III', zones: 'Kayes, Kita', duration: '4 ans', budget: '1 500 000 €' },
  },
];

export const CHANGES = [
  ['accel', 'Des ventes en hausse', 'Meilleure planification et nouveaux clients : la plupart des entreprises suivies augmentent leur chiffre d’affaires pendant le programme.'],
  ['target', 'Des entreprises formalisées', 'RCCM, compte bancaire, NIF : nous accompagnons chaque étape pour entrer dans l’économie formelle.'],
  ['form', 'Des compétences qui restent', 'Gestion financière, marketing digital, techniques de production : des savoir-faire utiles bien après le programme.'],
  ['people', 'Confiance et leadership', 'Prise de parole, gestion du stress, posture d’entrepreneur : l’accompagnement transforme aussi la personne.'],
];

// photo : image d'illustration (Unsplash), à remplacer par une vraie photo de l'entrepreneur
// Photos réelles (1 à 5) avec noms et entreprises provisoires, à remplacer par les vrais.
export const ENTREPRENEURS = [
  { photo: 'img/entrepreneurs/real/photo-1.webp', cutout: 'img/entrepreneurs/person-1.webp', company: 'Kone Agroécologique', name: 'Mariétou KONE', place: 'Zégoua, Sikasso', sector: 'Agriculture durable', wins: ['Formalisation de l’entreprise lancée', 'Ventes en hausse grâce à une production planifiée'], color: 'lime' },
  { photo: 'img/entrepreneurs/real/photo-2.webp', cutout: 'img/entrepreneurs/person-7.webp', company: 'Ferme Agro Amala', name: 'Cheick Amad Amala DOUMBIA', place: 'Pelengana, Ségou', sector: 'Agriculture et élevage', wins: ['RCCM et compte bancaire obtenus', 'Gestion comptable tracée'], color: 'lime' },
  { photo: 'img/entrepreneurs/real/photo-3.webp', cutout: 'img/entrepreneurs/person-3.webp', company: 'Agri Sam', name: 'Aboubacar Sidiki DRAMÉ', place: 'Sébougou, Ségou', sector: 'Embouche bovine', wins: ['Plan d’affaires structuré', 'Réseau commercial élargi'], color: 'navy' },
  { photo: 'img/entrepreneurs/real/photo-4.webp', cutout: 'img/entrepreneurs/person-4.webp', company: 'Natu Agro', name: 'Kadidia BALLO dite Tindiè', place: 'Ségou', sector: 'Chips de pommes de terre', wins: ['Modèle d’affaires clarifié', 'Une page Facebook pro qui fait vendre'], color: 'lime' },
  { photo: 'img/entrepreneurs/real/photo-5.webp', cutout: 'img/entrepreneurs/person-5.webp', company: 'An Ka', name: 'Rokia Siaka KANTÉ', place: 'Hamadaye, Sikasso', sector: 'Farine enrichie', wins: ['5 nouveaux points de vente', 'Lauréate « Her Progress Story » d’UBA'], color: 'blue' },
  { photo: 'https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?w=640&h=520&fit=crop&crop=faces&q=75', cutout: 'img/entrepreneurs/person-2.webp', company: 'Fini Sô', name: 'Fatoumata Titai DIARRA', place: 'Korofina, Bamako', sector: 'Transformation du fonio', wins: ['Chiffre d’affaires en hausse, coûts maîtrisés', 'Plus de visibilité sur les réseaux sociaux'], color: 'blue' },
  { photo: 'https://images.unsplash.com/photo-1563132337-f159f484226c?w=640&h=520&fit=crop&crop=faces&q=75', cutout: 'img/entrepreneurs/person-6.webp', company: 'Mira Délice', name: 'Mariam SANOGO', place: 'Macourani, Sikasso', sector: 'Agroalimentaire', wins: ['Entreprise formalisée', 'Présente dans 5 points de vente'], color: 'navy' },
];

export const STORY = {
  before: 'Avant le programme Orange Corners Mali, les activités étaient peu planifiées, la structure commerciale restait sommaire et la clientèle cible était encore mal identifiée.',
  after: ['Un calendrier de culture adapté à chaque légume', 'De nouveaux clients démarchés grâce à une stratégie commerciale', 'Un chiffre d’affaires en hausse pendant l’accompagnement', 'Du compost produit sur place avec l’appui d’un expert'],
};

// lat, lon en degrés. isNew : badge « Nouveau ».
// À CONFIRMER : adresse et contact des hubs de Cotonou et d’Abidjan.
// country : code du pays coloré en vert sur le globe.
export const HUBS = [
  { name: 'Donilab Bamako', country: 'MLI', role: 'Siège · coworking · DoniFab', lat: 12.64, lon: -8.0, address: 'Sotuba ACI, Bamako', contact: '+223 70 09 16 09' },
  { name: 'Donilab AgriHub Ségou', country: 'MLI', role: 'Hub dédié à l’agrobusiness', lat: 13.43, lon: -6.26, address: 'Lafiabougou, route d’Attbougou, face à l’antenne régionale de l’ANICT', contact: '+223 78 16 33 43' },
  { name: 'Donilab Mopti', country: 'MLI', role: 'Hub régional', lat: 14.49, lon: -4.19, address: 'Mopti', contact: '+223 76 28 45 95' },
  { name: 'Donilab Sikasso', country: 'MLI', role: 'Hub régional', lat: 11.32, lon: -5.67, address: 'Sikasso', contact: '+223 66 66 88 13' },
  { name: 'Donilab Bénin', country: 'BEN', role: 'Nouveau hub · Cotonou', lat: 6.37, lon: 2.39, address: 'Cotonou, Bénin', contact: 'contact@donilab.net', isNew: true },
  { name: 'Donilab Côte d’Ivoire', country: 'CIV', role: 'Hub · Abidjan', lat: 5.36, lon: -4.01, address: 'Abidjan, Côte d’Ivoire', contact: 'contact@donilab.net' },
  { name: 'Donilab France', country: 'FRA', role: 'Diaspora et partenariats · Paris', lat: 48.86, lon: 2.35, address: 'france.donilab.org', contact: 'info@donilab.org' },
];

// Autres zones d'intervention (points secondaires sur le globe)
export const PRESENCE = [
  { name: 'Kayes', lat: 14.45, lon: -11.44 },
  { name: 'Kita', lat: 13.03, lon: -9.49 },
  { name: 'Abidjan', lat: 5.36, lon: -4.01 },
];

export const FAQ = [
  ['Comment candidater à un programme ?', 'Nos appels à candidatures sont publiés sur la page Programmes et sur nos réseaux sociaux. Laissez-nous votre adresse via le formulaire pour être prévenu(e) dès leur ouverture.'],
  ['Puis-je visiter un hub ?', 'Oui : choisissez « Réserver un espace de coworking » dans le formulaire et nous vous proposerons un créneau dans le hub le plus proche.'],
  ['Comment devenir partenaire de Donilab ?', 'Bailleurs, fondations et entreprises : sélectionnez « Proposer un partenariat » et décrivez votre projet, notre équipe programmes vous recontacte.'],
  ['Le DoniFab est-il ouvert à tous ?', 'Le fablab accueille les porteurs de projets, seuls ou en équipe, pour prototyper, tester et fabriquer avec l’appui de notre équipe.'],
];

// Rapports publiés sur donilab.ml (liens PDF de www.donilab.ml/api/sites/dml).
// 2023 et 2022 : pas encore de PDF en ligne, la carte mène au formulaire de contact.
export const REPORTS = [
  { year: '2024', cover: DL + '1744127503119.webp', url: 'https://drive.google.com/file/d/1DU0pSq_PmR5xYIZPgaT191DqLx4Sn_VD/view?usp=sharing' },
  { year: '2023', cover: DL + '1737731112002.webp' },
  { year: '2022', cover: DL + '1737731206799.webp' },
  { year: '2021', url: 'https://www.donilab.ml/Rapport_Donilab_2021.pdf' },
  { year: '2020', url: 'https://www.donilab.ml/Rapport_Donilab_2020.pdf' },
  { year: '2019', cover: DL + '1737559396271.webp', url: 'https://www.donilab.ml/Rapport_Donilab_2019.pdf' },
];

// Témoignages (accueil, avant l'appel à candidater).
// Textes provisoires rédigés à partir des résultats de chaque entrepreneur : à faire valider par eux.
export const TESTIMONIALS = [
  { quote: 'Avec Donilab, j’ai appris à planifier ma production. Aujourd’hui je vends plus, et mon entreprise est en route vers la formalisation.', name: 'Mariétou KONE', role: 'Fondatrice, Kone Agroécologique', photo: 'img/entrepreneurs/person-1.webp' },
  { quote: 'Mon plan d’affaires est enfin structuré. L’accompagnement m’a ouvert un réseau de clients que je n’aurais jamais atteint seul.', name: 'Aboubacar Sidiki DRAMÉ', role: 'Fondateur, Agri Sam', photo: 'img/entrepreneurs/person-3.webp' },
  { quote: 'RCCM, compte bancaire, comptabilité tenue au jour le jour : Donilab m’a aidé à faire de ma ferme une vraie entreprise.', name: 'Cheick Amad Amala DOUMBIA', role: 'Fondateur, Ferme Agro Amala', photo: 'img/entrepreneurs/person-7.webp' },
];
