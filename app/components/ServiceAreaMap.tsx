"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

// Carte du secteur : cercle de 30 km autour de La Chapelle-Saint-Ursin + punaise.
const CENTER: [number, number] = [47.0631, 2.3256];
const RADIUS_M = 30000;

export function ServiceAreaMap({ title }: { title: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !ref.current) return;
      map = L.map(ref.current, { zoomSnap: 0.5, scrollWheelZoom: false, zoomControl: true, attributionControl: true });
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
          html: '<div style="position:relative;font-size:38px;line-height:1;transform:translate(-50%,-92%);filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))">📍</div><div style="position:absolute;left:0;top:8px;transform:translateX(-50%);white-space:nowrap;background:#fff;color:#2c2e30;font:700 12px/1 Inter,system-ui,sans-serif;padding:5px 9px;border-radius:999px;box-shadow:0 1px 5px rgba(0,0,0,.35)">La Chapelle-Saint-Ursin</div>',
          iconSize: [0, 0],
        }),
        interactive: false,
        keyboard: false,
      }).addTo(map);
      map.invalidateSize();
      map.fitBounds(circle.getBounds(), { padding: [6, 6] }); // tout le cercle, même sur téléphone
    })();
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div ref={ref} role="img" aria-label={title} className="absolute inset-0 z-0" />
    </div>
  );
}
