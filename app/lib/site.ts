// ---------------------------------------------------------------------------
// Single source of truth for all business / SEO data used across the site.
// Values marked TODO must be confirmed with the client before going live.
// ---------------------------------------------------------------------------

import googleRating from "./google-rating.json";
// Contenu éditable par le client via le CMS (voir /content).
// Ces deux fichiers pilotent les sections "Réalisations" et "Transformation".
import galleryData from "../../content/realisations.json";
import beforeAfterData from "../../content/transformations.json";
import reviewsData from "../../content/avis.json";
import googleReviewsData from "../../content/avis-google.json";


export type Service = {
  id: string;
  title: string;
  description: string;
  price: string; // "à partir de 25€/m²", "Sur devis", "Forfait 350€"...
  category: string;
};

// Gallery filters by room type.
export type GalleryCategory =
  | "Couloir"
  | "Extérieur"
  | "Salon"
  | "Chambre"
  | "Cage d'escalier"
  | "Cuisine"
  | "Entrée"
  | "Locaux d'entreprise"
  | "Garage"
  | "Porte"
  | "Bureau"
  | "Salle d'eau";

export type GalleryImage = {
  src: string;
  alt: string;
  category: GalleryCategory;
};

export type Faq = {
  q: string;
  a: string;
};

export type Review = {
  author: string;
  rating: number;
  text: string;
};

export type GoogleReview = Review & { date: string }; // AAAA-MM-JJ



export const TODO = "<TODO>";

function isTodo(v: string): boolean {
  return !v || v.startsWith("<");
}
export const has = (v: string): boolean => !isTodo(v);

