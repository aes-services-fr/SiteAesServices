"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "../lib/site";
import { asset } from "../lib/asset";
import { trackEvent } from "../lib/analytics";
import { InstagramIcon } from "./icons";
import { InstagramCard } from "./InstagramCard";
import { SocialBubble, SocialCard } from "./SocialCards";

// Bouton Instagram qui suit le visiteur sur tout le site. Il apparaît après
// quelques centaines de pixels de défilement (la carte de la bannière est
// alors sortie de l'écran) et se place au-dessus du bouton WhatsApp.
export function InstagramFloating() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [closed, setClosed] = useState(false);
  const url = site.social.instagram;

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    try {
      if (sessionStorage.getItem("aes_ig_closed")) setClosed(true);
    } catch {}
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
          className="fixed bottom-[10.5rem] right-4 z-40 flex items-center gap-2 rounded-full bg-white p-1 text-ink shadow-lg ring-1 ring-black/10 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/instagram-profile.jpg")}
            alt=""
            className="h-12 w-12 rounded-full object-cover ring-2 ring-accent"
          />
          <span
            aria-hidden
            className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white ring-2 ring-white"
          >
            <InstagramIcon className="text-[11px]" />
          </span>
        </motion.a>
      )}
      {visible && (
        <>
          <SocialBubble network="tiktok" className="bottom-[14rem]" />
          <SocialBubble network="linkedin" className="bottom-[17.5rem]" />
        </>
      )}
      {visible && !closed && (
        <motion.div
          key="ig-card"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-24 right-6 z-40 hidden w-[19rem] flex-col items-end gap-2 md:flex"
        >
          <SocialCard network="linkedin" variant="pill" source="floating_card" />
          <SocialCard network="tiktok" variant="pill" source="floating_card" />
          <InstagramCard variant="card" source="floating_card" />
          <button
            type="button"
            aria-label="Fermer"
            onClick={() => {
              setClosed(true);
              try {
                sessionStorage.setItem("aes_ig_closed", "1");
              } catch {}
            }}
            className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-ink text-sm leading-none text-white shadow-md ring-2 ring-white hover:bg-accent"
          >
            ×
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
