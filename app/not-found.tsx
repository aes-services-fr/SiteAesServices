import Link from "next/link";
import { site } from "./lib/site";
import { Photo } from "./components/Photo";
import { TrackedPhoneLink } from "./components/TrackedPhoneLink";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-5 py-16 text-center sm:px-6">
      <Photo src="/images/logo.png" sizes="110px" alt={`${site.name}`} className="h-14 w-auto" />
      <p className="mt-14 text-8xl font-bold leading-none tracking-tight text-sage sm:text-9xl">404</p>
      <h1 className="titre-moyen mt-5 text-ink">
        Cette page <span className="text-accent">n&apos;existe pas</span>
      </h1>
      <p className="sous-titre mt-5 max-w-2xl text-ink-soft">
        La page que vous cherchez a peut-être été déplacée. Retournez à l&apos;accueil ou contactez-moi
        directement.
      </p>
      <div className="mt-9 flex flex-col items-center gap-2 sm:flex-row sm:gap-5">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-cta px-8 py-4 text-lg font-semibold text-noir transition-colors hover:bg-[color-mix(in_srgb,var(--color-cta)_88%,black)]"
        >
          Retour à l&apos;accueil
        </Link>
        <TrackedPhoneLink
          source="404"
          className="inline-flex min-h-11 items-center px-2 text-lg font-semibold text-accent underline-offset-4 hover:underline"
        >
          Appeler le {site.phoneDisplay}&nbsp;›
        </TrackedPhoneLink>
      </div>
    </main>
  );
}
