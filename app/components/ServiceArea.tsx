import { site } from "../lib/site";
import { ServiceAreaMap } from "./ServiceAreaMap";
import { Communes } from "./Communes";

export function ServiceArea() {
  return (
    <section id="zone" className="bg-white px-5 py-20 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="titre text-ink">
          <span className="sm:whitespace-nowrap">{site.address.city}</span>{" "}
          <span className="block text-accent">et {site.radiusKm}&nbsp;km alentour</span>
        </h2>
        <p className="sous-titre mx-auto mt-6 max-w-3xl text-ink-soft">
          Installé à {site.address.city}, j&apos;interviens dans un rayon de {site.radiusKm}&nbsp;km
          autour, dont Bourges, et dans tout le département du Cher.
        </p>
        <div className="mt-10 h-[22rem] overflow-hidden rounded-3xl bg-bg-soft sm:mt-16 sm:h-[32rem] sm:rounded-[2rem]">
          <ServiceAreaMap
            title={`Carte, zone d'intervention de ${site.name} : ${site.radiusKm} km autour de ${site.address.city}`}
          />
        </div>
        <Communes className="mt-8" />
      </div>
    </section>
  );
}
