"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Photo } from "./Photo";
import { Fleche } from "./Fleche";
import { CloseIcon } from "./icons";

// Photo en plein écran, sur fond blanc. Échap ou un clic à côté pour fermer.
export function Visionneuse({
  photo,
  fermer,
  avancer,
  children,
}: {
  photo: { src: string; alt: string };
  fermer: () => void;
  avancer: (d: 1 | -1) => void;
  children?: ReactNode;
}) {
  const croix = useRef<HTMLButtonElement>(null);
  const boite = useRef<HTMLDivElement>(null);

  // À l'ouverture : la page ne défile plus et le clavier part de la croix ; à la fermeture,
  // il revient sur la photo d'où l'on vient.
  useEffect(() => {
    const avant = document.activeElement as HTMLElement | null;
    const defilement = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    croix.current?.focus();
    return () => {
      document.body.style.overflow = defilement;
      avant?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (e.key === "Escape") fermer();
      if (e.key === "ArrowLeft") avancer(-1);
      if (e.key === "ArrowRight") avancer(1);
      if (e.key === "Tab") {
        const f = [...(boite.current?.querySelectorAll<HTMLElement>("a, button") ?? [])];
        const bout = e.shiftKey ? f[0] : f[f.length - 1];
        if (document.activeElement === bout) {
          e.preventDefault();
          (e.shiftKey ? f[f.length - 1] : f[0])?.focus();
        }
      }
    };
    document.addEventListener("keydown", touche);
    return () => document.removeEventListener("keydown", touche);
  }, [fermer, avancer]);

  return (
    <div
      ref={boite}
      role="dialog"
      aria-modal="true"
      aria-label="Photo du chantier"
      onClick={(e) => e.target === e.currentTarget && fermer()}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-white px-4 pb-6 pt-20"
    >
      <button
        ref={croix}
        type="button"
        onClick={fermer}
        aria-label="Fermer"
        className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-ink/[0.07] text-2xl text-ink hover:bg-ink/[0.13] focus-visible:outline-2 focus-visible:outline-accent"
      >
        <CloseIcon />
      </button>
      <Photo
        src={photo.src}
        sizes="92vw"
        alt={photo.alt}
        className="h-auto min-h-0 w-auto max-w-full shrink rounded-2xl object-contain sm:rounded-3xl"
      />
      <div className="flex shrink-0 flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <Fleche sens="gauche" label="Photo précédente" onClick={() => avancer(-1)} />
        {children}
        <Fleche sens="droite" label="Photo suivante" onClick={() => avancer(1)} />
      </div>
    </div>
  );
}
