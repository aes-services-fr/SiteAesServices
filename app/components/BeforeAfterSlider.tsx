"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { Photo } from "./Photo";

// Interactive before/after "curtain" slider: drag the handle to reveal the
// after image over the before one. Works best when both photos share the same
// framing/angle.
export function BeforeAfterSlider({
  before,
  after,
  beforeAlt,
  afterAlt,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const touched = useRef(false);
  const [pos, setPos] = useState(50);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();

  // One-time hint: nudge the handle so visitors see it's draggable.
  useEffect(() => {
    if (!inView || reduce || touched.current) return;
    const controls = animate(50, [50, 72, 32, 50], {
      duration: 1.7,
      delay: 0.4,
      ease: "easeInOut",
      onUpdate: (v) => {
        if (!touched.current) setPos(v);
      },
    });
    return () => controls.stop();
  }, [inView, reduce]);

  const update = useCallback((clientX: number) => {
    touched.current = true;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);

  return (
    <div
      ref={ref}
      role="slider"
      aria-label="Comparateur avant/après"
      aria-valuenow={Math.round(pos)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      className="relative aspect-[4/3] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-3xl sm:rounded-[2rem]"
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        update(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
        if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
      }}
    >
      {/* After (full) */}
      <Photo
        src={after}
        sizes="(min-width: 1460px) 936px, (min-width: 1024px) 65vw, (min-width: 640px) 80vw, 92vw"
        ratio={4 / 3}
        alt={afterAlt}
        draggable={false}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      {/* Before (clipped to the left of the handle) */}
      <Photo
        src={before}
        sizes="(min-width: 1460px) 936px, (min-width: 1024px) 65vw, (min-width: 640px) 80vw, 92vw"
        ratio={4 / 3}
        alt={beforeAlt}
        draggable={false}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-bg">
        Avant
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-cta px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-noir">
        Après
      </span>

      {/* Divider + handle */}
      <div
        className="pointer-events-none absolute inset-y-0"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute inset-y-0 -ml-[1.5px] w-[3px] bg-cta shadow-[0_0_6px_rgba(0,0,0,0.35)]" />
        <div className="absolute top-1/2 -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full bg-cta text-noir shadow-lg ring-2 ring-white">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </div>
      </div>
    </div>
  );
}
