// Contenus du site Donilab. Les listes modifiables depuis le CMS (/admin) sont dans src/content/*.json :
// programmes, événements, études, rapports, témoignages, chiffres clés, FAQ et équipe.
import figuresData from '../content/chiffres.json';
import teamData from '../content/equipe.json';
import faqData from '../content/faq.json';
import reportsData from '../content/rapports.json';
import testimonialsData from '../content/temoignages.json';

const fromFolder = (mods) => Object.values(mods).map((m) => m.default ?? m);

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

export const FIGURES = figuresData.items;

// Photos hébergées sur le site actuel de Donilab (donilab.ml)
export const DL = 'img/dl/'; // photos de donilab.ml converties en WebP (légères)
export const PHOTOS = {
  hero: DL + '1736996016966.webp',      // espace de coworking Donilab
  group: DL + '1737047477466.webp',     // jeunes entrepreneurs
  handshake: DL + '1738062937762.webp', // partenariat
};

// [nom, poste, photo]
// [nom, poste, photo]
export const TEAM = teamData.items.map((m) => [m.name, m.role, m.photo]);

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
export const galleryUrl = (g, w) => (/^\d{10,}-/.test(g) ? unsplash(g, w) : /images\.unsplash\.com/.test(g) ? g.replace(/([?&])w=\d+/, `$1w=${w}`) : g);

// Programmes : liste des références Donilab (du plus récent au plus ancien). Pas de montants ni de budgets affichés.
// Programmes : un fichier par programme dans src/content/programmes (modifiable depuis /admin).
// Triés par « order » (1 = en haut). figs et intro gardent l'ancien format attendu par les pages.
export const PROGRAMMES = fromFolder(import.meta.glob('../content/programmes/*.json', { eager: true }))
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
  .map((p) => ({ ...p, figs: (p.figs || []).map((f) => [f.value, f.label]), intro: p.intro || [], gallery: p.gallery || [] }));

export const CHANGES = [
  ['accel', 'Des ventes en hausse', 'Meilleure planification et nouveaux clients : la plupart des entreprises suivies augmentent leur chiffre d’affaires pendant le programme.'],
  ['target', 'Des entreprises formalisées', 'RCCM, compte bancaire, NIF : nous accompagnons chaque étape pour entrer dans l’économie formelle.'],
  ['form', 'Des compétences qui restent', 'Gestion financière, marketing digital, techniques de production : des savoir-faire utiles bien après le programme.'],
  ['people', 'Confiance et leadership', 'Prise de parole, gestion du stress, posture d’entrepreneur : l’accompagnement transforme aussi la personne.'],
];

