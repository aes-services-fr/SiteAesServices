// Espaces insécables : un « ? », un « : » ou une unité ne se retrouve jamais seul en début de ligne.
export function typo(t: string): string {
  return t
    .replace(/ ([;:!?»])/g, "\u00a0$1")
    .replace(/« /g, "«\u00a0")
    .replace(/(\d) (h|km|min|m²|€|%)(?![\p{L}\d])/gu, "$1\u00a0$2");
}
