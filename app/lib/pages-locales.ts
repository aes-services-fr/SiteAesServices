// Pages détaillées par prestation (référencement local).
// Chaque page ne reprend que des faits connus de l'entreprise : prestations,
// tarifs « à partir de », zone d'intervention, avis et chantiers réels.

export type LocalPage = {
  slug: string; // adresse : /<slug>/
  serviceId: string; // lien avec la carte de la section « Prestations »
  title: string; // balise <title> (le nom de l'entreprise est ajouté)
  description: string; // meta description
  h1: string;
  intro: string[];
  steps: { title: string; text: string }[];
  forWho: string[]; // « Dans quels cas ? »
  price: string;
  heroPhoto?: { src: string; alt: string; caption: string }; // photo de Sébastien au travail
  heroPhoto2?: { src: string; alt: string }; // petite photo en bas à gauche de la bannière (sinon : 2e photo de la liste)
  photos: string[]; // fragments de nom de fichier (content/realisations.json)
  beforeAfter: string[]; // fragments du nom de la photo « après »
  reviewAuthors: string[]; // avis mis en avant (content/avis.json)
  faqs: { q: string; a: string }[];
};

export const localPages: LocalPage[] = [
  {
    slug: "ratissage-bourges",
    serviceId: "ratissage-poncage",
    title: "Ratissage de murs et plafonds à Bourges",
    description:
      "Ratissage et ponçage de murs et plafonds à Bourges et 30 km autour : supports lisses avant peinture. À partir de 25 €/m². Devis gratuit sous 24h.",
    h1: "Ratissage de murs et plafonds à Bourges",
    intro: [
      "Le ratissage consiste à appliquer un enduit en une à deux couches sur un mur ou un plafond, puis à le poncer, pour obtenir une surface parfaitement lisse. C'est l'étape qui décide du rendu final : une peinture, même de qualité, ne cache ni les fissures, ni les anciens enduits abîmés, ni les traces de papier peint.",
      "AES SERVICES réalise vos travaux de ratissage à Bourges et dans un rayon de 30 km, pour des pièces isolées comme pour des logements entiers.",
    ],
    forWho: [
      "Après la dépose d'un papier peint ou d'un ancien revêtement",
      "Murs ou plafonds fissurés, enduits dégradés ou irréguliers",
      "Rénovation complète d'une pièce ou d'un logement avant peinture",
      "Préparation d'une cuisine avant la pose du mobilier",
    ],
    steps: [
      {
        title: "Protection et préparation",
        text: "Protection des sols et du mobilier, dépose du papier peint si besoin, rebouchage des trous et fissures.",
      },
      {
        title: "Primaire d'accrochage (murs en rénovation)",
        text: "Sur un mur ancien ou rénové, application d'un primaire d'accrochage avant l'enduit pour qu'il adhère durablement. Sur du placo neuf, il n'est pas nécessaire.",
      },
      {
        title: "Enduit en une à deux couches",
        text: "Application de l'enduit selon l'état du support, pour retrouver des surfaces planes.",
      },
      {
        title: "Ponçage et dépoussiérage",
        text: "Ponçage soigné, puis nettoyage des poussières avant la sous-couche et la peinture.",
      },
    ],
    price: "À partir de 25 €/m²",
    heroPhoto: {
      src: "/images/chantier-ratissage.jpg",
      alt: "Sébastien Joaquim ratisse un mur à la lisseuse, travaux de peinture à Bourges",
      caption: "Ratissage d'un mur à Bourges",
    },
    heroPhoto2: {
      src: "/videos/ratissage-piece.jpg",
      alt: "Sébastien ratisse un mur à la lisseuse : passe d'enduit en cours, travaux de peinture à Bourges",
    },
    photos: ["IMG_2068", "IMG_7587", "IMG_7775", "52438BFC", "A2439E8A", "18729B2F"],
    beforeAfter: ["041D4FBB", "818087FC", "5EAED12A", "AF7DE31D"],
    reviewAuthors: ["Laure", "Lilou", "Frédérique"],
    faqs: [
      {
        q: "Le ratissage est-il toujours nécessaire avant de peindre ?",
        a: "Non. Sur un support sain et régulier, une révision d'enduit et une sous-couche suffisent. Le ratissage devient utile quand les murs sont abîmés, fissurés ou marqués par un ancien revêtement. Lors du devis gratuit, on vous dit ce dont vos murs ont réellement besoin.",
      },
      {
        q: "Peut-on ratisser et peindre dans la même intervention ?",
        a: "Oui. Beaucoup de chantiers regroupent ratissage, ponçage et mise en peinture, avec un seul interlocuteur du début à la fin.",
      },
      {
        q: "Combien coûte un ratissage ?",
        a: "À partir de 25 €/m². Le tarif exact dépend de la surface et de l'état des supports : il figure ligne par ligne sur votre devis gratuit.",
      },
    ],
  },
  {
    slug: "peinture-interieure-bourges",
    serviceId: "mise-en-peinture",
    title: "Peinture intérieure à Bourges",
    description:
      "Travaux de peinture à Bourges : peinture de murs et plafonds, impression et deux couches de finition. À partir de 25 €/m². Devis gratuit sous 24h.",
    h1: "Peinture intérieure à Bourges et 30 km autour",
    intro: [
      "Une belle peinture intérieure se joue d'abord dans la préparation : impression, révision de l'enduit, deux couches de finition. C'est ce qui rend des murs et des plafonds nets et durables.",
      "AES SERVICES intervient chez les particuliers et les professionnels à Bourges et dans un rayon de 30 km, pour une chambre, un séjour ou un logement complet. Le chantier est protégé, rangé chaque jour et nettoyé à la fin.",
    ],
    forWho: [
      "Rafraîchir une pièce ou un logement entier",
      "Repeindre avant un emménagement ou une location",
      "Murs et plafonds après des travaux (placo, enduit, parquet)",
      "Locaux professionnels : commerces, bureaux",
    ],
    steps: [
      {
        title: "Protection et préparation",
        text: "Protection des sols et du mobilier, rebouchage, ponçage léger là où c'est nécessaire.",
      },
      {
        title: "Impression",
        text: "Sous-couche adaptée au support pour une accroche et une teinte régulières.",
      },
      {
        title: "Révision d'enduit",
        text: "Légère retouche après l'impression, pour soigner la qualité finale jusque dans les détails.",
      },
      {
        title: "Deux couches de finition",
        text: "Application soignée dans la teinte et la finition de votre choix, puis nettoyage du chantier.",
      },
    ],
    price: "À partir de 25 €/m²",
    photos: ["escalier-chene-terracotta-vert", "escalier-porte-verte-placard", "r14.jpg", "r27.jpg", "r50.jpg", "r51.jpg", "r54.jpg", "r40.jpg"],
    beforeAfter: ["r37.jpg", "r40.jpg", "r29.jpg", "r41.jpg"],
    reviewAuthors: ["Emma", "Alice", "Caroline"],
    faqs: [
      {
        q: "Fournissez-vous la peinture ?",
        a: "Oui, nous fournissons des produits professionnels adaptés à chaque support. Nous pouvons aussi travailler avec vos produits si vous le souhaitez.",
      },
      {
        q: "Combien de temps dure le chantier ?",
        a: "Cela dépend de la surface et de l'état des supports. La durée estimée et le planning figurent sur votre devis avant le début des travaux.",
      },
      {
        q: "Dois-je vider la pièce ?",
        a: "Pas forcément. Le mobilier est déplacé et protégé. Pour un chantier complet, on vous indique à l'avance ce qu'il vaut mieux dégager.",
      },
    ],
  },
  {
    slug: "bandes-placo-bourges",
    serviceId: "bandes-placo",
    title: "Pose de bandes à placo à Bourges",
    description:
      "Pose et traitement des bandes (joints) sur plaques de plâtre à Bourges et 30 km autour : base saine avant peinture. À partir de 10 €/m². Devis gratuit.",
    h1: "Pose de bandes à placo à Bourges",
    intro: [
      "Sur une cloison ou un plafond en plaques de plâtre, les joints entre les plaques doivent être traités avant toute peinture : collage de la bande, enduit, ponçage. Un joint bien fait disparaît complètement sous la peinture.",
      "AES SERVICES réalise ce travail à Bourges et dans un rayon de 30 km, pour des pièces neuves, des étages entiers ou des reprises ponctuelles.",
    ],
    forWho: [
      "Cloisons et plafonds en plaques de plâtre neufs",
      "Logement ou étage refait à neuf",
      "Reprise de joints, par exemple autour d'une fenêtre de toit",
      "Préparation avant ratissage et mise en peinture",
    ],
    steps: [
      {
        title: "Collage des bandes",
        text: "Pose de la bande sur les joints entre les plaques et sur les angles.",
      },
      {
        title: "Enduit de finition",
        text: "Passes d'enduit pour noyer les joints et les vis, en effaçant les surépaisseurs.",
      },
      {
        title: "Ponçage",
        text: "Ponçage de l'ensemble pour une surface prête à recevoir la sous-couche.",
      },
    ],
    price: "À partir de 10 €/m²",
    photos: ["69D76BD7", "2FFE2C3A", "IMG_2404", "2306BCA4", "IMG_2285", "IMG_2068"],
    beforeAfter: [],
    reviewAuthors: ["Caroline", "Lilou", "Laure"],
    faqs: [
      {
        q: "Pouvez-vous aussi peindre après la pose des bandes ?",
        a: "Oui. Bandes, ponçage, sous-couche et peinture peuvent être faits dans le même chantier, avec un seul interlocuteur.",
      },
      {
        q: "Intervenez-vous pour une simple reprise de joints ?",
        a: "Oui, pour une reprise ponctuelle comme pour un étage entier. Décrivez-nous le chantier pour obtenir un devis gratuit.",
      },
      {
        q: "Combien coûte la pose de bandes à placo ?",
        a: "À partir de 10 €/m². Le tarif exact figure sur votre devis, selon la surface et l'état des supports.",
      },
    ],
  },
  {
    slug: "peinture-facade-cher",
    serviceId: "peinture-exterieure",
    title: "Peinture extérieure à Bourges : volets, portes, rambardes",
    description:
      "Peinture extérieure à Bourges et 30 km autour : volets, portes d'entrée, rambardes, clôtures et façades en bon état. Devis gratuit sous 24h.",
    h1: "Peinture extérieure à Bourges : volets, portes, rambardes et façades",
    intro: [
      "Volets, porte d'entrée, rambarde, clôture : les éléments extérieurs subissent la pluie, le soleil et le gel. Une peinture qui tient demande un support propre : nettoyage, traitement anti-mousse si besoin, puis une peinture extérieure adaptée.",
      "AES SERVICES intervient à Bourges et dans un rayon de 30 km sur les éléments accessibles sans échafaudage, et sur les façades en bon état (crépi sain, sans reprise d'enduit) : nettoyage haute pression, anti-mousse et mise en peinture. Pas de ravalement de façade ni de travaux en hauteur. Chaque chantier est chiffré sur devis gratuit.",
    ],
    forWho: [
      "Volets, porte d'entrée et menuiseries extérieures accessibles",
      "Rambardes et clôtures",
      "Façade en bon état (crépi sain) à rafraîchir : nettoyage et mise en peinture",
      "Mise en valeur d'une maison avant une vente ou une location",
    ],
    steps: [
      {
        title: "Nettoyage du support",
        text: "Lavage haute pression pour retirer salissures et parties qui s'effritent, avec un traitement anti-mousse si le support en a besoin.",
      },
      {
        title: "Préparation",
        text: "Préparation des éléments (ponçage, protection des abords) pour que la peinture accroche correctement.",
      },
      {
        title: "Mise en peinture",
        text: "Application d'une peinture extérieure adaptée au support, qui protège durablement des intempéries.",
      },
    ],
    price: "Sur devis",
    photos: ["r22.jpg", "AFAE382C", "6EC6D516"],
    beforeAfter: ["r22.jpg", "6B186399"],
    reviewAuthors: ["Frédérique", "Caroline", "Laure"],
    faqs: [
      {
        q: "Faites-vous des ravalements de façade ?",
        a: "Non. Nous peignons les façades en bon état, après un nettoyage haute pression et un traitement anti-mousse. Si votre façade demande une reprise d'enduit ou un ravalement complet, il vous faudra un façadier. Envoyez-nous des photos : nous vous disons si votre support convient.",
      },
      {
        q: "Peut-on repeindre uniquement les volets ou la porte d'entrée ?",
        a: "Oui : volets, porte d'entrée ou rambardes peuvent être traités seuls, sans toucher à la façade.",
      },
      {
        q: "Intervenez-vous en hauteur ?",
        a: "Non. Nous intervenons sur ce qui est accessible sans échafaudage. Les lucarnes, hublots et façades hautes ne font pas partie de nos prestations.",
      },
      {
        q: "Pourquoi un devis sur mesure pour l'extérieur ?",
        a: "L'état du support varie d'une maison à l'autre. Le devis, gratuit et sans engagement, tient compte de la surface, de l'état du support et des protections nécessaires.",
      },
      {
        q: "Intervenez-vous dans tout le Cher ?",
        a: "Nous intervenons à Bourges et dans un rayon d'environ 30 km. Si votre commune n'est pas listée, contactez-nous : nous étudions chaque demande.",
      },
    ],
  },
  {
    slug: "decoration-peinture-bourges",
    serviceId: "decoration-couleur",
    title: "Projet déco complet à Bourges : conseil, planche visuelle et chantier",
    description:
      "Décoration d'intérieur à Bourges et 30 km autour : conseil déco, planche visuelle et chantier de peinture et mise en couleur, avec une seule équipe. Devis gratuit sous 24h.",
    h1: "Projet déco complet à Bourges : du conseil au chantier",
    intro: [
      "Choisir les couleurs, imaginer l'ambiance d'une pièce, puis trouver quelqu'un pour tout réaliser : c'est souvent là que les projets de décoration s'enlisent. Avec le projet déco complet, tout se fait avec la même équipe, de l'idée jusqu'aux travaux.",
      "Je propose cet accompagnement avec ma décoratrice : elle vous conseille sur l'ambiance, les couleurs et l'esprit de chaque pièce, puis je réalise les travaux de peinture et de mise en couleur à Bourges et dans un rayon de 30 km. Vous retrouvez ci-dessous des chantiers réels : vert olive, terracotta, bleu, taupe.",
    ],
    forWho: [
      "Rénover une pièce en repensant son ambiance, pas seulement sa peinture",
      "Créer un mur d'accent ou une teinte profonde dans un séjour, une chambre ou une cage d'escalier",
      "Harmoniser les couleurs d'une pièce de vie, d'un couloir ou d'une entrée",
      "Voir le résultat prévu avant de lancer les travaux",
    ],
    steps: [
      {
        title: "Conseil déco",
        text: "On définit ensemble votre projet : l'ambiance, les couleurs et l'esprit de chaque pièce.",
      },
      {
        title: "Planche visuelle déco",
        text: "Une planche visuelle vous permet de voir l'ambiance prévue avant de lancer les travaux.",
      },
      {
        title: "Chantier déco",
        text: "Les travaux de peinture et de mise en couleur sont réalisés en suivant le projet validé.",
      },
    ],
    price: "Sur devis",
    photos: [
      "escalier-chene-terracotta-vert.jpg",
      "chambre-bleue-lit-arche.jpg",
      "combles-mur-vert-poutres.jpg",
      "escalier-mur-terracotta.jpg",
      "chambre-bleue-arche-mur.jpg",
      "combles-velux-vert-fonce.jpg",
    ],
    beforeAfter: [],
    reviewAuthors: ["Alice", "Emma", "Caroline"],
    faqs: [
      {
        q: "En quoi consiste le projet déco complet ?",
        a: "Un conseil déco pour définir l'ambiance et les couleurs, une planche visuelle pour voir le résultat prévu, puis le chantier de peinture et de mise en couleur. Une seule équipe, de l'idée aux travaux.",
      },
      {
        q: "Puis-je ne faire que les travaux de peinture ?",
        a: "Oui. Le projet déco complet est une option : vous pouvez aussi simplement demander un devis de peinture, avec les conseils couleurs lors de la prise de contact.",
      },
      {
        q: "Combien coûte un projet déco ?",
        a: "Sur devis, selon la surface, le nombre de pièces et l'état des murs. Le devis est gratuit et sans engagement.",
      },
    ],
  },
  {
    slug: "pose-de-sol-bourges",
    serviceId: "pose-de-sol",
    title: "Pose de sol à Bourges : parquet stratifié et lames PVC",
    description:
      "Pose de parquet stratifié et de lames PVC clipsables à Bourges et 30 km autour, en complément de vos travaux de peinture. Devis gratuit sous 24h.",
    h1: "Pose de sol à Bourges : parquet stratifié et lames PVC clipsables",
    intro: [
      "Après la peinture, le sol donne le ton final d'une pièce. AES SERVICES pose parquet stratifié et lames PVC clipsables, pour un résultat net et durable.",
      "Le gros avantage : un seul intervenant pour les murs et le sol. Vous gagnez du temps et vous évitez de coordonner plusieurs intervenants. Nous intervenons à Bourges et dans un rayon de 30 km.",
    ],
    forWho: [
      "Rénover le sol d'une chambre, d'un salon, d'un couloir ou d'une entrée",
      "Enchaîner peinture et pose de sol avec le même intervenant",
      "Remplacer un ancien revêtement par un parquet stratifié ou des lames PVC clipsables",
      "Hésiter sur le type de sol à choisir et avoir un conseil avant de décider",
    ],
    steps: [
      {
        title: "Devis gratuit",
        text: "On échange sur votre projet, la pièce et le type de sol qui vous convient. Réponse sous 24h.",
      },
      {
        title: "Pose du sol",
        text: "Pose soignée des lames clipsables, avec des découpes propres et des finitions nettes.",
      },
      {
        title: "Finitions",
        text: "Contrôle final de la pièce, avec une cohérence entre le sol et la peinture des murs.",
      },
    ],
    price: "Sur devis",
    heroPhoto: {
      src: "/videos/pose-sol-couloir.jpg",
      alt: "Sébastien Joaquim pose un sol à genoux, maillet en main, à Bourges",
      caption: "Pose de sol à Bourges",
    },
    heroPhoto2: {
      src: "/videos/pose-sol.jpg",
      alt: "Sébastien pose des lames de sol dans un couloir à Bourges",
    },
    photos: ["r46.jpg", "r51.jpg", "r54.jpg", "r49.jpg"],
    beforeAfter: [],
    reviewAuthors: [],
    faqs: [
      {
        q: "Quels types de sol posez-vous ?",
        a: "Du parquet stratifié et des lames PVC clipsables. Nous ne posons ni moquette ni lino, mais nous pouvons vous conseiller un revêtement clipsable qui répond à votre besoin.",
      },
      {
        q: "Puis-je combiner peinture et pose de sol ?",
        a: "Oui, c'est même conseillé : un seul intervenant pour toute la rénovation d'une pièce, avec un devis unique.",
      },
      {
        q: "Combien coûte une pose de sol ?",
        a: "Sur devis, selon la surface, la pièce et le revêtement choisi. Le devis est gratuit et sans engagement.",
      },
      {
        q: "Intervenez-vous près de chez moi ?",
        a: "Nous intervenons à Bourges et dans un rayon de 30 km.",
      },
    ],
  },
];

export const pageSlugByService: Record<string, string> = Object.fromEntries(
  localPages.map((p) => [p.serviceId, p.slug]),
);
