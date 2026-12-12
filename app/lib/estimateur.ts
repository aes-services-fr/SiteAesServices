// ---------------------------------------------------------------------------
// Tarifs de l'estimateur de devis (page /estimation-devis/).
// Prix en € HT par m², MAIN D'ŒUVRE UNIQUEMENT (fournitures, protection et
// bâchage exclus). « min » = tarif « à partir de » affiché sur le site ;
// « max » = haut de fourchette pour un support plus abîmé ou plus complexe.
// Pour changer un prix, modifier uniquement les nombres ci-dessous.
// ---------------------------------------------------------------------------
export const TVA = 0.1; // TVA rénovation 10 %

export type TaskId = "peinture" | "ratissage" | "bandes" | "sol";

export const tasks: {
  id: TaskId;
  label: string;
  hint: string;
  surface: "murs-plafonds" | "sol";
  min: number;
  max: number;
}[] = [
  {
    id: "peinture",
    label: "Mise en peinture",
    hint: "Murs et plafonds : sous-couche et deux couches de finition",
    surface: "murs-plafonds",
    min: 25,
    max: 31,
  },
  {
    id: "ratissage",
    label: "Ratissage et ponçage",
    hint: "Murs et plafonds lissés avant peinture",
    surface: "murs-plafonds",
    min: 25,
    max: 33,
  },
  {
    id: "bandes",
    label: "Bandes à placo",
    hint: "Traitement des joints sur plaques de plâtre",
    surface: "murs-plafonds",
    min: 10,
    max: 14,
  },
  {
    id: "sol",
    label: "Pose de sol",
    hint: "Parquet stratifié ou lames PVC clipsables (pose seule)",
    surface: "sol",
    min: 40,
    max: 50,
  },
];

export const roomTypes = [
  "Chambre",
  "Salon / séjour",
  "Cuisine",
  "Salle de bains / WC",
  "Entrée / couloir",
  "Cage d'escalier",
  "Bureau",
  "Autre pièce",
];
