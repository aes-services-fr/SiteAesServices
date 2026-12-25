// Origine de la visite : repère les visiteurs arrivés par une annonce Google Ads, pour que la
// demande de devis le dise. Google ajoute lui-même ces repères à l'adresse quand on clique sur l'annonce.
// Rien n'est enregistré dans l'appareil du visiteur : l'information reste en mémoire et suit les liens
// internes par « ?origine=google-ads ». Aucun identifiant de clic n'est gardé ni envoyé.
const REPERES_GOOGLE_ADS = ["gclid", "gbraid", "wbraid", "gad_source", "gad_campaignid"];
const PARAM = "origine";
const GOOGLE_ADS = "google-ads";

export const ORIGINE_LIGNE = "Vient de : annonce Google Ads";

let googleAds = false;

export function lireOrigine(): void {
  const params = new URLSearchParams(window.location.search);
  if (params.get(PARAM) === GOOGLE_ADS || REPERES_GOOGLE_ADS.some((r) => params.has(r))) {
    googleAds = true;
  }
}

export function vientDeGoogleAds(): boolean {
  return googleAds;
}

// Les liens du menu rechargent la page : on y ajoute l'origine au moment du clic.
export function suivreOrigine(e: MouseEvent): void {
  if (!googleAds || !(e.target instanceof Element)) return;
  const lien = e.target.closest<HTMLAnchorElement>("a[href]");
  if (!lien || lien.origin !== window.location.origin) return;
  if (lien.pathname === window.location.pathname) return; // simple déplacement dans la page
  const url = new URL(lien.href);
  url.searchParams.set(PARAM, GOOGLE_ADS);
  lien.href = url.href;
}
