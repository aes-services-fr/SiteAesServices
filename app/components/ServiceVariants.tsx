"use client";

import { useState } from "react";
import { Photo } from "./Photo";
import { BookingButton } from "./BookingButton";

type V = { title: string; text: string; photos: { src: string; alt: string }[] };

// Un bouton par cas ; dessous, l'explication et les photos du cas choisi.
export function ServiceVariants({ variants, source }: { variants: V[]; source: string }) {
  const [choix, setChoix] = useState(0);
  const cas = variants[choix];

  return (
    <div className="text-center">
      <ul className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {variants.map((v, i) => (
          <li key={v.title}>
            <button
              type="button"
              onClick={() => setChoix(i)}
              aria-pressed={i === choix}
              className={`min-h-12 rounded-full px-5 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-6 ${
                i === choix ? "bg-accent text-white" : "bg-bg text-ink hover:bg-accent-soft"
              }`}
            >
              {v.title}
            </button>
          </li>
        ))}
      </ul>

      <div key={cas.title} aria-live="polite" className="apparait mt-10 sm:mt-14">
        <h3 className="text-3xl font-bold text-ink sm:text-4xl">{cas.title}</h3>
        <p className="mx-auto mt-3 max-w-2xl text-balance text-lg leading-snug text-ink-soft sm:text-xl">{cas.text}</p>
        {cas.photos.length > 0 && (
          <ul className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-5">
            {cas.photos.map((p) => (
              <li key={p.src} className="w-[calc(50%-0.375rem)] sm:w-[calc(25%-0.9375rem)]">
                <Photo
                  src={p.src}
                  sizes="(min-width: 1152px) 273px, (min-width: 640px) 23vw, 45vw"
                  ratio={3 / 4}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[3/4] w-full rounded-2xl object-cover sm:rounded-3xl"
                />
              </li>
            ))}
          </ul>
        )}
        <BookingButton source={`${source}_${cas.title}`} action="form" className="mt-9 !py-4 !text-lg sm:!px-8">
          Demander un devis gratuit
        </BookingButton>
      </div>
    </div>
  );
}
