// Offre de fin d'année : repère les demandes de devis venues du bouton de l'offre.
// Le clic sur le bouton mémorise l'offre pour la visite en cours (sessionStorage) ;
// le formulaire du bas la lit, l'affiche au visiteur et l'ajoute à l'envoi.
export const OFFRE_KEY = "aes_offre";
export const OFFRE_EVENT = "aes-offre";
export const OFFRE_ID = "fetes-2026";
export const OFFRE_LABEL = "OFFRE DE FIN D'ANNÉE -10 %";

// Fin de l'offre : 31 décembre 2026 à minuit, heure de Paris. Passé ce moment, le bandeau
// et la mention du formulaire disparaissent tout seuls. Pour une nouvelle offre :
// changer cette date, OFFRE_ID et les textes de OffreFetes.tsx.
export const OFFRE_FIN = Date.parse("2027-01-01T00:00:00+01:00");

export function offreEnCours(): boolean {
  return Date.now() < OFFRE_FIN;
}

export function setOffre(active: boolean): void {
  try {
    if (active) sessionStorage.setItem(OFFRE_KEY, OFFRE_ID);
    else sessionStorage.removeItem(OFFRE_KEY);
  } catch {}
  window.dispatchEvent(new Event(OFFRE_EVENT));
}

export function hasOffre(): boolean {
  if (!offreEnCours()) return false;
  try {
    return sessionStorage.getItem(OFFRE_KEY) === OFFRE_ID;
  } catch {
    return false;
  }
}
