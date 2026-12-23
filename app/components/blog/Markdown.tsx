import type { ReactNode } from "react";
import Link from "next/link";
import { Photo } from "../Photo";
import { typo } from "../../lib/typo";

// Rendu minimal du Markdown des articles : titres (##, ###), paragraphes,
// listes (- ou 1.), citations (>), images (![alt](/chemin)), gras, italique et
// liens. Aucun HTML brut n'est interprété : le texte reste sûr.

export function slugify(t: string): string {
  return t
    .replace(/\*+/g, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Sommaire : titres de niveau 2 de l'article.
export function extractHeadings(source: string): { id: string; text: string }[] {
  return source
    .split("\n")
    .map((l) => l.match(/^##\s+(.*)$/))
    .filter((m): m is RegExpMatchArray => !!m)
    .map((m) => ({ id: slugify(m[1]), text: m[1].replace(/\*+/g, "").trim() }));
}

function inline(brut: string, keyBase: string): ReactNode[] {
  const text = typo(brut);
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)\s]+\))/g;
  let last = 0;
  let n = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    const tok = m[0];
    const key = `${keyBase}-${n++}`;
    if (tok.startsWith("**")) {
      out.push(
        <strong key={key} className="font-semibold text-ink">
          {tok.slice(2, -2)}
        </strong>,
      );
    } else if (tok.startsWith("[")) {
      const mm = tok.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (mm) {
        const [, label, href] = mm;
        const cls = "font-semibold text-accent underline underline-offset-4 hover:no-underline";
        out.push(
          href.startsWith("/") ? (
            <Link key={key} href={href} className={cls}>
              {label}
            </Link>
          ) : (
            <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
              {label}
            </a>
          ),
        );
      }
    } else {
      out.push(<em key={key}>{tok.slice(1, -1)}</em>);
    }
    last = i + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let k = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }

    // Titres
    const h = line.match(/^(#{2,3})\s+(.*)$/);
    if (h) {
      const text = h[2].trim();
      blocks.push(
        h[1].length === 2 ? (
          <h2
            key={k++}
            id={slugify(text)}
            className="mt-16 scroll-mt-24 text-3xl font-bold leading-[1.12] text-ink sm:text-4xl"
          >
            {inline(text, `h${k}`)}
          </h2>
        ) : (
          <h3 key={k++} className="mt-10 text-2xl font-bold leading-snug text-ink">
            {inline(text, `h${k}`)}
          </h3>
        ),
      );
      i++;
      continue;
    }

    // Image seule sur une ligne
    const img = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)\s*$/);
    if (img) {
      blocks.push(
        <figure
          key={k++}
          className="mx-auto my-12 w-fit max-w-full"
        >
          <Photo
            src={img[2]}
            sizes="(min-width: 768px) 700px, 92vw"
            alt={img[1]}
            loading="lazy"
            className="max-h-[38rem] w-auto max-w-full rounded-3xl"
          />
          {img[1] && <figcaption className="mt-3 w-0 min-w-full text-center text-base text-ink-soft">{img[1]}</figcaption>}
        </figure>,
      );
      i++;
      continue;
    }

    // Listes
    if (/^\s*([-*])\s+/.test(line) || /^\s*\d+[.)]\s+/.test(line)) {
      const ordered = /^\s*\d+[.)]\s+/.test(line);
      const items: string[] = [];
      while (
        i < lines.length &&
        (ordered ? /^\s*\d+[.)]\s+/.test(lines[i]) : /^\s*([-*])\s+/.test(lines[i]))
      ) {
        items.push(lines[i].replace(/^\s*([-*]|\d+[.)])\s+/, ""));
        i++;
      }
      const Tag = ordered ? "ol" : "ul";
      blocks.push(
        <Tag
          key={k++}
          className={`my-6 space-y-3 pl-6 text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-relaxed ${
            ordered ? "list-decimal" : "list-disc"
          } marker:font-bold marker:text-accent`}
        >
          {items.map((t, j) => (
            <li key={j} className="pl-1">
              {inline(t, `li${k}-${j}`)}
            </li>
          ))}
        </Tag>,
      );
      continue;
    }

    // Citation / encart
    if (line.startsWith(">")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) {
        quote.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        <aside
          key={k++}
          className="my-12 rounded-3xl bg-bg p-6 text-xl font-medium leading-snug text-ink sm:p-9 sm:text-2xl sm:leading-snug"
        >
          {inline(quote.join(" "), `q${k}`)}
        </aside>,
      );
      continue;
    }

    // Paragraphe (lignes consécutives)
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{2,3})\s+/.test(lines[i]) &&
      !/^\s*([-*]|\d+[.)])\s+/.test(lines[i]) &&
      !lines[i].startsWith(">") &&
      !/^!\[/.test(lines[i])
    ) {
      para.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p key={k++} className="my-6 text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-relaxed">
        {inline(para.join(" "), `p${k}`)}
      </p>,
    );
  }

  return <div className="mt-12">{blocks}</div>;
}
