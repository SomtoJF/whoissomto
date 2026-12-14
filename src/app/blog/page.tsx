import type { Metadata } from "next";
import NoteCard from "@/components/latest/notecard";
import NotesStatus from "@/components/notes/NotesStatus";
import { getNotes } from "@/lib/notes/github";
import type { NoteMeta } from "@/lib/notes/types";
import Navigation from "@/components/latest/header";
import "./blog.css";
import previewImage from "../../../public/footer_image.jpeg";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Notes",
  description: "Trying to keep track of my thoughts and learnings.",
  openGraph: {
    title: "Somtochukwu's Notes",
    description: "Trying to keep track of my thoughts and learnings.",
    type: "website",
    images: [{ url: previewImage.src }],
  },
};

export default async function NotesIndexPage() {
  let notes: NoteMeta[] = [];
  let errorMessage: string | null = null;

  try {
    notes = await getNotes();
  } catch (error) {
    errorMessage =
      error instanceof Error ? error.message : "Could not load notes.";
  }

  const personal = notes.filter((note) => note.category === "personal");
  const professional = notes.filter((note) => note.category === "professional");

  return (
    <main className="page blog">
      <Navigation page="blog" />
      <h1>trying to keep track of my thoughts and learnings</h1>
      {errorMessage && <NotesStatus message={errorMessage} />}
      {!errorMessage && notes.length === 0 && (
        <NotesStatus message="No published notes in Blog yet." />
      )}
      <NoteSection title="Professional" notes={professional} />
      <NoteSection title="Personal" notes={personal} />
    </main>
  );
}

function NoteSection({ title, notes }: { title: string; notes: NoteMeta[] }) {
  if (!notes.length) return null;
  return (
    <section>
      <h2>{title}</h2>
      <ul className="space-y-7">
        {notes.map(note => (
          <li key={note.path}><NoteCard note={note} /></li>
        ))}
      </ul>
    </section>
  );
}
