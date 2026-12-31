import { OFFRE_FIN } from "./offre";

// Fenêtre d'inscription à la newsletter : 5 % de remise sur le devis.
// Le choix du visiteur reste dans son navigateur : fermée, la fenêtre ne revient pas avant 30 jours ;
// inscrit, il ne la revoit plus et sa remise est rappelée dans le formulaire de devis.
const CLE = "aes_newsletter";
const PAUSE_JOURS = 30;
export const NEWSLETTER_EVENT = "aes-newsletter";

type Etat = { statut: "fermee" | "inscrit"; date: number; remise?: boolean };

function lire(): Etat | null {
  try {
    return JSON.parse(localStorage.getItem(CLE) || "null");
  } catch {
    return null;
  }
}

function ecrire(etat: Etat): void {
  try {
    localStorage.setItem(CLE, JSON.stringify(etat));
  } catch {}
  window.dispatchEvent(new Event(NEWSLETTER_EVENT));
}

// Pas avant la fin de l'offre à -10 % : les deux remises se contrediraient.
export function fenetreAutorisee(): boolean {
  if (Date.now() < OFFRE_FIN) return false;
  const etat = lire();
  if (etat?.statut === "inscrit") return false;
  return !etat || Date.now() - etat.date > PAUSE_JOURS * 86_400_000;
}

export function fermerFenetre(): void {
  ecrire({ statut: "fermee", date: Date.now() });
}

export function noterInscription(): void {
  ecrire({ statut: "inscrit", date: Date.now(), remise: true });
}

// Date d'inscription (jj/mm/aaaa) si la remise n'a pas encore servi, sinon rien.
export function remiseNewsletter(): string | null {
  const etat = lire();
  return etat?.remise ? new Date(etat.date).toLocaleDateString("fr-FR") : null;
}

// Après une demande de devis : la remise a servi (une fois par client) et la fenêtre n'a plus à s'ouvrir tout de suite.
export function demandeEnvoyee(inscritParFormulaire: boolean): void {
  const inscrit = inscritParFormulaire || lire()?.statut === "inscrit";
  ecrire({ statut: inscrit ? "inscrit" : "fermee", date: Date.now() });
}
