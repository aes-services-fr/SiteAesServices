"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

// Carte du secteur : cercle de 30 km autour de La Chapelle-Saint-Ursin + punaise.
const CENTER: [number, number] = [47.0631, 2.3256];
const RADIUS_M = 30000;

export function ServiceAreaMap({ label, title }: { label: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !ref.current) return;
      map = L.map(ref.current, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
      map.setView(CENTER, 9);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: "&copy; contributeurs OpenStreetMap",
      }).addTo(map);
      const circle = L.circle(CENTER, {
        radius: RADIUS_M,
        color: "#4a7340",
        weight: 2,
        dashArray: "6 6",
        fillColor: "#a8cd9e",
        fillOpacity: 0.28,
      }).addTo(map);
      L.marker(CENTER, {
        icon: L.divIcon({
          className: "",
          html: '<div style="font-size:34px;line-height:1;transform:translate(-50%,-92%);filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))">📍</div>',
          iconSize: [0, 0],
        }),
        interactive: false,
        keyboard: false,
      }).addTo(map);
      map.invalidateSize();
      map.fitBounds(circle.getBounds(), { padding: [12, 12] });
    })();
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return (
    <div className="relative h-full min-h-[340px] w-full">
      <div ref={ref} role="img" aria-label={title} className="absolute inset-0 z-0" />
      <span className="pointer-events-none absolute left-3 top-3 z-[500] inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-sm font-bold text-ink shadow-md ring-1 ring-accent/20">
        <span aria-hidden>📍</span>
        {label}
      </span>
    </div>
  );
}
