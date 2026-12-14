import Link from "next/link";
import type { NoteMeta } from "@/lib/notes/types";
import { formatNoteDate } from "@/lib/notes/format";

export default function NoteCard({ note }: { note: NoteMeta }) {
  return (
    <Link href={`/blog/${note.slug}`} className="post-link">
      <div className="flex flex-col gap-y-1 gap-x-5 sm:flex-row sm:items-baseline sm:justify-between">
        <h3>{note.title}</h3>
        {note.date && (
          <time className="shrink-0" dateTime={note.date}>{formatNoteDate(note.date)}</time>
        )}
      </div>
      {note.description && <p>{note.description}</p>}
    </Link>
  );
}
