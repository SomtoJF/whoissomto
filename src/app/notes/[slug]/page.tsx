import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MarkdownRenderer from "@/components/notes/MarkdownRenderer";
import { formatNoteDate } from "@/lib/notes/format";
import { getNoteOrNull, getNotes, resolveNoteAssets } from "@/lib/notes/github";
import { SITE_URL, SOCIAL_IMAGE } from "@/lib/site";

export const revalidate = 60;

type NotePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNoteOrNull(slug);
  if (!note) {
    return { title: "Note not found" };
  }

  const title = note.title;
  const description = note.description || "A note by Somto.";
  const url = `${SITE_URL}/notes/${note.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} — Somto`,
      description,
      url,
      type: "article",
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary",
      images: [SOCIAL_IMAGE],
      title: `${title}`,
      description,
    },
  };
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = await getNoteOrNull(slug);
  if (!note) {
    notFound();
  }

  const [notes, assets] = await Promise.all([
    getNotes(),
    resolveNoteAssets(note.content),
  ]);

  return (
    <article className="mx-auto max-w-screen-md px-[5%] pb-24">
      <p className="text-sm uppercase tracking-[0.2em] text-charcoal">
        <Link href="/" className="link-underline text-inherit no-underline">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link
          href="/notes"
          className="link-underline text-inherit no-underline"
        >
          Notes
        </Link>
      </p>

      {note.date ? (
        <time dateTime={note.date} className="mt-8 block text-sm text-charcoal">
          {formatNoteDate(note.date)}
        </time>
      ) : (
        <div className="mt-8" />
      )}
      <h1 className="mt-3 font-display text-[clamp(36px,6vw,64px)] font-extralight leading-tight text-black">
        {note.title}
      </h1>
      {note.description ? (
        <p className="mt-4 text-lg font-light leading-relaxed text-charcoal">
          {note.description}
        </p>
      ) : null}
      {note.tags.length > 0 ? (
        <ul className="mt-6 flex list-none flex-wrap gap-2 p-0">
          {note.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-grey px-3 py-1 text-xs uppercase tracking-wide text-charcoal"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-12">
        <MarkdownRenderer
          content={note.content}
          notes={notes}
          assets={assets}
        />
      </div>
    </article>
  );
}