export const site = {
  // --- Identité --------------------------------------------------------------
  name: "AES SERVICES",
  legalName: "Sébastien Joaquim", // entrepreneur individuel exploitant sous AES SERVICES
  trade: "Travaux de peinture",
  legal: {
    siren: "948 744 875",
    siret: "948 744 875 00030",
    forme: "Entrepreneur individuel (micro-entreprise)",
    tva: "FR12 948 744 875",
    // Une ligne vide n'est pas affichée sur le site.
    assurance: {
      type: "Responsabilité civile professionnelle",
      assureur: "Macif",
      adresse: "Bourges",
      zone: "", // à reprendre de l'attestation
    },
    mediateur: { nom: "", adresse: "", site: "" }, // obligatoire : à remplir après l'inscription
  },
  nomDirigeant: "Sébastien Joaquim", // nom affiché sur le site
  city: "Bourges",
  radiusKm: "30",
  experienceYears: "3", // affiché « plus de 3 ans »

  // --- Contact ---------------------------------------------------------------
  phone: "+33671434483",
  phoneDisplay: "06 71 43 44 83",
  email: "contact@aes-services.fr",
  whatsapp: "33671434483", // international sans "+"
  whatsappEnabled: true,

  // --- Adresse ---------------------------------------------------------------
  address: {
    street: "26 rue de Berry",
    postalCode: "18570",
    city: "La Chapelle-Saint-Ursin",
    country: "FR",
  },

  // Coordonnées GPS (centre de La Chapelle-Saint-Ursin) pour le SEO local.
  geo: { latitude: 47.0664, longitude: 2.3242 },

  // Horaires de disponibilité (cohérents avec la fiche Google).
  hours: {
    display: "Lundi au samedi : 8h – 19h",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "19:00",
  },

  // --- Cible / positionnement ------------------------------------------------
  // Particuliers principalement, ouvert aux professionnels.
  target: "les deux" as const,

  // --- Avis Google -----------------------------------------------------------
  google: {
    hasReviews: true,
    showReviewCount: true,
    // Rafraîchis automatiquement au build (recherche par nom via Places API),
    // repli sur google-rating.json si la clé API n'est pas configurée.
    rating: googleRating.rating,
    reviewCount: googleRating.reviewCount,
    cid: "16457289082035960368", // CID Google Business Profile
    reviewUrl: "https://www.google.com/maps?cid=16457289082035960368",
    // Lien court qui ouvre directement la fenêtre « Rédiger un avis ».
    writeReviewUrl: "https://g.page/r/CTD6qsQ5CWTkEBE/review",
    mapEmbedQuery: "AES Services peintre La Chapelle-Saint-Ursin Bourges",
  },

  // --- Widget d'avis Trustindex ---------------------------------------------
  // Identifiant du widget (voir trustindex.io > Widgets > Intégrer). Tant qu'il est
  // vide, la section Avis affiche les avis de content/avis-google.json.
  trustindex: { widgetId: "" },

  // --- Certifications / assurances -------------------------------------------
  certifications: ["Assurance RC Pro"] as string[], // assurances à afficher

  // --- Réseaux sociaux -------------------------------------------------------
  social: {
    instagram: "https://www.instagram.com/aesservices____/",
    // À renseigner : les cartes TikTok et LinkedIn de la bannière n'apparaissent que si le lien est rempli.
    tiktok: "https://www.tiktok.com/@aesservices",
    linkedin: "https://www.linkedin.com/in/s%C3%A9bastien-joaquim-b26389455/",
    facebook: "https://www.facebook.com/profile.php?id=61570133319256",
  },

  // --- Fil Instagram en direct (optionnel) ------------------------------------
  // Identifiant d'un flux Behold (behold.so, gratuit : on connecte le compte Instagram
  // et on copie l'identifiant du flux). Tant qu'il est vide, la section Instagram
  // affiche une sélection de photos de chantier qui renvoie vers le compte.
  instagramFeed: { beholdId: "" },

  // --- Prise de RDV ----------------------------------------------------------
  booking: {
    // Téléphone / WhatsApp en CTA principal + formulaire de devis (mailto).
    mode: "telephone+formulaire" as const,
    url: "",
  },

  // --- Domaine / SEO ---------------------------------------------------------
  // Servi sur GitHub Pages pour le moment (basePath /siteaesservices).
  domain: "https://aes-services.fr",

  // --- Formulaire de devis ---------------------------------------------------
  // Clé d'accès Web3Forms (publique) : envoi de secours, utilisé seulement si Make ne répond pas.
  // Vide => repli sur mailto.
  // À générer gratuitement sur https://web3forms.com (reçu par email).
  formAccessKey: "b3ab4d53-8446-45d7-8aa3-936a81b38ece",
  // Webhook Make : reçoit chaque demande de devis en premier (tableur, mail qui me prévient,
  // confirmation au client).
  formWebhookUrl: "https://hook.eu2.make.com/e7bixse3fq5vwl6ngu0mm2st4ydhpm9c",

  // --- Analytics -------------------------------------------------------------
  gaMeasurementId: "G-PT6QDN9BD1", // GA4 (public, pas un secret)

  // --- Zone d'intervention (villes / quartiers dans un rayon de ~30 km) ------
  areas: [
    "Bourges",
    "La Chapelle-Saint-Ursin",
    "Saint-Doulchard",
    "Asnières-lès-Bourges",
    "Morthomiers",
    "Saint-Germain-du-Puy",
    "Trouy",
    "Marmagne",
    "Plaimpied-Givaudins",
    "Saint-Florent-sur-Cher",
    "Mehun-sur-Yèvre",
    "Vierzon",
    "Saint-Martin-d'Auxigny",
    "Levet",
    "Saint-Just",
    "Avord",
    "Baugy",
    "Dun-sur-Auron",
  ] as string[],
} as const;

// Précision affichée sous les prix. La TVA à 10 % vaut pour les logements de plus de deux ans.
export const PRIX_NOTE =
  "Prix de la main d'œuvre, TVA 10 % incluse pour un logement de plus de deux ans, hors fournitures.";
export const PRIX_NOTE_PEINTURE = "Mise en peinture seule : la préparation des murs, comme le ratissage, est en plus.";

