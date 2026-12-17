// Offre de fin d'année : repère les demandes de devis venues du bouton de l'offre.
// Le clic sur le bouton mémorise l'offre pour la visite en cours (sessionStorage) ;
// le formulaire du bas la lit, l'affiche au visiteur et l'ajoute à l'envoi.
export const OFFRE_KEY = "aes_offre";
export const OFFRE_EVENT = "aes-offre";
export const OFFRE_ID = "fetes-2026";
export const OFFRE_LABEL = "OFFRE DE FIN D'ANNÉE -10 %";

export function setOffre(active: boolean): void {
  try {
    if (active) sessionStorage.setItem(OFFRE_KEY, OFFRE_ID);
    else sessionStorage.removeItem(OFFRE_KEY);
  } catch {}
  window.dispatchEvent(new Event(OFFRE_EVENT));
}

export function hasOffre(): boolean {
  try {
    return sessionStorage.getItem(OFFRE_KEY) === OFFRE_ID;
  } catch {
    return false;
  }
}
