// Couleurs de marque : on reconnaît le réseau au premier coup d'œil.
export const brand = {
  instagram: {
    ring: "linear-gradient(45deg,#feda75 0%,#fa7e1e 25%,#d62976 55%,#962fbf 80%,#4f5bd5 100%)",
    button: "linear-gradient(45deg,#f58529 0%,#dd2a7b 50%,#8134af 80%,#515bd4 100%)",
    buttonShadow: "0 6px 16px -4px rgba(221,42,123,.55)",
    icon: "#d62976",
  },
  tiktok: {
    ring: "linear-gradient(135deg,#25f4ee 0%,#fe2c55 100%)",
    button: "#010101",
    buttonShadow: "-3px -3px 0 #25f4ee, 3px 3px 0 #fe2c55",
    icon: "#010101",
  },
  linkedin: {
    ring: "#0a66c2",
    button: "#0a66c2",
    buttonShadow: "0 6px 16px -4px rgba(10,102,194,.55)",
    icon: "#0a66c2",
  },
} as const;