// --- Prestations -------------------------------------------------------------
export const services: Service[] = [
  {
    id: "mise-en-peinture",
    title: "Mise en peinture",
    description:
      "Impression, révision d'enduit et deux couches de finition, pour des murs et plafonds nets et durables.",
    price: "À partir de 27,50 € TTC/m²",
    category: "Intérieur",
  },
  {
    id: "ratissage-poncage",
    title: "Ratissage & ponçage",
    description:
      "Ratissage en une à deux couches puis ponçage, pour des supports parfaitement lisses avant peinture.",
    price: "À partir de 27,50 € TTC/m²",
    category: "Intérieur",
  },
  {
    id: "bandes-placo",
    title: "Pose de bandes à placo",
    description:
      "Collage et traitement des bandes (joints) sur placo, pour une base saine et impeccable avant peinture.",
    price: "À partir de 11 € TTC/m²",
    category: "Intérieur",
  },
  {
    id: "decoration-couleur",
    title: "Projet déco complet",
    description:
      "Conseil couleurs, murs d'accent et teintes personnalisées (bleu canard, taupe, sauge…), du projet jusqu'au chantier.",
    price: "Sur devis",
    category: "Décoration",
  },
  {
    id: "pose-de-sol",
    title: "Pose de sol",
    description:
      "Parquet stratifié, lames PVC clipsables : un sol neuf posé proprement, en complément de vos travaux de peinture.",
    price: "À partir de 55 € TTC/m²",
    category: "Intérieur",
  },
  {
    id: "peinture-exterieure",
    title: "Peinture extérieure",
    description:
      "Volets, portes, rambardes et façades en bon état : nettoyage, anti-mousse et peinture extérieure durable.",
    price: "Sur devis",
    category: "Extérieur",
  },
];

// Ordre d'affichage de la page Réalisations (Bureau et Salle d'eau en dernier).
export const galleryCategories: GalleryCategory[] = [
  "Couloir",
  "Extérieur",
  "Salon",
  "Chambre",
  "Cage d'escalier",
  "Cuisine",
  "Entrée",
  "Locaux d'entreprise",
  "Garage",
  "Porte",
  "Bureau",
  "Salle d'eau",
];

// Curated gallery (client chantiers). Files under /public/images/realisations/.
// Contenu éditable par le client via le CMS → content/realisations.json
export const gallery: GalleryImage[] = galleryData as GalleryImage[];

export type BeforeAfter = {
  title: string;
  city: string; // commune du chantier
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
};

// Same-room before/after pairs (confirmed by the client).
// Contenu éditable par le client via le CMS → content/transformations.json
export const beforeAfter: BeforeAfter[] = beforeAfterData as BeforeAfter[];

// --- Vidéos de chantier ------------------------------------------------------
export type ChantierVideo = {
  src: string; // mp4 optimisé web, sans audio (lecture muette en boucle)
  poster: string; // image d'aperçu affichée avant lecture
  label: string; // libellé court affiché sur la vidéo
  city: string; // commune du chantier, affichée sous le libellé
  alt: string;
  speed: number; // vitesse de lecture (1 = vitesse du fichier ; < 1 = ralenti, pour bien voir le geste)
  services: string[]; // prestations auxquelles la vidéo se rapporte (pages prestations)
};

