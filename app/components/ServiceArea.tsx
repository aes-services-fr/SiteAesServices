import { site } from "../lib/site";
import { MapPinIcon } from "./icons";
import { ServiceAreaMap } from "./ServiceAreaMap";

export function ServiceArea() {
  return (
    <section
      id="zone"
      className="relative overflow-hidden bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] py-24 text-white"
    >
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/5" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-cta/10" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold sm:text-5xl">
            {site.address.city} et {site.radiusKm} km alentour
          </h2>
          <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
            Basés à {site.address.city}, nous intervenons dans un rayon de{" "}
            {site.radiusKm} km autour, dont Bourges, et dans tout le département du Cher.
          </p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col justify-center">
            <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
              {site.areas.map((area) => (
                <li
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5 text-sm font-medium text-white ring-1 ring-white/25 backdrop-blur-sm"
                >
                  <MapPinIcon className="text-sm text-cta" />
                  {area}
                </li>
              ))}
            </ul>
            <p className="mt-7 text-center text-sm text-white/80 lg:text-left">
              Votre commune n&apos;est pas dans la liste ?{" "}
              <a href="#contact" className="font-bold text-cta underline-offset-4 hover:underline">
                Contactez-nous
              </a>
              , nous étudions chaque demande.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border-4 border-cta/90 shadow-2xl shadow-black/30">
            <ServiceAreaMap
              label={`${site.address.city} · ${site.radiusKm} km autour`}
              title={`Carte, zone d'intervention de ${site.name} : ${site.radiusKm} km autour de ${site.address.city}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
