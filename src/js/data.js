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

// Programmes : liste des références Donilab (du plus récent au plus ancien). Pas de montants ni de budgets affichés.
export const PROGRAMMES = [
  {
    slug: 'orange-corners', gallery: ['img/programmes/orange-corners-1.webp', 'img/programmes/orange-corners-2.webp', 'img/programmes/orange-corners-3.webp', 'img/programmes/orange-corners-4.webp'], featured: true, photo: 'programmes/orange-corners-cover', logo: 'logo_12', cat: 'Jeunes', name: 'Orange Corners Mali',
    meta: 'Ministère des Affaires étrangères des Pays-Bas (RVO) · 2024–2028',
    text: 'Formation, mentorat, réseau, financement et espaces de travail pour les jeunes entrepreneurs.',
    fig: '189', figLabel: 'jeunes entrepreneurs accompagnés',
    figs: [['189', 'jeunes entrepreneurs accompagnés'], ['3', 'zones : Bamako, Ségou, Sikasso'], ['5 ans', 'de programme, 2024 à 2028']],
    intro: [
      'Orange Corners est une initiative du ministère des Affaires étrangères des Pays-Bas, offrant aux jeunes entrepreneurs d’Afrique, d’Asie et du Moyen-Orient une formation, un mentorat, un réseau, un financement et des installations pour démarrer et développer leur entreprise.',
      'Le programme vise à sélectionner et à accompagner des jeunes entrepreneurs, leur donnant les moyens de contribuer au développement économique du Mali ainsi qu’à la création d’entreprises et d’emplois.',
    ],
    target: 'Les jeunes entrepreneurs de 18 à 35 ans vivant dans les régions de Sikasso, Ségou et le District de Bamako.',
    impact: 'Contribuer, sur 2024–2028, au développement de 189 entreprises à fort potentiel dans les zones d’intervention du projet, et ainsi participer au développement économique et social du Mali.',
    facts: { partners: 'Ministère des Affaires étrangères des Pays-Bas (RVO)', zones: 'Bamako, Ségou, Sikasso', duration: '2024 à 2028' },
  },
  {
    slug: 'renndo', gallery: ['img/programmes/renndo-1.webp', 'img/programmes/renndo-2.webp', 'img/programmes/renndo-3.webp', 'img/programmes/renndo-4.webp'], photo: 'programmes/renndo-cover', cat: 'Réfugiés et déplacés', name: 'RENNDO',
    meta: 'HCR (UNHCR) Mali · 2026',
    text: 'Accompagner 50 jeunes réfugiés et déplacés internes vers une activité qui les fait vivre.',
    fig: '50', figLabel: 'jeunes réfugiés et déplacés accompagnés',
    figs: [['50', 'jeunes accompagnés'], ['1', 'ville : Bamako'], ['2026', 'septembre à décembre']],
    intro: ['RENNDO (anciennement PAREDI, Programme d’Accompagnement Entrepreneurial des REfugiés et Déplacés Internes) offre un accompagnement socio-économique à de jeunes réfugiés et déplacés internes à Bamako.'],
    target: 'Des jeunes réfugiés et déplacés internes vivant à Bamako.',
    impact: 'Incubation, plans d’affaires et activités génératrices de revenus pour 50 jeunes réfugiés et déplacés internes.',
    facts: { partners: 'HCR (UNHCR) Mali', zones: 'Bamako', duration: '2026' },
  },
  {
    slug: 'chifinw-ka-baarasira', gallery: ['img/programmes/chifinw-ka-baarasira-1.webp', 'img/programmes/chifinw-ka-baarasira-2.webp'], photo: 'programmes/chifinw-ka-baarasira-cover', cat: 'Innovation', name: 'Chifinw ka Baarasira',
    meta: 'Union européenne · LuxDev · 2026–2027',
    text: 'Aider des MPME de Sikasso à adopter des technologies et des pratiques innovantes.',
    fig: '10', figLabel: 'MPME accompagnées à Sikasso',
    figs: [['10', 'MPME accompagnées'], ['15 mois', 'd’accompagnement'], ['1', 'région : Sikasso']],
    intro: ['Projet MLI/805, lot 3 Sikasso : accompagnement de MPME dans l’adoption de technologies et de pratiques innovantes.'],
    target: 'Des micro, petites et moyennes entreprises de la région de Sikasso.',
    impact: '10 MPME accompagnées pendant 15 mois dans l’adoption de technologies et de pratiques innovantes.',
    facts: { partners: 'Union européenne · LuxDev', zones: 'Région de Sikasso', duration: '2026 à 2027' },
  },
  {
    slug: 'reseco', gallery: ['img/programmes/reseco-1.webp', 'img/programmes/reseco-2.webp'], photo: 'programmes/reseco-cover', cat: 'Femmes', name: 'RESECO, autonomisation des femmes',
    meta: 'SNV · Union européenne · 2026–2027',
    text: 'Renforcer les groupements, associations et coopératives de femmes et leurs initiatives innovantes.',
    fig: '5', figLabel: 'régions d’intervention',
    figs: [['5', 'régions d’intervention'], ['12 mois', 'd’appui technique'], ['2026', 'lancement en juillet']],
    intro: ['RESECO, trajectoire 2 : appui technique aux structures féminines, de leur identification jusqu’à l’accès au marché et au financement.'],
    target: 'Les groupements, associations et coopératives féminines et les initiatives innovantes de femmes.',
    impact: 'Diagnostics organisationnels et financiers, plans de renforcement, formations, accès au marché et au financement, mise en réseau.',
    facts: { partners: 'SNV · Union européenne', zones: 'Kayes, Sikasso, Koulikoro, Ségou, Bamako', duration: '2026 à 2027' },
  },
  {
    slug: 'pistes-paix', gallery: ['img/programmes/pistes-paix-1.webp'], photo: 'programmes/pistes-paix-cover', logo: '', cat: 'Territoires', name: 'Pistes et Infrastructures pour la Paix',
    meta: 'Welthungerhilfe · KfW · depuis 2025 · Kayes et Kita',
    text: 'Renforcer l’impact économique des pistes rurales grâce à des activités génératrices de revenus pour les communautés.',
    fig: '150', figLabel: 'coopératives et associations accompagnées',
    figs: [['150', 'coopératives et associations'], ['2', 'zones : Kayes et Kita'], ['2025', 'année de lancement']],
    intro: [
      'Programme de réhabilitation des routes rurales, phase III, « Pistes et Infrastructures pour la Paix » (PIP). Son objectif global est de contribuer à la stabilisation des régions de Kayes et Kita par le développement économique, grâce à la construction de routes rurales et à des activités connexes.',
      'Donilab exécute la composante 2 du programme : des activités menées autour des pistes sélectionnées, qui renforcent leur impact socio-économique et la résilience des communautés.',
    ],
    target: 'Les communautés vivant autour des pistes rurales réhabilitées dans les régions de Kayes et Kita.',
    impact: '150 coopératives et associations identifiées, sélectionnées et accompagnées dans des activités génératrices de revenus autour des pistes.',
    facts: { partners: 'Welthungerhilfe · KfW', zones: 'Kayes, Kita', duration: 'Depuis mars 2025' },
  },
  {
    slug: 'tisal', gallery: ['img/programmes/tisal-1.webp', 'img/programmes/tisal-2.webp', 'img/programmes/tisal-3.webp'], photo: 'programmes/tisal-cover', logo: 'logo_13', cat: 'Agriculture', name: 'Tisal',
    meta: 'Welthungerhilfe · BMZ · depuis 2024',
    text: 'Rendre les systèmes alimentaires de Ségou, Mopti et Bandiagara plus inclusifs et plus résilients.',
    fig: '150', figLabel: 'coopératives et associations accompagnées',
    figs: [['150', 'coopératives et associations accompagnées'], ['3', 'zones : Ségou, Mopti, Bandiagara'], ['2024', 'année de lancement']],
    intro: [
      'Le projet TISAL, « Transformation Inclusive des Systèmes Alimentaires Locaux dans le centre du Mali », vise à renforcer durablement les moyens de subsistance des jeunes adultes en consolidant des chaînes de valeur centrales et résilientes dans les systèmes alimentaires des régions de Ségou, Mopti et Bandiagara.',
      'Il est mis en œuvre par un consortium composé de l’ONG Welthungerhilfe (WHH, chef de file), de Humanité & Inclusion (HI) et de Donilab, avec une approche intégrée fondée sur la résilience, l’inclusion socio-économique des personnes en situation de handicap et le renforcement des capacités locales.',
    ],
    target: '150 coopératives et associations des chaînes de valeur alimentaires, identifiées, sélectionnées et accompagnées par Donilab.',
    impact: 'Des chaînes de valeur alimentaires plus résilientes et plus inclusives dans le centre du Mali, avec 150 groupements accompagnés pendant les 4 ans du projet.',
    facts: { partners: 'Welthungerhilfe · Humanité & Inclusion · BMZ', zones: 'Ségou, Mopti, Bandiagara', duration: 'Depuis octobre 2024' },
  },
  {
    slug: 'mli-1152', cat: 'Agriculture', name: 'Sécurité alimentaire des groupes vulnérables',
    meta: 'Welthungerhilfe · NORAD · 2024',
    text: 'Appuyer des PME et des tontines face à la hausse des prix des denrées alimentaires.',
    fig: '15', figLabel: 'PME appuyées et 10 tontines formées',
    figs: [['15', 'PME appuyées'], ['10', 'tontines formées'], ['2', 'zones : Mopti et Bandiagara']],
    intro: ['Projet MLI 1152 : sécurité alimentaire des groupes vulnérables touchés par la hausse des prix des denrées alimentaires.'],
    target: 'Des PME et des tontines des zones de Mopti et Bandiagara touchées par la hausse des prix.',
    impact: 'Micro-projets, formalisation, renforcement des compétences et suivi pour 15 PME, et formation de 10 tontines.',
    facts: { partners: 'Welthungerhilfe · NORAD', zones: 'Mopti, Bandiagara', duration: '2024' },
  },
  {
    slug: 'awe-mali', gallery: ['img/programmes/awe-mali-1.webp', 'img/programmes/awe-mali-2.webp'], photo: 'programmes/awe-mali-cover', cat: 'Femmes', name: 'AWE Mali, Academy for Women Entrepreneurs',
    meta: 'Département d’État des États-Unis · 2024',
    text: 'Former et accompagner des femmes entrepreneures qui se lancent.',
    fig: '40', figLabel: 'femmes entrepreneures formées',
    figs: [['40', 'femmes entrepreneures formées'], ['6 à 8 mois', 'de parcours'], ['2', 'villes : Bamako et Ségou']],
    intro: ['L’Academy for Women Entrepreneurs (AWE) Mali 2024 accompagne des femmes entrepreneures sur 6 à 8 mois.'],
    target: 'Des femmes entrepreneures aspirantes ou en démarrage à Bamako et Ségou.',
    impact: 'Formation, mentorat et accès au financement pour 40 femmes entrepreneures.',
    facts: { partners: 'Département d’État des États-Unis', zones: 'Bamako, Ségou', duration: '2024' },
  },
  {
    slug: 'jeunes-kayes-segou', gallery: ['img/programmes/jeunes-kayes-segou-1.webp', 'img/programmes/jeunes-kayes-segou-2.webp', 'img/programmes/jeunes-kayes-segou-3.webp'], photo: 'programmes/jeunes-kayes-segou-cover', cat: 'Jeunes', name: 'Autonomisation économique des jeunes, Kayes et Ségou',
    meta: 'OIM Mali · AICS · 2024',
    text: 'Des bootcamps pour donner aux jeunes des zones à fort départ une perspective économique sur place.',
    fig: '200', figLabel: 'jeunes en bootcamps',
    figs: [['200', 'jeunes formés'], ['8', 'bootcamps'], ['2', 'régions : Kayes et Ségou']],
    intro: ['Renforcement de l’autonomisation économique des jeunes dans les zones à fort départ, de mars à août 2024.'],
    target: 'Les jeunes des zones à fort départ migratoire de Kayes et Ségou.',
    impact: '8 bootcamps pour 200 jeunes, suivis d’un accompagnement post-formation.',
    facts: { partners: 'OIM Mali · AICS', zones: 'Kayes, Ségou', duration: '2024' },
  },
  {
    slug: 'boot-camps', gallery: ['img/programmes/boot-camps-1.webp', 'img/programmes/boot-camps-2.webp', 'img/programmes/boot-camps-3.webp', 'img/programmes/boot-camps-4.webp'], photo: 'programmes/boot-camps-cover', logo: 'logo_16', cat: 'Jeunes', name: 'PEJ, Programme Entrepreneuriat Jeunes',
    meta: 'Avec le PNUD · 2023 · Koulikoro, Mopti, Gao',
    text: 'Trois bootcamps et du coaching individuel pour 120 entrepreneurs, dont la moitié de femmes.',
    fig: '120', figLabel: 'entrepreneurs, dont 50 % de femmes',
    figs: [['120', 'entrepreneurs formés'], ['50 %', 'de femmes'], ['3', 'bootcamps']],
    intro: [
      'Renforcer les capacités de 120 jeunes, dont 60 femmes, sur des thématiques clés de l’entrepreneuriat dans les régions de Koulikoro, Mopti et Gao, à travers trois boot camps et des séances de coaching individuel.',
    ],
    target: '120 jeunes, dont 60 femmes, des régions de Koulikoro, Mopti et Gao.',
    impact: 'L’objectif du projet a été atteint avec succès : 120 jeunes formés et coachés.',
    facts: { partners: 'PNUD Mali', zones: 'Koulikoro, Mopti, Gao', duration: 'Novembre à décembre 2023' },
  },
  {
    slug: 'wefi-karite', gallery: ['img/programmes/wefi-karite-1.webp', 'img/programmes/wefi-karite-2.webp', 'img/programmes/wefi-karite-3.webp', 'img/programmes/wefi-karite-4.webp', 'img/programmes/wefi-karite-5.webp', 'img/programmes/wefi-karite-6.webp'], photo: 'programmes/wefi-karite-cover', logo: 'logo_10', cat: 'Femmes', name: 'WeFi · filière karité',
    meta: 'Banque mondiale (We-Fi) · 2023–2024',
    text: 'Renforcer la compétitivité des femmes de la filière karité pour accéder aux marchés internationaux et au financement.',
    fig: '10 257', figLabel: 'personnes formées, 50 coopératives',
    figs: [['10 257', 'personnes formées'], ['50', 'coopératives et 10 PME accompagnées'], ['100 %', 'des groupements formalisés']],
    intro: [
      'Le Mali est le deuxième pays d’Afrique le mieux doté en parcs de karité, dont l’exploitation mobilise environ 3 millions de femmes en milieu rural, selon le Fonds pour l’application des normes et le développement du commerce.',
      'Initié par la Banque mondiale et exécuté par Donilab, le programme WeFi vise à renforcer la compétitivité des femmes afin qu’elles rivalisent avec les normes internationales et accèdent aux marchés et au financement, pour renforcer toute la chaîne de valeur du karité.',
    ],
    target: '50 coopératives et 10 PME de femmes de la filière karité, à Sikasso, Koulikoro et Bamako.',
    impact: '50 coopératives et 10 PME accompagnées, 10 257 personnes formées et 100 % des groupements formalisés pour la transformation et la commercialisation du karité.',
    facts: { partners: 'Banque mondiale (We-Fi)', zones: 'Sikasso, Koulikoro, Bamako', duration: '2023 à 2024' },
  },
  {
    slug: 'nexus-mopti', gallery: ['img/programmes/nexus-mopti-1.webp'], photo: 'programmes/nexus-mopti-cover', cat: 'Agriculture', name: 'Nexus Résilience Mopti',
    meta: 'Welthungerhilfe · AMASSA · 2023–2024',
    text: 'Former des micro-entreprises qui transforment et vendent des produits agricoles, d’élevage et de pêche.',
    fig: '2', figLabel: 'régions : Mopti et Bandiagara',
    figs: [['2', 'régions : Mopti et Bandiagara'], ['3', 'filières : agriculture, élevage, pêche'], ['2 ans', '2023 à 2024']],
    intro: ['Projet Nexus Résilience Mopti (BMZ PN 2020.1841.4).'],
    target: 'Des micro-entreprises de transformation et de vente de produits agricoles, d’élevage et de pêche.',
    impact: 'Des micro-entreprises formées et accompagnées pour mieux transformer et vendre leurs produits.',
    facts: { partners: 'Welthungerhilfe · AMASSA', zones: 'Mopti, Bandiagara', duration: '2023 à 2024' },
  },
  {
    slug: 'go-green', gallery: ['img/programmes/go-green-1.webp', 'img/programmes/go-green-2.webp', 'img/programmes/go-green-3.webp', 'img/programmes/go-green-4.webp'], photo: 'programmes/go-green-cover', logo: 'logo_11', cat: 'Économie verte', name: 'Go Green',
    meta: 'SNV · Ambassade des Pays-Bas · 2023–2024',
    text: 'Favoriser l’emploi et l’entrepreneuriat vert des jeunes : agriculture durable, énergie, eau, élevage.',
    fig: '120', figLabel: 'MPME vertes accompagnées',
    figs: [['120', 'MPME vertes accompagnées'], ['100', 'suivies après financement'], ['4', 'régions d’intervention']],
    intro: [
      'Le projet Emplois et Entrepreneuriat Verts par et pour les Jeunes au Mali « GO GREEN » est une initiative de la SNV Mali, financée par l’Ambassade des Pays-Bas au Mali. Il vise à favoriser l’insertion professionnelle des jeunes Maliens par l’employabilité et l’entrepreneuriat dans l’économie verte.',
      'En mettant l’accent sur l’agriculture durable, l’agroalimentaire, l’énergie renouvelable, la gestion de l’eau, la technologie, la pêche et l’élevage durable, le projet veut concilier croissance économique et préservation de l’environnement.',
    ],
    target: 'Les jeunes à risque (déplacés internes, NEET, migrants de retour) et 120 MPME vertes de Bamako, Ségou, Mopti et Sikasso.',
    impact: '120 MPME vertes sélectionnées, formées et préparées au financement, dont 100 suivies après leur financement : plus d’emplois verts pour la jeunesse.',
    facts: { partners: 'SNV · Ambassade des Pays-Bas', zones: 'Bamako, Ségou, Mopti, Sikasso', duration: '2023 à 2024' },
  },
  {
    slug: 'auto-emploi-rural', cat: 'Jeunes', name: 'Auto-emploi de la jeunesse rurale',
    meta: 'OIM · FAO · UNESCO · Gouvernement du Mali (PBF) · 2023',
    text: 'Le mentorat de la diaspora au service des jeunes entrepreneurs ruraux, vecteur de paix.',
    fig: '50', figLabel: 'jeunes mentorés, dont 25 femmes',
    figs: [['50', 'jeunes mentorés'], ['25', 'femmes'], ['2', 'zones : Kita et Yanfolila']],
    intro: ['Soutien à l’auto-emploi de la jeunesse rurale, vecteur de paix et de cohésion sociale.'],
    target: 'Des jeunes entrepreneurs ruraux de Kita et Yanfolila.',
    impact: '50 jeunes entrepreneurs, dont 25 femmes, mentorés par des experts de la diaspora malienne.',
    facts: { partners: 'OIM · FAO · UNESCO · Gouvernement du Mali (PBF)', zones: 'Kita, Yanfolila', duration: '2023' },
  },
  {
    slug: 'wfr', gallery: ['img/programmes/wfr-1.webp', 'img/programmes/wfr-2.webp'], photo: 'programmes/wfr-cover', cat: 'Femmes', name: 'WFR, Women Funding Readiness',
    meta: 'AfriLabs · AFD · 2023',
    text: 'Préparer des femmes entrepreneures à lever des fonds.',
    fig: '15', figLabel: 'femmes préparées au financement',
    figs: [['50', 'femmes sensibilisées'], ['15', 'entrepreneures formées et coachées'], ['1', 'ville : Ségou']],
    intro: ['Women Funding Readiness prépare les femmes entrepreneures à accéder au financement.'],
    target: 'Des femmes entrepreneures de Ségou.',
    impact: '50 femmes sensibilisées et 15 entrepreneures formées, coachées et préparées au financement.',
    facts: { partners: 'AfriLabs · AFD', zones: 'Ségou', duration: '2023' },
  },
  {
    slug: 'shepitch', gallery: ['img/programmes/shepitch-1.webp', 'img/programmes/shepitch-2.webp'], photo: 'programmes/shepitch-cover', cat: 'Femmes', name: 'ShePitch Bamako',
    meta: 'REAO · Banque mondiale (We-Fi) · 2023',
    text: 'Une compétition pour mettre en lumière les entrepreneures de Bamako.',
    fig: '1', figLabel: 'compétition d’entrepreneures',
    figs: [['1', 'compétition d’entrepreneures'], ['2023', 'édition à Bamako']],
    intro: ['ShePitch est la compétition d’entrepreneures de Bamako.'],
    target: 'Les entrepreneures de Bamako.',
    impact: 'Une compétition mise en œuvre par Donilab, portée par le Réseau des Entrepreneurs de l’Afrique de l’Ouest dans le cadre de We-Fi.',
    facts: { partners: 'REAO · Banque mondiale (We-Fi)', zones: 'Bamako', duration: '2023' },
  },
  {
    slug: 'bap2', cat: 'Accélération', name: 'Bamako Acceleration Program 2',
    meta: 'Banque mondiale · 2022–2023',
    text: 'Préparer des PME maliennes à lever des fonds.',
    fig: '20', figLabel: 'PME préparées à la levée de fonds',
    figs: [['20', 'PME accompagnées'], ['4', 'étapes : sélection, bootcamp, croissance, mentorat'], ['2022', 'lancement en novembre']],
    intro: ['Le Bamako Acceleration Program prépare les PME maliennes à rencontrer des investisseurs.'],
    target: 'Des PME maliennes en croissance.',
    impact: '20 PME préparées à la levée de fonds : sélection, bootcamp, accompagnement à la croissance et mentorat.',
    facts: { partners: 'Banque mondiale', zones: 'Bamako', duration: '2022 à 2023' },
  },
  {
    slug: 'meet-africa-2', gallery: ['img/programmes/meet-africa-2-1.webp'], photo: 'programmes/meet-africa-2-cover', cat: 'Diaspora', name: 'Meet Africa 2',
    meta: 'Union européenne · AFD (Expertise France) · 2022–2023',
    text: 'Accompagner les entrepreneurs de la diaspora, en France et à Bamako.',
    fig: '2', figLabel: 'pays : France et Mali',
    figs: [['2', 'pays : France et Mali'], ['2 ans', '2022 à 2023']],
    intro: ['Meet Africa accompagne les entrepreneurs de la diaspora qui investissent dans leur pays d’origine.'],
    target: 'Les porteurs de projets et entrepreneurs de la diaspora malienne.',
    impact: 'Un accompagnement de porteurs de projets et d’entrepreneurs de la diaspora, en France et à Bamako.',
    facts: { partners: 'Union européenne · AFD (Expertise France)', zones: 'France, Mali', duration: '2022 à 2023' },
  },
  {
    slug: 'skill-up', gallery: ['img/programmes/skill-up-1.webp', 'img/programmes/skill-up-2.webp', 'img/programmes/skill-up-3.webp', 'img/programmes/skill-up-4.webp', 'img/programmes/skill-up-5.webp'], photo: 'programmes/skill-up-cover', logo: 'logo_14', cat: 'Économie verte', name: 'Skill Up!',
    meta: 'Welthungerhilfe · Fondation Bauer · 2022–2023',
    text: 'Promouvoir les emplois verts des jeunes dans la région de Ségou, avec les écoles de formation technique.',
    fig: '48', figLabel: 'MPME et startups formées',
    figs: [['48', 'MPME et startups formées'], ['16', 'accompagnées jusqu’au plan d’affaires'], ['1', 'région : Ségou']],
    intro: [
      'Le projet Skill Up! vise à promouvoir les emplois verts pour les jeunes dans des secteurs porteurs d’avenir de la région de Ségou.',
      'Démarré en avril 2022 pour une durée de quatre ans, il s’inscrit dans la recherche d’une croissance qui repose sur la valorisation des ressources humaines et le développement des secteurs porteurs, en particulier l’économie verte.',
    ],
    target: '24 MPME et 24 startups de la région de Ségou, en lien avec les Écoles de Formation Technique et Professionnelle (EFTP).',
    impact: '48 MPME et startups formées, dont 8 MPME et 8 startups accompagnées jusqu’au plan d’affaires et à la recherche de financement.',
    facts: { partners: 'Welthungerhilfe · Fondation Bauer', zones: 'Région de Ségou', duration: '2022 à 2023' },
  },
  {
    slug: 'sembe-rewbe', gallery: ['1509099863731-ef4bff19e808', '1515658323406-25d61c141a6e', '1509099896299-af46ad97ff57'], photo: 'prog_08', logo: 'logo_08', cat: 'Femmes', name: 'Sembe Rewbe',
    meta: 'Avec la GIZ · 2022 · site de Sénou, Bamako',
    text: 'Aider 20 jeunes femmes déplacées internes à lancer leur activité de transformation du lait et des céréales.',
    fig: '+200 %', figLabel: 'd’objectifs atteints',
    figs: [['20', 'femmes déplacées internes soutenues'], ['+10 %', 'de revenu au moins pour le groupement'], ['+200 %', 'd’objectifs atteints']],
    intro: [
      'Programme d’accompagnement à l’entrepreneuriat de jeunes femmes déplacées internes du site de Sénou, ayant antérieurement bénéficié d’une formation sur les techniques de transformation du lait et des céréales.',
      'Ce programme s’appuie sur le projet de Renforcement de la participation socio-économique des déplacé(e)s internes, des réfugié(e)s et des communautés hôtes vulnérables au Mali (PAPSE), notamment sur la formation professionnelle et sociale, la collaboration avec le secteur privé, la cohésion sociale et le développement communal.',
    ],
    target: '20 jeunes femmes déplacées internes du site d’accueil de Sénou.',
    impact: 'Avec un dépassement des objectifs de plus de 200 %, le programme Sembe Rewbe a eu un impact considérable sur les bénéficiaires : de leur autonomisation à la création d’une autre source de revenu, leur permettant de soutenir et de contribuer au développement de leur communauté.',
    facts: { partners: 'GIZ · projet PAPSE', zones: 'Site de Sénou, Bamako', duration: '2022', slogan: 'La Force des Femmes' },
  },
  {
    slug: 'hackathon-ipa', gallery: ['img/programmes/hackathon-ipa-1.webp', 'img/programmes/hackathon-ipa-2.webp'], photo: 'programmes/hackathon-ipa-cover', cat: 'Innovation', name: 'Hackathon IPA',
    meta: 'IPA · USAID · 2022',
    text: 'Un concours de plans d’affaires pour pérenniser l’accès aux intrants agricoles.',
    fig: '4', figLabel: 'groupes de porteurs de projets accompagnés',
    figs: [['4', 'villes de bootcamps'], ['4', 'groupes accompagnés'], ['2022', 'édition']],
    intro: ['Bootcamps de sélection et concours de plans d’affaires.'],
    target: 'Des porteurs de projets agricoles.',
    impact: '4 groupes de porteurs de projets accompagnés pour pérenniser un projet d’accès aux intrants agricoles.',
    facts: { partners: 'IPA · USAID', zones: 'Bamako, Bougouni, Sikasso, Koulikoro', duration: '2022' },
  },
  {
    slug: 'a-hub', gallery: ['img/programmes/a-hub-1.webp', 'img/programmes/a-hub-2.webp'], photo: 'programmes/a-hub-cover', cat: 'Accélération', name: 'A-hub Acceleration',
    meta: 'ICESCO · Newspace Innovation · 2022',
    text: 'Six semaines pour accélérer des startups innovantes et les présenter à des investisseurs.',
    fig: '10', figLabel: 'startups accélérées',
    figs: [['10', 'startups accélérées'], ['6', 'semaines'], ['2022', 'édition']],
    intro: ['Programme d’accélération de 6 semaines.'],
    target: 'Des startups innovantes issues des universités, des PME et des grandes organisations.',
    impact: '10 startups accélérées et mises en relation avec des investisseurs.',
    facts: { partners: 'ICESCO · Newspace Innovation', zones: 'Mali', duration: '2022' },
  },
  {
    slug: 'acceleration-francophonie', cat: 'Accélération', name: 'Accélération Francophonie',
    meta: 'Organisation internationale de la Francophonie · 2022',
    text: 'Six mois d’accélération pour des entreprises francophones qui veulent lever des fonds.',
    fig: '6', figLabel: 'mois d’accélération',
    figs: [['6', 'mois d’accélération'], ['2022', 'édition']],
    intro: ['Programme d’accélération de l’Organisation internationale de la Francophonie.'],
    target: 'Des entreprises francophones en croissance qui souhaitent lever des fonds.',
    impact: 'Un accompagnement de 6 mois, dont Donilab assure le volet non financier.',
    facts: { partners: 'Organisation internationale de la Francophonie', zones: 'Mali', duration: '2022' },
  },
  {
    slug: 'csat', cat: 'Agriculture', name: 'CSAT, technologies agricoles intelligentes',
    meta: 'IITA · 2022',
    text: 'Former les jeunes à gérer une entreprise agricole adaptée au climat.',
    fig: '44', figLabel: 'jeunes formés à la gestion d’entreprise',
    figs: [['44', 'jeunes formés'], ['9', 'plans d’affaires'], ['15', 'entreprises formalisées']],
    intro: ['Technologies agricoles intelligentes face au climat.'],
    target: 'Des jeunes de Sikasso, Ségou et Kayes.',
    impact: '44 jeunes formés à la gestion d’entreprise, 9 plans d’affaires et 15 entreprises formalisées.',
    facts: { partners: 'IITA', zones: 'Sikasso, Ségou, Kayes', duration: '2022' },
  },
  {
    slug: 'youth-connekt', gallery: ['img/programmes/youth-connekt-1.webp', 'img/programmes/youth-connekt-2.webp', 'img/programmes/youth-connekt-3.webp'], photo: 'programmes/youth-connekt-cover', cat: 'Jeunes', name: 'Youth Connekt Bootcamp Mali',
    meta: 'PNUD · 2022',
    text: 'Former de jeunes entrepreneurs à l’inclusion financière et à la gestion.',
    fig: '19', figLabel: 'jeunes formés',
    figs: [['19', 'jeunes formés'], ['+20', 'emplois créés'], ['+54 %', 'de chiffre d’affaires en moyenne']],
    intro: ['Bootcamp Youth Connekt.'],
    target: 'Des jeunes du programme PNUD-TEF.',
    impact: '19 jeunes formés en inclusion financière et gestion de micro-entreprise ; plus de 20 emplois créés.',
    facts: { partners: 'PNUD', zones: 'Mali', duration: '2022' },
  },
  {
    slug: 'yes-fi', cat: 'Accélération', name: 'YES-FI',
    meta: 'ADA · Donilab · 2021–2023',
    text: 'Un mécanisme de financement des jeunes entrepreneurs remboursable sur leurs revenus.',
    fig: '1', figLabel: 'mécanisme de financement',
    figs: [['1', 'mécanisme de financement'], ['3 ans', '2021 à 2023']],
    intro: ['YES-FI est un mécanisme de financement remboursable sur les revenus.'],
    target: 'Les jeunes entrepreneurs, notamment ceux du Bamako Acceleration Program.',
    impact: 'Un financement adapté aux jeunes entreprises, remboursé à partir de leurs revenus.',
    facts: { partners: 'ADA · Donilab', zones: 'Mali', duration: '2021 à 2023' },
  },
  {
    slug: 'hackathon-economie-verte', gallery: ['img/programmes/hackathon-economie-verte-1.webp', 'img/programmes/hackathon-economie-verte-2.webp'], photo: 'programmes/hackathon-economie-verte-cover', cat: 'Économie verte', name: 'Hackathon régional économie verte',
    meta: 'PNUD Mali (Accelerator Lab) · 2021',
    text: 'Un hackathon en région pour faire émerger des solutions vertes.',
    fig: '3', figLabel: 'équipes gagnantes accompagnées',
    figs: [['3', 'équipes gagnantes'], ['1', 'hackathon en région'], ['2021', 'édition']],
    intro: ['Hackathon en région sur l’économie verte.'],
    target: 'Des jeunes porteurs de solutions pour l’économie verte.',
    impact: 'Un hackathon et l’accompagnement de 3 équipes gagnantes.',
    facts: { partners: 'PNUD Mali (Accelerator Lab)', zones: 'Mali', duration: '2021' },
  },
  {
    slug: 'test-solutions', cat: 'Économie verte', name: 'Test des solutions du hackathon',
    meta: 'PNUD Mali · 2021',
    text: 'Tester sur le terrain deux solutions vertes issues du hackathon.',
    fig: '2', figLabel: 'solutions testées sur le terrain',
    figs: [['2', 'solutions testées'], ['3 mois', 'août à octobre 2021']],
    intro: ['Passer de l’idée au terrain.'],
    target: 'Les équipes lauréates du hackathon.',
    impact: 'Test terrain du moringa « un sachet vendu, un arbre planté » et du recyclage des huiles moteur usagées.',
    facts: { partners: 'PNUD Mali', zones: 'Mali', duration: '2021' },
  },
  {
    slug: 'beyond-covid', gallery: ['img/programmes/beyond-covid-1.webp', 'img/programmes/beyond-covid-2.webp'], photo: 'programmes/beyond-covid-cover', cat: 'Accélération', name: 'Beyond COVID',
    meta: 'Banque mondiale · 2021',
    text: 'Aider des entreprises locales à innover face à la Covid-19.',
    fig: '10', figLabel: 'entreprises accompagnées',
    figs: [['10', 'entreprises accompagnées'], ['70 %', 'ont augmenté leur chiffre d’affaires'], ['50 %', 'ont lancé de nouveaux produits']],
    intro: ['Trois mois d’accompagnement pour innover face à la crise.'],
    target: 'Des entreprises locales touchées par la Covid-19.',
    impact: '70 % des entreprises ont augmenté leur chiffre d’affaires et 50 % ont lancé de nouveaux produits ou services.',
    facts: { partners: 'Banque mondiale', zones: 'Mali', duration: '2021' },
  },
  {
    slug: 'transformatrices-digitales', cat: 'Femmes', name: 'Les Transformatrices digitales',
    meta: 'Organisation internationale de la Francophonie · 2021',
    text: 'Former des transformatrices agroalimentaires à la gestion et aux outils numériques.',
    fig: '30', figLabel: 'femmes transformatrices formées',
    figs: [['30', 'femmes formées'], ['2', 'volets : gestion financière et numérique'], ['1', 'ville : Sikasso']],
    intro: ['Le numérique au service des transformatrices.'],
    target: 'Des femmes transformatrices agroalimentaires de Sikasso.',
    impact: '30 femmes formées à la gestion financière et aux outils numériques.',
    facts: { partners: 'Organisation internationale de la Francophonie', zones: 'Sikasso', duration: '2021' },
  },
  {
    slug: 'anwkathon', gallery: ['img/programmes/anwkathon-1.webp', 'img/programmes/anwkathon-2.webp'], photo: 'programmes/anwkathon-cover', cat: 'Économie verte', name: 'Anwkathon économie verte',
    meta: 'PNUD Mali (Accelerator Lab) · 2020–2021',
    text: 'Trois jours de hackathon, puis six mois d’accompagnement pour les meilleures solutions.',
    fig: '12', figLabel: 'entreprises formées',
    figs: [['12', 'entreprises formées'], ['3', 'solutions accompagnées 6 mois'], ['2', 'entrepreneurs financés']],
    intro: ['Hackathon de 3 jours sur l’économie verte.'],
    target: 'Des entrepreneurs de l’économie verte.',
    impact: '12 entreprises formées, 3 solutions accompagnées pendant 6 mois et 2 entrepreneurs financés.',
    facts: { partners: 'PNUD Mali (Accelerator Lab)', zones: 'Mali', duration: '2020 à 2021' },
  },
  {
    slug: 'donigreen', cat: 'Économie verte', name: 'DoniGreen',
    meta: 'FCDO (Royaume-Uni) · 2020–2021',
    text: 'Une formation 100 % en ligne sur le changement climatique.',
    fig: '200', figLabel: 'participants formés en ligne',
    figs: [['500+', 'inscrits'], ['200', 'participants formés'], ['30', 'conférences']],
    intro: ['Formation 100 % en ligne sur le changement climatique.'],
    target: 'Les jeunes et entrepreneurs intéressés par le climat.',
    impact: 'Plus de 500 inscrits, 200 participants formés, 30 conférences et 150 attestations délivrées.',
    facts: { partners: 'FCDO (Royaume-Uni)', zones: 'En ligne', duration: '2020 à 2021' },
  },
  {
    slug: 'pejeriz', cat: 'Agriculture', name: 'PEJERIZ',
    meta: 'AfricaRice · 2020',
    text: 'L’entrepreneuriat et l’emploi durable des jeunes ruraux dans la filière riz.',
    fig: '1', figLabel: 'filière : le riz',
    figs: [['1', 'filière : le riz'], ['2020', 'année du programme']],
    intro: ['Entrepreneuriat et emploi durable des jeunes ruraux.'],
    target: 'Les jeunes ruraux de la chaîne de valeur riz.',
    impact: 'Des jeunes ruraux accompagnés vers un emploi durable dans la filière riz.',
    facts: { partners: 'AfricaRice', zones: 'Mali', duration: '2020' },
  },
  {
    slug: 'construire-le-mali', gallery: ['1573497019418-b400bb3ab074', '1573166953836-06864dc70a21', '1668752515680-075bf648d8fa'], photo: 'prog_15', logo: 'logo_15', cat: 'Diaspora', name: 'Construire le Mali',
    meta: 'AFD · 5 incubateurs · 2019–2021',
    text: 'Accompagner les Maliens de la diaspora qui veulent investir et entreprendre dans leur pays.',
    fig: '100', figLabel: 'entrepreneurs de la diaspora',
    figs: [['100', 'Maliens de la diaspora accompagnés'], ['5', 'incubateurs partenaires'], ['3 ans', 'de programme, 2019 à 2021']],
    intro: [
      'Construire le Mali était un programme d’accompagnement des Maliens de la diaspora souhaitant investir dans leur pays.',
      'Il a été mis en œuvre par cinq incubateurs, dont Donilab.',
    ],
    target: 'Les Maliens de la diaspora qui souhaitent créer leur entreprise au Mali.',
    impact: '100 Maliens de la diaspora accompagnés dans la création de leur entreprise au Mali.',
    facts: { partners: 'AFD · 5 incubateurs, dont Donilab', duration: '2019 à 2021' },
  },
  {
    slug: 'facej', gallery: ['1622295023825-6e319464b810', '1584365098838-50ccef838f4a', '1573496528388-2c5e0088d40f'], photo: 'prog_09', logo: 'logo_09', cat: 'Jeunes', name: 'FACEJ',
    meta: 'Ambassade du Danemark · Swisscontact · 2019–2021',
    text: 'Appuyer les jeunes sortant d’une formation à créer leur entreprise, avec un accompagnement technique et financier.',
    fig: '50', figLabel: 'porteurs de projets accompagnés',
    figs: [['50', 'porteurs de projets accompagnés'], ['40', 'entreprises formalisées'], ['3 ans', 'd’accompagnement, 2019 à 2021']],
    intro: [
      'Le Fonds d’appui à la création d’entreprise par les jeunes (FACEJ), créé par l’Ambassade du Danemark, est mis en œuvre par un gestionnaire de fonds, le consortium PLAN-BØRNEfonden et Swisscontact. Il travaille avec un ensemble de « facilitateurs » qui interviennent dans les zones cibles du FACEJ et sont spécialisés dans l’accompagnement des jeunes pour créer ou renforcer leur entreprise.',
      'Ce Fonds a pour objectif d’appuyer les jeunes sortant d’une formation technique, professionnelle ou supérieure à démarrer leur entreprise.',
    ],
    target: '1 200 jeunes entrepreneurs de 18 à 35 ans, évoluant dans divers secteurs d’activités génératrices de revenus.',
    impact: '50 porteurs de projets issus de formations techniques, professionnelles ou supérieures accompagnés, et 40 entreprises formalisées sur les plans juridique et bancaire.',
    facts: { partners: 'Ambassade du Danemark · Swisscontact', duration: '2019 à 2021' },
  },
  {
    slug: 'procej', gallery: ['img/programmes/procej-1.webp', 'img/programmes/procej-2.webp'], photo: 'programmes/procej-cover', cat: 'Jeunes', name: 'PROCEJ',
    meta: 'Banque mondiale · PROCEJ · 2019–2020',
    text: 'Accompagner de jeunes porteurs de projets dans leurs plans d’affaires.',
    fig: '17', figLabel: 'jeunes porteurs de projets accompagnés',
    figs: [['17', 'jeunes accompagnés'], ['17', 'plans d’affaires'], ['2 ans', '2019 à 2020']],
    intro: ['Programme d’accompagnement à la création d’entreprise.'],
    target: 'De jeunes porteurs de projets.',
    impact: '17 jeunes accompagnés dans la conception de leurs plans d’affaires.',
    facts: { partners: 'Banque mondiale · PROCEJ', zones: 'Mali', duration: '2019 à 2020' },
  },
  {
    slug: 'fier', cat: 'Agriculture', name: 'FIER',
    meta: 'Gouvernement du Mali · FIDA · 2019–2020',
    text: 'Accompagner des jeunes ruraux et les ouvrir aux nouvelles technologies agricoles.',
    fig: '27', figLabel: 'jeunes ruraux accompagnés',
    figs: [['27', 'jeunes ruraux'], ['3', 'cercles : Kolondiéba, Yorosso, Kangaba'], ['2 ans', '2019 à 2020']],
    intro: ['Programme de formation et d’insertion des jeunes ruraux.'],
    target: 'Des jeunes ruraux de Kolondiéba, Yorosso et Kangaba.',
    impact: '27 jeunes accompagnés dans leurs plans d’affaires et l’usage de nouvelles technologies agricoles.',
    facts: { partners: 'Gouvernement du Mali · FIDA', zones: 'Kolondiéba, Yorosso, Kangaba', duration: '2019 à 2020' },
  },
  {
    slug: 'agro-preneurs-sikasso', cat: 'Agriculture', name: 'Agro-preneurs Sikasso',
    meta: 'ADA Microfinance · 2019',
    text: 'Former de jeunes agro-entrepreneurs aux technologies agricoles innovantes.',
    fig: '25', figLabel: 'jeunes agro-entrepreneurs formés',
    figs: [['25', 'jeunes formés'], ['2', 'volets : entrepreneuriat et technologies'], ['1', 'région : Sikasso']],
    intro: ['Programme agro-preneurs.'],
    target: 'De jeunes agro-entrepreneurs de Sikasso.',
    impact: '25 jeunes formés à l’entrepreneuriat et aux technologies agricoles innovantes.',
    facts: { partners: 'ADA Microfinance', zones: 'Sikasso', duration: '2019' },
  },
  {
    slug: 'marathon-du-sahel', cat: 'Innovation', name: 'Marathon du Sahel',
    meta: 'Banque mondiale · 2019',
    text: 'Un concours d’entrepreneuriat de 42 jours dans 7 pays du Sahel.',
    fig: '23', figLabel: 'équipes en compétition',
    figs: [['23', 'équipes'], ['7', 'pays du Sahel'], ['42', 'jours de concours']],
    intro: ['Concours d’entrepreneuriat régional.'],
    target: 'Des équipes d’entrepreneurs du Sahel.',
    impact: '23 équipes, 5 prix « Champions du Sahel 2019 » et 2 projets entrés en financement.',
    facts: { partners: 'Banque mondiale', zones: '7 pays du Sahel', duration: '2019' },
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

// FAQ de la page d'accueil (questions générales). La FAQ de la page Contact est FAQ ci-dessus.
export const HOME_FAQ = [
  ['Qu’est-ce que Donilab ?', 'Donilab est la première structure d’accompagnement à l’entrepreneuriat innovant du Mali. Nous aidons les porteurs de projets et les jeunes entreprises à se lancer, se structurer et grandir, à travers des programmes d’incubation, d’accélération, de formation et un réseau de hubs.'],
  ['Qui peut être accompagné par Donilab ?', 'Les jeunes, les femmes, les porteurs de projets et les entrepreneurs déjà en activité, quel que soit leur secteur : agriculture, économie verte, numérique, transformation, services… Chaque programme a ses propres critères, précisés dans son appel à candidatures.'],
  ['Comment candidater à un programme ?', 'Nos appels à candidatures sont publiés sur la page Programmes et sur nos réseaux sociaux. Vous pouvez aussi nous laisser vos coordonnées via le bouton « Candidater » pour être prévenu(e) dès leur ouverture.'],
  ['L’accompagnement est-il payant ?', 'Cela dépend du programme. Les conditions de participation sont indiquées dans chaque appel à candidatures ; en cas de doute, écrivez-nous via la page Contact.'],
  ['Où se trouvent vos hubs ?', 'Notre siège est à Bamako (Sotuba ACI), avec des hubs à Ségou, Mopti et Sikasso, ainsi qu’à Cotonou, Abidjan et Paris. Vous pouvez y travailler, rencontrer d’autres entrepreneurs et participer à nos événements.'],
  ['Comment devenir partenaire de Donilab ?', 'Bailleurs, fondations, entreprises et institutions : contactez-nous en choisissant « Proposer un partenariat » dans le formulaire de contact, notre équipe programmes vous répondra.'],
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

// Études publiées par Donilab (annoncées sur la page Facebook). Ajouter les nouvelles en haut.
export const STUDIES = [
  {
    year: '2026',
    title: 'Financements innovants et accompagnement entrepreneurial',
    sub: 'Un levier pour l’inclusion économique des jeunes au Mali',
    authors: 'Dr Tidiane Ball, Dr Lassana Touré, Pr Abdoul Karim Diamouténé, M. Soumahila Koné',
    cover: 'img/etudes/financements-innovants.jpg', square: true, // visuel de la publication Facebook
    url: 'https://hal.science/hal-05844760v1',
  },
  {
    year: '2025',
    title: 'Étude d’impact DoniLab 2015–2024',
    sub: 'Dix ans d’accompagnement : 95 % des entreprises accompagnées existent encore, +1,7 million FCFA de ventes par an en moyenne',
    authors: 'DoniLab · plus de 800 porteurs de projet interrogés',
    cover: 'img/etudes/impact-2015-2024.jpg',
    url: 'https://drive.google.com/file/d/1oyH2KODAeQUVK2tI1CABdoEF0xbp22_r/view?usp=sharing',
  },
  {
    year: '2024',
    title: 'L’impact du mentorat dans l’accompagnement des entrepreneurs',
    sub: 'Évaluation du dispositif de mentorat de DoniLab auprès des entreprises des cercles de Yanfolila et Kita',
    authors: 'DoniLab',
    cover: 'img/etudes/mentorat.jpg',
    url: 'https://drive.google.com/file/d/1bar5cL16kzqMkm3rTX8vXEU6dDbBbe1r/view',
  },
  {
    year: '2023',
    title: 'Quelle stratégie pour dynamiser l’économie verte au Mali ?',
    sub: 'Les avantages d’une démarche verte, vus par les entrepreneurs de l’économie verte',
    authors: 'DoniLab',
    cover: 'img/etudes/economie-verte.jpg', square: true, // pas de PDF trouvé : visuel Facebook
    url: 'https://bit.ly/44ViwyQ',
  },
];

// Témoignages (accueil, avant l'appel à candidater).
// Textes provisoires rédigés à partir des résultats de chaque entrepreneur : à faire valider par eux.
export const TESTIMONIALS = [
  { quote: 'Avec Donilab, j’ai appris à planifier ma production. Aujourd’hui je vends plus, et mon entreprise est en route vers la formalisation.', name: 'Mariétou KONE', role: 'Fondatrice, Kone Agroécologique', photo: 'img/entrepreneurs/person-1.webp' },
  { quote: 'Mon plan d’affaires est enfin structuré. L’accompagnement m’a ouvert un réseau de clients que je n’aurais jamais atteint seul.', name: 'Aboubacar Sidiki DRAMÉ', role: 'Fondateur, Agri Sam', photo: 'img/entrepreneurs/person-3.webp' },
  { quote: 'RCCM, compte bancaire, comptabilité tenue au jour le jour : Donilab m’a aidé à faire de ma ferme une vraie entreprise.', name: 'Cheick Amad Amala DOUMBIA', role: 'Fondateur, Ferme Agro Amala', photo: 'img/entrepreneurs/person-7.webp' },
];

// Événements (page evenements.html). Les plus récents en haut.
// upcoming: true = « À venir ». Les photos viennent de la page Facebook DoniLab.
const FB = (id) => `https://www.facebook.com/photo/?fbid=${id}`;
export const EVENTS = [
  {
    upcoming: true,
    // Date, heure et lieu provisoires (exemple) : à remplacer par les vraies infos
    date: 'Jeudi 22 janvier 2027', time: '09h00 – 13h00', place: 'DoniLab Bamako, Sotuba ACI',
    title: 'Économie verte : les enjeux de la COP 26 pour les entrepreneurs',
    text: 'Une rencontre autour de l’économie verte et des engagements climat : ce que la COP 26 change pour les entrepreneurs maliens, les financements verts accessibles et les opportunités à saisir.',
    cover: 'img/programmes/hackathon-economie-verte-cover.jpg',
  },
  { date: 'Octobre 2026', place: 'Sévaré, Mopti', title: 'Bootcamp TISAL Mopti', text: 'Les coopératives et associations de la région de Mopti bénéficiaires du projet TISAL en bootcamp de renforcement des capacités, avec 100 % de présence.', cover: 'img/evenements/1092143420198469.jpg', url: FB('1092143420198469') },
  { date: '22–25 juillet 2026', place: 'Bandiagara', title: 'Bootcamp TISAL Bandiagara', text: '14 coopératives et associations formées pendant 4 jours à la gestion de la production, des stocks et des ventes, et à la vie coopérative.', cover: 'img/evenements/1072722328807245.jpg', url: FB('1072722328807245') },
  { date: '21–24 juillet 2026', place: 'Ségou', title: 'Bootcamp TISAL Ségou', text: 'Gouvernance coopérative, gestion administrative et financière, recherche de financement : une cohorte engagée, suivie par un pré-test et un post-test.', cover: 'img/evenements/1085600917519386.jpg', url: FB('1085600917519386') },
  { date: '20 juin 2026', place: 'Kayes', title: 'Forum des jeunes sur l’emploi et l’entrepreneuriat', text: 'Avec la JCI Kayes : une journée de panels et d’échanges sur l’accès à l’information, à la formation et au financement des jeunes.', cover: 'img/evenements/990162770396535.jpg', url: FB('990162770396535') },
  { date: '23 avril 2026', place: 'DoniLab', title: 'After Work : jeunes entrepreneurs et développement local', text: '29 participants, dont une forte représentation féminine, pour débattre du rôle des jeunes entrepreneurs et du « Consommer local ».', cover: 'img/evenements/965374282875384.jpg', url: FB('965374282875384') },
  { date: '9–11 avril 2026', place: 'Agri-Hub Sikasso', title: 'Formation : transformation des jus d’anacarde et de rônier', text: 'Techniques de transformation et de conservation, hygiène et qualité, calcul des coûts : 7 participants dont 6 femmes entrepreneures.', cover: 'img/evenements/942687568477389.jpg', url: FB('942687568477389') },
  { date: '7–9 avril 2026', place: 'Ségou, Mopti, Bandiagara', title: 'Atelier vente et marketing digital TISAL', text: '36 coopératives et associations formées aux techniques de vente et au e-commerce, avec 80 % de pratique. Avec l’appui de WHH Mali.', cover: 'img/evenements/953971344015678.jpg', url: FB('953971344015678') },
  { date: '12–13 mars 2026', place: 'Ségou', title: 'Atelier de co-développement et de réseautage', text: 'MPME, jeunes diplômés et acteurs locaux réunis autour du financement, de l’accès aux marchés et des défis de production.', cover: 'img/evenements/948163221263157.jpg', url: FB('948163221263157') },
  { date: '10–12 mars 2026', place: 'DoniLab Bamako', title: 'Orange Corners : formation en stratégie de communication', text: 'Les lauréats de la cohorte 4 travaillent leur identité de marque, leur communication digitale et un plan de communication budgétisé.', cover: 'img/evenements/122263590530170903.jpg', url: FB('122263590530170903') },
  { date: '13 février 2026', place: 'Hub de Sikasso', title: 'Meet Up Kénédougou : économie numérique', text: '20 entrepreneurs et acteurs de l’écosystème ont échangé sur l’intégration du digital dans l’entreprise.', cover: 'img/evenements/903949595684520.jpg', url: FB('903949595684520') },
  { date: '2 février 2026', place: 'Ségou', title: 'After Work : l’entrepreneuriat féminin', text: '41 participantes et participants autour de la place de la femme dans l’écosystème entrepreneurial.', cover: 'img/evenements/909494395130040.jpg', url: FB('909494395130040') },
  { date: '28–30 janvier 2026', place: 'Ségou', title: 'Immersion terrain des coopératives TISAL', text: 'Visites de l’Union Faso Djigui et du Réseau Tièsiri pour les 36 coopératives de Ségou, Mopti et Bandiagara.', cover: 'img/evenements/898135009599312.jpg', url: FB('898135009599312') },
];
