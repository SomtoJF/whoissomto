import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MarkdownRenderer from "@/components/notes/MarkdownRenderer";
import { formatNoteDate } from "@/lib/notes/format";
import { getNoteOrNull, getNotes, resolveNoteAssets } from "@/lib/notes/github";
import { SITE_URL } from "@/lib/site";
import Navigation from "@/components/latest/header";
import "../blog.css";
import previewImage from "../../../../public/footer_image.jpeg";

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
  const url = `${SITE_URL}/blog/${note.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title}`,
      siteName: "Somtochukwu Francis",
      description,
      url,
      type: "article",
      images: [{ url: previewImage.src }],
    },
    twitter: {
      card: "summary",
      title: `${title}`,
      site: "@somtochukwu",
      description,
      images: [{ url: previewImage.src }],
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
    <main className="page article">
      <Navigation page="article" />
      <article>
        <header>
          <h1>{note.title}</h1>
          {note.description && <p className="mt-4">{note.description}</p>}
          <div className="meta mt-4 flex flex-wrap gap-x-4 gap-y-1">
            {note.date && <time dateTime={note.date}>{formatNoteDate(note.date)}</time>}
            {note.tags.length > 0 && <span>{note.tags.join(" · ")}</span>}
          </div>
        </header>
        <MarkdownRenderer content={note.content} notes={notes} assets={assets} />
      </article>
    </main>
  );
}