// Vidéos verticales (format réseaux sociaux) de Sébastien à l'œuvre. Lecture
// auto, en boucle et sans son, uniquement quand la vidéo est à l'écran.
export const chantierVideos: ChantierVideo[] = [
  {
    src: "/videos/ratissage.mp4",
    speed: 0.35,
    services: ["ratissage-poncage"],
    city: "La Chapelle-Saint-Ursin",
    poster: "/videos/ratissage.jpg",
    label: "Ratissage",
    alt: "Sébastien réalise une passe de ratissage à l'enduit sur un mur, peintre à Bourges",
  },
  {
    src: "/videos/poncage.mp4",
    speed: 0.4,
    services: ["ratissage-poncage"],
    city: "Morthomiers",
    poster: "/videos/poncage.jpg",
    label: "Ponçage",
    alt: "Ponçage d'un mur enduit avant mise en peinture, travaux de peinture à Bourges",
  },
  {
    src: "/videos/jointage.mp4",
    speed: 0.28,
    services: ["bandes-placo"],
    city: "Marmagne",
    poster: "/videos/jointage.jpg",
    label: "Bandes & jointage",
    alt: "Pose de bandes et jointage sur cloison placo, peintre à Bourges",
  },
  {
    src: "/videos/mise-en-couleur.mp4",
    speed: 0.28,
    services: ["mise-en-peinture", "decoration-couleur"],
    city: "Saint-Doulchard",
    poster: "/videos/mise-en-couleur.jpg",
    label: "Mise en couleur",
    alt: "Mise en peinture et application de couleur sur un mur, peintre à Bourges",
  },
  {
    src: "/videos/ratissage-piece.mp4",
    speed: 0.35,
    services: ["ratissage-poncage"],
    city: "Asnières-lès-Bourges",
    poster: "/videos/ratissage-piece.jpg",
    label: "Ratissage d'une pièce",
    alt: "Ratissage complet d'un mur à l'enduit dans une pièce, travaux de peinture à Bourges",
  },
  {
    src: "/videos/enduit-reprises.mp4",
    speed: 0.35,
    services: ["ratissage-poncage", "bandes-placo"],
    city: "Bourges",
    poster: "/videos/enduit-reprises.jpg",
    label: "Enduit & reprises",
    alt: "Préparation de l'enduit et reprises sur les murs avant peinture, peintre à Bourges",
  },
  {
    src: "/videos/peinture-combles.mp4",
    speed: 0.35,
    services: ["mise-en-peinture", "decoration-couleur"],
    city: "Bourges",
    poster: "/videos/peinture-combles.jpg",
    label: "Peinture des combles",
    alt: "Peinture d'un mur et d'un rampant de combles en vert, travaux de peinture à Bourges",
  },
  {
    src: "/videos/peinture-porte.mp4",
    speed: 0.5,
    services: ["mise-en-peinture"],
    city: "Bourges",
    poster: "/videos/peinture-porte.jpg",
    label: "Finition au laser",
    alt: "Finitions au pinceau : délimitation de la peinture du mur le long d'une porte vert olive, peintre à Bourges",
  },
  {
    src: "/videos/pose-sol.mp4",
    speed: 0.4,
    services: ["pose-de-sol"],
    city: "Bourges",
    poster: "/videos/pose-sol.jpg",
    label: "Pose de sol",
    alt: "Pose d'un sol dans une pièce après les travaux de peinture, Bourges",
  },
  {
    src: "/videos/pose-sol-couloir.mp4",
    speed: 0.4,
    services: ["pose-de-sol"],
    city: "Bourges",
    poster: "/videos/pose-sol-couloir.jpg",
    label: "Pose de sol (couloir)",
    alt: "Pose d'un sol dans un couloir, chantier de rénovation à Bourges",
  },
];

// --- FAQ ---------------------------------------------------------------------
export const faqs: Faq[] = [
  {
    q: "Le devis est-il vraiment gratuit ?",
    a: "Oui. Le déplacement et l'établissement du devis sont entièrement gratuits et sans engagement, partout dans un rayon de 30 km autour de Bourges.",
  },
  {
    q: "Intervenez-vous chez les particuliers et les professionnels ?",
    a: "Je travaille principalement pour les particuliers, et j'interviens aussi pour les professionnels (commerces, bureaux, locaux). N'hésitez pas à me décrire votre projet.",
  },
  {
    q: "Dans quel secteur vous déplacez-vous ?",
    a: "J'interviens à Bourges et dans les communes alentour, dans un rayon d'environ 30 km : Saint-Doulchard, Saint-Germain-du-Puy, Mehun-sur-Yèvre, Saint-Florent-sur-Cher, Saint-Martin-d'Auxigny, Vierzon, Trouy et les villages voisins.",
  },
  {
    q: "Combien de temps dure un chantier de peinture ?",
    a: "Cela dépend de la surface et de l'état des supports. La durée estimée et le planning figurent clairement sur votre devis avant le début des travaux.",
  },
  {
    q: "Fournissez-vous les peintures et matériaux ?",
    a: "Oui, je fournis des produits professionnels adaptés à chaque support. Je peux aussi travailler avec vos produits si vous le souhaitez.",
  },
  {
    q: "Comment se déroule la prise de rendez-vous ?",
    a: "Le plus simple est de m'appeler ou de m'écrire sur WhatsApp au 06 71 43 44 83. Vous pouvez aussi remplir le formulaire de devis : je vous recontacte rapidement.",
  },
];

// Contenu éditable par le client via le CMS → content/avis.json
export const reviews: Review[] = reviewsData as Review[];

// Avis affichés aux visiteurs, textes exacts de Google, du plus récent au plus ancien.
// `reviews` ci-dessus reste réservé aux données lues par Google (JsonLd).
// Choix du propriétaire : le mot « artisan » n'apparaît nulle part sur le site. Le texte d'un avis
// ne se modifie pas, donc un avis qui le contient n'est simplement pas affiché.
export const googleReviews: GoogleReview[] = googleReviewsData.filter((r) => !/artisan/i.test(r.text));
