"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { beforeAfter } from "../lib/site";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { Fleche } from "./Fleche";

// Before/after carousel. Each slide is an interactive "curtain" slider.
// Carousel navigation is via the arrows only (watchDrag disabled) so the
// horizontal drag is reserved for the comparison handle.
export function BeforeAfter({ bg = "bg-bg" }: { bg?: string } = {}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    watchDrag: false,
  });
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  if (beforeAfter.length === 0) return null;

  return (
    <section id="avant-apres" className={`overflow-hidden ${bg} py-20 sm:py-32`}>
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-6">
        <h2 className="titre text-ink">
          La transformation, <span className="text-accent">en images</span>
        </h2>
        <p className="sous-titre mt-6 text-ink-soft">Faites glisser le trait pour comparer.</p>
      </div>

      <div className="mt-10 sm:mt-16" ref={emblaRef}>
        <div className="flex">
          {beforeAfter.map((pair) => (
            <figure
              key={pair.after}
              className="min-w-0 flex-[0_0_92%] px-1.5 sm:flex-[0_0_80%] sm:px-3 lg:flex-[0_0_min(66%,60rem)]"
            >
              <BeforeAfterSlider
                before={pair.before}
                after={pair.after}
                beforeAlt={pair.beforeAlt}
                afterAlt={pair.afterAlt}
              />
              <figcaption className="mt-5 text-center">
                <span className="block text-xl font-bold text-ink sm:text-2xl">{pair.title}</span>
                <span className="mt-1 block text-base text-ink-soft">{pair.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <Fleche sens="gauche" label="Avant/après précédent" onClick={scrollPrev} />
        <Fleche sens="droite" label="Avant/après suivant" onClick={scrollNext} />
      </div>
    </section>
  );
}
