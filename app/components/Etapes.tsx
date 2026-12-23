// Étapes numérotées, sur une ligne sur ordinateur, l'une sous l'autre sur téléphone.
export function Etapes({ etapes }: { etapes: { title: string; text: string }[] }) {
  return (
    <ol className={`grid gap-9 md:gap-10 ${etapes.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
      {etapes.map((e, i) => (
        <li key={e.title} className="flex gap-5 md:block">
          <span aria-hidden className="w-10 shrink-0 text-6xl font-bold leading-none tracking-tight text-accent md:block md:w-auto md:text-8xl">
            {i + 1}
          </span>
          <div>
            <h3 className="text-2xl font-bold leading-tight text-ink md:mt-5">{e.title}</h3>
            <p className="mt-2 text-lg leading-snug text-ink-soft">{e.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
