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
