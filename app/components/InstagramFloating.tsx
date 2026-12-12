"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "../lib/site";
import { asset } from "../lib/asset";
import { trackEvent } from "../lib/analytics";
import { InstagramIcon } from "./icons";

// Bouton Instagram qui suit le visiteur sur tout le site. Il apparaît après
// quelques centaines de pixels de défilement (la carte de la bannière est
// alors sortie de l'écran) et se place au-dessus du bouton WhatsApp.
export function InstagramFloating() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const url = site.social.instagram;

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!url) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Suivre AES SERVICES sur Instagram"
          onClick={() => trackEvent("instagram_click", { source: "floating" })}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-[10.5rem] right-4 z-40 flex items-center gap-2 rounded-full bg-white p-1 text-ink shadow-lg ring-1 ring-black/10 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:bottom-24 md:right-6 md:pr-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/instagram-profile.jpg")}
            alt=""
            className="h-12 w-12 rounded-full object-cover ring-2 ring-accent"
          />
          <span className="hidden leading-tight md:block">
            <span className="block text-sm font-bold">Suivez mes chantiers</span>
            <span className="block text-xs text-ink-soft">sur Instagram</span>
          </span>
          <InstagramIcon className="hidden text-xl text-accent md:block" />
          <span
            aria-hidden
            className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white ring-2 ring-white md:hidden"
          >
            <InstagramIcon className="text-[11px]" />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
