import type { MetadataRoute } from "next";
import { getNotes } from "@/lib/notes/github";
import type { NoteMeta } from "@/lib/notes/types";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let notes: NoteMeta[] = [];

  try {
    notes = await getNotes();
  } catch {
    // Keep builds resilient when GitHub is temporarily unavailable.
  }

  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/blog` },
    ...notes.map((note) => ({
      url: `${SITE_URL}/blog/${note.slug}`,
      ...(note.date ? { lastModified: note.date } : {}),
    })),
  ];
}
