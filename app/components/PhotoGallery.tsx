"use client";

import { useCallback, useState } from "react";
import { Photo } from "./Photo";
import { Bande } from "./Bande";
import { Visionneuse } from "./Visionneuse";

type GalleryPhoto = { src: string; alt: string };

// Bande de photos de chantier ; un clic ouvre la photo en plein écran.
export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [ouverte, setOuverte] = useState<number | null>(null);
  const fermer = useCallback(() => setOuverte(null), []);
  const avancer = useCallback(
    (d: number) => setOuverte((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length],
  );

  return (
    <>
      <Bande quoi="Photos de chantier">
        {photos.map((p, i) => (
          <li key={p.src} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[31.5%]">
            <button
              type="button"
              onClick={() => setOuverte(i)}
              aria-label={`Agrandir : ${p.alt}`}
              className="group block aspect-[4/5] w-full overflow-hidden rounded-3xl bg-bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            >
              <Photo
                src={p.src}
                sizes="(min-width: 1152px) 363px, (min-width: 640px) 44vw, 78vw"
                ratio={4 / 5}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </Bande>
      {ouverte !== null && <Visionneuse photo={photos[ouverte]} fermer={fermer} avancer={avancer} />}
    </>
  );
}
