// Contenus du site Donilab (source : donilab.ml, tableur du site et présentation institutionnelle).
// Modifier ici pour mettre à jour les listes affichées sur les pages.

export const PARTNER_LOGOS = ['logo_12', 'logo_08', 'logo_09', 'logo_10', 'logo_11', 'logo_13', 'logo_14', 'logo_15', 'logo_16', 'africinnov'];

export const FIGURES = [
  { icon: 'people', value: 1872, dec: 0, suffix: '', label: 'entrepreneurs accompagnés depuis 2015' },
  { icon: 'cube', value: 980, dec: 0, suffix: '', label: 'entreprises soutenues' },
  { icon: 'accel', value: 579, dec: 0, suffix: '', label: 'emplois directs créés' },
  { icon: 'coins', value: 1.15, dec: 2, suffix: ' Md', label: 'FCFA mobilisés pour les entreprises' },
];

export const TEAM = [
  ['Tidiane Ball', 'Directeur'],
  ['Adama Aliou Maiga', 'Informaticien'],
  ['Zancho Madeleine Dembélé', 'Chargée des ressources humaines'],
  ['Issa Koné', 'Responsable administratif et financier'],
  ['Dienebou Keita', 'Responsable communication'],
  ['Hawa Traoré', 'Chargée des programmes'],
  ['Wé Diarra', 'Responsable suivi-évaluation'],
  ['Djrilla Maiga', 'Photographe et réalisateur'],
  ['Idrissa Sylla', 'Graphiste'],
  ['Kadidiatou Sissoko', 'Assistante comptable'],
  ['Ousmane Serry', 'Chargé d’accompagnement'],
  ['Djenebou Diabaté', 'Assistante de projet'],
  ['Esaïe Diallo', 'Assistant chargé d’accompagnement'],
  ['N’Daga Jean Luc Koné', 'Chargé d’accompagnement'],
  ['Sidiki Diarra', 'Chargé d’accompagnement'],
  ['Amara Koné', 'Comptable'],
  ['Kadiatou Diarra', 'Chargée d’accompagnement'],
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

export const PROGRAMMES = [
  { photo: 'prog_08', logo: 'logo_08', cat: 'Femmes', name: 'Sembe Rewbe', meta: 'Avec la GIZ · site de Sénou, Bamako', text: 'Aider 20 jeunes femmes déplacées internes à lancer leur activité de transformation du lait et des céréales.', fig: '+200 %', figLabel: 'd’objectifs atteints' },
  { photo: 'prog_09', logo: 'logo_09', cat: 'Jeunes', name: 'FACEJ', meta: 'Fonds de l’Ambassade du Danemark', text: 'Appuyer les jeunes sortant d’une formation à créer leur entreprise, avec un accompagnement technique et financier.', fig: '193,6 M', figLabel: 'FCFA levés, 40 entreprises formalisées' },
  { photo: 'prog_10', logo: 'logo_10', cat: 'Femmes', name: 'WeFi · filière karité', meta: 'Initié par la Banque mondiale', text: 'Renforcer la compétitivité des femmes de la filière karité pour accéder aux marchés internationaux et au financement.', fig: '12 842', figLabel: 'femmes formées, 50 coopératives' },
  { photo: 'prog_11', logo: 'logo_11', cat: 'Économie verte', name: 'Go Green', meta: 'SNV · Ambassade des Pays-Bas', text: 'Favoriser l’emploi et l’entrepreneuriat vert des jeunes : agriculture durable, énergie, eau, élevage.', fig: '92', figLabel: 'MPME accompagnées dans 4 régions' },
  { photo: 'prog_13', logo: 'logo_13', cat: 'Agriculture', name: 'Tisal', meta: 'WHH · Humanité & Inclusion · 2024–2028', text: 'Rendre les systèmes alimentaires de Ségou, Mopti et Bandiagara plus inclusifs et plus résilients.', fig: '150', figLabel: 'groupements accompagnés sur 4 ans' },
  { photo: 'prog_14', logo: 'logo_14', cat: 'Économie verte', name: 'Skill Up!', meta: 'Welthungerhilfe · 2022–2026', text: 'Promouvoir les emplois verts des jeunes dans la région de Ségou, avec les écoles de formation technique.', fig: '144', figLabel: 'MPME accompagnées, 379 jeunes formés' },
  { photo: 'prog_15', logo: 'logo_15', cat: 'Diaspora', name: 'Construire le Mali', meta: '5 incubateurs · 2019–2021', text: 'Accompagner les Maliens de la diaspora qui veulent investir et entreprendre dans leur pays.', fig: '100', figLabel: 'entrepreneurs de la diaspora' },
  { photo: 'prog_16', logo: 'logo_16', cat: 'Jeunes', name: 'Boot camps entrepreneuriat', meta: 'Avec le PNUD · Koulikoro, Mopti, Gao', text: 'Trois boot camps et du coaching individuel pour renforcer les compétences entrepreneuriales des jeunes.', fig: '120', figLabel: 'jeunes formés, dont 60 femmes' },
  { photo: '', logo: '', cat: 'Territoires', name: 'Pistes et Infrastructures pour la Paix', meta: 'Programme PIP III · Kayes et Kita', text: 'Renforcer l’impact économique des pistes rurales grâce à des activités génératrices de revenus pour les communautés.', fig: '4 ans', figLabel: 'au service de Kayes et Kita' },
];

export const CHANGES = [
  ['accel', 'Des ventes en hausse', 'Meilleure planification et nouveaux clients : la plupart des entreprises suivies augmentent leur chiffre d’affaires pendant le programme.'],
  ['target', 'Des entreprises formalisées', 'RCCM, compte bancaire, NIF : nous accompagnons chaque étape pour entrer dans l’économie formelle.'],
  ['form', 'Des compétences qui restent', 'Gestion financière, marketing digital, techniques de production : des savoir-faire utiles bien après le programme.'],
  ['people', 'Confiance et leadership', 'Prise de parole, gestion du stress, posture d’entrepreneur : l’accompagnement transforme aussi la personne.'],
];

export const ENTREPRENEURS = [
  { company: 'Kone Agroécologique', name: 'Mariétou KONE', place: 'Zégoua, Sikasso', sector: 'Agriculture durable', wins: ['Formalisation de l’entreprise lancée', 'Ventes en hausse grâce à une production planifiée'], color: 'lime' },
  { company: 'Fini Sô', name: 'Fatoumata Titai DIARRA', place: 'Korofina, Bamako', sector: 'Transformation du fonio', wins: ['Chiffre d’affaires en hausse, coûts maîtrisés', 'Plus de visibilité sur les réseaux sociaux'], color: 'blue' },
  { company: 'Agri Sam', name: 'Aboubacar Sidiki DRAMÉ', place: 'Sébougou, Ségou', sector: 'Embouche bovine', wins: ['Plan d’affaires structuré', 'Réseau commercial élargi'], color: 'navy' },
  { company: 'Natu Agro', name: 'Kadidia BALLO dite Tindiè', place: 'Ségou', sector: 'Chips de pommes de terre', wins: ['Modèle d’affaires clarifié', 'Une page Facebook pro qui fait vendre'], color: 'lime' },
  { company: 'An Ka', name: 'Rokia Siaka KANTÉ', place: 'Hamadaye, Sikasso', sector: 'Farine enrichie', wins: ['5 nouveaux points de vente', 'Lauréate « Her Progress Story » d’UBA'], color: 'blue' },
  { company: 'Mira Délice', name: 'Mariam SANOGO', place: 'Macourani, Sikasso', sector: 'Agroalimentaire', wins: ['Entreprise formalisée', 'Présente dans 5 points de vente'], color: 'navy' },
  { company: 'Ferme Agro Amala', name: 'Cheick Amad Amala DOUMBIA', place: 'Pelengana, Ségou', sector: 'Agriculture et élevage', wins: ['RCCM et compte bancaire obtenus', 'Gestion comptable tracée'], color: 'lime' },
];

export const STORY = {
  before: 'Avant le programme Orange Corners Mali, les activités étaient peu planifiées, la structure commerciale restait sommaire et la clientèle cible était encore mal identifiée.',
  after: ['Un calendrier de culture adapté à chaque légume', 'De nouveaux clients démarchés grâce à une stratégie commerciale', 'Un chiffre d’affaires en hausse pendant l’accompagnement', 'Du compost produit sur place avec l’appui d’un expert'],
};

// lat, lon en degrés. isNew : badge « Nouveau ».
// À CONFIRMER : adresse et contact du hub de Cotonou.
export const HUBS = [
  { name: 'Donilab Bamako', role: 'Siège · coworking · DoniFab', lat: 12.64, lon: -8.0, address: 'Sotuba ACI, Bamako', contact: '+223 70 09 16 09' },
  { name: 'Donilab AgriHub Ségou', role: 'Hub dédié à l’agrobusiness', lat: 13.43, lon: -6.26, address: 'Lafiabougou, route d’Attbougou, face à l’antenne régionale de l’ANICT', contact: '+223 78 16 33 43' },
  { name: 'Donilab Mopti', role: 'Hub régional', lat: 14.49, lon: -4.19, address: 'Mopti', contact: '+223 76 28 45 95' },
  { name: 'Donilab Sikasso', role: 'Hub régional', lat: 11.32, lon: -5.67, address: 'Sikasso', contact: '+223 66 66 88 13' },
  { name: 'Donilab Bénin', role: 'Nouveau hub · Cotonou', lat: 6.37, lon: 2.39, address: 'Cotonou, Bénin', contact: 'contact@donilab.net', isNew: true },
  { name: 'Donilab France', role: 'Diaspora et partenariats · Paris', lat: 48.86, lon: 2.35, address: 'france.donilab.org', contact: 'info@donilab.org' },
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

export const REPORTS = ['2025', '2024', '2023'];