// photo : image d'illustration (Unsplash), à remplacer par une vraie photo de l'entrepreneur
// Photos réelles (1 à 5) avec noms et entreprises provisoires, à remplacer par les vrais.
export const ENTREPRENEURS = [
  {
    photo: 'img/entrepreneurs/real/photo-4.webp', company: 'Kariya Food', name: 'Ramatou DIAWARA', place: 'Bamako',
    logo: 'img/entrepreneurs/logos/kariya.webp', phone: '+223 77 77 13 35', whatsapp: '22377771335', facebook: 'https://www.facebook.com/kariyafood/', website: 'https://kariyafood.com',
    sector: 'Restauration', programme: 'BAP2, Bamako Acceleration Program', year: '2023',
    wins: ['Chiffre d’affaires en hausse de 142 %', 'Gestion et marketing structurés', 'Un partenariat technologique avec Univers Tech et Communication'],
    headline: 'Kariya Food : +142 % de chiffre d’affaires avec le programme BAP2',
    intro: 'Avec une hausse de 142 % de son chiffre d’affaires, Kariya Food, dirigée par Ramatou Diawara, s’impose comme l’une des plus belles réussites du programme BAP2.',
    story: [
      { title: 'Une croissance hors norme', paras: ['Kariya Food a vu son chiffre d’affaires augmenter de 142 % : l’une des plus belles progressions du Bamako Acceleration Program (BAP2).'] },
      { title: 'L’accompagnement Donilab', paras: ['Grâce à l’accompagnement en gestion d’entreprise et en marketing, Ramatou Diawara a su structurer la croissance de Kariya Food et saisir de nouvelles opportunités.'] },
      { title: 'La force du réseau BAP2', paras: ['La collaboration de Kariya Food avec Univers Tech et Communication, une autre entreprise du réseau, pour le développement d’un logiciel et de composants électroniques illustre l’impact du réseau BAP2.', 'Une belle dynamique qui ne fait que commencer.'] },
    ],
  },
  {
    photo: 'img/entrepreneurs/real/photo-5.webp', company: 'Widoo Design', name: 'Massira TOURÉ', place: 'Ntomikorobougou, Bamako',
    logo: 'img/entrepreneurs/logos/widoo.webp', phone: '+223 78 76 99 65', email: 'widoodesignhome@gmail.com', facebook: 'https://www.facebook.com/ByWidoo/', website: 'http://www.widoodesign.net/',
    sector: 'Design', programme: 'BAP2, Bamako Acceleration Program', year: '2023',
    wins: ['Chiffre d’affaires en hausse de 38 %', 'Une activité structurée en gestion et marketing', 'Un recrutement en cours pour renforcer l’équipe'],
    headline: 'Widoo Design : +38 % de chiffre d’affaires et une équipe qui s’agrandit',
    intro: 'Grâce au programme BAP2, Massira Touré et son entreprise Widoo Design ont franchi un cap avec une progression de 38 % du chiffre d’affaires.',
    story: [
      { title: 'Un cap franchi', paras: ['Accompagnée dans le cadre du Bamako Acceleration Program (BAP2), Widoo Design a enregistré une belle progression de 38 % de son chiffre d’affaires.'] },
      { title: 'L’accompagnement Donilab', paras: ['L’accompagnement en gestion et en marketing a permis à Massira Touré de structurer l’activité de Widoo Design et d’ouvrir de nouvelles perspectives.'] },
      { title: 'Et maintenant', paras: ['Avec un recrutement en cours pour renforcer l’équipe, l’entreprise est sur la bonne voie pour aller encore plus loin.'] },
    ],
  },
  {
    photo: 'img/entrepreneurs/real/photo-6.webp', company: 'Touma Tomate', name: 'Fatoumata KEITA', place: 'Ségou',
    logo: 'img/entrepreneurs/logos/touma.webp', phone: '+223 73 28 98 70', facebook: 'https://www.facebook.com/p/Entrepise-TOUMA-Tomate-100083384820630/',
    sector: 'Agroalimentaire', programme: 'Orange Corners Mali', year: '2025',
    wins: ['Un local deux fois plus grand', '4 nouveaux partenariats stratégiques', 'Une vingtaine de nouveaux clients'],
    headline: 'Touma Tomate : l’audace et la résilience dans l’agroalimentaire malien',
    intro: 'Touma Tomate, portée par Fatoumata Keita, incarne l’audace et la résilience entrepreneuriale. Avec Orange Corners Mali, l’entreprise a changé de dimension.',
    story: [
      { title: 'Une entreprise qui grandit', paras: ['Grâce au programme Orange Corners Mali, Touma Tomate a doublé la taille de son local et renforcé son équipe.'] },
      { title: 'L’accompagnement Donilab', paras: ['Fatoumata Keita a bénéficié d’un accompagnement en gestion financière signé Orange Corners, mis en œuvre par Donilab.'] },
      { title: 'Ce qui a changé', paras: ['L’entreprise a établi 4 nouveaux partenariats stratégiques et séduit une vingtaine de nouveaux clients.', 'Touma Tomate trace aujourd’hui sa route dans l’agroalimentaire malien.'] },
    ],
  },
  {
    photo: 'img/entrepreneurs/real/photo-3.webp', company: 'Cajoucy', name: 'Kassim SIDIBÉ', place: 'Senou, Bamako',
    logo: 'img/entrepreneurs/logos/cajoucy.webp', phone: '+223 77 09 64 09', email: 'cajoucy@gmail.com', facebook: 'https://www.facebook.com/Cajoucy/', tiktok: 'https://www.tiktok.com/@cajoucy',
    sector: 'Jus de fruits locaux', programme: 'Orange Corners Mali', year: '2025',
    wins: ['Chiffre d’affaires en hausse de 10 %', 'Une gestion financière renforcée', 'Des coûts de production optimisés'],
    headline: 'Cajoucy : des jus 100 % maliens et 10 % de chiffre d’affaires en plus',
    intro: 'Grâce à Orange Corners Mali, Cajoucy a franchi un cap. L’entreprise de Kassim Sidibé, qui met en carton le jus de pomme de cajou, a gagné 10 % de chiffre d’affaires.',
    story: [
      { title: 'Le jus de cajou en carton', paras: ['Cajoucy fabrique des nectars à partir de fruits locaux, dont le jus de pomme de cajou, conditionnés en briques d’un litre.'] },
      { title: 'L’accompagnement Donilab', paras: ['Pendant le programme Orange Corners Mali, l’entreprise a renforcé sa gestion financière, optimisé ses coûts de production et développé des stratégies commerciales.'] },
      { title: 'Ce qui a changé', paras: ['Résultat : une hausse de 10 % du chiffre d’affaires. Un bel exemple d’impact concret pour l’entrepreneuriat local.'] },
    ],
  },
  {
    photo: 'img/entrepreneurs/real/photo-2.webp', company: 'LEAF SARL', name: 'Ibrahim Hamidou TRAORÉ', place: 'Sotuba ACI, Bamako',
    logo: 'img/entrepreneurs/logos/leaf.webp', phone: '+223 79 01 05 05', whatsapp: '22379010505', email: 'contact@leafdairy.com', facebook: 'https://www.facebook.com/Leafsarl/', website: 'http://www.leafdairy.com/',
    sector: 'Agroalimentaire', programme: 'BAP2, Bamako Acceleration Program', year: '2023',
    wins: ['Un réseau de mentors et d’experts', 'De nouvelles stratégies commerciales et marketing', 'Une croissance mieux structurée'],
    headline: 'LEAF SARL : un réseau de mentors pour structurer sa croissance',
    intro: 'Grâce au programme BAP2, Ibrahim Hamidou Traoré et son entreprise LEAF SARL ont pu se connecter à un réseau de mentors et d’experts.',
    story: [
      { title: 'Un réseau qui ouvre des portes', paras: ['Le Bamako Acceleration Program (BAP2) a donné à LEAF SARL l’opportunité de se connecter à un réseau de mentors et d’experts.'] },
      { title: 'L’accompagnement Donilab', paras: ['Cet accompagnement a permis à l’entreprise d’explorer de nouvelles stratégies commerciales et marketing pour mieux structurer sa croissance.'] },
      { title: 'Et maintenant', paras: ['Avec ces nouvelles perspectives, l’avenir s’annonce prometteur pour LEAF SARL.'] },
    ],
  },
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

export const FAQ = faqData.contact.map((f) => [f.q, f.a]);

// FAQ de la page d'accueil (questions générales). La FAQ de la page Contact est FAQ ci-dessus.
export const HOME_FAQ = faqData.home.map((f) => [f.q, f.a]);

// Rapports publiés sur donilab.ml (liens PDF de www.donilab.ml/api/sites/dml).
// 2023 et 2022 : pas encore de PDF en ligne, la carte mène au formulaire de contact.
export const REPORTS = reportsData.items;

// Études publiées par Donilab (annoncées sur la page Facebook). Ajouter les nouvelles en haut.
export const STUDIES = fromFolder(import.meta.glob('../content/etudes/*.json', { eager: true }))
  .sort((a, b) => String(b.year).localeCompare(String(a.year)) || a.title.localeCompare(b.title));

// Témoignages (accueil, avant l'appel à candidater).
// Textes provisoires rédigés à partir des résultats de chaque entrepreneur : à faire valider par eux.
export const TESTIMONIALS = testimonialsData.items;

// Événements (page evenements.html). Les plus récents en haut.
// upcoming: true = « À venir ». Les photos viennent de la page Facebook DoniLab.
// upcoming : calculé automatiquement, un événement dont la date (start) n'est pas passée est « À venir ».
const TODAY = new Date().toISOString().slice(0, 10);
export const EVENTS = fromFolder(import.meta.glob('../content/evenements/*.json', { eager: true }))
  .sort((a, b) => String(b.start).localeCompare(String(a.start)))
  .map((e) => ({ ...e, upcoming: String(e.start) >= TODAY }));

// Appels à candidatures (page Contact, sujet « Candidater à un programme »). Modifiables dans le CMS.
// Les heures sont celles de Bamako (UTC+0). Un appel est « ouvert » tant que sa date limite n'est pas passée.
export const callTime = (s) => {
  const v = String(s || '').trim();
  if (!v) return NaN;
  return Date.parse(/T\d/.test(v) ? v.slice(0, 16) + ':00Z' : v + 'T23:59:00Z');
};
export const CALLS = fromFolder(import.meta.glob('../content/appels/*.json', { eager: true }))
  .map((c) => ({ ...c, opensAt: Date.parse(String(c.opens || '').slice(0, 10) + 'T00:00:00Z'), endsAt: callTime(c.deadline) }))
  .sort((a, b) => b.endsAt - a.endsAt);
