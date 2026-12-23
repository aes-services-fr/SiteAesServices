import type { ImgHTMLAttributes } from "react";
import { asset } from "../lib/asset";
import data from "../lib/images.json";

// Photo servie en plusieurs tailles : le navigateur choisit la plus légère qui
// convient à l'écran. Les versions allégées (WebP) et app/lib/images.json sont
// produits à chaque mise en ligne par scripts/optimize-images.mjs. Une photo
// absente du fichier s'affiche simplement dans sa version d'origine.
type Info = { w: number; h: number; widths: number[] };
const images = data as Record<string, Info>;

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "sizes"> & {
  src: string; // chemin public, ex. /images/realisations/r42.jpg
  sizes: string; // largeur du cadre à l'écran, ex. "(min-width: 1024px) 31vw, 78vw"
  ratio?: number; // largeur / hauteur du cadre quand la photo y est recadrée (object-cover)
};

// Une photo plus large que son cadre est rognée sur les côtés : il faut un fichier
// plus large que le cadre pour qu'elle reste nette.
function adjust(sizes: string, info: Info, ratio?: number): string {
  const k = ratio ? info.w / info.h / ratio : 1;
  if (ratio && k <= 1.05) return sizes;
  // Sans cadre imposé, la photo ne doit pas être agrandie au-delà de sa taille réelle.
  const size = ratio ? `calc($1 * ${k.toFixed(2)})` : `min($1, ${info.w}px)`;
  return sizes
    .split(",")
    .map((s) => s.trim().replace(/(\S+)$/, size))
    .join(", ");
}

export function Photo({ src, sizes, ratio, alt = "", ...rest }: Props) {
  const info = images[src];
  const base = src.replace(/^\/images\//, "/images/_web/");
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      // Dimensions annoncées : le navigateur réserve la place avant l'arrivée de la photo.
      {...(info && { width: info.w, height: info.h })}
      {...rest}
      {...(info && {
        sizes: adjust(sizes, info, ratio),
        srcSet: info.widths.map((w) => `${asset(`${base}-${w}.webp`)} ${w}w`).join(", "),
      })}
      src={asset(src)}
      alt={alt}
    />
  );
}
