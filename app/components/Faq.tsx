"use client";

import { useState } from "react";
import { faqs } from "../lib/site";
import { ChevronDownIcon } from "./icons";

// Accordion. Every answer is rendered in the initial DOM (good for SEO +
// matches the FAQPage JSON-LD); open/close is a pure CSS grid-rows transition,
// no AnimatePresence / conditional mounting.
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-bg-soft py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="space-y-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`rounded-3xl bg-white px-5 shadow-lg shadow-accent/10 ring-1 transition-all sm:px-7 ${
                  isOpen ? "ring-2 ring-accent" : "ring-accent/10"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 py-5 text-left"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-serif text-lg font-bold transition-colors ${
                        isOpen ? "bg-accent text-white" : "bg-sage-soft text-accent"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className="flex-1 text-base font-bold text-ink sm:text-lg">{f.q}</span>
                    <ChevronDownIcon
                      className={`shrink-0 text-xl text-accent transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div className="faq-grid" data-open={isOpen}>
                  <div>
                    <p className="pb-6 pl-14 pr-2 text-base leading-relaxed text-ink-soft">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
