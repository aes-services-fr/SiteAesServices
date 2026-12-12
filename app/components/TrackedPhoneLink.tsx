"use client";

import type { ReactNode } from "react";
import { site } from "../lib/site";
import { trackEvent } from "../lib/analytics";

// Lien d'appel qui compte un événement Analytics `cta_call`.
export function TrackedPhoneLink({
  source,
  className,
  children,
}: {
  source: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={`tel:${site.phone}`}
      className={className}
      onClick={() => trackEvent("cta_call", { source })}
    >
      {children}
    </a>
  );
}
