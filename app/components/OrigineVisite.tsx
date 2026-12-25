"use client";

import { useEffect } from "react";
import { lireOrigine, suivreOrigine } from "../lib/origine";

// Retient, le temps de la visite, si le visiteur vient d'une annonce Google Ads (voir lib/origine.ts).
export function OrigineVisite() {
  useEffect(() => {
    lireOrigine();
    document.addEventListener("click", suivreOrigine, true);
    return () => document.removeEventListener("click", suivreOrigine, true);
  }, []);
  return null;
}
