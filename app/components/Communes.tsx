import { site } from "../lib/site";

// Liste des communes, puis l'invitation à demander pour les autres.
export function Communes({ className = "" }: { className?: string }) {
  return (
    <div className={`mx-auto max-w-4xl text-center text-lg text-ink-soft ${className}`}>
      <p className="text-balance leading-relaxed">
        {site.areas.map((a, i) => (
          <span key={a}>
            <span className="whitespace-nowrap">
              {a}
              {i < site.areas.length - 1 ? "," : "."}
            </span>{" "}
          </span>
        ))}
      </p>
      <p className="mt-4">
        Votre commune n&apos;est pas dans la liste ?{" "}
        <a href="#contact" className="inline-block py-2 font-semibold text-accent underline-offset-4 hover:underline">
          Contactez-moi&nbsp;›
        </a>
      </p>
    </div>
  );
}
